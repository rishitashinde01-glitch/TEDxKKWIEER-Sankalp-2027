import { Canvas, useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';

function FloatingFragments() {
  const group = useRef(null);
  const meshes = useRef([]);
  const fragments = useMemo(() => Array.from({ length: 10 }, (_, index) => ({
    x: ((index * 29) % 18 - 9) / 2,
    y: ((index * 17) % 14 - 7) / 2,
    z: -2 - ((index * 7) % 8) / 3,
    size: 0.08 + ((index * 13) % 14) / 100,
    phase: index * 0.73,
    speed: 0.22 + (index % 4) * 0.08,
    shape: index % 3,
  })), []);

  const sparkGeometry = useMemo(() => {
    const positions = new Float32Array(150 * 3);
    for (let index = 0; index < 150; index += 1) {
      positions[index * 3] = ((index * 47) % 100) / 5 - 10;
      positions[index * 3 + 1] = ((index * 31) % 100) / 8 - 6;
      positions[index * 3 + 2] = -1 - ((index * 19) % 100) / 12;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geometry;
  }, []);

  useFrame(({ clock, pointer }, delta) => {
    const time = clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y = Math.sin(time * 0.12) * 0.06 + pointer.x * 0.025;
      group.current.rotation.x = Math.cos(time * 0.1) * 0.025 - pointer.y * 0.02;
    }
    meshes.current.forEach((mesh, index) => {
      if (!mesh) return;
      const item = fragments[index];
      mesh.position.y = item.y + Math.sin(time * item.speed + item.phase) * 0.15;
      mesh.rotation.x += delta * item.speed * 0.32;
      mesh.rotation.y += delta * item.speed * 0.48;
    });
  });

  return (
    <>
      <group ref={group}>
        {fragments.map((fragment, index) => (
          <mesh
            key={index}
            ref={(mesh) => { meshes.current[index] = mesh; }}
            position={[fragment.x, fragment.y, fragment.z]}
            rotation={[index * 0.37, index * 0.61, index * 0.19]}
          >
            {fragment.shape === 0 && <icosahedronGeometry args={[fragment.size, 0]} />}
            {fragment.shape === 1 && <octahedronGeometry args={[fragment.size * 1.15, 0]} />}
            {fragment.shape === 2 && <tetrahedronGeometry args={[fragment.size * 1.35, 0]} />}
            <meshStandardMaterial
              color={index % 4 === 0 ? '#FF5A1F' : '#D4A64A'}
              metalness={0.94}
              roughness={0.19}
              emissive={index % 4 === 0 ? '#681D08' : '#392406'}
              emissiveIntensity={0.38}
            />
          </mesh>
        ))}
      </group>
      <points geometry={sparkGeometry}>
        <pointsMaterial color="#D4A64A" size={0.022} transparent opacity={0.66} sizeAttenuation depthWrite={false} />
      </points>
    </>
  );
}

function CameraDrift() {
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const updatePointer = (event) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = 1 - (event.clientY / window.innerHeight) * 2;
    };
    window.addEventListener('pointermove', updatePointer, { passive: true });
    return () => window.removeEventListener('pointermove', updatePointer);
  }, []);

  useFrame(({ camera, clock }, delta) => {
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.current.x * 0.22, 1.2, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, pointer.current.y * 0.12 + Math.sin(clock.elapsedTime * 0.22) * 0.05, 1.2, delta);
    camera.lookAt(0, 0, -2);
  });
  return null;
}

export default function Scene3D() {
  return (
    <div className="three-ambience" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 48 }}
        dpr={[1, 1.25]}
        gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}
        fallback={<span />}
      >
        <ambientLight intensity={0.48} />
        <pointLight position={[3, 3, 3]} color="#D4A64A" intensity={3} />
        <pointLight position={[-4, -2, 2]} color="#FF5A1F" intensity={1.4} />
        <CameraDrift />
        <FloatingFragments />
      </Canvas>
    </div>
  );
}
