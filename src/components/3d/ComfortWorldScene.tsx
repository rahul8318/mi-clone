import React, { useEffect, useRef, useImperativeHandle, forwardRef, useState } from 'react';
import * as THREE from 'three';
import {
  createCuteTeddyBear,
  createHeartGeometry,
  createFlowerMesh,
  createButterfly,
  createCloudMesh,
  TeddyBearParts,
  ButterflyInstance,
} from './ProceduralModels';
import { createSafeRenderer, disposeSceneResources } from './webglUtils';

export interface ComfortWorldHandle {
  triggerVirtualHug: () => void;
}

interface ComfortWorldSceneProps {
  onHugTriggered?: () => void;
  onObjectClicked?: (name: string) => void;
}

export const ComfortWorldFallback: React.FC<{ onHugClick?: () => void }> = ({ onHugClick }) => (
  <div
    onClick={onHugClick}
    className="w-full h-full min-h-[400px] sm:min-h-[500px] md:min-h-[580px] flex flex-col items-center justify-center relative cursor-pointer select-none rounded-[28px] bg-gradient-to-b from-[#FCF7F0]/75 via-[#FDEEE1]/80 to-[#CADBC8]/45 p-6 text-center"
  >
    <div className="flex items-center gap-4 text-4xl sm:text-5xl mb-4">
      <span className="animate-float-slow">🌼</span>
      <span className="text-7xl sm:text-8xl animate-pulse-subtle">🧸</span>
      <span className="animate-float-slow">🦋</span>
    </div>
    <p className="text-sm font-semibold text-[#2D2422]/80 max-w-xs">
      Tap the button below to wrap yourself in a warm hug 🧡
    </p>
  </div>
);

export const ComfortWorldScene = forwardRef<ComfortWorldHandle, ComfortWorldSceneProps>(
  ({ onHugTriggered, onObjectClicked }, ref) => {
    const mountRef = useRef<HTMLDivElement>(null);
    const teddyRef = useRef<TeddyBearParts | null>(null);
    const triggerHugRef = useRef<(notifyParent?: boolean) => void>(() => {});
    const onHugTriggeredRef = useRef(onHugTriggered);
    const onObjectClickedRef = useRef(onObjectClicked);
    const [webglUnavailable, setWebglUnavailable] = useState(false);

    onHugTriggeredRef.current = onHugTriggered;
    onObjectClickedRef.current = onObjectClicked;

    useImperativeHandle(ref, () => ({
      triggerVirtualHug: () => {
        triggerHugRef.current(false);
      },
    }));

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
      const height = container.clientHeight || 420;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.set(0, 0.5, 7);

      container.appendChild(renderer.domElement);

      const handleContextLost = (e: Event) => {
        e.preventDefault();
        setWebglUnavailable(true);
      };
      renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

      // Lights
      const ambientLight = new THREE.AmbientLight(0xfff0f5, 1.3);
      scene.add(ambientLight);

      const sunLight = new THREE.DirectionalLight(0xfff8f0, 1.6);
      sunLight.position.set(5, 8, 6);
      if (!isMobile) {
        sunLight.castShadow = true;
      }
      scene.add(sunLight);

      const softLavenderLight = new THREE.PointLight(0x84a98c, 1.4, 12);
      softLavenderLight.position.set(-4, 2, 3);
      scene.add(softLavenderLight);

      const softBlushLight = new THREE.PointLight(0xf9d5bd, 1.5, 12);
      softBlushLight.position.set(4, -1, 3);
      scene.add(softBlushLight);

      // Teddy Bear in center
      const teddy = createCuteTeddyBear();
      teddy.group.position.set(0, -0.9, 0);
      scene.add(teddy.group);
      teddyRef.current = teddy;

      // Floating Interactive Heart following cursor
      const heartGeom = createHeartGeometry(0.55, 0.3);
      const heartMat = new THREE.MeshStandardMaterial({
        color: 0xe07a5f,
        roughness: 0.2,
        metalness: 0.15,
        emissive: 0xc85f45,
        emissiveIntensity: 0.4,
      });
      const cursorHeart = new THREE.Mesh(heartGeom, heartMat);
      cursorHeart.position.set(0, 1.5, 1.5);
      scene.add(cursorHeart);

      const cursorHeartLight = new THREE.PointLight(0xe07a5f, 1.6, 4);
      cursorHeart.add(cursorHeartLight);

      // Dreamy Animated Clouds in background
      const clouds: { group: THREE.Group; initialX: number; speed: number; y: number }[] = [];
      const cloudCount = isMobile ? 3 : 5;
      for (let i = 0; i < cloudCount; i++) {
        const cloud = createCloudMesh(i % 2 === 0 ? 0xfcf7f0 : 0xfdeee1);
        const x = (i - 2) * 2.8 + (Math.random() - 0.5) * 1;
        const y = 1.6 + (Math.random() - 0.5) * 1.5;
        const z = -2.5 - Math.random() * 2;
        cloud.position.set(x, y, z);
        cloud.scale.setScalar(0.9 + Math.random() * 0.4);
        scene.add(cloud);
        clouds.push({
          group: cloud,
          initialX: x,
          speed: 0.25 + Math.random() * 0.2,
          y,
        });
      }

      // Floating Flowers
      const flowers: { group: THREE.Group; initialPos: THREE.Vector3; speed: number }[] = [];
      const flowerColors = [0xf2a679, 0x84a98c, 0xe07a5f, 0xf9d5bd];
      const flowerCount = isMobile ? 5 : 7;
      for (let i = 0; i < flowerCount; i++) {
        const flower = createFlowerMesh(flowerColors[i % flowerColors.length]);
        const pos = new THREE.Vector3(
          (Math.random() - 0.5) * 6,
          -1.5 + Math.random() * 3.5,
          (Math.random() - 0.5) * 3
        );
        flower.position.copy(pos);
        flower.scale.setScalar(0.4 + Math.random() * 0.3);
        scene.add(flower);
        flowers.push({
          group: flower,
          initialPos: pos.clone(),
          speed: 0.8 + Math.random() * 1.2,
        });
      }

      // Fluttering 3D Butterflies
      const butterflies: { instance: ButterflyInstance; angle: number; radius: number; height: number; speed: number }[] = [];
      const bColors = [0x84a98c, 0xf2a679, 0xf9d5bd];
      for (let i = 0; i < 3; i++) {
        const b = createButterfly(bColors[i % bColors.length]);
        scene.add(b.group);
        butterflies.push({
          instance: b,
          angle: (i / 3) * Math.PI * 2,
          radius: 1.8 + i * 0.7,
          height: 0.2 + i * 0.6,
          speed: 0.6 + i * 0.3,
        });
      }

      // Floating upward hearts when hug is triggered
      interface HugHeart {
        mesh: THREE.Mesh;
        vy: number;
        rotSpeed: number;
        life: number;
      }
      const hugHearts: HugHeart[] = [];

      function spawnHugHearts() {
        for (let i = 0; i < 8; i++) {
          const hMesh = new THREE.Mesh(createHeartGeometry(0.3 + Math.random() * 0.25, 0.2), heartMat);
          hMesh.position.set(
            (Math.random() - 0.5) * 1.2,
            -0.2 + (Math.random() - 0.5) * 0.4,
            0.8 + Math.random() * 0.5
          );
          scene.add(hMesh);
          hugHearts.push({
            mesh: hMesh,
            vy: 0.03 + Math.random() * 0.03,
            rotSpeed: (Math.random() - 0.5) * 0.05,
            life: 1.0,
          });
        }
      }

      let hugTimeoutId: number | null = null;

      const triggerVirtualHug = (notifyParent: boolean = true) => {
        teddy.setHugState(true);
        spawnHugHearts();

        if (hugTimeoutId) clearTimeout(hugTimeoutId);
        hugTimeoutId = window.setTimeout(() => {
          teddy.setHugState(false);
        }, 5500);

        if (notifyParent) {
          onHugTriggeredRef.current?.();
        }
      };

      triggerHugRef.current = triggerVirtualHug;

      // Mouse tracking
      let mouseX = 0;
      let mouseY = 0;
      let targetHeartX = 0;
      let targetHeartY = 1.5;

      const handleMouseMove = (e: MouseEvent) => {
        const rect = container.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const normY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
        mouseX = normX;
        mouseY = normY;

        targetHeartX = normX * 2.8;
        targetHeartY = normY * 1.8 + 0.5;
      };

      window.addEventListener('mousemove', handleMouseMove, { passive: true });

      const raycaster = new THREE.Raycaster();
      const mouseVec = new THREE.Vector2();

      const handleClick = (e: MouseEvent) => {
        const rect = container.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        mouseVec.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mouseVec.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

        raycaster.setFromCamera(mouseVec, camera);

        const teddyHits = raycaster.intersectObjects(teddy.group.children, true);
        if (teddyHits.length > 0) {
          triggerVirtualHug(true);
          onObjectClickedRef.current?.('teddy');
          return;
        }

        for (const f of flowers) {
          const hits = raycaster.intersectObjects(f.group.children, true);
          if (hits.length > 0) {
            f.group.scale.multiplyScalar(1.3);
            setTimeout(() => f.group.scale.divideScalar(1.3), 300);
            onObjectClickedRef.current?.('flower');
            return;
          }
        }

        for (const b of butterflies) {
          const hits = raycaster.intersectObjects(b.instance.group.children, true);
          if (hits.length > 0) {
            b.height += 0.5;
            onObjectClickedRef.current?.('butterfly');
            return;
          }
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

        camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.05;
        camera.position.y += (mouseY * 0.3 + 0.5 - camera.position.y) * 0.05;
        camera.lookAt(0, 0, 0);

        cursorHeart.position.x += (targetHeartX - cursorHeart.position.x) * 0.08;
        cursorHeart.position.y += (targetHeartY - cursorHeart.position.y) * 0.08;
        cursorHeart.rotation.y = time * 1.5;
        cursorHeart.rotation.z = Math.sin(time * 2) * 0.2;
        const pulse = 1 + Math.sin(time * 4) * 0.1;
        cursorHeart.scale.set(pulse, pulse, pulse);

        clouds.forEach((c) => {
          c.group.position.x += c.speed * 0.005;
          if (c.group.position.x > 5) {
            c.group.position.x = -5;
          }
          c.group.position.y = c.y + Math.sin(time * 0.8 + c.initialX) * 0.1;
        });

        flowers.forEach((f) => {
          f.group.position.y = f.initialPos.y + Math.sin(time * f.speed) * 0.3;
          f.group.rotation.y += 0.01;
          f.group.rotation.x = Math.sin(time * 0.8) * 0.2;
        });

        butterflies.forEach((b) => {
          b.angle += b.speed * 0.015;
          const bx = Math.cos(b.angle) * b.radius;
          const bz = Math.sin(b.angle) * b.radius;
          const by = b.height + Math.sin(time * 3 + b.angle) * 0.3;

          b.instance.group.position.set(bx, by, bz);
          b.instance.group.rotation.y = -b.angle - Math.PI / 2;
          b.instance.update(time, 14);
        });

        for (let i = hugHearts.length - 1; i >= 0; i--) {
          const hh = hugHearts[i];
          hh.mesh.position.y += hh.vy;
          hh.mesh.position.x += Math.sin(time * 4 + i) * 0.01;
          hh.mesh.rotation.y += hh.rotSpeed;
          hh.life -= 0.008;

          const s = Math.max(0, hh.life);
          hh.mesh.scale.set(s, s, s);

          if (hh.life <= 0) {
            scene.remove(hh.mesh);
            hh.mesh.geometry.dispose();
            hugHearts.splice(i, 1);
          }
        }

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
        if (hugTimeoutId) clearTimeout(hugTimeoutId);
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
    }, []);

    if (webglUnavailable) {
      return <ComfortWorldFallback onHugClick={() => onHugTriggeredRef.current?.()} />;
    }

    return (
      <div
        ref={mountRef}
        style={{ touchAction: 'pan-y' }}
        className="w-full h-full min-h-[400px] sm:min-h-[500px] md:min-h-[600px] relative cursor-pointer select-none"
        title="Interact with the teddy, flowers, or butterflies! 🌸"
      />
    );
  }
);

ComfortWorldScene.displayName = 'ComfortWorldScene';
