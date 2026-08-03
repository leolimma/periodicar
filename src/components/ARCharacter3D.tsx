import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ChemicalElement } from '../types';
import { CATEGORY_DETAILS } from '../data/elements';
import { Volume2, VolumeX, Sparkles, Play, RotateCcw } from 'lucide-react';

interface ARCharacter3DProps {
  element: ChemicalElement;
  onClose?: () => void;
}

export const ARCharacter3D: React.FC<ARCharacter3DProps> = ({ element }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [characterAction, setCharacterAction] = useState<'idle' | 'dance' | 'power'>('idle');
  const [speechText, setSpeechText] = useState(element.characterPersonality);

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

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Scene
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(0, 1.8, 7.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const charColorHex = parseInt((element.characterColor || '#3b82f6').replace('#', '0x'));

    const spotLight = new THREE.SpotLight(charColorHex, 4);
    spotLight.position.set(0, 10, 8);
    spotLight.angle = Math.PI / 4;
    scene.add(spotLight);

    const pointLight = new THREE.PointLight(charColorHex, 3, 20);
    pointLight.position.set(0, 2, 2);
    scene.add(pointLight);

    // Root Character Group
    const characterGroup = new THREE.Group();
    characterGroup.position.set(0, -0.8, 0);
    scene.add(characterGroup);

    // 1. Head (Robotic / Elemental Visor)
    const headGeo = new THREE.SphereGeometry(0.7, 32, 32);
    const headMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.2,
      metalness: 0.9
    });
    const headMesh = new THREE.Mesh(headGeo, headMat);
    headMesh.position.y = 2.4;
    characterGroup.add(headMesh);

    // Visor Face Plate
    const visorGeo = new THREE.CylinderGeometry(0.55, 0.55, 0.4, 32, 1, false, Math.PI * 0.2, Math.PI * 0.6);
    const visorMat = new THREE.MeshStandardMaterial({
      color: charColorHex,
      emissive: charColorHex,
      emissiveIntensity: 0.9,
      roughness: 0.1
    });
    const visorMesh = new THREE.Mesh(visorGeo, visorMat);
    visorMesh.position.set(0, 2.4, 0.2);
    characterGroup.add(visorMesh);

    // Crown / Antenna
    const antennaGeo = new THREE.ConeGeometry(0.12, 0.6, 16);
    const antennaMat = new THREE.MeshStandardMaterial({ color: charColorHex, emissive: charColorHex, emissiveIntensity: 0.5 });
    const antenna = new THREE.Mesh(antennaGeo, antennaMat);
    antenna.position.set(0, 3.2, 0);
    characterGroup.add(antenna);

    // 2. Torso (Metallic Body with Element Emblem Core)
    const torsoGeo = new THREE.CylinderGeometry(0.8, 0.6, 1.4, 32);
    const torsoMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.3,
      metalness: 0.8
    });
    const torsoMesh = new THREE.Mesh(torsoGeo, torsoMat);
    torsoMesh.position.y = 1.2;
    characterGroup.add(torsoMesh);

    // Elemental Core Orb in Chest
    const coreOrbGeo = new THREE.SphereGeometry(0.35, 24, 24);
    const coreOrbMat = new THREE.MeshStandardMaterial({
      color: charColorHex,
      emissive: charColorHex,
      emissiveIntensity: 1.0,
      roughness: 0.1
    });
    const coreOrb = new THREE.Mesh(coreOrbGeo, coreOrbMat);
    coreOrb.position.set(0, 1.3, 0.6);
    characterGroup.add(coreOrb);

    // 3. Orbiting Atomic Rings around Torso
    const ringGroup = new THREE.Group();
    ringGroup.position.set(0, 1.3, 0);
    characterGroup.add(ringGroup);

    const ringMat = new THREE.MeshBasicMaterial({ color: charColorHex, side: THREE.DoubleSide, transparent: true, opacity: 0.7 });
    
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.03, 16, 64), ringMat);
    ring1.rotation.x = Math.PI / 3;
    ringGroup.add(ring1);

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.03, 16, 64), ringMat);
    ring2.rotation.y = Math.PI / 4;
    ringGroup.add(ring2);

    // 4. Arms & Floating Hands
    const leftArmGeo = new THREE.SphereGeometry(0.25, 16, 16);
    const rightArmGeo = new THREE.SphereGeometry(0.25, 16, 16);
    const armMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.7 });

    const leftHand = new THREE.Mesh(leftArmGeo, armMat);
    leftHand.position.set(-1.2, 1.1, 0.2);
    characterGroup.add(leftHand);

    const rightHand = new THREE.Mesh(rightArmGeo, armMat);
    rightHand.position.set(1.2, 1.1, 0.2);
    characterGroup.add(rightHand);

    // 5. Floating Hover Base / Pedestal
    const baseGeo = new THREE.CylinderGeometry(1.1, 0.1, 0.4, 32);
    const baseMat = new THREE.MeshStandardMaterial({
      color: charColorHex,
      emissive: charColorHex,
      emissiveIntensity: 0.4,
      transparent: true,
      opacity: 0.8
    });
    const baseMesh = new THREE.Mesh(baseGeo, baseMat);
    baseMesh.position.y = 0.1;
    characterGroup.add(baseMesh);

    // Floating Particles Aura
    const particlesGeo = new THREE.BufferGeometry();
    const particleCount = 60;
    const posArray = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      posArray[i] = (Math.random() - 0.5) * 3;
      posArray[i + 1] = Math.random() * 3.5;
      posArray[i + 2] = (Math.random() - 0.5) * 3;
    }

    particlesGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMat = new THREE.PointsMaterial({
      size: 0.08,
      color: charColorHex,
      transparent: true,
      opacity: 0.8
    });
    const particleSystem = new THREE.Points(particlesGeo, particlesMat);
    characterGroup.add(particleSystem);

    // Animation Loop
    let clock = new THREE.Clock();
    let animId: number;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      // Idle float up and down
      characterGroup.position.y = -0.8 + Math.sin(time * 2) * 0.12;

      // Orbiting rings rotation
      ring1.rotation.z = time * 1.5;
      ring2.rotation.z = -time * 1.8;
      coreOrb.rotation.y = time * 3;

      // Particle system movement
      const positions = particleSystem.geometry.attributes.position.array as Float32Array;
      for (let i = 1; i < particleCount * 3; i += 3) {
        positions[i] += 0.015;
        if (positions[i] > 3.5) positions[i] = 0;
      }
      particleSystem.geometry.attributes.position.needsUpdate = true;

      // Special Actions
      if (characterAction === 'dance') {
        characterGroup.rotation.y = Math.sin(time * 6) * 0.4;
        leftHand.position.y = 1.1 + Math.sin(time * 8) * 0.3;
        rightHand.position.y = 1.1 + Math.cos(time * 8) * 0.3;
      } else if (characterAction === 'power') {
        characterGroup.rotation.y += 0.05;
        coreOrb.scale.setScalar(1 + Math.sin(time * 12) * 0.3);
      } else {
        // Subtle head turn
        headMesh.rotation.y = Math.sin(time * 1.2) * 0.2;
        visorMesh.rotation.y = Math.sin(time * 1.2) * 0.2;
        characterGroup.rotation.y = Math.sin(time * 0.5) * 0.1;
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
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [element, characterAction]);

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-between p-4 overflow-hidden">
      {/* Speech Bubble floating above character */}
      <div className="z-10 w-full max-w-sm bg-slate-900/90 backdrop-blur-md border border-slate-700/80 p-3 rounded-2xl shadow-2xl relative animate-bounce-slow">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
          <div className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-full animate-ping"
              style={{ backgroundColor: element.characterColor }}
            />
            <span className="text-sm font-bold text-white flex items-center gap-1">
              {element.characterName} <span className="text-xs font-mono opacity-70">({element.symbol})</span>
            </span>
          </div>
          <button
            onClick={isSpeaking ? stopSpeaking : speakPersonality}
            className={`p-1.5 rounded-lg border transition-all ${
              isSpeaking
                ? 'bg-red-500/20 text-red-400 border-red-500/40 animate-pulse'
                : 'bg-cyan-500/20 text-cyan-400 border-cyan-500/40 hover:bg-cyan-500/30'
            }`}
            title={isSpeaking ? 'Parar Voz' : 'Ouvir Personagem'}
          >
            {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>

        <p className="text-xs text-slate-200 leading-relaxed font-sans italic">
          "{speechText}"
        </p>

        {/* Bubble arrow pointing down to 3D character */}
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-slate-900/90 border-r border-b border-slate-700/80 rotate-45" />
      </div>

      {/* 3D Canvas Mount */}
      <div ref={mountRef} className="absolute inset-0 w-full h-full z-0 cursor-grab active:cursor-grabbing" />

      {/* Interactive Controls Bar */}
      <div className="z-10 w-full max-w-sm bg-slate-900/80 backdrop-blur-md p-2 rounded-xl border border-slate-800/80 flex items-center justify-around gap-2 shadow-lg">
        <button
          onClick={() => setCharacterAction('idle')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all ${
            characterAction === 'idle'
              ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <RotateCcw className="w-3.5 h-3.5" /> Normal
        </button>

        <button
          onClick={() => setCharacterAction('dance')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all ${
            characterAction === 'dance'
              ? 'bg-purple-500 text-white font-bold shadow-md shadow-purple-500/20'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <Play className="w-3.5 h-3.5" /> Dançar
        </button>

        <button
          onClick={() => setCharacterAction('power')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all ${
            characterAction === 'power'
              ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" /> Carga Atômica
        </button>
      </div>
    </div>
  );
};
