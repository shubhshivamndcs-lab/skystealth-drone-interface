
import React from 'react';
import { Point } from '../types';
import { COLORS } from '../constants';

interface GridItemProps {
  x: number;
  y: number;
  dronePos: Point;
  rechargePos: Point;
  pickupPos?: Point;
  dropoffPos?: Point;
  isPickedUp?: boolean;
}

const GridItem: React.FC<GridItemProps> = ({ 
  x, y, dronePos, rechargePos, pickupPos, dropoffPos, isPickedUp 
}) => {
  const isDrone = dronePos.x === x && dronePos.y === y;
  const isRecharge = rechargePos.x === x && rechargePos.y === y;
  const isPickup = pickupPos?.x === x && pickupPos?.y === y;
  const isDropoff = dropoffPos?.x === x && dropoffPos?.y === y;

  return (
    <div className={`relative w-full h-full border border-emerald-500/10 flex items-center justify-center
      ${isRecharge ? 'bg-cyan-950/20' : ''}`}>
      
      {/* Grid Lines Overlay */}
      <div className="absolute inset-0 pointer-events-none border-[0.5px] border-emerald-500/5"></div>

      {/* Recharge Station */}
      {isRecharge && (
        <div className="z-0">
          <svg className="w-8 h-8 text-cyan-400 opacity-50 pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            <circle cx="12" cy="12" r="4" />
          </svg>
        </div>
      )}

      {/* Pickup Point */}
      {isPickup && !isPickedUp && (
        <div className="z-10 bg-amber-500/20 border border-amber-500/50 p-1 rounded animate-bounce">
          <svg className="w-5 h-5 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
            <path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" />
          </svg>
        </div>
      )}

      {/* Dropoff Point */}
      {isDropoff && isPickedUp && (
        <div className="z-10 bg-emerald-500/20 border border-emerald-500/50 p-1 rounded">
          <svg className="w-5 h-5 text-emerald-400 pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 3v19M5 10l7-7 7 7" />
          </svg>
        </div>
      )}

      {/* Drone */}
      {isDrone && (
        <div className="z-20 transform transition-all duration-200 scale-110 drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]">
           <svg className="w-8 h-8 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22v-5" /><path d="M9 17H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-4" />
            <path d="M12 17a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
            <circle cx="12" cy="14" r="1" fill="currentColor"/>
          </svg>
          {isPickedUp && (
             <div className="absolute -top-1 -right-1">
               <div className="w-3 h-3 bg-amber-500 rounded-full border border-black animate-ping"></div>
             </div>
          )}
        </div>
      )}
    </div>
  );
};

export default GridItem;
