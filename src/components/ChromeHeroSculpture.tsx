'use client';

import { useEffect, useRef, useState } from 'react';

export function ChromeHeroSculpture() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;
    if (prefersReduced || isMobile) {
      setFallback(true);
      return;
    }

    let animationId = 0;
    let cleanup: (() => void) | undefined;

    import('three')
      .then((THREE) => {
        if (!mountRef.current) return;
        const width = container.clientWidth || 440;
        const height = container.clientHeight || 440;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
        camera.position.z = 5.6;

        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        const group = new THREE.Group();
        scene.add(group);

        const metalMat = new THREE.MeshStandardMaterial({
          color: 0xc7ccd2,
          metalness: 0.92,
          roughness: 0.22,
        });

        const darkMetalMat = new THREE.MeshStandardMaterial({
          color: 0x34383e,
          metalness: 0.85,
          roughness: 0.35,
        });

        // Outer machined precision ring
        const outerRing = new THREE.Mesh(new THREE.TorusGeometry(1.72, 0.06, 24, 96), metalMat);
        group.add(outerRing);

        // Inner tilted gyroscope ring
        const midRing = new THREE.Mesh(new THREE.TorusGeometry(1.28, 0.045, 20, 72), darkMetalMat);
        midRing.rotation.x = Math.PI / 3;
        midRing.rotation.y = Math.PI / 5;
        group.add(midRing);

        // Central faceted titanium prism core
        const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.68, 0), metalMat);
        group.add(core);

        // Wireframe precision cage
        const wireMat = new THREE.MeshBasicMaterial({
          color: 0x858b93,
          wireframe: true,
          transparent: true,
          opacity: 0.28,
        });
        const cage = new THREE.Mesh(new THREE.IcosahedronGeometry(1.02, 1), wireMat);
        group.add(cage);

        // Studio cold lighting
        const keyLight = new THREE.DirectionalLight(0xf0f2f4, 2.8);
        keyLight.position.set(4, 5, 5);
        scene.add(keyLight);

        const rimLight = new THREE.DirectionalLight(0xc7ccd2, 1.6);
        rimLight.position.set(-5, -3, 3);
        scene.add(rimLight);

        const ambient = new THREE.AmbientLight(0x858b93, 0.7);
        scene.add(ambient);

        let targetX = 0;
        let targetY = 0;
        const onPointerMove = (e: MouseEvent) => {
          const rect = container.getBoundingClientRect();
          targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.7;
          targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.7;
        };
        window.addEventListener('mousemove', onPointerMove, { passive: true });

        const animate = () => {
          animationId = requestAnimationFrame(animate);
          outerRing.rotation.z += 0.0025;
          midRing.rotation.y += 0.004;
          midRing.rotation.x += 0.002;
          core.rotation.y -= 0.005;
          core.rotation.x += 0.0025;
          cage.rotation.y += 0.0018;

          group.rotation.y += (targetX - group.rotation.y) * 0.04;
          group.rotation.x += (targetY - group.rotation.x) * 0.04;

          renderer.render(scene, camera);
        };
        animate();

        const onResize = () => {
          if (!container) return;
          const w = container.clientWidth || 440;
          const h = container.clientHeight || 440;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };
        window.addEventListener('resize', onResize);

        cleanup = () => {
          cancelAnimationFrame(animationId);
          window.removeEventListener('mousemove', onPointerMove);
          window.removeEventListener('resize', onResize);
          renderer.dispose();
        };
      })
      .catch(() => {
        setFallback(true);
      });

    return () => {
      if (cleanup) cleanup();
    };
  }, []);

  if (fallback) {
    return (
      <div className="relative flex h-64 w-64 sm:h-80 sm:w-80 items-center justify-center mx-auto">
        <svg viewBox="0 0 280 280" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="chromeStroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F0F2F4" />
              <stop offset="50%" stopColor="#858B93" />
              <stop offset="100%" stopColor="#34383E" />
            </linearGradient>
          </defs>
          <circle cx="140" cy="140" r="118" fill="none" stroke="url(#chromeStroke)" strokeWidth="2.5" />
          <circle cx="140" cy="140" r="92" fill="none" stroke="#858B93" strokeWidth="1" strokeDasharray="4 6" />
          <polygon points="140,46 218,140 140,234 62,140" fill="none" stroke="#C7CCD2" strokeWidth="1.5" />
          <polygon points="140,86 184,140 140,194 96,140" fill="#17191D" stroke="#F0F2F4" strokeWidth="1.2" />
          <line x1="20" y1="140" x2="260" y2="140" stroke="#34383E" strokeWidth="1" />
          <line x1="140" y1="20" x2="140" y2="260" stroke="#34383E" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative h-[360px] w-full max-w-[440px] mx-auto select-none">
      <div ref={mountRef} className="h-full w-full" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 border border-[#C7CCD2]/10">
        <span className="absolute top-2 left-3 font-mono text-[10px] tracking-[0.2em] text-[#858B93]">
          AXIS // 01-TI
        </span>
        <span className="absolute bottom-2 right-3 font-mono text-[10px] tracking-[0.2em] text-[#858B93]">
          CHROME NOIR EDITION
        </span>
      </div>
    </div>
  );
}
