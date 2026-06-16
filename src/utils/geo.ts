import SunCalc from 'suncalc';
import { magvar } from 'magvar';

export const KAABA_LAT = 21.4225;
export const KAABA_LNG = 39.8262;

export interface GeoData {
  latitude: number;
  longitude: number;
  altitude: number | null;
  accuracy: number | null;
  heading: number | null;
}

export function calculateQibla(lat: number, lng: number): number {
  const φ1 = (lat * Math.PI) / 180;
  const L1 = (lng * Math.PI) / 180;
  const φ2 = (KAABA_LAT * Math.PI) / 180;
  const L2 = (KAABA_LNG * Math.PI) / 180;

  const ΔL = L2 - L1;

  const y = Math.sin(ΔL);
  const x = Math.cos(φ1) * Math.tan(φ2) - Math.sin(φ1) * Math.cos(ΔL);

  let q = Math.atan2(y, x);
  q = (q * 180) / Math.PI;
  return (q + 360) % 360;
}

export function getDeclination(lat: number, lng: number): number {
  try {
    // magvar returns the magnetic declination in degrees
    return magvar(lat, lng);
  } catch (e) {
    console.error('Failed to get declination:', e);
    return 0;
  }
}

export function getSunTimes(lat: number, lng: number) {
  const times = SunCalc.getTimes(new Date(), lat, lng);
  const sunrisePos = SunCalc.getPosition(times.sunrise, lat, lng);
  const sunsetPos = SunCalc.getPosition(times.sunset, lat, lng);

  return {
    sunriseAzimuth: (sunrisePos.azimuth * 180) / Math.PI + 180,
    sunsetAzimuth: (sunsetPos.azimuth * 180) / Math.PI + 180,
  };
}

/**
 * Low-pass filter for smoothing sensor data.
 * @param current Current value
 * @param last Last smoothed value
 * @param alpha Smoothing factor (0 to 1, lower is smoother)
 */
export function lowPassFilter(current: number, last: number, alpha: number): number {
  // Handle angle wrapping (359 -> 0)
  let delta = current - last;
  if (delta > 180) delta -= 360;
  if (delta < -180) delta += 360;

  return (last + alpha * delta + 360) % 360;
}
