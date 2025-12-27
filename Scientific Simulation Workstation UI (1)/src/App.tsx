import { useState, useRef } from 'react';
import { SimulationControls } from './components/SimulationControls';
import { SimulationCanvas } from './components/SimulationCanvas';
import { ParticleEditor } from './components/ParticleEditor';
import { Inspector } from './components/Inspector';
import { BottomPanel } from './components/BottomPanel';
import { Particle, Molecule, ReactionLog, SimulationState } from './types/simulation';

export default function App() {
  const [simulationState, setSimulationState] = useState<SimulationState>('paused');
  const [speed, setSpeed] = useState(1);
  const [showVelocity, setShowVelocity] = useState(true);
  const [showEnergy, setShowEnergy] = useState(true);
  const [showBonds, setShowBonds] = useState(true);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [selectedParticle, setSelectedParticle] = useState<string | null>(null);
  const [reactionLog, setReactionLog] = useState<ReactionLog[]>([]);
  const [time, setTime] = useState(0);
  const [leftPanelWidth, setLeftPanelWidth] = useState(320);
  const [rightPanelWidth, setRightPanelWidth] = useState(320);
  const [bottomPanelHeight, setBottomPanelHeight] = useState(200);

  const handleAddParticle = (particle: Particle) => {
    setParticles(prev => [...prev, particle]);
  };

  const handleAddMolecule = (molecule: Molecule) => {
    setParticles(prev => [...prev, ...molecule.particles]);
  };

  const handleReset = () => {
    setParticles([]);
    setSelectedParticle(null);
    setReactionLog([]);
    setTime(0);
    setSimulationState('paused');
  };

  const handleLoadDemo = () => {
    // Create demo particles and molecules
    const demoParticles: Particle[] = [];
    const particleIds: string[] = [];

    // Water molecule (H2O)
    const waterIds: string[] = [];
    const waterO: Particle = {
      id: `p-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      position: { x: 150, y: 150 },
      velocity: { x: 0.5, y: 0.3 },
      acceleration: { x: 0, y: 0 },
      atomicNumber: 8,
      electronShells: [2, 6],
      ionizationPotential: 12.62,
      electronAffinity: 1.46,
      reorganizationEnergy: 0.5,
      mass: 16,
      radius: 18,
      charge: 0,
      bonds: [],
      orientation: { x: 1, y: 0 }
    };
    waterIds.push(waterO.id);
    demoParticles.push(waterO);

    const waterH1: Particle = {
      id: `p-${Date.now() + 1}-${Math.random().toString(36).substr(2, 9)}`,
      position: { x: 130, y: 170 },
      velocity: { x: 0.5, y: 0.3 },
      acceleration: { x: 0, y: 0 },
      atomicNumber: 1,
      electronShells: [1],
      ionizationPotential: 13.6,
      electronAffinity: 0.75,
      reorganizationEnergy: 0.5,
      mass: 1,
      radius: 12,
      charge: 0,
      bonds: [],
      orientation: { x: 1, y: 0 }
    };
    waterIds.push(waterH1.id);
    demoParticles.push(waterH1);

    const waterH2: Particle = {
      id: `p-${Date.now() + 2}-${Math.random().toString(36).substr(2, 9)}`,
      position: { x: 170, y: 170 },
      velocity: { x: 0.5, y: 0.3 },
      acceleration: { x: 0, y: 0 },
      atomicNumber: 1,
      electronShells: [1],
      ionizationPotential: 13.6,
      electronAffinity: 0.75,
      reorganizationEnergy: 0.5,
      mass: 1,
      radius: 12,
      charge: 0,
      bonds: [],
      orientation: { x: 1, y: 0 }
    };
    waterIds.push(waterH2.id);
    demoParticles.push(waterH2);

    // Add bonds for water
    waterO.bonds = [
      { particleId: waterH1.id, type: 'covalent', order: 1, energy: 460 },
      { particleId: waterH2.id, type: 'covalent', order: 1, energy: 460 }
    ];
    waterH1.bonds = [{ particleId: waterO.id, type: 'covalent', order: 1, energy: 460 }];
    waterH2.bonds = [{ particleId: waterO.id, type: 'covalent', order: 1, energy: 460 }];

    // CO2 molecule
    const co2C: Particle = {
      id: `p-${Date.now() + 3}-${Math.random().toString(36).substr(2, 9)}`,
      position: { x: 400, y: 200 },
      velocity: { x: -0.3, y: 0.4 },
      acceleration: { x: 0, y: 0 },
      atomicNumber: 6,
      electronShells: [2, 4],
      ionizationPotential: 11.26,
      electronAffinity: 1.26,
      reorganizationEnergy: 0.5,
      mass: 12,
      radius: 15,
      charge: 0,
      bonds: [],
      orientation: { x: 1, y: 0 }
    };
    demoParticles.push(co2C);

    const co2O1: Particle = {
      id: `p-${Date.now() + 4}-${Math.random().toString(36).substr(2, 9)}`,
      position: { x: 370, y: 200 },
      velocity: { x: -0.3, y: 0.4 },
      acceleration: { x: 0, y: 0 },
      atomicNumber: 8,
      electronShells: [2, 6],
      ionizationPotential: 12.62,
      electronAffinity: 1.46,
      reorganizationEnergy: 0.5,
      mass: 16,
      radius: 18,
      charge: 0,
      bonds: [],
      orientation: { x: 1, y: 0 }
    };
    demoParticles.push(co2O1);

    const co2O2: Particle = {
      id: `p-${Date.now() + 5}-${Math.random().toString(36).substr(2, 9)}`,
      position: { x: 430, y: 200 },
      velocity: { x: -0.3, y: 0.4 },
      acceleration: { x: 0, y: 0 },
      atomicNumber: 8,
      electronShells: [2, 6],
      ionizationPotential: 12.62,
      electronAffinity: 1.46,
      reorganizationEnergy: 0.5,
      mass: 16,
      radius: 18,
      charge: 0,
      bonds: [],
      orientation: { x: 1, y: 0 }
    };
    demoParticles.push(co2O2);

    // Add bonds for CO2
    co2C.bonds = [
      { particleId: co2O1.id, type: 'covalent', order: 2, energy: 799 },
      { particleId: co2O2.id, type: 'covalent', order: 2, energy: 799 }
    ];
    co2O1.bonds = [{ particleId: co2C.id, type: 'covalent', order: 2, energy: 799 }];
    co2O2.bonds = [{ particleId: co2C.id, type: 'covalent', order: 2, energy: 799 }];

    // Ionic pair (Na+ and Cl-)
    const na: Particle = {
      id: `p-${Date.now() + 6}-${Math.random().toString(36).substr(2, 9)}`,
      position: { x: 250, y: 350 },
      velocity: { x: 0.2, y: -0.5 },
      acceleration: { x: 0, y: 0 },
      atomicNumber: 11,
      electronShells: [2, 8, 1],
      ionizationPotential: 5.14,
      electronAffinity: 0.55,
      reorganizationEnergy: 0.3,
      mass: 23,
      radius: 20,
      charge: 0,
      bonds: [],
      orientation: { x: 1, y: 0 }
    };
    demoParticles.push(na);

    const cl: Particle = {
      id: `p-${Date.now() + 7}-${Math.random().toString(36).substr(2, 9)}`,
      position: { x: 290, y: 350 },
      velocity: { x: 0.2, y: -0.5 },
      acceleration: { x: 0, y: 0 },
      atomicNumber: 17,
      electronShells: [2, 8, 7],
      ionizationPotential: 12.97,
      electronAffinity: 3.61,
      reorganizationEnergy: 0.4,
      mass: 35.5,
      radius: 22,
      charge: 0,
      bonds: [],
      orientation: { x: 1, y: 0 }
    };
    demoParticles.push(cl);

    // Add ionic bond
    na.bonds = [{ particleId: cl.id, type: 'ionic', order: 1, energy: 411 }];
    cl.bonds = [{ particleId: na.id, type: 'ionic', order: 1, energy: 411 }];

    // Individual free particles
    const freeN: Particle = {
      id: `p-${Date.now() + 8}-${Math.random().toString(36).substr(2, 9)}`,
      position: { x: 600, y: 250 },
      velocity: { x: -0.6, y: 0.2 },
      acceleration: { x: 0, y: 0 },
      atomicNumber: 7,
      electronShells: [2, 5],
      ionizationPotential: 14.53,
      electronAffinity: -0.07,
      reorganizationEnergy: 0.5,
      mass: 14,
      radius: 16,
      charge: 0,
      bonds: [],
      orientation: { x: 0.8, y: 0.6 }
    };
    demoParticles.push(freeN);

    const freeO: Particle = {
      id: `p-${Date.now() + 9}-${Math.random().toString(36).substr(2, 9)}`,
      position: { x: 500, y: 400 },
      velocity: { x: 0.4, y: -0.3 },
      acceleration: { x: 0, y: 0 },
      atomicNumber: 8,
      electronShells: [2, 6],
      ionizationPotential: 12.62,
      electronAffinity: 1.46,
      reorganizationEnergy: 0.5,
      mass: 16,
      radius: 18,
      charge: 0,
      bonds: [],
      orientation: { x: -0.6, y: 0.8 }
    };
    demoParticles.push(freeO);

    setParticles(demoParticles);
    setSelectedParticle(waterO.id);
    setSimulationState('paused');
  };

  const handleSelectParticle = (id: string | null) => {
    setSelectedParticle(id);
  };

  const selectedParticleData = particles.find(p => p.id === selectedParticle);

  return (
    <div className="h-screen w-screen bg-[#0a0a0a] text-gray-100 flex flex-col overflow-hidden">
      <SimulationControls
        simulationState={simulationState}
        setSimulationState={setSimulationState}
        speed={speed}
        setSpeed={setSpeed}
        showVelocity={showVelocity}
        setShowVelocity={setShowVelocity}
        showEnergy={showEnergy}
        setShowEnergy={setShowEnergy}
        showBonds={showBonds}
        setShowBonds={setShowBonds}
        onReset={handleReset}
        onLoadDemo={handleLoadDemo}
        time={time}
      />

      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel */}
        <div 
          className="bg-[#111111] border-r border-gray-800 flex flex-col overflow-hidden"
          style={{ width: leftPanelWidth }}
        >
          <ParticleEditor 
            onAddParticle={handleAddParticle}
            onAddMolecule={handleAddMolecule}
          />
          {/* Resize Handle */}
          <div
            className="absolute top-[60px] bottom-[200px] w-1 bg-transparent hover:bg-blue-500 cursor-col-resize"
            style={{ left: leftPanelWidth }}
            onMouseDown={(e) => {
              const startX = e.clientX;
              const startWidth = leftPanelWidth;
              const handleMouseMove = (e: MouseEvent) => {
                const delta = e.clientX - startX;
                setLeftPanelWidth(Math.max(280, Math.min(500, startWidth + delta)));
              };
              const handleMouseUp = () => {
                document.removeEventListener('mousemove', handleMouseMove);
                document.removeEventListener('mouseup', handleMouseUp);
              };
              document.addEventListener('mousemove', handleMouseMove);
              document.addEventListener('mouseup', handleMouseUp);
            }}
          />
        </div>

        {/* Central Canvas */}
        <div className="flex-1 bg-[#0a0a0a] relative">
          <SimulationCanvas
            particles={particles}
            setParticles={setParticles}
            simulationState={simulationState}
            speed={speed}
            showVelocity={showVelocity}
            showEnergy={showEnergy}
            showBonds={showBonds}
            selectedParticle={selectedParticle}
            onSelectParticle={handleSelectParticle}
            setReactionLog={setReactionLog}
            time={time}
            setTime={setTime}
          />
        </div>

        {/* Right Panel */}
        <div 
          className="bg-[#111111] border-l border-gray-800 flex flex-col overflow-hidden"
          style={{ width: rightPanelWidth }}
        >
          <Inspector 
            selectedParticle={selectedParticleData}
            particles={particles}
          />
          {/* Resize Handle */}
          <div
            className="absolute top-[60px] bottom-[200px] w-1 bg-transparent hover:bg-blue-500 cursor-col-resize"
            style={{ right: rightPanelWidth }}
            onMouseDown={(e) => {
              const startX = e.clientX;
              const startWidth = rightPanelWidth;
              const handleMouseMove = (e: MouseEvent) => {
                const delta = startX - e.clientX;
                setRightPanelWidth(Math.max(280, Math.min(500, startWidth + delta)));
              };
              const handleMouseUp = () => {
                document.removeEventListener('mousemove', handleMouseMove);
                document.removeEventListener('mouseup', handleMouseUp);
              };
              document.addEventListener('mousemove', handleMouseMove);
              document.addEventListener('mouseup', handleMouseUp);
            }}
          />
        </div>
      </div>

      {/* Bottom Panel */}
      <div 
        className="bg-[#111111] border-t border-gray-800"
        style={{ height: bottomPanelHeight }}
      >
        <BottomPanel 
          reactionLog={reactionLog}
          particles={particles}
          time={time}
        />
        {/* Resize Handle */}
        <div
          className="absolute left-0 right-0 h-1 bg-transparent hover:bg-blue-500 cursor-row-resize"
          style={{ bottom: bottomPanelHeight }}
          onMouseDown={(e) => {
            const startY = e.clientY;
            const startHeight = bottomPanelHeight;
            const handleMouseMove = (e: MouseEvent) => {
              const delta = startY - e.clientY;
              setBottomPanelHeight(Math.max(150, Math.min(400, startHeight + delta)));
            };
            const handleMouseUp = () => {
              document.removeEventListener('mousemove', handleMouseMove);
              document.removeEventListener('mouseup', handleMouseUp);
            };
            document.addEventListener('mousemove', handleMouseMove);
            document.addEventListener('mouseup', handleMouseUp);
          }}
        />
      </div>
    </div>
  );
}