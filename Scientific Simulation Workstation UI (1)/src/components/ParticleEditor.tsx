import { useState } from 'react';
import { Plus, Upload, Box, Sparkles, TestTube } from 'lucide-react';
import { Particle, Molecule } from '../types/simulation';

interface ParticleEditorProps {
  onAddParticle: (particle: Particle) => void;
  onAddMolecule: (molecule: Molecule) => void;
}

export function ParticleEditor({ onAddParticle, onAddMolecule }: ParticleEditorProps) {
  const [activeTab, setActiveTab] = useState<'particle' | 'molecule' | 'import'>('particle');
  
  // Particle form state
  const [position, setPosition] = useState({ x: 200, y: 200 });
  const [velocity, setVelocity] = useState({ x: 0, y: 0 });
  const [acceleration, setAcceleration] = useState({ x: 0, y: 0 });
  const [atomicNumber, setAtomicNumber] = useState(6);
  const [electronShells, setElectronShells] = useState('2,4');
  const [ionizationPotential, setIonizationPotential] = useState(11.26);
  const [electronAffinity, setElectronAffinity] = useState(1.26);
  const [reorganizationEnergy, setReorganizationEnergy] = useState(0.5);
  const [mass, setMass] = useState(12.01);
  const [radius, setRadius] = useState(15);

  const [jsonInput, setJsonInput] = useState('');

  const handleAddParticle = () => {
    const particle: Particle = {
      id: `p-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      position,
      velocity,
      acceleration,
      atomicNumber,
      electronShells: electronShells.split(',').map(n => parseInt(n.trim())),
      ionizationPotential,
      electronAffinity,
      reorganizationEnergy,
      mass,
      radius,
      charge: 0,
      bonds: [],
      orientation: { x: 1, y: 0 }
    };
    onAddParticle(particle);
  };

  const handleImportJSON = () => {
    try {
      const data = JSON.parse(jsonInput);
      if (Array.isArray(data)) {
        // Import multiple particles
        data.forEach(p => {
          const particle: Particle = {
            id: `p-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            ...p,
            bonds: p.bonds || [],
            orientation: p.orientation || { x: 1, y: 0 }
          };
          onAddParticle(particle);
        });
      } else if (data.particles) {
        // Import molecule
        const molecule: Molecule = {
          name: data.name || 'Imported Molecule',
          particles: data.particles.map((p: any) => ({
            id: `p-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            ...p,
            bonds: p.bonds || [],
            orientation: p.orientation || { x: 1, y: 0 }
          }))
        };
        onAddMolecule(molecule);
      } else {
        // Import single particle
        const particle: Particle = {
          id: `p-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          ...data,
          bonds: data.bonds || [],
          orientation: data.orientation || { x: 1, y: 0 }
        };
        onAddParticle(particle);
      }
      setJsonInput('');
    } catch (error) {
      alert('Invalid JSON format');
    }
  };

  const moleculeTemplates = [
    {
      name: 'H₂O (Water)',
      description: 'Water molecule with bent geometry',
      particles: [
        { atomicNumber: 8, position: { x: 300, y: 200 }, mass: 16, radius: 18, ionizationPotential: 12.62, electronAffinity: 1.46 },
        { atomicNumber: 1, position: { x: 280, y: 220 }, mass: 1, radius: 12, ionizationPotential: 13.6, electronAffinity: 0.75 },
        { atomicNumber: 1, position: { x: 320, y: 220 }, mass: 1, radius: 12, ionizationPotential: 13.6, electronAffinity: 0.75 }
      ],
      bonds: [
        { from: 0, to: 1, type: 'covalent', order: 1 },
        { from: 0, to: 2, type: 'covalent', order: 1 }
      ]
    },
    {
      name: 'CO₂ (Carbon Dioxide)',
      description: 'Linear molecule with double bonds',
      particles: [
        { atomicNumber: 6, position: { x: 300, y: 200 }, mass: 12, radius: 15, ionizationPotential: 11.26, electronAffinity: 1.26 },
        { atomicNumber: 8, position: { x: 270, y: 200 }, mass: 16, radius: 18, ionizationPotential: 12.62, electronAffinity: 1.46 },
        { atomicNumber: 8, position: { x: 330, y: 200 }, mass: 16, radius: 18, ionizationPotential: 12.62, electronAffinity: 1.46 }
      ],
      bonds: [
        { from: 0, to: 1, type: 'covalent', order: 2 },
        { from: 0, to: 2, type: 'covalent', order: 2 }
      ]
    },
    {
      name: 'CH₄ (Methane)',
      description: 'Tetrahedral carbon with 4 C-H bonds',
      particles: [
        { atomicNumber: 6, position: { x: 300, y: 200 }, mass: 12, radius: 15, ionizationPotential: 11.26, electronAffinity: 1.26 },
        { atomicNumber: 1, position: { x: 280, y: 190 }, mass: 1, radius: 12, ionizationPotential: 13.6, electronAffinity: 0.75 },
        { atomicNumber: 1, position: { x: 320, y: 190 }, mass: 1, radius: 12, ionizationPotential: 13.6, electronAffinity: 0.75 },
        { atomicNumber: 1, position: { x: 290, y: 215 }, mass: 1, radius: 12, ionizationPotential: 13.6, electronAffinity: 0.75 },
        { atomicNumber: 1, position: { x: 310, y: 215 }, mass: 1, radius: 12, ionizationPotential: 13.6, electronAffinity: 0.75 }
      ],
      bonds: [
        { from: 0, to: 1, type: 'covalent', order: 1 },
        { from: 0, to: 2, type: 'covalent', order: 1 },
        { from: 0, to: 3, type: 'covalent', order: 1 },
        { from: 0, to: 4, type: 'covalent', order: 1 }
      ]
    },
    {
      name: 'NaCl (Ionic Bond)',
      description: 'Sodium chloride ionic compound',
      particles: [
        { atomicNumber: 11, position: { x: 280, y: 200 }, mass: 23, radius: 20, ionizationPotential: 5.14, electronAffinity: 0.55 },
        { atomicNumber: 17, position: { x: 320, y: 200 }, mass: 35.5, radius: 22, ionizationPotential: 12.97, electronAffinity: 3.61 }
      ],
      bonds: [
        { from: 0, to: 1, type: 'ionic', order: 1 }
      ]
    }
  ];

  const particleExamples = [
    {
      name: 'Hydrogen (H)',
      atomicNumber: 1,
      mass: 1.008,
      radius: 12,
      ionizationPotential: 13.6,
      electronAffinity: 0.75,
      electronShells: '1'
    },
    {
      name: 'Carbon (C)',
      atomicNumber: 6,
      mass: 12.01,
      radius: 15,
      ionizationPotential: 11.26,
      electronAffinity: 1.26,
      electronShells: '2,4'
    },
    {
      name: 'Nitrogen (N)',
      atomicNumber: 7,
      mass: 14.01,
      radius: 16,
      ionizationPotential: 14.53,
      electronAffinity: -0.07,
      electronShells: '2,5'
    },
    {
      name: 'Oxygen (O)',
      atomicNumber: 8,
      mass: 16.00,
      radius: 18,
      ionizationPotential: 12.62,
      electronAffinity: 1.46,
      electronShells: '2,6'
    },
    {
      name: 'Sodium (Na)',
      atomicNumber: 11,
      mass: 22.99,
      radius: 20,
      ionizationPotential: 5.14,
      electronAffinity: 0.55,
      electronShells: '2,8,1'
    },
    {
      name: 'Chlorine (Cl)',
      atomicNumber: 17,
      mass: 35.45,
      radius: 22,
      ionizationPotential: 12.97,
      electronAffinity: 3.61,
      electronShells: '2,8,7'
    }
  ];

  const handleAddTemplate = (template: any) => {
    const particleIds: string[] = [];
    const particles = template.particles.map((p: any, index: number) => {
      const id = `p-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      particleIds[index] = id;
      return {
        id,
        position: p.position,
        velocity: { x: 0, y: 0 },
        acceleration: { x: 0, y: 0 },
        atomicNumber: p.atomicNumber,
        electronShells: p.electronShells ? p.electronShells.split(',').map((n: string) => parseInt(n.trim())) : [],
        ionizationPotential: p.ionizationPotential || 10,
        electronAffinity: p.electronAffinity || 1,
        reorganizationEnergy: 0.5,
        mass: p.mass,
        radius: p.radius,
        charge: 0,
        bonds: [],
        orientation: { x: 1, y: 0 }
      };
    });

    // Add bonds
    if (template.bonds) {
      template.bonds.forEach((bond: any) => {
        particles[bond.from].bonds.push({
          particleId: particleIds[bond.to],
          type: bond.type,
          order: bond.order,
          energy: bond.type === 'covalent' ? 400 : 200
        });
        particles[bond.to].bonds.push({
          particleId: particleIds[bond.from],
          type: bond.type,
          order: bond.order,
          energy: bond.type === 'covalent' ? 400 : 200
        });
      });
    }

    const molecule: Molecule = {
      name: template.name,
      particles
    };
    onAddMolecule(molecule);
  };

  const handleLoadExample = (example: any) => {
    setAtomicNumber(example.atomicNumber);
    setMass(example.mass);
    setRadius(example.radius);
    setIonizationPotential(example.ionizationPotential);
    setElectronAffinity(example.electronAffinity);
    setElectronShells(example.electronShells);
    setReorganizationEnergy(0.5);
    setPosition({ x: 300, y: 250 });
    setVelocity({ x: 0, y: 0 });
    setAcceleration({ x: 0, y: 0 });
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Tabs */}
      <div className="flex border-b border-gray-800">
        <button
          onClick={() => setActiveTab('particle')}
          className={`flex-1 px-4 py-3 text-sm transition-colors ${
            activeTab === 'particle' 
              ? 'bg-[#1a1a1a] text-blue-400 border-b-2 border-blue-400' 
              : 'text-gray-400 hover:text-gray-200'
          }`}
        >
          Particle Editor
        </button>
        <button
          onClick={() => setActiveTab('molecule')}
          className={`flex-1 px-4 py-3 text-sm transition-colors ${
            activeTab === 'molecule' 
              ? 'bg-[#1a1a1a] text-blue-400 border-b-2 border-blue-400' 
              : 'text-gray-400 hover:text-gray-200'
          }`}
        >
          Molecules
        </button>
        <button
          onClick={() => setActiveTab('import')}
          className={`flex-1 px-4 py-3 text-sm transition-colors ${
            activeTab === 'import' 
              ? 'bg-[#1a1a1a] text-blue-400 border-b-2 border-blue-400' 
              : 'text-gray-400 hover:text-gray-200'
          }`}
        >
          Import
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'particle' && (
          <div className="space-y-4">
            {/* Quick Examples Section */}
            <div className="bg-[#1a1a1a] border border-gray-700 rounded p-3">
              <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                <Sparkles size={14} />
                Quick Examples
              </div>
              <div className="grid grid-cols-2 gap-2">
                {particleExamples.map((example, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleLoadExample(example)}
                    className="bg-[#0a0a0a] hover:bg-[#222222] border border-gray-800 rounded px-2 py-1.5 text-xs text-left transition-colors"
                  >
                    <div className="text-gray-200">{example.name}</div>
                    <div className="text-gray-600 text-[10px]">Z={example.atomicNumber}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-gray-400 mb-1">Position X (px)</label>
                <input
                  type="number"
                  value={position.x}
                  onChange={(e) => setPosition({ ...position, x: parseFloat(e.target.value) })}
                  className="w-full bg-[#1a1a1a] border border-gray-700 rounded px-2 py-1 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Position Y (px)</label>
                <input
                  type="number"
                  value={position.y}
                  onChange={(e) => setPosition({ ...position, y: parseFloat(e.target.value) })}
                  className="w-full bg-[#1a1a1a] border border-gray-700 rounded px-2 py-1 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-gray-400 mb-1">Velocity X (pm/fs)</label>
                <input
                  type="number"
                  step="0.1"
                  value={velocity.x}
                  onChange={(e) => setVelocity({ ...velocity, x: parseFloat(e.target.value) })}
                  className="w-full bg-[#1a1a1a] border border-gray-700 rounded px-2 py-1 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Velocity Y (pm/fs)</label>
                <input
                  type="number"
                  step="0.1"
                  value={velocity.y}
                  onChange={(e) => setVelocity({ ...velocity, y: parseFloat(e.target.value) })}
                  className="w-full bg-[#1a1a1a] border border-gray-700 rounded px-2 py-1 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-gray-400 mb-1">Acceleration X</label>
                <input
                  type="number"
                  step="0.01"
                  value={acceleration.x}
                  onChange={(e) => setAcceleration({ ...acceleration, x: parseFloat(e.target.value) })}
                  className="w-full bg-[#1a1a1a] border border-gray-700 rounded px-2 py-1 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Acceleration Y</label>
                <input
                  type="number"
                  step="0.01"
                  value={acceleration.y}
                  onChange={(e) => setAcceleration({ ...acceleration, y: parseFloat(e.target.value) })}
                  className="w-full bg-[#1a1a1a] border border-gray-700 rounded px-2 py-1 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1">Atomic Number (Z)</label>
              <input
                type="number"
                value={atomicNumber}
                onChange={(e) => setAtomicNumber(parseInt(e.target.value))}
                className="w-full bg-[#1a1a1a] border border-gray-700 rounded px-2 py-1 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1">Electron Shells (comma-separated)</label>
              <input
                type="text"
                value={electronShells}
                onChange={(e) => setElectronShells(e.target.value)}
                placeholder="2,4"
                className="w-full bg-[#1a1a1a] border border-gray-700 rounded px-2 py-1 text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-gray-400 mb-1">IP (eV)</label>
                <input
                  type="number"
                  step="0.01"
                  value={ionizationPotential}
                  onChange={(e) => setIonizationPotential(parseFloat(e.target.value))}
                  className="w-full bg-[#1a1a1a] border border-gray-700 rounded px-2 py-1 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">EA (eV)</label>
                <input
                  type="number"
                  step="0.01"
                  value={electronAffinity}
                  onChange={(e) => setElectronAffinity(parseFloat(e.target.value))}
                  className="w-full bg-[#1a1a1a] border border-gray-700 rounded px-2 py-1 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1">Reorganization Energy λ (eV)</label>
              <input
                type="number"
                step="0.01"
                value={reorganizationEnergy}
                onChange={(e) => setReorganizationEnergy(parseFloat(e.target.value))}
                className="w-full bg-[#1a1a1a] border border-gray-700 rounded px-2 py-1 text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-gray-400 mb-1">Mass (amu)</label>
                <input
                  type="number"
                  step="0.01"
                  value={mass}
                  onChange={(e) => setMass(parseFloat(e.target.value))}
                  className="w-full bg-[#1a1a1a] border border-gray-700 rounded px-2 py-1 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Radius (px)</label>
                <input
                  type="number"
                  value={radius}
                  onChange={(e) => setRadius(parseInt(e.target.value))}
                  className="w-full bg-[#1a1a1a] border border-gray-700 rounded px-2 py-1 text-sm"
                />
              </div>
            </div>

            <button
              onClick={handleAddParticle}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded flex items-center justify-center gap-2 transition-colors"
            >
              <Plus size={16} />
              Add Particle to Canvas
            </button>
          </div>
        )}

        {activeTab === 'molecule' && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
              <TestTube size={14} />
              Molecule Templates
            </div>
            {moleculeTemplates.map((template, idx) => (
              <button
                key={idx}
                onClick={() => handleAddTemplate(template)}
                className="w-full bg-[#1a1a1a] hover:bg-[#222222] border border-gray-700 rounded p-3 text-left transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-gray-200">{template.name}</div>
                    <div className="text-xs text-gray-500 mt-1">
                      {template.description}
                    </div>
                    <div className="text-xs text-gray-600 mt-1">
                      {template.particles.length} atoms • {template.bonds?.length || 0} bonds
                    </div>
                  </div>
                  <Box size={20} className="text-gray-500" />
                </div>
              </button>
            ))}
          </div>
        )}

        {activeTab === 'import' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-2">
                Paste JSON (Particle, Array of Particles, or Molecule)
              </label>
              <textarea
                value={jsonInput}
                onChange={(e) => setJsonInput(e.target.value)}
                placeholder={`{\n  "atomicNumber": 6,\n  "position": {"x": 300, "y": 200},\n  "velocity": {"x": 0, "y": 0},\n  "mass": 12.01,\n  "radius": 15\n}`}
                className="w-full bg-[#1a1a1a] border border-gray-700 rounded px-3 py-2 text-sm font-mono h-64"
              />
            </div>
            <button
              onClick={handleImportJSON}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded flex items-center justify-center gap-2 transition-colors"
            >
              <Upload size={16} />
              Import from JSON
            </button>
          </div>
        )}
      </div>
    </div>
  );
}