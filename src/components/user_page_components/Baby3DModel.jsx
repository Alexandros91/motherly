import { Canvas } from '@react-three/fiber';
import { useGLTF, OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei';
import { Suspense } from 'react';

function BabyModel() {
  const { scene } = useGLTF('/assets/baby3d.glb');
  
  return (
    <primitive 
      object={scene} 
      scale={1.5} 
      position={[0, -0.5, 0]}
    />
  );
}

function Baby3DModel() {
  return (
    <div className="w-full h-64 sm:h-72 md:h-80 relative">
      <Canvas
        shadows
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <PerspectiveCamera makeDefault position={[0, 0, 5]} />
        
        <ambientLight intensity={1.2} />
        <hemisphereLight 
          skyColor="#ffffff" 
          groundColor="#f0f0f0" 
          intensity={0.8} 
        />
        <directionalLight 
          position={[5, 5, 5]} 
          intensity={1.5}
        />
        <directionalLight 
          position={[-5, 5, 5]} 
          intensity={1.2}
        />
        <pointLight position={[0, 5, 0]} intensity={0.8} />
        <pointLight position={[0, -5, 0]} intensity={0.5} />
        
        <Environment preset="sunset" />
        
        <Suspense fallback={null}>
          <BabyModel />
          <OrbitControls 
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={1.5}
            minPolarAngle={Math.PI / 3}
            maxPolarAngle={Math.PI / 2}
            maxDistance={7}
            minDistance={3}
          />
        </Suspense>
      </Canvas>
      
      <div 
        className="absolute bottom-2 left-1/2 transform -translate-x-1/2 text-xs opacity-70"
        style={{ color: '#7B8AAA' }}
      >
        <span className="hidden sm:inline">Σύρε για να περιστρέψεις</span>
        <span className="sm:hidden">Αγγίξε για να περιστρέψεις</span>
      </div>
    </div>
  );
}

export default Baby3DModel;