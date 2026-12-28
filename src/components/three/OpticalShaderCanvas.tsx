'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface OpticalShaderCanvasProps {
  readonly className?: string;
  readonly tone?: 'abyss' | 'sovereign';
}

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 vUv;
  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec2 u_mouse;
  uniform vec3 u_baseColor;
  uniform vec3 u_midColor;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 1.95;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 st = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);
    vec2 mouseOffset = (u_mouse - 0.5) * 0.28;

    float t = u_time * 0.14;
    vec2 q = vec2(
      fbm(st + vec2(t, -t * 0.6) + mouseOffset),
      fbm(st + vec2(1.7, 9.2) - t * 0.5)
    );
    float f = fbm(st + 2.2 * q + vec2(t * 0.35, 0.4));

    // Fine optical contour interference bands
    float ring = sin((st.x * 2.1 - st.y * 1.4 + f * 3.8 - t) * 4.2);
    float ribbon = smoothstep(0.92, 0.995, ring);

    // Abyssal/Sovereign Sapphire -> Mineral Slate -> Champagne Brass caustics
    vec3 brass = vec3(0.79, 0.63, 0.36); // Luminous Champagne Gold (#C9A15C)

    vec3 col = mix(u_baseColor, u_midColor, clamp(f * 1.15, 0.0, 1.0));
    col = mix(col, brass, ribbon * 0.31);

    // Subtle spatial radial falloff toward margins
    float vig = 1.0 - smoothstep(0.45, 1.25, length(st));
    col *= (0.72 + 0.28 * vig);

    gl_FragColor = vec4(col, 1.0);
  }
`;

/**
 * Custom GLSL FBM optical refraction ambient backdrop.
 * Strictly capped at 1.5 DPR, paused when offscreen or tab hidden,
 * zero THREE.Clock warnings, and disposes GPU resources cleanly on unmount.
 */
export function OpticalShaderCanvas({
  className = '',
  tone = 'abyss',
}: OpticalShaderCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.innerWidth < 768
    ) {
      return;
    }

    const isSovereign = tone === 'sovereign';
    const baseHex = isSovereign ? '#0D1E33' : '#081423';
    const baseVec = isSovereign
      ? new THREE.Vector3(0.051, 0.118, 0.2)
      : new THREE.Vector3(0.031, 0.078, 0.137);
    const midVec = isSovereign
      ? new THREE.Vector3(0.094, 0.2, 0.345)
      : new THREE.Vector3(0.059, 0.141, 0.243);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: false,
        powerPreference: 'low-power',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 460;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.setClearColor(baseHex, 1);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      u_time: { value: 0 },
      u_resolution: {
        value: new THREE.Vector2(
          width * renderer.getPixelRatio(),
          height * renderer.getPixelRatio()
        ),
      },
      u_mouse: { value: new THREE.Vector2(0.5, 0.5) },
      u_baseColor: { value: baseVec },
      u_midColor: { value: midVec },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      depthWrite: false,
      depthTest: false,
    });

    const quad = new THREE.Mesh(geometry, material);
    scene.add(quad);

    let targetMouseX = 0.5;
    let targetMouseY = 0.5;
    let inView = true;
    let contextLost = false;
    let rafId = 0;
    const startMs = performance.now();

    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      cancelAnimationFrame(rafId);
    };
    const onContextRestored = () => {
      contextLost = false;
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetMouseX = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      targetMouseY = 1.0 - Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    };

    container.addEventListener('pointermove', onPointerMove, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const onResize = () => {
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 460;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h);
      uniforms.u_resolution.value.set(w * dpr, h * dpr);
    };

    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    const renderFrame = () => {
      rafId = requestAnimationFrame(renderFrame);
      if (contextLost || !inView || document.hidden) return;
      uniforms.u_time.value = (performance.now() - startMs) * 0.001;
      uniforms.u_mouse.value.x += (targetMouseX - uniforms.u_mouse.value.x) * 0.05;
      uniforms.u_mouse.value.y += (targetMouseY - uniforms.u_mouse.value.y) * 0.05;
      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener('pointermove', onPointerMove);
      observer.disconnect();
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      container.innerHTML = '';
    };
  }, [tone]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${
        tone === 'sovereign' ? 'bg-[#0D1E33]' : 'bg-[#081423]'
      } ${className}`}
    />
  );
}
