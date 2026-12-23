'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { ToothLayerId } from '@/components/medical/ToothCrossSectionSvg';

interface ToothSceneProps {
  readonly selectedLayer: ToothLayerId;
  readonly onSelectLayer: (layer: ToothLayerId) => void;
  readonly crossSection: boolean;
  readonly rotationDelta: number;
  readonly zoomStep: number;
  readonly resetSignal: number;
  readonly onContextLost: () => void;
}

/**
 * Generates an organic mandibular molar crown profile with rounded cervical CEJ taper
 * and anatomically sculpted 4-cusp occlusal surface.
 */
function buildCrownGeometry(
  scaleXZ: number,
  scaleY: number,
  phiLength = Math.PI * 2,
  phiStart = 0
): THREE.LatheGeometry {
  const points: THREE.Vector2[] = [
    new THREE.Vector2(0.01, -0.22 * scaleY),
    new THREE.Vector2(0.56 * scaleXZ, -0.18 * scaleY),
    new THREE.Vector2(0.68 * scaleXZ, -0.02 * scaleY),
    new THREE.Vector2(0.79 * scaleXZ, 0.16 * scaleY),
    new THREE.Vector2(0.88 * scaleXZ, 0.42 * scaleY),
    new THREE.Vector2(0.89 * scaleXZ, 0.68 * scaleY),
    new THREE.Vector2(0.79 * scaleXZ, 0.9 * scaleY),
    new THREE.Vector2(0.62 * scaleXZ, 1.03 * scaleY),
    new THREE.Vector2(0.39 * scaleXZ, 0.98 * scaleY),
    new THREE.Vector2(0.18 * scaleXZ, 0.91 * scaleY),
    new THREE.Vector2(0.01, 0.89 * scaleY),
  ];

  const geom = new THREE.LatheGeometry(points, 64, phiStart, phiLength);
  const pos = geom.attributes.position;
  if (pos) {
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      // Slight ovoid anatomical elongation along mesiodistal axis
      const sx = x * 1.06;
      const sz = z * 0.92;
      let newY = y;
      if (y > 0.52 * scaleY) {
        const radial = Math.hypot(sx, sz);
        const angle = Math.atan2(sz, sx);
        const blend = Math.min(1, (y - 0.52 * scaleY) / (0.48 * scaleY));
        const cuspLift =
          0.085 *
          blend *
          Math.cos(angle * 4 + Math.PI / 4) *
          Math.sin(Math.min(1, radial * 1.05) * Math.PI);
        newY += cuspLift;
      }
      pos.setXYZ(i, sx, newY, sz);
    }
    geom.computeVertexNormals();
  }
  return geom;
}

/**
 * Generates an organic curved tooth root blending smoothly upward into the cervical collar
 * so there is zero abrupt cylinder junction step.
 */
function buildTaperedRootGeometry(
  tiltX: number,
  radiusScale = 1.0,
  heightScale = 1.0
): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.005, -1.62 * heightScale),
    new THREE.Vector2(0.045 * radiusScale, -1.56 * heightScale),
    new THREE.Vector2(0.105 * radiusScale, -1.36 * heightScale),
    new THREE.Vector2(0.17 * radiusScale, -1.02 * heightScale),
    new THREE.Vector2(0.24 * radiusScale, -0.62 * heightScale),
    new THREE.Vector2(0.32 * radiusScale, -0.22 * heightScale),
    new THREE.Vector2(0.41 * radiusScale, 0.08 * heightScale),
    new THREE.Vector2(0.48 * radiusScale, 0.24 * heightScale),
    new THREE.Vector2(0.01, 0.28 * heightScale),
  ];

  const geom = new THREE.LatheGeometry(pts, 44);
  const pos = geom.attributes.position;
  if (pos) {
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const t = Math.max(0, Math.min(1, (0.28 - y) / 1.9));
      const offset = tiltX * (0.06 + 0.42 * Math.pow(t, 0.85));
      pos.setX(i, x + offset);
    }
    geom.computeVertexNormals();
  }
  return geom;
}

function buildCanalGeometry(tiltX: number): THREE.TubeGeometry {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(tiltX * 0.14, 0.26, 0),
    new THREE.Vector3(tiltX * 0.25, -0.28, 0.01),
    new THREE.Vector3(tiltX * 0.37, -0.84, -0.008),
    new THREE.Vector3(tiltX * 0.44, -1.32, -0.01),
  ]);
  return new THREE.TubeGeometry(curve, 32, 0.044, 18, false);
}

/**
 * Generates an anatomical 2D cross-section infill plate positioned directly on the cutaway slice plane (z ≈ 0)
 * so cross-section mode looks like a solid multi-layer clinical specimen rather than a hollow shell.
 */
function buildCutSectionFaceGeometry(): THREE.ShapeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-0.56, -0.08);
  shape.bezierCurveTo(-0.74, 0.12, -0.82, 0.62, -0.68, 0.94);
  shape.bezierCurveTo(-0.42, 1.08, -0.15, 0.92, 0, 0.89);
  shape.bezierCurveTo(0.15, 0.92, 0.42, 1.08, 0.68, 0.94);
  shape.bezierCurveTo(0.82, 0.62, 0.74, 0.12, 0.56, -0.08);
  shape.bezierCurveTo(0.54, -0.44, 0.58, -1.16, 0.48, -1.52);
  shape.bezierCurveTo(0.42, -1.58, 0.28, -1.2, 0.2, -0.66);
  shape.bezierCurveTo(0.12, -0.32, -0.12, -0.32, -0.2, -0.66);
  shape.bezierCurveTo(-0.28, -1.2, -0.42, -1.58, -0.48, -1.52);
  shape.bezierCurveTo(-0.58, -1.16, -0.54, -0.44, -0.56, -0.08);
  return new THREE.ShapeGeometry(shape, 28);
}

/**
 * Direct Three.js WebGL2 anatomical tooth canvas.
 * - Uses performance.now() loop (zero deprecated THREE.Clock warnings).
 * - Disables scroll-wheel zoom hijacking so normal page scrolling never freezes.
 * - Pauses rendering automatically when scrolled out of viewport or when tab is hidden.
 */
export function ToothAnatomyCanvas({
  selectedLayer,
  onSelectLayer,
  crossSection,
  rotationDelta,
  zoomStep,
  resetSignal,
  onContextLost,
}: ToothSceneProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({
    selectedLayer,
    crossSection,
    rotationDelta,
    zoomStep,
  });
  useEffect(() => {
    stateRef.current = { selectedLayer, crossSection, rotationDelta, zoomStep };
  }, [selectedLayer, crossSection, rotationDelta, zoomStep]);

  const callbackRef = useRef({ onSelectLayer, onContextLost });
  useEffect(() => {
    callbackRef.current = { onSelectLayer, onContextLost };
  }, [onSelectLayer, onContextLost]);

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
    const height = container.clientHeight || 420;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'default',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    renderer.localClippingEnabled = true;
    renderer.setClearColor('#102523', 1);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#102523');

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    const defaultCamPos = new THREE.Vector3(0.32, 0.24, 5.45);
    camera.position.copy(defaultCamPos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.enableZoom = false; // Never hijack page scroll wheel
    controls.minPolarAngle = 0.45;
    controls.maxPolarAngle = Math.PI - 0.55;
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;

    // 3-Point Surgical Lighting
    const ambient = new THREE.AmbientLight('#FFFFFF', 0.9);
    const keyLight = new THREE.DirectionalLight('#FFFFFF', 1.45);
    keyLight.position.set(4.5, 6.5, 5.5);
    const rimLight = new THREE.DirectionalLight('#C9D8D3', 0.65);
    rimLight.position.set(-4.5, -2.0, -4.0);
    const warmFill = new THREE.PointLight('#DECAA6', 0.42);
    warmFill.position.set(0, 1.1, 2.8);
    scene.add(ambient, keyLight, rimLight, warmFill);

    const clipPlane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 0.01);
    const dentinClipPlane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 0.08);

    const rootGroup = new THREE.Group();
    rootGroup.position.set(0, 0.22, 0);
    scene.add(rootGroup);

    // Geometries
    const enamelGeom = buildCrownGeometry(1.0, 1.0);
    const dentinGeom = buildCrownGeometry(0.81, 0.88);
    const cutFaceGeom = buildCutSectionFaceGeometry();
    const pulpChamberGeom = buildCrownGeometry(0.33, 0.39);
    const pulpHornGeom = new THREE.SphereGeometry(0.082, 20, 20);
    const rootLeftGeom = buildTaperedRootGeometry(-1, 1.0, 1.0);
    const rootRightGeom = buildTaperedRootGeometry(1, 1.0, 1.0);
    const canalLeftGeom = buildCanalGeometry(-1);
    const canalRightGeom = buildCanalGeometry(1);
    const calibrationRingGeom = new THREE.RingGeometry(1.34, 1.365, 72);
    const innerRingGeom = new THREE.RingGeometry(0.94, 0.955, 64);

    // Materials
    const enamelMat = new THREE.MeshPhysicalMaterial({
      color: '#F4F0E5',
      roughness: 0.16,
      metalness: 0.02,
      clearcoat: 0.52,
      clearcoatRoughness: 0.14,
      side: THREE.DoubleSide,
      clippingPlanes: [clipPlane],
    });
    const dentinMat = new THREE.MeshStandardMaterial({
      color: '#DBCAA1',
      roughness: 0.44,
      side: THREE.DoubleSide,
      clippingPlanes: [dentinClipPlane],
    });
    const cutFaceMat = new THREE.MeshStandardMaterial({
      color: '#E5D8B6',
      roughness: 0.55,
      side: THREE.DoubleSide,
    });
    const pulpMat = new THREE.MeshStandardMaterial({
      color: '#C3695D',
      roughness: 0.34,
    });
    const rootsMat = new THREE.MeshStandardMaterial({
      color: '#D2CAB8',
      roughness: 0.48,
      side: THREE.DoubleSide,
      clippingPlanes: [clipPlane],
    });
    const ringOuterMat = new THREE.MeshBasicMaterial({
      color: '#B49A70',
      transparent: true,
      opacity: 0.45,
      side: THREE.DoubleSide,
    });
    const ringInnerMat = new THREE.MeshBasicMaterial({
      color: '#C9D8D3',
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
    });

    // Meshes tagged with anatomical layer metadata
    const enamelMesh = new THREE.Mesh(enamelGeom, enamelMat);
    enamelMesh.userData.layer = 'enamel';

    const dentinMesh = new THREE.Mesh(dentinGeom, dentinMat);
    dentinMesh.position.set(0, 0.02, 0);
    dentinMesh.userData.layer = 'dentin';

    const cutFaceMesh = new THREE.Mesh(cutFaceGeom, cutFaceMat);
    cutFaceMesh.position.set(0, 0.0, 0.004);
    cutFaceMesh.userData.layer = 'dentin';

    const pulpChamberMesh = new THREE.Mesh(pulpChamberGeom, pulpMat);
    pulpChamberMesh.position.set(0, 0.14, 0.015);
    pulpChamberMesh.userData.layer = 'pulp';

    const hornLeft = new THREE.Mesh(pulpHornGeom, pulpMat);
    hornLeft.position.set(-0.14, 0.45, 0.015);
    hornLeft.userData.layer = 'pulp';

    const hornRight = new THREE.Mesh(pulpHornGeom, pulpMat);
    hornRight.position.set(0.14, 0.45, 0.015);
    hornRight.userData.layer = 'pulp';

    const canalLeft = new THREE.Mesh(canalLeftGeom, pulpMat);
    canalLeft.position.set(0, 0, 0.014);
    canalLeft.userData.layer = 'pulp';

    const canalRight = new THREE.Mesh(canalRightGeom, pulpMat);
    canalRight.position.set(0, 0, 0.014);
    canalRight.userData.layer = 'pulp';

    const rootLeft = new THREE.Mesh(rootLeftGeom, rootsMat);
    rootLeft.userData.layer = 'roots';

    const rootRight = new THREE.Mesh(rootRightGeom, rootsMat);
    rootRight.userData.layer = 'roots';

    const ringOuter = new THREE.Mesh(calibrationRingGeom, ringOuterMat);
    ringOuter.position.set(0, -1.7, 0);
    ringOuter.rotation.x = -Math.PI / 2;

    const ringInner = new THREE.Mesh(innerRingGeom, ringInnerMat);
    ringInner.position.set(0, -1.7, 0);
    ringInner.rotation.x = -Math.PI / 2;

    rootGroup.add(
      enamelMesh,
      dentinMesh,
      cutFaceMesh,
      pulpChamberMesh,
      hornLeft,
      hornRight,
      canalLeft,
      canalRight,
      rootLeft,
      rootRight,
      ringOuter,
      ringInner
    );

    const interactiveMeshes: THREE.Object3D[] = [
      enamelMesh,
      dentinMesh,
      cutFaceMesh,
      pulpChamberMesh,
      hornLeft,
      hornRight,
      canalLeft,
      canalRight,
      rootLeft,
      rootRight,
    ];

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
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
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
      if (moved > 6) return; // Ignore orbit drags
      if (!updatePointer(e)) return;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      const layer = hits[0]?.object?.userData?.layer as ToothLayerId | undefined;
      if (layer) {
        callbackRef.current.onSelectLayer(layer);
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

      const { selectedLayer: layer, crossSection: isCut, rotationDelta: targetRot, zoomStep: zStep } =
        stateRef.current;

      // Sync clipping planes & cutaway solid face
      enamelMat.clippingPlanes = isCut ? [clipPlane] : [];
      rootsMat.clippingPlanes = isCut ? [clipPlane] : [];
      dentinMat.clippingPlanes = isCut ? [dentinClipPlane] : [];
      cutFaceMesh.visible = isCut;
      pulpChamberMesh.visible = isCut;
      hornLeft.visible = isCut;
      hornRight.visible = isCut;
      canalLeft.visible = isCut;
      canalRight.visible = isCut;

      // Layer active highlighting
      enamelMat.color.set(layer === 'enamel' ? '#FFFFFF' : '#F4F0E5');
      enamelMat.emissive.set(layer === 'enamel' ? '#B49A70' : '#000000');
      enamelMat.emissiveIntensity = layer === 'enamel' ? 0.18 : 0;

      dentinMat.color.set(layer === 'dentin' ? '#EDE0BC' : '#DBCAA1');
      dentinMat.emissive.set(layer === 'dentin' ? '#B49A70' : '#000000');
      dentinMat.emissiveIntensity = layer === 'dentin' ? 0.18 : 0;
      cutFaceMat.color.set(layer === 'dentin' ? '#F0E4C4' : '#E5D8B6');

      pulpMat.color.set(layer === 'pulp' ? '#E58A79' : '#C3695D');
      pulpMat.emissive.set(layer === 'pulp' ? '#C56B5E' : '#000000');
      pulpMat.emissiveIntensity = layer === 'pulp' ? 0.25 : 0;

      rootsMat.color.set(layer === 'roots' ? '#E0D4B2' : '#D2CAB8');
      rootsMat.emissive.set(layer === 'roots' ? '#B49A70' : '#000000');
      rootsMat.emissiveIntensity = layer === 'roots' ? 0.18 : 0;

      if (pendingResetRef.current) {
        pendingResetRef.current = false;
        camera.position.copy(defaultCamPos);
        controls.target.set(0, 0, 0);
        controls.update();
      }

      const speed = Math.min(1, delta * 8);
      rootGroup.rotation.y = THREE.MathUtils.lerp(
        rootGroup.rotation.y,
        targetRot,
        speed
      );

      // Gentle button-driven camera zoom along view direction
      const desiredDist = THREE.MathUtils.clamp(5.45 - zStep * 0.65, 3.6, 7.2);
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
        enamelGeom,
        dentinGeom,
        cutFaceGeom,
        pulpChamberGeom,
        pulpHornGeom,
        rootLeftGeom,
        rootRightGeom,
        canalLeftGeom,
        canalRightGeom,
        calibrationRingGeom,
        innerRingGeom,
      ].forEach((g) => g.dispose());
      [
        enamelMat,
        dentinMat,
        cutFaceMat,
        pulpMat,
        rootsMat,
        ringOuterMat,
        ringInnerMat,
      ].forEach((m) => m.dispose());
      renderer.dispose();
      container.innerHTML = '';
    };
  }, []);

  return <div ref={containerRef} className="h-[360px] sm:h-[420px] w-full" />;
}
