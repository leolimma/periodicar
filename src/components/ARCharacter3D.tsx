import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ChemicalElement } from '../types';
import { CATEGORY_DETAILS } from '../data/elements';
import { Volume2, VolumeX, Sparkles, Play, RotateCcw, ZoomIn, ZoomOut, Move } from 'lucide-react';

interface ARCharacter3DProps {
  element: ChemicalElement;
  onClose?: () => void;
}

export const ARCharacter3D: React.FC<ARCharacter3DProps> = ({ element }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [characterAction, setCharacterAction] = useState<'idle' | 'dance' | 'power'>('idle');
  const [speechText, setSpeechText] = useState(element.characterPersonality);
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  // Use refs to avoid tearing down the WebGL scene on action change
  const actionRef = useRef<'idle' | 'dance' | 'power'>('idle');
  actionRef.current = characterAction;

  const targetRotationRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const currentRotationRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const isDraggingRef = useRef<boolean>(false);
  const previousPointerPositionRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    setSpeechText(element.characterPersonality);
  }, [element]);

  // Handle Speech Synthesis
  const speakPersonality = () => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(speechText);
    utterance.lang = 'pt-BR';
    utterance.rate = 1.0;
    utterance.pitch = 1.1;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  // Safe color parser
  const getHexColor = (colorStr?: string, defaultHex = 0x4f46e5) => {
    if (!colorStr) return defaultHex;
    const clean = colorStr.replace('#', '');
    const val = parseInt(clean, 16);
    return isNaN(val) ? defaultHex : val;
  };

  // Helper to create a 3D Texture with the Element Symbol & Atomic Number
  const createElementBadgeTexture = (elem: ChemicalElement) => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    if (ctx) {
      // Rounded Card Background
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.roundRect(16, 16, 480, 480, 48);
      ctx.fill();

      // Category Color Border
      const catInfo = CATEGORY_DETAILS[elem.category];
      const borderColor = catInfo?.color || '#6366f1';
      ctx.strokeStyle = borderColor;
      ctx.lineWidth = 16;
      ctx.stroke();

      // Atomic Number (Top Left)
      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 44px monospace';
      ctx.fillText(`#${elem.number}`, 48, 88);

      // Element Symbol (Center Huge)
      ctx.fillStyle = '#ffffff';
      ctx.font = 'black 180px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(elem.symbol, 256, 256);

      // Element Name (Bottom)
      ctx.fillStyle = borderColor;
      ctx.font = 'bold 40px sans-serif';
      ctx.fillText(elem.name.toUpperCase(), 256, 410);
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    return texture;
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Reset rotation targets
    targetRotationRef.current = { x: 0, y: 0 };
    currentRotationRef.current = { x: 0, y: 0 };

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(0, 1.8, 7.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    // Color Setup
    const categoryInfo = CATEGORY_DETAILS[element.category];
    const categoryHex = getHexColor(categoryInfo?.color, 0x6366f1);
    const charColorHex = getHexColor(element.characterColor, categoryHex);

    // High Brightness Lighting for Crisp AR Visualization
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const mainSpotLight = new THREE.SpotLight(0xffffff, 5);
    mainSpotLight.position.set(0, 12, 10);
    mainSpotLight.angle = Math.PI / 3;
    mainSpotLight.penumbra = 0.5;
    scene.add(mainSpotLight);

    const colorPointLight = new THREE.PointLight(charColorHex, 4, 15);
    colorPointLight.position.set(0, 2, 3);
    scene.add(colorPointLight);

    const rimLight = new THREE.DirectionalLight(charColorHex, 2);
    rimLight.position.set(-5, 5, -5);
    scene.add(rimLight);

    // Root Character Group
    const characterGroup = new THREE.Group();
    characterGroup.position.set(0, -0.8, 0);
    scene.add(characterGroup);

    // 1. Head Structure (Robotic / Crystal depending on element)
    const isNoble = element.category === 'noble-gas';
    const isMetal = element.category.includes('metal');

    const headGeo = isNoble
      ? new THREE.IcosahedronGeometry(0.75, 2)
      : isMetal
      ? new THREE.BoxGeometry(1.2, 1.0, 1.0)
      : new THREE.SphereGeometry(0.75, 32, 32);

    const headMat = new THREE.MeshStandardMaterial({
      color: isNoble ? charColorHex : 0x1e293b,
      roughness: isMetal ? 0.1 : 0.3,
      metalness: isMetal ? 0.9 : 0.4,
      emissive: isNoble ? charColorHex : 0x000000,
      emissiveIntensity: isNoble ? 0.5 : 0
    });
    const headMesh = new THREE.Mesh(headGeo, headMat);
    headMesh.position.y = 2.4;
    characterGroup.add(headMesh);

    // Visor / Face Plate
    const visorGeo = new THREE.CylinderGeometry(0.55, 0.55, 0.35, 32, 1, false, Math.PI * 0.2, Math.PI * 0.6);
    const visorMat = new THREE.MeshStandardMaterial({
      color: charColorHex,
      emissive: charColorHex,
      emissiveIntensity: 0.9,
      roughness: 0.1
    });
    const visorMesh = new THREE.Mesh(visorGeo, visorMat);
    visorMesh.position.set(0, 2.4, 0.25);
    characterGroup.add(visorMesh);

    // Antenna / Crest
    const antennaGeo = new THREE.ConeGeometry(0.12, 0.7, 16);
    const antennaMat = new THREE.MeshStandardMaterial({ color: charColorHex, emissive: charColorHex, emissiveIntensity: 0.6 });
    const antenna = new THREE.Mesh(antennaGeo, antennaMat);
    antenna.position.set(0, 3.25, 0);
    characterGroup.add(antenna);

    // 2. Torso with Metallic Armor
    const torsoGeo = new THREE.CylinderGeometry(0.85, 0.65, 1.4, 32);
    const torsoMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.3,
      metalness: 0.8
    });
    const torsoMesh = new THREE.Mesh(torsoGeo, torsoMat);
    torsoMesh.position.y = 1.2;
    characterGroup.add(torsoMesh);

    // 3. Floating 3D Element Emblem Badge on Torso
    const badgeTexture = createElementBadgeTexture(element);
    const badgeGeo = new THREE.PlaneGeometry(0.75, 0.75);
    const badgeMat = new THREE.MeshBasicMaterial({
      map: badgeTexture,
      transparent: true,
      side: THREE.DoubleSide
    });
    const badgeMesh = new THREE.Mesh(badgeGeo, badgeMat);
    badgeMesh.position.set(0, 1.3, 0.72);
    characterGroup.add(badgeMesh);

    // 4. Orbiting Atomic Rings around Torso
    const ringGroup = new THREE.Group();
    ringGroup.position.set(0, 1.3, 0);
    characterGroup.add(ringGroup);

    const ringMat = new THREE.MeshBasicMaterial({ color: charColorHex, side: THREE.DoubleSide, transparent: true, opacity: 0.8 });
    
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.035, 16, 64), ringMat);
    ring1.rotation.x = Math.PI / 3;
    ringGroup.add(ring1);

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.035, 16, 64), ringMat);
    ring2.rotation.y = Math.PI / 4;
    ringGroup.add(ring2);

    // 5. Floating Hands & Pauldrons
    const armMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.8, roughness: 0.2 });
    
    const leftHand = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 16), armMat);
    leftHand.position.set(-1.25, 1.1, 0.2);
    characterGroup.add(leftHand);

    const rightHand = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 16), armMat);
    rightHand.position.set(1.25, 1.1, 0.2);
    characterGroup.add(rightHand);

    // Floating Orbs in Hands
    const handOrbGeo = new THREE.SphereGeometry(0.15, 16, 16);
    const handOrbMat = new THREE.MeshStandardMaterial({ color: charColorHex, emissive: charColorHex, emissiveIntensity: 1 });
    
    const leftHandOrb = new THREE.Mesh(handOrbGeo, handOrbMat);
    leftHandOrb.position.set(-1.25, 1.35, 0.2);
    characterGroup.add(leftHandOrb);

    const rightHandOrb = new THREE.Mesh(handOrbGeo, handOrbMat);
    rightHandOrb.position.set(1.25, 1.35, 0.2);
    characterGroup.add(rightHandOrb);

    // 6. Floating Hover Pedestal & Light Beam
    const baseGeo = new THREE.CylinderGeometry(1.2, 0.1, 0.35, 32);
    const baseMat = new THREE.MeshStandardMaterial({
      color: charColorHex,
      emissive: charColorHex,
      emissiveIntensity: 0.5,
      transparent: true,
      opacity: 0.85
    });
    const baseMesh = new THREE.Mesh(baseGeo, baseMat);
    baseMesh.position.y = 0.1;
    characterGroup.add(baseMesh);

    // Particle Aura
    const particleCount = 70;
    const particlesGeo = new THREE.BufferGeometry();
    const posArray = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      posArray[i] = (Math.random() - 0.5) * 3.2;
      posArray[i + 1] = Math.random() * 3.8;
      posArray[i + 2] = (Math.random() - 0.5) * 3.2;
    }

    particlesGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMat = new THREE.PointsMaterial({
      size: 0.09,
      color: charColorHex,
      transparent: true,
      opacity: 0.85
    });
    const particleSystem = new THREE.Points(particlesGeo, particlesMat);
    characterGroup.add(particleSystem);

    // Pointer Event Handlers for Drag-to-Rotate Interaction
    const handlePointerDown = (e: PointerEvent) => {
      isDraggingRef.current = true;
      previousPointerPositionRef.current = { x: e.clientX, y: e.clientY };
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!isDraggingRef.current) return;
      const deltaX = e.clientX - previousPointerPositionRef.current.x;
      const deltaY = e.clientY - previousPointerPositionRef.current.y;

      targetRotationRef.current.y += deltaX * 0.01;
      targetRotationRef.current.x += deltaY * 0.005;

      // Clamp vertical rotation so it stays pleasant
      targetRotationRef.current.x = Math.max(-0.5, Math.min(0.5, targetRotationRef.current.x));

      previousPointerPositionRef.current = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = () => {
      isDraggingRef.current = false;
    };

    const domElem = renderer.domElement;
    domElem.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);

    // Animation Loop
    let clock = new THREE.Clock();
    let animId: number;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();
      const action = actionRef.current;

      // Smooth rotation dampening towards target rotation
      currentRotationRef.current.y += (targetRotationRef.current.y - currentRotationRef.current.y) * 0.1;
      currentRotationRef.current.x += (targetRotationRef.current.x - currentRotationRef.current.x) * 0.1;

      characterGroup.rotation.y = currentRotationRef.current.y;
      characterGroup.rotation.x = currentRotationRef.current.x;

      // Floating Y position animation
      characterGroup.position.y = -0.8 + Math.sin(time * 2) * 0.12;

      // Orbiting rings animation
      ring1.rotation.z = time * 1.5;
      ring2.rotation.z = -time * 1.8;

      // Hand Orbs bobbing
      leftHandOrb.position.y = 1.35 + Math.sin(time * 3) * 0.08;
      rightHandOrb.position.y = 1.35 + Math.cos(time * 3) * 0.08;

      // Particle system movement
      const positions = particleSystem.geometry.attributes.position.array as Float32Array;
      for (let i = 1; i < particleCount * 3; i += 3) {
        positions[i] += 0.015;
        if (positions[i] > 3.8) positions[i] = 0;
      }
      particleSystem.geometry.attributes.position.needsUpdate = true;

      // Special Actions
      if (action === 'dance') {
        targetRotationRef.current.y += 0.03;
        leftHand.position.y = 1.1 + Math.sin(time * 8) * 0.35;
        rightHand.position.y = 1.1 + Math.cos(time * 8) * 0.35;
      } else if (action === 'power') {
        targetRotationRef.current.y += 0.06;
        badgeMesh.scale.setScalar(1 + Math.sin(time * 10) * 0.15);
      } else {
        // Subtle idle head animation
        headMesh.rotation.y = Math.sin(time * 1.2) * 0.15;
        visorMesh.rotation.y = Math.sin(time * 1.2) * 0.15;
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      domElem.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);

      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [element]);

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-between p-4 overflow-hidden select-none">
      {/* Speech Bubble floating above character */}
      <div className="z-10 w-full max-w-sm bg-white/95 backdrop-blur-md border border-slate-200 p-3.5 rounded-2xl shadow-xl relative animate-bounce-slow text-slate-900">
        <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-2">
          <div className="flex items-center gap-2">
            <span
              className="w-3.5 h-3.5 rounded-full animate-ping"
              style={{ backgroundColor: element.characterColor || '#4f46e5' }}
            />
            <span className="text-sm font-black text-slate-900 flex items-center gap-1 font-sans">
              {element.characterName} <span className="text-xs font-mono font-bold text-indigo-600">({element.symbol})</span>
            </span>
          </div>
          <button
            onClick={isSpeaking ? stopSpeaking : speakPersonality}
            className={`p-2 rounded-xl border transition-all ${
              isSpeaking
                ? 'bg-red-100 text-red-600 border-red-300 animate-pulse'
                : 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100'
            }`}
            title={isSpeaking ? 'Parar Voz' : 'Ouvir Personagem'}
          >
            {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>

        <p className="text-xs text-slate-700 leading-relaxed font-sans italic font-medium">
          "{speechText}"
        </p>

        {/* Bubble arrow pointing down */}
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white/95 border-r border-b border-slate-200 rotate-45" />
      </div>

      {/* 3D Canvas Mount */}
      <div
        ref={mountRef}
        className="absolute inset-0 w-full h-full z-0 cursor-grab active:cursor-grabbing touch-none"
      />

      {/* Helper instruction overlay */}
      <div className="z-10 bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-mono px-3 py-1 rounded-full border border-slate-700 flex items-center gap-1.5 pointer-events-none shadow-md">
        <Move className="w-3.5 h-3.5 text-amber-400" />
        Arraste no ecrã para girar o avatar 3D
      </div>

      {/* Interactive Controls Bar */}
      <div className="z-10 w-full max-w-md bg-white/95 backdrop-blur-md p-2 rounded-2xl border border-slate-200 flex items-center justify-between gap-2 shadow-xl">
        <button
          onClick={() => setCharacterAction('idle')}
          className={`px-3 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 transition-all ${
            characterAction === 'idle'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <RotateCcw className="w-3.5 h-3.5" /> Posicionar
        </button>

        <button
          onClick={() => setCharacterAction('dance')}
          className={`px-3 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 transition-all ${
            characterAction === 'dance'
              ? 'bg-purple-600 text-white shadow-md'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <Play className="w-3.5 h-3.5" /> Dançar
        </button>

        <button
          onClick={() => setCharacterAction('power')}
          className={`px-3 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 transition-all ${
            characterAction === 'power'
              ? 'bg-amber-500 text-white shadow-md'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" /> Carga
        </button>
      </div>
    </div>
  );
};
