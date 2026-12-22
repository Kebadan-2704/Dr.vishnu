'use client';

import React, { type ComponentRef, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { ToothLayerId } from '@/components/medical/ToothCrossSectionSvg';

interface ToothSceneProps {
  readonly selectedLayer: ToothLayerId;
  readonly onSelectLayer: (layer: ToothLayerId) => void;
  readonly crossSection: boolean;
  readonly rotationDelta: number;
  readonly resetSignal: number;
  readonly onContextLost: () => void;
}

function buildCrownGeometry(scaleXZ = 1, scaleY = 1): THREE.LatheGeometry {
  const points: THREE.Vector2[] = [
    new THREE.Vector2(0.01, -0.08 * scaleY),
    new THREE.Vector2(0.66 * scaleXZ, -0.02 * scaleY),
    new THREE.Vector2(0.84 * scaleXZ, 0.24 * scaleY),
    new THREE.Vector2(0.9 * scaleXZ, 0.54 * scaleY),
    new THREE.Vector2(0.84 * scaleXZ, 0.84 * scaleY),
    new THREE.Vector2(0.68 * scaleXZ, 1.02 * scaleY),
    new THREE.Vector2(0.46 * scaleXZ, 1.08 * scaleY),
    new THREE.Vector2(0.24 * scaleXZ, 0.98 * scaleY),
    new THREE.Vector2(0.01, 0.95 * scaleY),
  ];
  const geom = new THREE.LatheGeometry(points, 48);

  const pos = geom.attributes.position;
  if (pos) {
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      if (y > 0.6 * scaleY) {
        const radial = Math.hypot(x, z);
        const angle = Math.atan2(z, x);
        const cuspLift =
          0.08 * Math.cos(angle * 4 + Math.PI / 4) * Math.min(1, radial * 1.15);
        pos.setY(i, y + cuspLift);
      }
    }
    geom.computeVertexNormals();
  }
  return geom;
}

function buildTaperedRootGeometry(tiltX: number): THREE.LatheGeometry {
  // Closed-tip tapered anatomical root profile
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.005, -1.55),
    new THREE.Vector2(0.06, -1.46),
    new THREE.Vector2(0.14, -1.1),
    new THREE.Vector2(0.21, -0.6),
    new THREE.Vector2(0.28, -0.15),
    new THREE.Vector2(0.32, 0.1),
    new THREE.Vector2(0.01, 0.12),
  ];
  const geom = new THREE.LatheGeometry(pts, 28);
  const pos = geom.attributes.position;
  if (pos) {
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const t = Math.max(0, Math.min(1, -y / 1.55));
      const offset = tiltX * (0.24 + 0.28 * Math.sin(t * Math.PI * 0.68));
      pos.setX(i, x + offset);
    }
    geom.computeVertexNormals();
  }
  return geom;
}

function buildCanalGeometry(tiltX: number): THREE.TubeGeometry {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(tiltX * 0.2, 0.22, 0),
    new THREE.Vector3(tiltX * 0.34, -0.45, 0.02),
    new THREE.Vector3(tiltX * 0.45, -1.0, -0.01),
    new THREE.Vector3(tiltX * 0.44, -1.42, -0.02),
  ]);
  return new THREE.TubeGeometry(curve, 22, 0.058, 14, false);
}

function setPointerCursor(active: boolean) {
  if (typeof document !== 'undefined') {
    document.body.style.cursor = active ? 'pointer' : 'auto';
  }
}

function MolarAnatomyAssembly({
  selectedLayer,
  onSelectLayer,
  crossSection,
  rotationDelta,
  resetSignal,
  onContextLost,
}: ToothSceneProps) {
  const controlsRef = useRef<ComponentRef<typeof OrbitControls> | null>(null);
  const groupRef = useRef<THREE.Group | null>(null);
  const { gl } = useThree();

  const clipPlane = useMemo(
    () => new THREE.Plane(new THREE.Vector3(0, 0, -1), 0.02),
    []
  );
  const dentinClipPlane = useMemo(
    () => new THREE.Plane(new THREE.Vector3(0, 0, -1), 0.14),
    []
  );

  const geometries = useMemo(() => {
    const enamel = buildCrownGeometry(1.0, 1.0);
    const dentinCrown = buildCrownGeometry(0.79, 0.86);
    const rootTrunk = new THREE.CylinderGeometry(0.64, 0.56, 0.34, 36);
    const pulpChamber = buildCrownGeometry(0.34, 0.4);
    const rootLeft = buildTaperedRootGeometry(-1);
    const rootRight = buildTaperedRootGeometry(1);
    const canalLeft = buildCanalGeometry(-1);
    const canalRight = buildCanalGeometry(1);
    return {
      enamel,
      dentinCrown,
      rootTrunk,
      pulpChamber,
      rootLeft,
      rootRight,
      canalLeft,
      canalRight,
    };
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
      Object.values(geometries).forEach((geom) => geom.dispose());
    };
  }, [geometries]);

  useEffect(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y = rotationDelta;
    }
  }, [rotationDelta]);

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  }, [resetSignal]);

  const activeClipping = crossSection ? [clipPlane] : [];

  return (
    <>
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 6, 5]} intensity={1.35} color="#FFFFFF" />
      <directionalLight position={[-4, -2, -4]} intensity={0.5} color="#C9D8D3" />

      <group ref={groupRef} position={[0, 0.22, 0]}>
        {/* Enamel Shell */}
        <mesh
          geometry={geometries.enamel}
          onPointerOver={() => setPointerCursor(true)}
          onPointerOut={() => setPointerCursor(false)}
          onClick={(e) => {
            e.stopPropagation();
            onSelectLayer('enamel');
          }}
        >
          <meshPhysicalMaterial
            color={selectedLayer === 'enamel' ? '#FFFFFF' : '#F3EFE4'}
            roughness={0.22}
            metalness={0.02}
            clearcoat={0.35}
            side={THREE.DoubleSide}
            clippingPlanes={activeClipping}
            emissive={selectedLayer === 'enamel' ? '#B49A70' : '#000000'}
            emissiveIntensity={selectedLayer === 'enamel' ? 0.16 : 0}
          />
        </mesh>

        {/* Dentin Body */}
        <mesh
          geometry={geometries.dentinCrown}
          position={[0, 0.02, 0]}
          onPointerOver={() => setPointerCursor(true)}
          onPointerOut={() => setPointerCursor(false)}
          onClick={(e) => {
            e.stopPropagation();
            onSelectLayer('dentin');
          }}
        >
          <meshStandardMaterial
            color={selectedLayer === 'dentin' ? '#EAD8AB' : '#D9C89E'}
            roughness={0.44}
            side={THREE.DoubleSide}
            clippingPlanes={crossSection ? [dentinClipPlane] : []}
            emissive={selectedLayer === 'dentin' ? '#B49A70' : '#000000'}
            emissiveIntensity={selectedLayer === 'dentin' ? 0.2 : 0}
          />
        </mesh>

        {/* Dental Pulp Chamber & Canals */}
        <group
          onPointerOver={() => setPointerCursor(true)}
          onPointerOut={() => setPointerCursor(false)}
          onClick={(e) => {
            e.stopPropagation();
            onSelectLayer('pulp');
          }}
        >
          <mesh geometry={geometries.pulpChamber} position={[0, 0.16, 0]}>
            <meshStandardMaterial
              color={selectedLayer === 'pulp' ? '#E48978' : '#C56B5E'}
              roughness={0.38}
              emissive={selectedLayer === 'pulp' ? '#C56B5E' : '#000000'}
              emissiveIntensity={selectedLayer === 'pulp' ? 0.25 : 0}
            />
          </mesh>
          <mesh geometry={geometries.canalLeft}>
            <meshStandardMaterial
              color={selectedLayer === 'pulp' ? '#E48978' : '#C56B5E'}
              roughness={0.4}
            />
          </mesh>
          <mesh geometry={geometries.canalRight}>
            <meshStandardMaterial
              color={selectedLayer === 'pulp' ? '#E48978' : '#C56B5E'}
              roughness={0.4}
            />
          </mesh>
        </group>

        {/* Cervical Root Trunk + Bifurcated Tapered Roots */}
        <group
          onPointerOver={() => setPointerCursor(true)}
          onPointerOut={() => setPointerCursor(false)}
          onClick={(e) => {
            e.stopPropagation();
            onSelectLayer('roots');
          }}
        >
          <mesh geometry={geometries.rootTrunk} position={[0, -0.1, 0]}>
            <meshStandardMaterial
              color={selectedLayer === 'roots' ? '#DDD0AC' : '#CCC4B4'}
              roughness={0.5}
              side={THREE.DoubleSide}
              clippingPlanes={activeClipping}
              emissive={selectedLayer === 'roots' ? '#B49A70' : '#000000'}
              emissiveIntensity={selectedLayer === 'roots' ? 0.16 : 0}
            />
          </mesh>
          <mesh geometry={geometries.rootLeft}>
            <meshStandardMaterial
              color={selectedLayer === 'roots' ? '#DDD0AC' : '#CCC4B4'}
              roughness={0.52}
              side={THREE.DoubleSide}
              clippingPlanes={activeClipping}
              emissive={selectedLayer === 'roots' ? '#B49A70' : '#000000'}
              emissiveIntensity={selectedLayer === 'roots' ? 0.16 : 0}
            />
          </mesh>
          <mesh geometry={geometries.rootRight}>
            <meshStandardMaterial
              color={selectedLayer === 'roots' ? '#DDD0AC' : '#CCC4B4'}
              roughness={0.52}
              side={THREE.DoubleSide}
              clippingPlanes={activeClipping}
              emissive={selectedLayer === 'roots' ? '#B49A70' : '#000000'}
              emissiveIntensity={selectedLayer === 'roots' ? 0.16 : 0}
            />
          </mesh>
        </group>
      </group>

      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        minDistance={3.8}
        maxDistance={7.4}
        minPolarAngle={0.45}
        maxPolarAngle={Math.PI - 0.55}
        enableDamping
        dampingFactor={0.08}
      />
    </>
  );
}

export function ToothAnatomyCanvas(props: ToothSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0.35, 0.18, 5.5], fov: 38 }}
      gl={{ antialias: true, localClippingEnabled: true, powerPreference: 'default' }}
      className="h-full w-full"
    >
      <color attach="background" args={['#102523']} />
      <MolarAnatomyAssembly {...props} />
    </Canvas>
  );
}
