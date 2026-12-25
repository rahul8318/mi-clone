import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { createCuteTeddyBear, createFlowerMesh } from './ProceduralModels';
import { createSafeRenderer, disposeSceneResources } from './webglUtils';

interface HeroSceneProps {
  onTeddyClick?: () => void;
}

export const HeroFallback: React.FC<{ onClick?: () => void }> = ({ onClick }) => (
  <div
    onClick={onClick}
    className="w-full h-full min-h-[360px] sm:min-h-[450px] md:min-h-[510px] flex flex-col items-center justify-center relative cursor-pointer select-none overflow-hidden rounded-t-[160px] rounded-b-[32px] bg-gradient-to-b from-[#FCF7F0]/70 via-[#FDEEE1]/80 to-[#CADBC8]/40"
  >
    <div className="relative flex flex-col items-center justify-center animate-float-slow">
      <div className="text-7xl sm:text-8xl drop-shadow-md">🧸</div>
      <div className="text-4xl sm:text-5xl -mt-4 animate-pulse-subtle">🧡</div>
    </div>
    <div className="mt-4 text-xs font-semibold text-[#2D2422]/70">
      Tap for a warm note ✨
    </div>
  </div>
);

export const HeroScene: React.FC<HeroSceneProps> = ({ onTeddyClick }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const setup = createSafeRenderer(container, { shadows: true });
    if (!setup) {
      setWebglUnavailable(true);
      return;
    }

    const { renderer, isMobile } = setup;
    const width = container.clientWidth || 320;
    const height = container.clientHeight || 380;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0.4, 6.2);

    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xfff5f8, 1.2);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xfff0f5, 1.8);
    mainLight.position.set(4, 6, 5);
    if (!isMobile) {
      mainLight.castShadow = true;
      mainLight.shadow.mapSize.width = 1024;
      mainLight.shadow.mapSize.height = 1024;
    }
    scene.add(mainLight);

    const rimLight = new THREE.DirectionalLight(0x84a98c, 1.0);
    rimLight.position.set(-5, 3, -3);
    scene.add(rimLight);

    const warmFill = new THREE.PointLight(0xf9d5bd, 1.3, 10);
    warmFill.position.set(0, -2, 3);
    scene.add(warmFill);

    // Cute Teddy Bear
    const teddy = createCuteTeddyBear();
    teddy.group.position.set(0, -0.7, 0);
    scene.add(teddy.group);

    // Floating 3D Flowers
    const flowers: { group: THREE.Group; initialY: number; speed: number; rotSpeed: { x: number; y: number; z: number } }[] = [];
    const flowerColors = [0xf2a679, 0x84a98c, 0xe07a5f, 0xf9d5bd];
    const flowerCount = isMobile ? 6 : 9;

    for (let i = 0; i < flowerCount; i++) {
      const color = flowerColors[i % flowerColors.length];
      const flower = createFlowerMesh(color);

      const angle = (i / flowerCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.5;
      const radius = 2.4 + Math.random() * 1.5;
      const x = Math.cos(angle) * radius;
      const y = -1.2 + Math.random() * 2.8;
      const z = (Math.random() - 0.5) * 2;

      flower.position.set(x, y, z);
      const scale = 0.45 + Math.random() * 0.35;
      flower.scale.set(scale, scale, scale);
      scene.add(flower);

      flowers.push({
        group: flower,
        initialY: y,
        speed: 0.8 + Math.random() * 0.8,
        rotSpeed: {
          x: (Math.random() - 0.5) * 0.02,
          y: (Math.random() - 0.5) * 0.02,
          z: (Math.random() - 0.5) * 0.02,
        },
      });
    }

    // Tiny Glowing Particles
    const particleCount = isMobile ? 35 : 60;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 5;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
      grad.addColorStop(0, 'rgba(255, 230, 240, 1)');
      grad.addColorStop(0.5, 'rgba(248, 200, 220, 0.6)');
      grad.addColorStop(1, 'rgba(248, 200, 220, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 32, 32);
    }
    const particleTexture = new THREE.CanvasTexture(canvas);

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.22,
      map: particleTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // Mouse Parallax & Interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetRotX = 0;
    let targetRotY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const raycaster = new THREE.Raycaster();
    const mouseVector = new THREE.Vector2();

    let teddyHop = 0;

    const handleClick = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      mouseVector.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseVector.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

      raycaster.setFromCamera(mouseVector, camera);
      const intersects = raycaster.intersectObjects(teddy.group.children, true);

      if (intersects.length > 0 || isMobile) {
        teddyHop = 0.35;
        onTeddyClick?.();
      }
    };

    container.addEventListener('click', handleClick);

    let isVisible = true;
    let animationFrameId = 0;

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                isVisible = entry.isIntersecting;
              });
            },
            { threshold: 0.05 }
          )
        : null;
    observer?.observe(container);

    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const time = clock.getElapsedTime();
      teddy.updateAnimation(time);

      targetRotY = mouseX * 0.35;
      targetRotX = -mouseY * 0.15;
      teddy.group.rotation.y += (targetRotY - teddy.group.rotation.y) * 0.05;
      teddy.group.rotation.x += (targetRotX - teddy.group.rotation.x) * 0.05;

      if (teddyHop > 0) {
        teddy.group.position.y = -0.7 + Math.sin(teddyHop * Math.PI) * 0.4;
        teddyHop -= 0.02;
        if (teddyHop <= 0) {
          teddyHop = 0;
          teddy.group.position.y = -0.7;
        }
      }

      flowers.forEach((f) => {
        f.group.position.y = f.initialY + Math.sin(time * f.speed) * 0.25;
        f.group.rotation.x += f.rotSpeed.x;
        f.group.rotation.y += f.rotSpeed.y;
        f.group.rotation.z += f.rotSpeed.z;
      });

      const pos = particleGeometry.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        pos[i * 3 + 1] += Math.sin(time + i) * 0.003;
        if (pos[i * 3 + 1] > 3) pos[i * 3 + 1] = -3;
      }
      particleGeometry.attributes.position.needsUpdate = true;
      particles.rotation.y = time * 0.03;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
    resizeObserver?.observe(container);

    return () => {
      observer?.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('click', handleClick);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      cancelAnimationFrame(animationFrameId);
      disposeSceneResources(scene);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [onTeddyClick]);

  if (webglUnavailable) {
    return <HeroFallback onClick={onTeddyClick} />;
  }

  return (
    <div
      ref={mountRef}
      style={{ touchAction: 'pan-y' }}
      className="w-full h-full min-h-[360px] sm:min-h-[460px] md:min-h-[520px] relative cursor-pointer select-none"
      title="Click the teddy for a warm reaction! 🧸"
    />
  );
};
