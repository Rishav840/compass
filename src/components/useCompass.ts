import { useState, useEffect, useRef } from 'react';
import { lowPassFilter, getDeclination, getSunTimes, calculateQibla, type GeoData } from '../utils/geo';

export function useCompass() {
  const [heading, setHeading] = useState(0);
  const [rawHeading, setRawHeading] = useState(0);
  const [beta, setBeta] = useState(0); // tilt x
  const [gamma, setGamma] = useState(0); // tilt y
  const [accuracy, setAccuracy] = useState<number | null>(null);
  const [isTrueNorth, setIsTrueNorth] = useState(true);
  const [declination, setDeclination] = useState(0);
  const [geo, setGeo] = useState<GeoData | null>(null);
  const [sunTimes, setSunTimes] = useState<{ sunriseAzimuth: number; sunsetAzimuth: number } | null>(null);
  const [qibla, setQibla] = useState<number | null>(null);
  const [isPermissionGranted, setIsPermissionGranted] = useState<boolean>(true);

  const smoothedHeadingRef = useRef(0);

  const requestPermission = async () => {
    // @ts-ignore
    if (typeof DeviceOrientationEvent.requestPermission === 'function') {
      try {
        // @ts-ignore
        const permissionState = await DeviceOrientationEvent.requestPermission();
        setIsPermissionGranted(permissionState === 'granted');
        return permissionState === 'granted';
      } catch (error) {
        console.error('Error requesting device orientation permission:', error);
        return false;
      }
    }
    return true;
  };

  useEffect(() => {
    const handleOrientation = (event: DeviceOrientationEvent) => {
      let absoluteHeading = 0;

      // @ts-ignore
      if (event.webkitCompassHeading !== undefined) {
        // iOS: webkitCompassHeading is the most accurate for compass
        // @ts-ignore
        absoluteHeading = event.webkitCompassHeading;
      } else if (event.alpha !== null) {
        // Android / Generic: alpha is rotation around Z axis.
        // Use 'absolute' property to check if it's earth-referenced
        // @ts-ignore
        if (event.absolute) {
          absoluteHeading = 360 - event.alpha;
        } else {
          // If not absolute, we might need to fallback or inform user
          absoluteHeading = 360 - event.alpha;
        }
      }

      setRawHeading(absoluteHeading);
      setBeta(event.beta || 0);
      setGamma(event.gamma || 0);

      // Slightly faster alpha for responsiveness (0.1 -> 0.15)
      const smoothed = lowPassFilter(absoluteHeading, smoothedHeadingRef.current, 0.15);
      smoothedHeadingRef.current = smoothed;
      setHeading(smoothed);
    };

    if (isPermissionGranted) {
      // Prioritize deviceorientationabsolute for better accuracy on some browsers
      if ('ondeviceorientationabsolute' in window) {
        window.addEventListener('deviceorientationabsolute', handleOrientation);
      } else {
        window.addEventListener('deviceorientation', handleOrientation);
      }
    }

    return () => {
      window.removeEventListener('deviceorientationabsolute', handleOrientation);
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, [isPermissionGranted]);

  useEffect(() => {
    if (!navigator.geolocation) return;

    const watcher = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude, altitude, accuracy, heading } = position.coords;
        const geoData = { latitude, longitude, altitude, accuracy, heading };
        setGeo(geoData);
        
        const dec = getDeclination(latitude, longitude);
        setDeclination(dec);
        setSunTimes(getSunTimes(latitude, longitude));
        setQibla(calculateQibla(latitude, longitude));
      },
      (error) => {
        console.error('Geolocation error:', error);
      },
      { enableHighAccuracy: true }
    );

    return () => navigator.geolocation.clearWatch(watcher);
  }, []);

  const displayHeading = isTrueNorth ? (heading + declination + 360) % 360 : heading;

  return {
    heading: displayHeading,
    rawHeading,
    beta,
    gamma,
    geo,
    declination,
    isTrueNorth,
    setIsTrueNorth,
    sunTimes,
    qibla,
    isPermissionGranted,
    requestPermission,
  };
}
