
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GameState, Point, GameStatus, Package } from './types';
import { GRID_SIZE, INITIAL_BATTERY, BATTERY_CONSUMPTION_PER_MOVE, RECHARGE_RATE, START_POS, RECHARGE_POS } from './constants';
import GridItem from './components/GridItem';
import HUD from './components/HUD';
import { getMissionBrief } from './services/geminiService';

const generatePackage = (gridSize: number, dronePos: Point): Package => {
  const getRandomPoint = (): Point => ({
    x: Math.floor(Math.random() * gridSize),
    y: Math.floor(Math.random() * gridSize)
  });

  let pickup = getRandomPoint();
  while (pickup.x === dronePos.x && pickup.y === dronePos.y) {
    pickup = getRandomPoint();
  }

  let dropoff = getRandomPoint();
  while ((dropoff.x === pickup.x && dropoff.y === pickup.y) || (dropoff.x === 0 && dropoff.y === 0)) {
    dropoff = getRandomPoint();
  }

  return {
    id: Math.random().toString(36).substr(2, 9),
    pickup,
    dropoff,
    isPickedUp: false,
    isDelivered: false
  };
};

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    dronePos: START_POS,
    battery: INITIAL_BATTERY,
    score: 0,
    activePackage: null,
    status: GameStatus.IDLE,
    rechargePos: RECHARGE_POS,
    gridSize: GRID_SIZE,
    level: 1
  });

  const [missionBrief, setMissionBrief] = useState<string>("");
  // Use ReturnType<typeof setInterval> instead of NodeJS.Timeout for browser environment compatibility
  const batteryIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Initialize mission brief
  useEffect(() => {
    const fetchBrief = async () => {
      const brief = await getMissionBrief(gameState.score, gameState.level);
      setMissionBrief(brief);
    };
    if (gameState.status === GameStatus.PLAYING) {
      fetchBrief();
    }
  }, [gameState.level, gameState.status === GameStatus.PLAYING]);

  // Recharge Logic
  useEffect(() => {
    if (gameState.status === GameStatus.PLAYING) {
      batteryIntervalRef.current = setInterval(() => {
        setGameState(prev => {
          const onRecharge = prev.dronePos.x === prev.rechargePos.x && prev.dronePos.y === prev.rechargePos.y;
          if (onRecharge && prev.battery < 100) {
            return { ...prev, battery: Math.min(100, prev.battery + RECHARGE_RATE) };
          }
          return prev;
        });
      }, 500);
    }
    return () => {
      if (batteryIntervalRef.current) clearInterval(batteryIntervalRef.current);
    };
  }, [gameState.status]);

  const moveDrone = useCallback((dx: number, dy: number) => {
    setGameState(prev => {
      if (prev.status !== GameStatus.PLAYING || prev.battery <= 0) return prev;

      const newX = Math.max(0, Math.min(prev.gridSize - 1, prev.dronePos.x + dx));
      const newY = Math.max(0, Math.min(prev.gridSize - 1, prev.dronePos.y + dy));

      // Check if actually moved
      if (newX === prev.dronePos.x && newY === prev.dronePos.y) return prev;

      let newBattery = prev.battery - BATTERY_CONSUMPTION_PER_MOVE;
      let newStatus = prev.status;
      let newScore = prev.score;
      let newActivePackage = { ...prev.activePackage } as Package;
      let newLevel = prev.level;

      if (newBattery <= 0) {
        newBattery = 0;
        newStatus = GameStatus.CRASHED;
      }

      // Pickup Logic
      if (!newActivePackage.isPickedUp && newX === newActivePackage.pickup.x && newY === newActivePackage.pickup.y) {
        newActivePackage.isPickedUp = true;
      }

      // Dropoff Logic
      if (newActivePackage.isPickedUp && newX === newActivePackage.dropoff.x && newY === newActivePackage.dropoff.y) {
        newScore += 100 + (newLevel * 50);
        newActivePackage = generatePackage(prev.gridSize, { x: newX, y: newY });
        newLevel += 1;
      }

      return {
        ...prev,
        dronePos: { x: newX, y: newY },
        battery: newBattery,
        status: newStatus,
        score: newScore,
        activePackage: newActivePackage,
        level: newLevel
      };
    });
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          moveDrone(0, -1);
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          moveDrone(0, 1);
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          moveDrone(-1, 0);
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          moveDrone(1, 0);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [moveDrone]);

  const startGame = () => {
    setGameState({
      dronePos: START_POS,
      battery: INITIAL_BATTERY,
      score: 0,
      activePackage: generatePackage(GRID_SIZE, START_POS),
      status: GameStatus.PLAYING,
      rechargePos: RECHARGE_POS,
      gridSize: GRID_SIZE,
      level: 1
    });
  };

  const renderGrid = () => {
    const cells = [];
    for (let y = 0; y < gameState.gridSize; y++) {
      for (let x = 0; x < gameState.gridSize; x++) {
        cells.push(
          <GridItem
            key={`${x}-${y}`}
            x={x}
            y={y}
            dronePos={gameState.dronePos}
            rechargePos={gameState.rechargePos}
            pickupPos={gameState.activePackage?.pickup}
            dropoffPos={gameState.activePackage?.dropoff}
            isPickedUp={gameState.activePackage?.isPickedUp}
          />
        );
      }
    }
    return cells;
  };

  return (
    <div className="min-h-screen w-full flex bg-slate-950 text-emerald-500 selection:bg-emerald-500 selection:text-black">
      {/* Main Game Area */}
      <main className="flex-1 relative flex items-center justify-center p-8 grid-background overflow-hidden">
        {/* Viewport Frame */}
        <div className="relative w-full max-w-[800px] aspect-square border-2 border-emerald-500/20 bg-slate-900/60 backdrop-blur-sm shadow-[0_0_50px_rgba(0,0,0,0.5)]">
          
          {/* Decorative Corner Borders */}
          <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-emerald-400"></div>
          <div className="absolute -top-2 -right-2 w-8 h-8 border-t-2 border-r-2 border-emerald-400"></div>
          <div className="absolute -bottom-2 -left-2 w-8 h-8 border-b-2 border-l-2 border-emerald-400"></div>
          <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-emerald-400"></div>

          {/* Grid Container */}
          <div 
            className="grid w-full h-full"
            style={{ 
              gridTemplateColumns: `repeat(${gameState.gridSize}, 1fr)`,
              gridTemplateRows: `repeat(${gameState.gridSize}, 1fr)` 
            }}
          >
            {renderGrid()}
          </div>

          {/* Overlays */}
          {gameState.status === GameStatus.IDLE && (
            <div className="absolute inset-0 bg-slate-950/80 flex flex-col items-center justify-center z-50 text-center p-6">
              <h2 className="text-4xl font-orbitron font-bold mb-4 glow-text">READY FOR DEPLOYMENT?</h2>
              <p className="max-w-md text-emerald-400/80 mb-8 font-mono text-sm leading-relaxed">
                Pilot the SkyStealth drone through the urban grid. Deliver priority packages while monitoring your thermal battery cells. Return to sector (0,0) for recharge.
              </p>
              <button 
                onClick={startGame}
                className="px-10 py-4 bg-emerald-600 hover:bg-emerald-500 text-black font-bold rounded-sm transition-all transform hover:scale-105 active:scale-95 border-b-4 border-emerald-800"
              >
                INITIALIZE LINK
              </button>
            </div>
          )}

          {gameState.status === GameStatus.CRASHED && (
            <div className="absolute inset-0 bg-red-950/80 flex flex-col items-center justify-center z-50 text-center animate-pulse">
              <h2 className="text-5xl font-orbitron font-bold mb-2 text-red-500 glow-text">UNIT OFFLINE</h2>
              <p className="text-red-400 mb-8 font-mono uppercase tracking-[0.2em]">Battery Depleted - Crash Imminent</p>
              <div className="bg-red-500/20 p-4 border border-red-500/50 mb-8 rounded">
                <p className="text-red-300 font-mono text-xs">FINAL SCORE: {gameState.score}</p>
              </div>
              <button 
                onClick={startGame}
                className="px-10 py-4 bg-red-600 hover:bg-red-500 text-white font-bold rounded-sm transition-all transform hover:scale-105 border-b-4 border-red-800"
              >
                REBOOT SYSTEM
              </button>
            </div>
          )}
        </div>

        {/* HUD Overlay Elements for Immersiveness */}
        <div className="absolute top-4 left-4 text-[10px] text-emerald-500/40 font-mono uppercase">
          SECURE CONNECTION: ESTABLISHED<br/>
          ENCRYPTION: AES-256-GCM<br/>
          SATELLITE: NAVSTAR-92
        </div>
        <div className="absolute bottom-4 right-4 text-[10px] text-emerald-500/40 font-mono uppercase text-right">
          LAT: 40.7128° N<br/>
          LNG: 74.0060° W<br/>
          ALT: 45.0m
        </div>
      </main>

      {/* Sidebar HUD */}
      <HUD state={gameState} missionBrief={missionBrief} />
    </div>
  );
};

export default App;
