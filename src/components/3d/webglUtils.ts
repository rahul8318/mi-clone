import * as THREE from 'three';

/**
 * Safely creates a WebGLRenderer with mobile-friendly defaults and returns null on failure.
 */
export function createSafeRenderer(
  container: HTMLElement,
  options: { shadows?: boolean } = {}
): { renderer: THREE.WebGLRenderer; isMobile: boolean } | null {
  try {
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const width = container.clientWidth || 320;
    const height = container.clientHeight || 380;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !isMobile,
      powerPreference: isMobile ? 'default' : 'high-performance',
    });

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));

    if (options.shadows && !isMobile) {
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }

    return { renderer, isMobile };
  } catch {
    return null;
  }
}

/**
 * Recursively disposes geometries, materials, and textures in a Three.js scene.
 */
export function disposeSceneResources(scene: THREE.Scene): void {
  scene.traverse((obj) => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.Points || obj instanceof THREE.Line) {
      obj.geometry?.dispose();
      const materials = Array.isArray(obj.material) ? obj.material : [obj.material];
      materials.forEach((mat) => {
        if (!mat) return;
        if ('map' in mat && mat.map instanceof THREE.Texture) {
          mat.map.dispose();
        }
        mat.dispose();
      });
    }
  });
}
