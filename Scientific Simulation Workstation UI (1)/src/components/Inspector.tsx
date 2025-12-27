import { AlertCircle, Atom, Zap } from 'lucide-react';
import { Particle, PossibleReaction } from '../types/simulation';

interface InspectorProps {
  selectedParticle: Particle | undefined;
  particles: Particle[];
}

export function Inspector({ selectedParticle, particles }: InspectorProps) {
  if (!selectedParticle) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-gray-500">
        <AlertCircle size={48} className="mb-3" />
        <p className="text-sm">Select a particle to inspect</p>
      </div>
    );
  }

  const kineticEnergy = 0.5 * selectedParticle.mass * 
    (selectedParticle.velocity.x ** 2 + selectedParticle.velocity.y ** 2);

  const totalElectrons = selectedParticle.electronShells.reduce((a, b) => a + b, 0);

  // Calculate possible reactions with nearby particles
  const possibleReactions: PossibleReaction[] = particles
    .filter(p => p.id !== selectedParticle.id)
    .map(p => {
      const dx = p.position.x - selectedParticle.position.x;
      const dy = p.position.y - selectedParticle.position.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      if (distance > 150) return null;

      // Simple electron transfer reaction
      const electronTransferBarrier = Math.abs(
        selectedParticle.ionizationPotential - p.electronAffinity
      ) + selectedParticle.reorganizationEnergy + p.reorganizationEnergy;
      
      const electronTransferEnergy = 
        -selectedParticle.ionizationPotential + p.electronAffinity;

      return {
        targetParticleId: p.id,
        reactionType: 'Electron Transfer',
        energyBarrier: electronTransferBarrier,
        energyChange: electronTransferEnergy,
        probability: Math.exp(-electronTransferBarrier / (0.026 * 10)), // Boltzmann
        description: `e⁻ transfer from Z=${selectedParticle.atomicNumber} to Z=${p.atomicNumber}`
      };
    })
    .filter((r): r is PossibleReaction => r !== null)
    .sort((a, b) => b.probability - a.probability)
    .slice(0, 5);

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="p-4 border-b border-gray-800">
        <h3 className="flex items-center gap-2 text-gray-200">
          <Atom size={18} />
          Particle Inspector
        </h3>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Basic Properties */}
        <div className="bg-[#1a1a1a] rounded border border-gray-800 p-3">
          <h4 className="text-sm text-gray-400 mb-3">Basic Properties</h4>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-500">ID:</span>
              <span className="text-gray-300 font-mono">{selectedParticle.id.substring(0, 12)}...</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Atomic Number (Z):</span>
              <span className="text-gray-300">{selectedParticle.atomicNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Mass:</span>
              <span className="text-gray-300">{selectedParticle.mass.toFixed(2)} amu</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Radius:</span>
              <span className="text-gray-300">{selectedParticle.radius} px</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Charge:</span>
              <span className="text-gray-300">{selectedParticle.charge}</span>
            </div>
          </div>
        </div>

        {/* Position & Kinematics */}
        <div className="bg-[#1a1a1a] rounded border border-gray-800 p-3">
          <h4 className="text-sm text-gray-400 mb-3">Position & Kinematics</h4>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-500">Position:</span>
              <span className="text-gray-300 font-mono">
                ({selectedParticle.position.x.toFixed(1)}, {selectedParticle.position.y.toFixed(1)})
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Velocity:</span>
              <span className="text-gray-300 font-mono">
                ({selectedParticle.velocity.x.toFixed(2)}, {selectedParticle.velocity.y.toFixed(2)})
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Acceleration:</span>
              <span className="text-gray-300 font-mono">
                ({selectedParticle.acceleration.x.toFixed(2)}, {selectedParticle.acceleration.y.toFixed(2)})
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Orientation:</span>
              <span className="text-gray-300 font-mono">
                ({selectedParticle.orientation.x.toFixed(2)}, {selectedParticle.orientation.y.toFixed(2)})
              </span>
            </div>
          </div>
        </div>

        {/* Electronic Properties */}
        <div className="bg-[#1a1a1a] rounded border border-gray-800 p-3">
          <h4 className="text-sm text-gray-400 mb-3">Electronic Properties</h4>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-500">Electron Shells:</span>
              <span className="text-gray-300">[{selectedParticle.electronShells.join(', ')}]</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Total Electrons:</span>
              <span className="text-gray-300">{totalElectrons}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">IP (Ionization Pot.):</span>
              <span className="text-gray-300">{selectedParticle.ionizationPotential.toFixed(2)} eV</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">EA (Electron Affinity):</span>
              <span className="text-gray-300">{selectedParticle.electronAffinity.toFixed(2)} eV</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">λ (Reorganization):</span>
              <span className="text-gray-300">{selectedParticle.reorganizationEnergy.toFixed(2)} eV</span>
            </div>
          </div>
        </div>

        {/* Energy */}
        <div className="bg-[#1a1a1a] rounded border border-gray-800 p-3">
          <h4 className="text-sm text-gray-400 mb-3 flex items-center gap-2">
            <Zap size={14} />
            Energy
          </h4>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-500">Kinetic Energy:</span>
              <span className="text-gray-300">{kineticEnergy.toFixed(4)} units</span>
            </div>
          </div>
        </div>

        {/* Bonds */}
        <div className="bg-[#1a1a1a] rounded border border-gray-800 p-3">
          <h4 className="text-sm text-gray-400 mb-3">Bonds ({selectedParticle.bonds.length})</h4>
          {selectedParticle.bonds.length === 0 ? (
            <div className="text-xs text-gray-600">No bonds</div>
          ) : (
            <div className="space-y-2">
              {selectedParticle.bonds.map((bond, idx) => (
                <div key={idx} className="text-xs bg-[#0a0a0a] rounded p-2">
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-500">Target:</span>
                    <span className="text-gray-300 font-mono">{bond.particleId.substring(0, 8)}...</span>
                  </div>
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-500">Type:</span>
                    <span className={bond.type === 'covalent' ? 'text-white' : 'text-yellow-400'}>
                      {bond.type}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Order:</span>
                    <span className="text-gray-300">{bond.order}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Possible Reactions */}
        <div className="bg-[#1a1a1a] rounded border border-gray-800 p-3">
          <h4 className="text-sm text-gray-400 mb-3">Possible Reactions</h4>
          {possibleReactions.length === 0 ? (
            <div className="text-xs text-gray-600">No nearby particles</div>
          ) : (
            <div className="space-y-2">
              {possibleReactions.map((reaction, idx) => (
                <div key={idx} className="text-xs bg-[#0a0a0a] rounded p-2">
                  <div className="text-gray-300 mb-2">{reaction.description}</div>
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Barrier:</span>
                      <span className="text-orange-400">{reaction.energyBarrier.toFixed(2)} eV</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">ΔE:</span>
                      <span className={reaction.energyChange < 0 ? 'text-green-400' : 'text-red-400'}>
                        {reaction.energyChange > 0 ? '+' : ''}{reaction.energyChange.toFixed(2)} eV
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Probability:</span>
                      <span className="text-blue-400">{(reaction.probability * 100).toFixed(2)}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
