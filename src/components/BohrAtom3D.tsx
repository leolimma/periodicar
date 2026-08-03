import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { ChemicalElement } from '../types';
import { CATEGORY_DETAILS } from '../data/elements';

interface BohrAtom3DProps {
  element: ChemicalElement;
  width?: number;
  height?: number;
}

export const BohrAtom3D: React.FC<BohrAtom3DProps> = ({ element, width = 360, height = 280 }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 18);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(
      CATEGORY_DETAILS[element.category]?.color || '#3b82f6',
      3,
      50
    );
    pointLight.position.set(0, 0, 0);
    scene.add(pointLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.2);
    directionalLight.position.set(5, 10, 7);
    scene.add(directionalLight);

    // Group holding the atom
    const atomGroup = new THREE.Group();
    scene.add(atomGroup);

    // Nucleus (protons + neutrons)
    const nucleusGroup = new THREE.Group();
    atomGroup.add(nucleusGroup);

    const elemColorHex = parseInt(
      (CATEGORY_DETAILS[element.category]?.color || '#3b82f6').replace('#', '0x')
    );

    // Core glowing sphere
    const coreGeo = new THREE.SphereGeometry(1.2, 32, 32);
    const coreMat = new THREE.MeshStandardMaterial({
      color: elemColorHex,
      emissive: elemColorHex,
      emissiveIntensity: 0.6,
      roughness: 0.2,
      metalness: 0.8
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    nucleusGroup.add(coreMesh);

    // Nucleon particles (representing protons and neutrons)
    const nucleonCount = Math.min(element.number, 24); // Cap visual particles for clarity
    const protonMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.3 });
    const neutronMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.3 });

    for (let i = 0; i < nucleonCount; i++) {
      const radius = 0.8 + Math.random() * 0.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);

      const particleGeo = new THREE.SphereGeometry(0.28, 16, 16);
      const isProton = i % 2 === 0;
      const particle = new THREE.Mesh(particleGeo, isProton ? protonMat : neutronMat);
      particle.position.set(x, y, z);
      nucleusGroup.add(particle);
    }

    // Electron Shells (Orbitals & Electrons)
    const shellRadii = [2.8, 4.2, 5.6, 7.0, 8.4, 9.8, 11.2];
    const electronMeshes: { mesh: THREE.Mesh; radius: number; speed: number; angle: number; tiltX: number; tiltY: number }[] = [];

    const electronGeo = new THREE.SphereGeometry(0.18, 16, 16);
    const electronMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.8,
      roughness: 0.1
    });

    element.electronsPerShell.forEach((electronCount, shellIdx) => {
      const radius = shellRadii[shellIdx] || 3 + shellIdx * 1.4;
      const tiltX = (shellIdx * Math.PI) / 5;
      const tiltY = (shellIdx * Math.PI) / 3;

      // Orbital Ring
      const ringGeo = new THREE.RingGeometry(radius - 0.03, radius + 0.03, 64);
      const ringMat = new THREE.MeshBasicMaterial({
        color: elemColorHex,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.35
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = tiltX;
      ringMesh.rotation.y = tiltY;
      atomGroup.add(ringMesh);

      // Add Electrons on this ring
      for (let e = 0; e < electronCount; e++) {
        const initialAngle = (e / electronCount) * Math.PI * 2;
        const eMesh = new THREE.Mesh(electronGeo, electronMat);

        electronMeshes.push({
          mesh: eMesh,
          radius,
          speed: 1.2 + shellIdx * 0.3,
          angle: initialAngle,
          tiltX,
          tiltY
        });

        atomGroup.add(eMesh);
      }
    });

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();

      // Rotate whole atom
      atomGroup.rotation.y += delta * 0.4;
      nucleusGroup.rotation.x += delta * 0.6;

      // Move electrons along orbits
      electronMeshes.forEach(item => {
        item.angle += delta * item.speed;
        const x = item.radius * Math.cos(item.angle);
        const y = item.radius * Math.sin(item.angle);

        // Apply orbit tilt matrix
        const pos = new THREE.Vector3(x, y, 0);
        pos.applyAxisAngle(new THREE.Vector3(1, 0, 0), item.tiltX);
        pos.applyAxisAngle(new THREE.Vector3(0, 1, 0), item.tiltY);

        item.mesh.position.copy(pos);
      });

      renderer.render(scene, camera);
    };

    animate();

    // Mouse rotation interaction
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const handleMouseDown = (e: MouseEvent) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - previousMousePosition.x;
      const deltaY = e.clientY - previousMousePosition.y;

      atomGroup.rotation.y += deltaX * 0.01;
      atomGroup.rotation.x += deltaY * 0.01;

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    const domEl = renderer.domElement;
    domEl.style.cursor = 'grab';
    domEl.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      domEl.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);

      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [element, width, height]);

  return (
    <div className="relative flex flex-col items-center justify-center bg-slate-900 rounded-2xl border border-slate-200 p-2 shadow-lg overflow-hidden">
      <div ref={mountRef} className="w-full flex justify-center items-center h-[280px]" />
      <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full border border-slate-200 text-xs font-mono font-bold text-slate-800 flex items-center gap-2 shadow-sm">
        <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse" />
        Modelo Atômico de Bohr 3D (Arraste para girar)
      </div>
      <div className="w-full text-center text-[11px] text-slate-300 py-1.5 bg-slate-950/80 border-t border-slate-800 font-mono">
        Prótons / Nêutrons: <span className="text-red-400 font-bold">{element.number}</span> | Elétrons por Camada: <span className="text-cyan-300 font-mono font-bold">{element.electronsPerShell.join(' - ')}</span>
      </div>
    </div>
  );
};
