import { Play, Pause, SkipForward, RotateCcw, Eye, Zap, Link, Sparkles } from 'lucide-react';
import { SimulationState } from '../types/simulation';

interface SimulationControlsProps {
  simulationState: SimulationState;
  setSimulationState: (state: SimulationState) => void;
  speed: number;
  setSpeed: (speed: number) => void;
  showVelocity: boolean;
  setShowVelocity: (show: boolean) => void;
  showEnergy: boolean;
  setShowEnergy: (show: boolean) => void;
  showBonds: boolean;
  setShowBonds: (show: boolean) => void;
  onReset: () => void;
  onLoadDemo?: () => void;
  time: number;
}

export function SimulationControls({
  simulationState,
  setSimulationState,
  speed,
  setSpeed,
  showVelocity,
  setShowVelocity,
  showEnergy,
  setShowEnergy,
  showBonds,
  setShowBonds,
  onReset,
  onLoadDemo,
  time
}: SimulationControlsProps) {
  return (
    <div className="h-[60px] bg-[#111111] border-b border-gray-800 flex items-center px-4 gap-4">
      {/* Simulation Controls */}
      <div className="flex items-center gap-2 border-r border-gray-700 pr-4">
        <button
          onClick={() => setSimulationState(simulationState === 'running' ? 'paused' : 'running')}
          className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 rounded flex items-center gap-2 transition-colors"
        >
          {simulationState === 'running' ? (
            <>
              <Pause size={16} />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play size={16} />
              <span>Run</span>
            </>
          )}
        </button>

        <button
          onClick={() => setSimulationState('stepping')}
          className="px-3 py-1.5 bg-gray-700 hover:bg-gray-600 rounded flex items-center gap-2 transition-colors"
        >
          <SkipForward size={16} />
          <span>Step</span>
        </button>

        <button
          onClick={onReset}
          className="px-3 py-1.5 bg-gray-700 hover:bg-gray-600 rounded flex items-center gap-2 transition-colors"
        >
          <RotateCcw size={16} />
          <span>Reset</span>
        </button>

        {onLoadDemo && (
          <button
            onClick={onLoadDemo}
            className="px-3 py-1.5 bg-purple-600 hover:bg-purple-700 rounded flex items-center gap-2 transition-colors"
          >
            <Sparkles size={16} />
            <span>Load Demo</span>
          </button>
        )}
      </div>

      {/* Speed Control */}
      <div className="flex items-center gap-3 border-r border-gray-700 pr-4">
        <span className="text-sm text-gray-400">Speed:</span>
        <input
          type="range"
          min="0.1"
          max="5"
          step="0.1"
          value={speed}
          onChange={(e) => setSpeed(parseFloat(e.target.value))}
          className="w-32"
        />
        <span className="text-sm text-gray-300 w-12">{speed.toFixed(1)}x</span>
      </div>

      {/* Time Display */}
      <div className="border-r border-gray-700 pr-4">
        <span className="text-sm text-gray-400">Time: </span>
        <span className="text-sm text-gray-200">{time.toFixed(2)} fs</span>
      </div>

      {/* Visualization Toggles */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-400">View:</span>
        
        <button
          onClick={() => setShowVelocity(!showVelocity)}
          className={`px-3 py-1.5 rounded flex items-center gap-2 transition-colors ${
            showVelocity ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-700 hover:bg-gray-600'
          }`}
        >
          <Eye size={14} />
          <span className="text-sm">Velocity</span>
        </button>

        <button
          onClick={() => setShowEnergy(!showEnergy)}
          className={`px-3 py-1.5 rounded flex items-center gap-2 transition-colors ${
            showEnergy ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-700 hover:bg-gray-600'
          }`}
        >
          <Zap size={14} />
          <span className="text-sm">Energy</span>
        </button>

        <button
          onClick={() => setShowBonds(!showBonds)}
          className={`px-3 py-1.5 rounded flex items-center gap-2 transition-colors ${
            showBonds ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-700 hover:bg-gray-600'
          }`}
        >
          <Link size={14} />
          <span className="text-sm">Bonds</span>
        </button>
      </div>
    </div>
  );
}