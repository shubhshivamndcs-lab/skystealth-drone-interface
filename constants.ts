
import { Point } from './types';

export const GRID_SIZE = 12;
export const INITIAL_BATTERY = 100;
export const BATTERY_CONSUMPTION_PER_MOVE = 4;
export const RECHARGE_RATE = 2; // % per tick
export const START_POS: Point = { x: 0, y: 0 };
export const RECHARGE_POS: Point = { x: 0, y: 0 };

export const SYSTEM_MESSAGES = [
  "INITIALIZING STEALTH MODULES...",
  "ENCRYPTING DATA UPLINK...",
  "SCANNING CITY GRID FOR ANOMALIES...",
  "TETHERING TO LOCAL RECHARGE HUB...",
  "WAITING FOR MISSION PARAMETERS..."
];

export const COLORS = {
  primary: '#10b981', // emerald-500
  secondary: '#06b6d4', // cyan-500
  danger: '#ef4444', // red-500
  warning: '#f59e0b', // amber-500
  bg: '#020617' // slate-950
};
