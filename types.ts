
export interface Point {
  x: number;
  y: number;
}

export enum GameStatus {
  IDLE = 'IDLE',
  PLAYING = 'PLAYING',
  GAME_OVER = 'GAME_OVER',
  CRASHED = 'CRASHED',
  VICTORY = 'VICTORY'
}

export interface Package {
  id: string;
  pickup: Point;
  dropoff: Point;
  isPickedUp: boolean;
  isDelivered: boolean;
}

export interface GameState {
  dronePos: Point;
  battery: number;
  score: number;
  activePackage: Package | null;
  status: GameStatus;
  rechargePos: Point;
  gridSize: number;
  level: number;
}
