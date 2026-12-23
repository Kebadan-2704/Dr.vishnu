'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { ImplantPartId } from '@/components/medical/ImplantDiagramSvg';

interface ImplantSceneProps {
  readonly selectedPart: ImplantPartId;
  readonly onSelectPart: (part: ImplantPartId) => void;
  readonly exploded: boolean;
  readonly rotationDelta?: number;
  readonly zoomStep?: number;
  readonly resetSignal?: number;
  readonly onContextLost: () => void;
}

/**
 * Direct Three.js WebGL2 Implant Component Explorer.
 * - Uses performance.now() loop (zero deprecated THREE.Clock warnings).
 * - Disables scroll-wheel zoom hijacking so normal page scrolling remains effortless.
 * - Features chamfered abutment cuff, realistic sculpted molar crown, and progressive thread fixture.
 */
export function ImplantExplorerCanvas({
  selectedPart,
  onSelectPart,
  exploded,
  rotationDelta = 0,
  zoomStep = 0,
  resetSignal = 0,
  onContextLost,
}: ImplantSceneProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({
    selectedPart,
    exploded,
    rotationDelta,
    zoomStep,
  });
  useEffect(() => {
    stateRef.current = { selectedPart, exploded, rotationDelta, zoomStep };
  }, [selectedPart, exploded, rotationDelta, zoomStep]);

  const callbackRef = useRef({ onSelectPart, onContextLost });
  useEffect(() => {
    callbackRef.current = { onSelectPart, onContextLost };
  }, [onSelectPart, onContextLost]);

  const resetFlagRef = useRef(resetSignal);
  const pendingResetRef = useRef(false);

  useEffect(() => {
    if (resetFlagRef.current !== resetSignal) {
      resetFlagRef.current = resetSignal;
      pendingResetRef.current = true;
    }
  }, [resetSignal]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 380;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'default',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor('#102523', 1);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#102523');

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    const defaultCamPos = new THREE.Vector3(0.32, 0.16, 5.4);
    camera.position.copy(defaultCamPos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.enableZoom = false; // Never hijack page wheel scroll
    controls.minPolarAngle = 0.45;
    controls.maxPolarAngle = Math.PI - 0.45;
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;

    const ambient = new THREE.AmbientLight('#FFFFFF', 0.88);
    const keyLight = new THREE.DirectionalLight('#FFFFFF', 1.45);
    keyLight.position.set(4.5, 5.5, 5);
    const rimLight = new THREE.DirectionalLight('#C9D8D3', 0.55);
    rimLight.position.set(-4, -2, -3);
    const warmPoint = new THREE.PointLight('#DECAA6', 0.35);
    warmPoint.position.set(0, 0.4, 2.6);
    scene.add(ambient, keyLight, rimLight, warmPoint);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Sculpted Prosthetic Crown
    const crownPts = [
      new THREE.Vector2(0.01, -0.34),
      new THREE.Vector2(0.34, -0.31),
      new THREE.Vector2(0.49, -0.14),
      new THREE.Vector2(0.57, 0.08),
      new THREE.Vector2(0.59, 0.28),
      new THREE.Vector2(0.49, 0.44),
      new THREE.Vector2(0.32, 0.46),
      new THREE.Vector2(0.16, 0.41),
      new THREE.Vector2(0.01, 0.36),
    ];
    const crownGeom = new THREE.LatheGeometry(crownPts, 64);
    const cPos = crownGeom.attributes.position;
    if (cPos) {
      for (let i = 0; i < cPos.count; i++) {
        const x = cPos.getX(i) * 1.07;
        const y = cPos.getY(i);
        const z = cPos.getZ(i) * 0.93;
        let nextY = y;
        if (y > 0.24) {
          const r = Math.hypot(x, z);
          const a = Math.atan2(z, x);
          nextY += 0.055 * Math.cos(a * 4 + Math.PI / 4) * Math.min(1, r * 1.45);
        }
        cPos.setXYZ(i, x, nextY, z);
      }
      crownGeom.computeVertexNormals();
    }

    // 2. Stepped Transmucosal Abutment + Internal Hex Collar
    const abutmentPts = [
      new THREE.Vector2(0.01, -0.25),
      new THREE.Vector2(0.16, -0.25),
      new THREE.Vector2(0.16, -0.18),
      new THREE.Vector2(0.22, -0.12),
      new THREE.Vector2(0.29, 0.0),
      new THREE.Vector2(0.26, 0.14),
      new THREE.Vector2(0.21, 0.28),
      new THREE.Vector2(0.01, 0.3),
    ];
    const abutmentGeom = new THREE.LatheGeometry(abutmentPts, 48);

    // 3. Tapered Titanium Fixture Body
    const fixturePts = [
      new THREE.Vector2(0.01, -0.74),
      new THREE.Vector2(0.11, -0.68),
      new THREE.Vector2(0.175, -0.24),
      new THREE.Vector2(0.23, 0.36),
      new THREE.Vector2(0.255, 0.49),
      new THREE.Vector2(0.01, 0.5),
    ];
    const fixtureGeom = new THREE.LatheGeometry(fixturePts, 48);

    const threadGeoms = [-0.46, -0.32, -0.18, -0.04, 0.1, 0.24, 0.38].map(
      (yPos, i) => ({
        yPos,
        geom: new THREE.TorusGeometry(0.182 + i * 0.0095, 0.02, 14, 36),
      })
    );

    const boneCollarGeom = new THREE.RingGeometry(0.42, 0.72, 56);
    const calibrationRingGeom = new THREE.RingGeometry(1.18, 1.2, 64);

    // Materials
    const crownMat = new THREE.MeshPhysicalMaterial({
      color: '#F4F0E5',
      roughness: 0.16,
      clearcoat: 0.52,
      clearcoatRoughness: 0.14,
    });
    const abutmentMat = new THREE.MeshStandardMaterial({
      color: '#B49A70',
      metalness: 0.74,
      roughness: 0.22,
    });
    const fixtureMat = new THREE.MeshStandardMaterial({
      color: '#8FA39E',
      metalness: 0.76,
      roughness: 0.26,
    });
    const threadMat = new THREE.MeshStandardMaterial({
      color: '#A9BBB6',
      metalness: 0.78,
      roughness: 0.24,
    });
    const boneCollarMat = new THREE.MeshBasicMaterial({
      color: '#C9D8D3',
      transparent: true,
      opacity: 0.15,
      side: THREE.DoubleSide,
    });
    const calibrationRingMat = new THREE.MeshBasicMaterial({
      color: '#B49A70',
      transparent: true,
      opacity: 0.42,
      side: THREE.DoubleSide,
    });

    const crownGroup = new THREE.Group();
    const crownMesh = new THREE.Mesh(crownGeom, crownMat);
    crownMesh.userData.part = 'crown';
    crownGroup.add(crownMesh);

    const abutmentGroup = new THREE.Group();
    const abutmentMesh = new THREE.Mesh(abutmentGeom, abutmentMat);
    abutmentMesh.userData.part = 'abutment';
    abutmentGroup.add(abutmentMesh);

    const fixtureGroup = new THREE.Group();
    const fixtureMesh = new THREE.Mesh(fixtureGeom, fixtureMat);
    fixtureMesh.userData.part = 'fixture';
    fixtureGroup.add(fixtureMesh);

    threadGeoms.forEach(({ yPos, geom }) => {
      const tMesh = new THREE.Mesh(geom, threadMat);
      tMesh.position.set(0, yPos, 0);
      tMesh.rotation.x = Math.PI / 2;
      tMesh.userData.part = 'fixture';
      fixtureGroup.add(tMesh);
    });

    const boneCollarMesh = new THREE.Mesh(boneCollarGeom, boneCollarMat);
    boneCollarMesh.position.set(0, 0.44, 0);
    boneCollarMesh.rotation.x = -Math.PI / 2;
    fixtureGroup.add(boneCollarMesh);

    const calibrationRingMesh = new THREE.Mesh(
      calibrationRingGeom,
      calibrationRingMat
    );
    calibrationRingMesh.position.set(0, -1.5, 0);
    calibrationRingMesh.rotation.x = -Math.PI / 2;

    const initialExploded = stateRef.current.exploded;
    crownGroup.position.y = initialExploded ? 0.96 : 0.62;
    abutmentGroup.position.y = 0.14;
    fixtureGroup.position.y = initialExploded ? -0.66 : -0.34;

    rootGroup.add(crownGroup, abutmentGroup, fixtureGroup, calibrationRingMesh);

    const pickables: THREE.Object3D[] = [crownGroup, abutmentGroup, fixtureGroup];
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };

    const updatePointer = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (!rect.width || !rect.height) return false;
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      return true;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!updatePointer(e)) return;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(pickables, true);
      renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
    };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      const moved = Math.hypot(
        e.clientX - pointerDownPos.x,
        e.clientY - pointerDownPos.y
      );
      if (moved > 6) return;
      if (!updatePointer(e)) return;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(pickables, true);
      const part = hits[0]?.object?.userData?.part as ImplantPartId | undefined;
      if (part) {
        callbackRef.current.onSelectPart(part);
      }
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove, { passive: true });
    renderer.domElement.addEventListener('pointerdown', onPointerDown, { passive: true });
    renderer.domElement.addEventListener('pointerup', onPointerUp, { passive: true });

    const onContextLostHandler = (e: Event) => {
      e.preventDefault();
      callbackRef.current.onContextLost();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLostHandler, false);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(240, entry.contentRect.width);
      const h = Math.max(260, entry.contentRect.height);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let inViewport = true;
    const visObserver = new IntersectionObserver(
      (entries) => {
        inViewport = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    visObserver.observe(container);

    let prevTime = performance.now();
    let rafId = 0;
    let disposed = false;

    const animate = (now: number) => {
      if (disposed) return;
      rafId = window.requestAnimationFrame(animate);

      if (!inViewport || document.hidden) {
        prevTime = now;
        return;
      }

      const delta = Math.min(0.05, (now - prevTime) / 1000);
      prevTime = now;

      const {
        selectedPart: part,
        exploded: isExploded,
        rotationDelta: targetRot,
        zoomStep: zStep,
      } = stateRef.current;

      crownMat.color.set(part === 'crown' ? '#FFFFFF' : '#F4F0E5');
      crownMat.emissive.set(part === 'crown' ? '#B49A70' : '#000000');
      crownMat.emissiveIntensity = part === 'crown' ? 0.18 : 0;

      abutmentMat.color.set(part === 'abutment' ? '#E4CC9D' : '#B49A70');
      abutmentMat.emissive.set(part === 'abutment' ? '#B49A70' : '#000000');
      abutmentMat.emissiveIntensity = part === 'abutment' ? 0.2 : 0;

      fixtureMat.color.set(part === 'fixture' ? '#D6E4E0' : '#8FA39E');
      fixtureMat.emissive.set(part === 'fixture' ? '#B49A70' : '#000000');
      fixtureMat.emissiveIntensity = part === 'fixture' ? 0.16 : 0;
      threadMat.color.set(part === 'fixture' ? '#ECF2F0' : '#A9BBB6');

      if (pendingResetRef.current) {
        pendingResetRef.current = false;
        camera.position.copy(defaultCamPos);
        controls.target.set(0, 0, 0);
        controls.update();
      }

      const speed = Math.min(1, delta * 7.5);
      rootGroup.rotation.y = THREE.MathUtils.lerp(
        rootGroup.rotation.y,
        targetRot,
        speed
      );
      crownGroup.position.y = THREE.MathUtils.lerp(
        crownGroup.position.y,
        isExploded ? 0.96 : 0.62,
        speed
      );
      abutmentGroup.position.y = THREE.MathUtils.lerp(
        abutmentGroup.position.y,
        0.14,
        speed
      );
      fixtureGroup.position.y = THREE.MathUtils.lerp(
        fixtureGroup.position.y,
        isExploded ? -0.66 : -0.34,
        speed
      );

      const desiredDist = THREE.MathUtils.clamp(5.4 - zStep * 0.6, 3.6, 7.0);
      const currentDist = camera.position.distanceTo(controls.target);
      if (Math.abs(currentDist - desiredDist) > 0.01) {
        const nextDist = THREE.MathUtils.lerp(currentDist, desiredDist, speed);
        const dir = camera.position.clone().sub(controls.target).normalize();
        camera.position.copy(controls.target).addScaledVector(dir, nextDist);
      }

      controls.update();
      renderer.render(scene, camera);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      visObserver.disconnect();
      resizeObserver.disconnect();
      controls.dispose();
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLostHandler);
      [
        crownGeom,
        abutmentGeom,
        fixtureGeom,
        boneCollarGeom,
        calibrationRingGeom,
        ...threadGeoms.map((t) => t.geom),
      ].forEach((g) => g.dispose());
      [
        crownMat,
        abutmentMat,
        fixtureMat,
        threadMat,
        boneCollarMat,
        calibrationRingMat,
      ].forEach((m) => m.dispose());
      renderer.dispose();
      container.innerHTML = '';
    };
  }, []);

  return <div ref={containerRef} className="h-[360px] sm:h-[400px] w-full" />;
}
