import React, { useEffect, useRef, useImperativeHandle, forwardRef, useState } from 'react';
import * as THREE from 'three';
import { create3DGiftBox, createHeartGeometry, GiftBoxParts } from './ProceduralModels';
import { createSafeRenderer, disposeSceneResources } from './webglUtils';
import confetti from 'canvas-confetti';

export interface GiftBoxHandle {
  open: () => void;
  reset: () => void;
}

interface GiftBoxSceneProps {
  onBoxOpen?: () => void;
}

export const GiftBoxFallback: React.FC<{ onClick?: () => void }> = ({ onClick }) => (
  <div
    onClick={onClick}
    className="w-full h-[340px] sm:h-[420px] md:h-[460px] flex flex-col items-center justify-center relative cursor-pointer select-none rounded-[28px] bg-gradient-to-b from-[#FCF7F0]/70 via-[#E6EFE8]/75 to-[#F9D5BD]/40"
  >
    <div className="text-7xl sm:text-8xl animate-float-slow drop-shadow-md">🎁</div>
    <p className="mt-4 text-xs font-semibold text-[#2D2422]/75">
      Tap to untie your surprise 🧡
    </p>
  </div>
);

export const GiftBoxScene = forwardRef<GiftBoxHandle, GiftBoxSceneProps>(({ onBoxOpen }, ref) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const giftBoxRef = useRef<GiftBoxParts | null>(null);
  const triggerOpenRef = useRef<() => void>(() => {});
  const triggerResetRef = useRef<() => void>(() => {});
  const onBoxOpenRef = useRef(onBoxOpen);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  onBoxOpenRef.current = onBoxOpen;

  useImperativeHandle(ref, () => ({
    open: () => {
      triggerOpenRef.current();
    },
    reset: () => {
      triggerResetRef.current();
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
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 1.8, 5.2);
    camera.lookAt(0, 0.7, 0);

    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xfff5f8, 1.4);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(3, 6, 4);
    if (!isMobile) {
      keyLight.castShadow = true;
    }
    scene.add(keyLight);

    const fillLight = new THREE.PointLight(0xf9d5bd, 1.6, 8);
    fillLight.position.set(-3, 2, 2);
    scene.add(fillLight);

    // Ground platform / pedestal
    const pedestalGeom = new THREE.CylinderGeometry(1.8, 2.0, 0.15, 32);
    const pedestalMat = new THREE.MeshStandardMaterial({
      color: 0xfcf7f0,
      roughness: 0.3,
      metalness: 0.1,
    });
    const pedestal = new THREE.Mesh(pedestalGeom, pedestalMat);
    pedestal.position.y = -0.08;
    pedestal.receiveShadow = true;
    scene.add(pedestal);

    // 3D Gift Box
    const giftBox = create3DGiftBox();
    scene.add(giftBox.group);
    giftBoxRef.current = giftBox;

    interface BurstItem {
      mesh: THREE.Mesh;
      velocity: THREE.Vector3;
      rotVelocity: THREE.Vector3;
      life: number;
    }
    const burstItems: BurstItem[] = [];

    const heartMat = new THREE.MeshStandardMaterial({
      color: 0xe07a5f,
      roughness: 0.2,
      metalness: 0.1,
      emissive: 0xc85f45,
      emissiveIntensity: 0.45,
    });

    const petalMat = new THREE.MeshStandardMaterial({
      color: 0xf2a679,
      roughness: 0.3,
      side: THREE.DoubleSide,
    });

    let isBoxOpened = false;

    function burstInsideBox() {
      const count = isMobile ? 16 : 28;
      for (let i = 0; i < count; i++) {
        const isHeart = Math.random() > 0.4;
        let mesh: THREE.Mesh;

        if (isHeart) {
          mesh = new THREE.Mesh(createHeartGeometry(0.25 + Math.random() * 0.2, 0.12), heartMat);
        } else {
          const petalGeom = new THREE.SphereGeometry(0.18, 8, 8);
          petalGeom.scale(0.5, 1, 0.1);
          mesh = new THREE.Mesh(petalGeom, petalMat);
        }

        mesh.position.set(
          (Math.random() - 0.5) * 0.6,
          1.2,
          (Math.random() - 0.5) * 0.6
        );

        const theta = Math.random() * Math.PI * 2;
        const phi = Math.random() * Math.PI * 0.4;
        const speed = 0.05 + Math.random() * 0.06;

        const velocity = new THREE.Vector3(
          Math.sin(phi) * Math.cos(theta) * speed,
          Math.cos(phi) * (speed * 1.6) + 0.03,
          Math.sin(phi) * Math.sin(theta) * speed
        );

        const rotVelocity = new THREE.Vector3(
          (Math.random() - 0.5) * 0.1,
          (Math.random() - 0.5) * 0.1,
          (Math.random() - 0.5) * 0.1
        );

        scene.add(mesh);
        burstItems.push({ mesh, velocity, rotVelocity, life: 1.0 });
      }

      confetti({
        particleCount: isMobile ? 30 : 50,
        spread: 70,
        origin: { y: 0.65 },
        colors: ['#E07A5F', '#F2A679', '#84A98C', '#F9D5BD', '#FCF7F0'],
      });
    }

    const openBox = () => {
      if (isBoxOpened) return;
      isBoxOpened = true;
      giftBox.openBox();
      burstInsideBox();

      setTimeout(() => {
        onBoxOpenRef.current?.();
      }, 700);
    };

    const resetBox = () => {
      isBoxOpened = false;
      giftBox.closeBox();
    };

    triggerOpenRef.current = openBox;
    triggerResetRef.current = resetBox;

    const raycaster = new THREE.Raycaster();
    const mouseVector = new THREE.Vector2();

    const handleClick = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      mouseVector.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseVector.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

      raycaster.setFromCamera(mouseVector, camera);
      const hits = raycaster.intersectObjects(giftBox.group.children, true);

      if (hits.length > 0 || isMobile) {
        openBox();
      }
    };

    container.addEventListener('click', handleClick);

    let mouseX = 0;
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width) return;
      mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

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
      giftBox.update(time);

      giftBox.group.position.y = Math.sin(time * 1.8) * 0.05;
      giftBox.group.rotation.y = time * 0.25 + mouseX * 0.4;

      for (let i = burstItems.length - 1; i >= 0; i--) {
        const item = burstItems[i];
        item.mesh.position.add(item.velocity);
        item.velocity.y -= 0.0018;
        item.mesh.rotation.x += item.rotVelocity.x;
        item.mesh.rotation.y += item.rotVelocity.y;
        item.mesh.rotation.z += item.rotVelocity.z;
        item.life -= 0.01;

        const scale = Math.max(0, item.life);
        item.mesh.scale.set(scale, scale, scale);

        if (item.life <= 0) {
          scene.remove(item.mesh);
          item.mesh.geometry.dispose();
          burstItems.splice(i, 1);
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
    return <GiftBoxFallback onClick={() => onBoxOpenRef.current?.()} />;
  }

  return (
    <div
      ref={mountRef}
      style={{ touchAction: 'pan-y' }}
      className="w-full h-[340px] sm:h-[420px] md:h-[480px] relative cursor-pointer select-none"
      title="Click the gift box to open your surprise! 🎁"
    />
  );
});

GiftBoxScene.displayName = 'GiftBoxScene';
