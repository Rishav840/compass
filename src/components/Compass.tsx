import React from 'react';
import { useCompass } from './useCompass';
import CompassRose from './CompassRose';
import { MapPin, Navigation, Sun, Target, Map, Satellite, Activity } from 'lucide-react';

const Compass: React.FC = () => {
  const {
    heading,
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
  } = useCompass();

  const [showSunLines, setShowSunLines] = React.useState(false);

  const handleInteraction = () => {
    requestPermission();
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-canvas transition-colors duration-300 mesh-gradient">
      <main 
        className="flex-1 flex flex-col items-center gap-8 p-6 max-w-lg mx-auto w-full cursor-pointer"
        onClick={handleInteraction}
      >
        {/* Header Display */}
        <div className="text-center space-y-2 mt-4">
          <div className="text-display-xl font-mono tabular-nums text-ink drop-shadow-sm">
            {Math.round(heading)}°
          </div>
          <div className="flex items-center justify-center gap-3">
            <div className="px-3 py-1 rounded-full bg-canvas-soft border border-hairline flex items-center gap-2">
              <Navigation size={14} className={isTrueNorth ? 'text-[#50e3c2]' : 'text-mute'} />
              <span className="text-caption-mono text-ink uppercase tracking-wider font-bold">
                {isTrueNorth ? 'True North' : 'Magnetic'}
              </span>
            </div>
            {geo && (
              <div className="px-3 py-1 rounded-full bg-canvas-soft border border-hairline flex items-center gap-2">
                <Activity size={14} className="text-[#50e3c2]" />
                <span className="text-caption-mono text-ink uppercase tracking-wider font-bold">Live</span>
              </div>
            )}
          </div>
        </div>

        {/* Main Compass Rose */}
        <CompassRose
          heading={heading}
          beta={beta}
          gamma={gamma}
          sunTimes={sunTimes}
          qibla={qibla}
          showSunLines={showSunLines}
        />

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-4 w-full mt-4">
          {/* North Reference Toggle */}
          <button 
            onClick={(e) => {
              e.stopPropagation();
              setIsTrueNorth(!isTrueNorth);
            }}
            className="flex flex-col gap-3 p-5 rounded-xl bg-canvas-soft border border-hairline text-left hover:border-hairline-strong transition-all shadow-sm active:scale-95"
          >
            <div className="flex items-center justify-between">
              <Map size={20} className="text-body" />
              <div className={`w-2.5 h-2.5 rounded-full ${isTrueNorth ? 'bg-[#50e3c2] shadow-[0_0_8px_rgba(80,227,194,0.6)]' : 'bg-mute/30'}`} />
            </div>
            <div>
              <div className="text-caption-mono text-mute uppercase font-bold tracking-tight">Reference</div>
              <div className="text-body-md font-bold text-ink">{isTrueNorth ? 'True North' : 'Magnetic'}</div>
            </div>
          </button>

          {/* Sun Path Toggle */}
          <button 
            onClick={(e) => {
              e.stopPropagation();
              setShowSunLines(!showSunLines);
            }}
            className="flex flex-col gap-3 p-5 rounded-xl bg-canvas-soft border border-hairline text-left hover:border-hairline-strong transition-all shadow-sm active:scale-95"
          >
            <div className="flex items-center justify-between">
              <Sun size={20} className={showSunLines ? "text-amber-400" : "text-mute"} />
              <div className={`w-2.5 h-2.5 rounded-full ${showSunLines ? 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.6)]' : 'bg-mute/30'}`} />
            </div>
            <div>
              <div className="text-caption-mono text-mute uppercase font-bold tracking-tight">Sun Path</div>
              <div className="text-body-md font-bold text-ink">{showSunLines ? 'Visible' : 'Hidden'}</div>
            </div>
          </button>

          {/* Qibla Indicator */}
          <div className="col-span-2 flex items-center justify-between p-5 rounded-xl bg-canvas-soft border border-hairline shadow-sm">
            <div className="flex items-center gap-4">
              <div className="p-2 rounded-lg bg-ink/5 border border-hairline">
                <Target size={20} className="text-[#50e3c2]" />
              </div>
              <div>
                <div className="text-caption-mono text-mute uppercase font-bold tracking-tight">Qibla Direction</div>
                <div className="text-body-md font-bold text-ink">{qibla ? `${Math.round(qibla)}°` : '--'}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-caption-mono text-mute uppercase font-bold tracking-tight">Declination</div>
              <div className="text-body-md font-bold text-ink">{declination ? `${declination.toFixed(1)}°` : '--'}</div>
            </div>
          </div>

          {/* GPS HUD */}
          <div className="col-span-2 flex flex-col gap-4 p-5 rounded-xl bg-canvas-soft border border-hairline shadow-sm">
            <div className="flex items-center justify-between text-caption-mono text-mute uppercase font-bold tracking-tight">
              <span className="flex items-center gap-2"><MapPin size={16} /> Location Details</span>
              {geo && <span className="text-[#50e3c2] flex items-center gap-1"><Satellite size={14} /> Active</span>}
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-1">
                <div className="text-[10px] text-mute uppercase font-bold tracking-wider">Latitude</div>
                <div className="text-lg font-mono font-bold text-ink tracking-tight">
                  {geo?.latitude.toFixed(5) || '00.00000'}
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-[10px] text-mute uppercase font-bold tracking-wider">Longitude</div>
                <div className="text-lg font-mono font-bold text-ink tracking-tight">
                  {geo?.longitude.toFixed(5) || '00.00000'}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-hairline/50">
               <div className="flex items-center gap-3">
                  <Activity size={16} className="text-mute" />
                  <span className="text-caption-mono text-ink font-bold">Accuracy: {geo?.accuracy ? `${Math.round(geo.accuracy)}m` : '--'}</span>
               </div>
               <div className="flex items-center gap-3">
                  <Navigation size={16} className="rotate-45 text-mute" />
                  <span className="text-caption-mono text-ink font-bold">Altitude: {geo?.altitude ? `${Math.round(geo.altitude)}m` : '--'}</span>
               </div>
            </div>
          </div>
        </div>

        {!isPermissionGranted && (
          <div className="py-2 px-4 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-500 text-[10px] font-mono uppercase font-bold tracking-widest animate-pulse">
            Tap anywhere to calibrate sensors
          </div>
        )}

        <footer className="mt-8 mb-4 text-center text-[10px] font-mono text-mute uppercase tracking-[0.3em] font-bold">
          <div className="mb-2">Online Compass Live &bull; Precision Navigation</div>
          <div className="flex justify-center gap-4 tracking-normal normal-case font-medium text-sm">
            <a href="/about" className="hover:text-ink transition-colors">About</a>
            <a href="/contact" className="hover:text-ink transition-colors">Contact</a>
            <a href="/privacy" className="hover:text-ink transition-colors">Privacy</a>
            <a href="/terms" className="hover:text-ink transition-colors">Terms</a>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default Compass;
