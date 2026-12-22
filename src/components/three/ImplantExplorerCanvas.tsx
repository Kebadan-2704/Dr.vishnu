'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { ImplantPartId } from '@/components/medical/ImplantDiagramSvg';

interface ImplantSceneProps {
  readonly selectedPart: ImplantPartId;
  readonly onSelectPart: (part: ImplantPartId) => void;
  readonly exploded: boolean;
  readonly onContextLost: () => void;
}

function setPointerCursor(active: boolean) {
  if (typeof document !== 'undefined') {
    document.body.style.cursor = active ? 'pointer' : 'auto';
  }
}

function ImplantAssembly({
  selectedPart,
  onSelectPart,
  exploded,
  onContextLost,
}: ImplantSceneProps) {
  const crownRef = useRef<THREE.Group | null>(null);
  const abutmentRef = useRef<THREE.Group | null>(null);
  const fixtureRef = useRef<THREE.Group | null>(null);
  const { gl } = useThree();

  const crownGeom = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.01, -0.32),
      new THREE.Vector2(0.36, -0.29),
      new THREE.Vector2(0.54, -0.04),
      new THREE.Vector2(0.58, 0.24),
      new THREE.Vector2(0.49, 0.42),
      new THREE.Vector2(0.26, 0.45),
      new THREE.Vector2(0.01, 0.37),
    ];
    return new THREE.LatheGeometry(pts, 40);
  }, []);

  const abutmentGeom = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.01, -0.2),
      new THREE.Vector2(0.2, -0.18),
      new THREE.Vector2(0.26, 0.0),
      new THREE.Vector2(0.22, 0.24),
      new THREE.Vector2(0.01, 0.26),
    ];
    return new THREE.LatheGeometry(pts, 32);
  }, []);

  const fixtureGeom = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.01, -0.7),
      new THREE.Vector2(0.13, -0.64),
      new THREE.Vector2(0.2, -0.18),
      new THREE.Vector2(0.24, 0.42),
      new THREE.Vector2(0.26, 0.5),
      new THREE.Vector2(0.01, 0.5),
    ];
    return new THREE.LatheGeometry(pts, 32);
  }, []);

  useEffect(() => {
    const canvas = gl.domElement;
    const handleLost = (e: Event) => {
      e.preventDefault();
      onContextLost();
    };
    canvas.addEventListener('webglcontextlost', handleLost, false);
    return () => {
      setPointerCursor(false);
      canvas.removeEventListener('webglcontextlost', handleLost, false);
    };
  }, [gl, onContextLost]);

  useEffect(() => {
    return () => {
      crownGeom.dispose();
      abutmentGeom.dispose();
      fixtureGeom.dispose();
    };
  }, [crownGeom, abutmentGeom, fixtureGeom]);

  useFrame((_, delta) => {
    const speed = Math.min(1, delta * 7);
    const crownTarget = exploded ? 0.94 : 0.6;
    const abutmentTarget = exploded ? 0.14 : 0.14;
    const fixtureTarget = exploded ? -0.64 : -0.34;

    if (crownRef.current) {
      crownRef.current.position.y = THREE.MathUtils.lerp(
        crownRef.current.position.y,
        crownTarget,
        speed
      );
    }
    if (abutmentRef.current) {
      abutmentRef.current.position.y = THREE.MathUtils.lerp(
        abutmentRef.current.position.y,
        abutmentTarget,
        speed
      );
    }
    if (fixtureRef.current) {
      fixtureRef.current.position.y = THREE.MathUtils.lerp(
        fixtureRef.current.position.y,
        fixtureTarget,
        speed
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 5, 5]} intensity={1.35} />
      <directionalLight position={[-4, -2, -3]} intensity={0.48} color="#C9D8D3" />

      {/* Crown */}
      <group
        ref={crownRef}
        position={[0, exploded ? 0.94 : 0.6, 0]}
        onPointerOver={() => setPointerCursor(true)}
        onPointerOut={() => setPointerCursor(false)}
        onClick={(e) => {
          e.stopPropagation();
          onSelectPart('crown');
        }}
      >
        <mesh geometry={crownGeom}>
          <meshPhysicalMaterial
            color={selectedPart === 'crown' ? '#FFFFFF' : '#F3EFE4'}
            roughness={0.22}
            clearcoat={0.35}
            emissive={selectedPart === 'crown' ? '#B49A70' : '#000000'}
            emissiveIntensity={selectedPart === 'crown' ? 0.18 : 0}
          />
        </mesh>
      </group>

      {/* Abutment */}
      <group
        ref={abutmentRef}
        position={[0, 0.14, 0]}
        onPointerOver={() => setPointerCursor(true)}
        onPointerOut={() => setPointerCursor(false)}
        onClick={(e) => {
          e.stopPropagation();
          onSelectPart('abutment');
        }}
      >
        <mesh geometry={abutmentGeom}>
          <meshStandardMaterial
            color={selectedPart === 'abutment' ? '#E4CC9D' : '#B49A70'}
            metalness={0.65}
            roughness={0.28}
            emissive={selectedPart === 'abutment' ? '#B49A70' : '#000000'}
            emissiveIntensity={selectedPart === 'abutment' ? 0.2 : 0}
          />
        </mesh>
      </group>

      {/* Fixture + Screw Threads */}
      <group
        ref={fixtureRef}
        position={[0, exploded ? -0.64 : -0.34, 0]}
        onPointerOver={() => setPointerCursor(true)}
        onPointerOut={() => setPointerCursor(false)}
        onClick={(e) => {
          e.stopPropagation();
          onSelectPart('fixture');
        }}
      >
        <mesh geometry={fixtureGeom}>
          <meshStandardMaterial
            color={selectedPart === 'fixture' ? '#D6E4E0' : '#8FA39E'}
            metalness={0.7}
            roughness={0.32}
            emissive={selectedPart === 'fixture' ? '#B49A70' : '#000000'}
            emissiveIntensity={selectedPart === 'fixture' ? 0.16 : 0}
          />
        </mesh>
        {[-0.44, -0.3, -0.16, -0.02, 0.12, 0.26].map((yPos, i) => (
          <mesh key={i} position={[0, yPos, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.195 + i * 0.01, 0.022, 10, 28]} />
            <meshStandardMaterial
              color={selectedPart === 'fixture' ? '#ECF2F0' : '#A9BBB6'}
              metalness={0.72}
              roughness={0.28}
            />
          </mesh>
        ))}
      </group>

      <OrbitControls
        enablePan={false}
        minDistance={3.8}
        maxDistance={7.0}
        minPolarAngle={0.45}
        maxPolarAngle={Math.PI - 0.45}
        enableDamping
        dampingFactor={0.08}
      />
    </>
  );
}

export function ImplantExplorerCanvas(props: ImplantSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0.3, 0.12, 5.4], fov: 38 }}
      gl={{ antialias: true, powerPreference: 'default' }}
      className="h-full w-full"
    >
      <color attach="background" args={['#102523']} />
      <ImplantAssembly {...props} />
    </Canvas>
  );
}
