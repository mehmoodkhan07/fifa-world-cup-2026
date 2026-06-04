/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ZoomIn, ZoomOut, RotateCcw, Compass, MapPin, Eye, Camera, Info, ShieldAlert } from 'lucide-react';

export default function StadiumTour() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [currentView, setCurrentView] = useState<'panoramic' | 'pitch' | 'suite' | 'press'>('panoramic');
  const [lightsOn, setLightsOn] = useState(true);
  const [crowdIntensity, setCrowdIntensity] = useState<'dense' | 'medium' | 'empty'>('dense');
  const [isOrbiting, setIsOrbiting] = useState(true);
  const [isRotating, setIsRotating] = useState(false);

  // Animation and camera coordinate refs
  const mouseRef = useRef({ x: 0, y: 0, scale: 1 });
  const cameraTargetPos = useRef(new THREE.Vector3(0, 45, 75));
  const cameraCurrentPos = useRef(new THREE.Vector3(0, 45, 75));
  const rotationAngle = useRef(0);

  useEffect(() => {
    if (!containerRef.current) return;

    // 1. Initialize Scene, Camera, and Renderer
    const width = containerRef.current.clientWidth || 800;
    const height = 450;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#030712'); // Slate-950 background
    scene.fog = new THREE.FogExp2('#030712', 0.005);

    const camera = new THREE.PerspectiveCamera(45, width / height, 1, 1000);
    camera.position.copy(cameraCurrentPos.current);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    containerRef.current.innerHTML = '';
    containerRef.current.appendChild(renderer.domElement);

    // 2. Add Lighting Setup
    const ambientLight = new THREE.AmbientLight('#ffffff', lightsOn ? 0.4 : 0.05);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight('#ffffff', lightsOn ? 1.2 : 0.1);
    directionalLight.position.set(0, 100, 50);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    // Add four stadium floodlight towers at the corners
    const floodlightColor = lightsOn ? '#bae6fd' : '#1e293b'; // light sky blue vs dark slate
    const addFloodlight = (x: number, z: number, targetX: number, targetZ: number) => {
      // Light source
      const spotLight = new THREE.SpotLight(floodlightColor, lightsOn ? 40 : 0.5, 120, Math.PI / 4, 0.5, 1);
      spotLight.position.set(x, 40, z);
      const target = new THREE.Object3D();
      target.position.set(targetX, 0, targetZ);
      scene.add(target);
      spotLight.target = target;
      scene.add(spotLight);

      // Visual tower pole
      const poleGeo = new THREE.CylinderGeometry(0.8, 1.5, 40, 8);
      const poleMat = new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.8 });
      const pole = new THREE.Mesh(poleGeo, poleMat);
      pole.position.set(x, 20, z);
      scene.add(pole);

      // Light head fixture
      const headGeo = new THREE.BoxGeometry(4, 3, 2);
      const headMat = new THREE.MeshStandardMaterial({ color: '#1e293b' });
      const head = new THREE.Mesh(headGeo, headMat);
      head.position.set(x, 40, z);
      head.lookAt(new THREE.Vector3(targetX, 0, targetZ));
      scene.add(head);
    };

    addFloodlight(-45, -35, -15, -10);
    addFloodlight(45, -35, 15, -10);
    addFloodlight(-45, 35, -15, 10);
    addFloodlight(45, 35, 15, 10);

    // 3. Build Stadium Pitch (Soccer Field)
    const pitchWidth = 64;
    const pitchLength = 96;
    const pitchGeo = new THREE.PlaneGeometry(pitchLength, pitchWidth);
    const pitchMat = new THREE.MeshStandardMaterial({ 
      color: '#15803d', // Grass green
      roughness: 0.9,
      side: THREE.DoubleSide
    });
    const fieldPitchMesh = new THREE.Mesh(pitchGeo, pitchMat);
    fieldPitchMesh.rotation.x = -Math.PI / 2;
    fieldPitchMesh.receiveShadow = true;
    scene.add(fieldPitchMesh);

    // Add Field Markers (White lines)
    const markerGroup = new THREE.Group();
    // Center circle
    const circleGeo = new THREE.RingGeometry(9.15, 9.35, 32);
    const lineMat = new THREE.MeshBasicMaterial({ color: '#f8fafc', side: THREE.DoubleSide });
    const centerCircle = new THREE.Mesh(circleGeo, lineMat);
    centerCircle.rotation.x = -Math.PI / 2;
    centerCircle.position.y = 0.05;
    markerGroup.add(centerCircle);

    // Midfield line
    const midLineGeo = new THREE.PlaneGeometry(0.2, pitchWidth);
    const midLine = new THREE.Mesh(midLineGeo, lineMat);
    midLine.rotation.x = -Math.PI / 2;
    midLine.position.y = 0.05;
    markerGroup.add(midLine);

    // Boundary lines
    const borderGeo = new THREE.RingGeometry(pitchLength / 2 - 0.2, pitchLength / 2 + 0.2, 4);
    const border = new THREE.Mesh(new THREE.BoxGeometry(pitchLength, 0.01, 0.3), lineMat);
    border.position.set(0, 0.02, 0);
    markerGroup.add(border);

    scene.add(markerGroup);

    // 4. Build Stadium Seating Bowl (Spectator Rings)
    const ringMaterial = new THREE.MeshStandardMaterial({ 
      color: '#1e293b', // Deep slate seats
      roughness: 0.7 
    });

    const standsGroup = new THREE.Group();

    // Create concentric tiered rows
    const tierCounts = crowdIntensity === 'dense' ? 3 : crowdIntensity === 'medium' ? 1.5 : 0.1;
    for (let r = 0; r < 4; r++) {
      const ringHeight = (r + 1) * 6;
      const innerSizeX = pitchLength + 10 + r * 8;
      const innerSizeZ = pitchWidth + 10 + r * 8;

      // Outer Stand box
      const standGeo = new THREE.BoxGeometry(innerSizeX, ringHeight, 1.2);
      
      // Top Stand
      const standTop = new THREE.Mesh(standGeo, ringMaterial);
      standTop.position.set(0, ringHeight / 2, -innerSizeZ / 2);
      standsGroup.add(standTop);

      // Bottom Stand
      const standBottom = new THREE.Mesh(standGeo, ringMaterial);
      standBottom.position.set(0, ringHeight / 2, innerSizeZ / 2);
      standsGroup.add(standBottom);

      // Left Stand
      const standGeoSide = new THREE.BoxGeometry(1.2, ringHeight, innerSizeZ);
      const standLeft = new THREE.Mesh(standGeoSide, ringMaterial);
      standLeft.position.set(-innerSizeX / 2, ringHeight / 2, 0);
      standsGroup.add(standLeft);

      // Right Stand
      const standRight = new THREE.Mesh(standGeoSide, ringMaterial);
      standRight.position.set(innerSizeX / 2, ringHeight / 2, 0);
      standsGroup.add(standRight);

      // Populate Crowd particles (little colored spheres representing individual fans)
      if (crowdIntensity !== 'empty') {
        const fanColors = ['#ef4444', '#f59e0b', '#3b82f6', '#10b981', '#f8fafc', '#ffffff'];
        const numFans = (r + 1) * 30;
        const fanGeo = new THREE.SphereGeometry(0.35, 4, 4);

        for (let f = 0; f < numFans; f++) {
          const randColor = fanColors[Math.floor(Math.random() * fanColors.length)];
          const fanMat = new THREE.MeshBasicMaterial({ color: randColor });
          const fanMesh = new THREE.Mesh(fanGeo, fanMat);

          // Position around row
          const sideChance = Math.random();
          if (sideChance < 0.25) { // Top stand
            fanMesh.position.set(
              (Math.random() - 0.5) * innerSizeX, 
              ringHeight + 0.5, 
              -innerSizeZ / 2 + (Math.random() - 0.5) * 1.5
            );
          } else if (sideChance < 0.5) { // Bottom stand
            fanMesh.position.set(
              (Math.random() - 0.5) * innerSizeX, 
              ringHeight + 0.5, 
              innerSizeZ / 2 + (Math.random() - 0.5) * 1.5
            );
          } else if (sideChance < 0.75) { // Left stand
            fanMesh.position.set(
              -innerSizeX / 2 + (Math.random() - 0.5) * 1.5, 
              ringHeight + 0.5, 
              (Math.random() - 0.5) * innerSizeZ
            );
          } else { // Right stand
            fanMesh.position.set(
              innerSizeX / 2 + (Math.random() - 0.5) * 1.5, 
              ringHeight + 0.5, 
              (Math.random() - 0.5) * innerSizeZ
            );
          }

          standsGroup.add(fanMesh);
        }
      }
    }

    scene.add(standsGroup);

    // 5. Add Scoreboards on North & South corners
    const buildScoreboard = (x: number, y: number, z: number, ry: number) => {
      const boardGeo = new THREE.BoxGeometry(16, 8, 0.5);
      const boardMat = new THREE.MeshStandardMaterial({ color: '#090d16', roughness: 0.5 });
      const screenMesh = new THREE.Mesh(boardGeo, boardMat);
      screenMesh.position.set(x, y, z);
      screenMesh.rotation.y = ry;
      
      // Giant neon target screens inside scoreboards
      const displayGeo = new THREE.PlaneGeometry(15, 7.2);
      const displayMat = new THREE.MeshBasicMaterial({ 
        color: '#f59e0b', 
        transparent: true,
        opacity: 0.85
      });
      const displayScreen = new THREE.Mesh(displayGeo, displayMat);
      displayScreen.position.set(x, y, z + (z > 0 ? -0.3 : 0.3));
      displayScreen.rotation.y = ry;
      scene.add(displayScreen);
      scene.add(screenMesh);
    };

    buildScoreboard(0, 32, -58, 0);
    buildScoreboard(0, 32, 58, Math.PI);

    // 6. Handle custom camera motions & presets
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      camera.aspect = w / height;
      camera.updateProjectionMatrix();
      renderer.setSize(w, height);
    };
    window.addEventListener('resize', handleResize);

    // Handle mouse rotational movements
    let lastX = 0;
    let lastY = 0;
    let yaw = 0;
    let pitch = 0;

    const onMouseDown = (e: MouseEvent) => {
      setIsRotating(true);
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isRotating) return;
      const deltaX = e.clientX - lastX;
      const deltaY = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;

      rotationAngle.current += deltaX * 0.005;
      cameraCurrentPos.current.y = Math.max(5, Math.min(90, cameraCurrentPos.current.y - deltaY * 0.25));
    };

    const onMouseUp = () => {
      setIsRotating(false);
    };

    const domElem = renderer.domElement;
    domElem.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    // Set interactive coordinates according to view states
    if (currentView === 'panoramic') {
      cameraTargetPos.current.set(0, 52, 105);
    } else if (currentView === 'pitch') {
      cameraTargetPos.current.set(-15, 3, 20);
    } else if (currentView === 'suite') {
      cameraTargetPos.current.set(38, 22, 45);
    } else if (currentView === 'press') {
      cameraTargetPos.current.set(0, 38, -62);
    }

    // 7. Render/Animation Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Smooth camera interpolation
      if (isOrbiting && currentView === 'panoramic' && !isRotating) {
        rotationAngle.current += 0.0015; // Slow spin active
      }

      // Compute standard coordinates
      if (!isRotating) {
        const radius = currentView === 'panoramic' ? 115 : currentView === 'suite' ? 62 : 45;
        const targetX = Math.sin(rotationAngle.current) * radius;
        const targetZ = Math.cos(rotationAngle.current) * radius;
        
        cameraCurrentPos.current.x += (targetX - cameraCurrentPos.current.x) * 0.05;
        cameraCurrentPos.current.z += (targetZ - cameraCurrentPos.current.z) * 0.05;
        cameraCurrentPos.current.y += (cameraTargetPos.current.y - cameraCurrentPos.current.y) * 0.05;
      }

      camera.position.copy(cameraCurrentPos.current);
      camera.lookAt(new THREE.Vector3(0, 3, 0));

      renderer.render(scene, camera);
    };

    animate();

    // Cleanups
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      domElem.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      renderer.dispose();
    };
  }, [currentView, lightsOn, crowdIntensity, isOrbiting, isRotating]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl text-left">
      {/* Visual Metadata Header */}
      <div className="p-4 bg-slate-950/80 border-b border-slate-800/80 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
        <div>
          <div className="inline-flex items-center gap-1 bg-amber-500/10 text-[#f59e0b] px-2 py-0.5 rounded border border-amber-500/20 text-[10px] font-mono uppercase font-black">
            <Compass className="w-3.5 h-3.5 text-[#f59e0b] animate-spin" style={{ animationDuration: '6s' }} /> Interactive 3D Stadium Tour
          </div>
          <h3 className="text-base font-extrabold text-white font-sans mt-1">
            MetLife Stadium 3D Engine Hub
          </h3>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            East Rutherford, New Jersey • Capacity: 82,500 • FIFA Co-Host Coordinates
          </p>
        </div>

        {/* Action presets */}
        <div className="flex flex-wrap gap-1.5 bg-slate-900 border border-slate-805 p-1 rounded-xl font-mono text-[10px] font-bold">
          <button
            onClick={() => { setCurrentView('panoramic'); setIsOrbiting(true); }}
            className={`px-2.5 py-1 rounded-lg border transition ${
              currentView === 'panoramic' 
                ? 'bg-emerald-600 border-emerald-500 text-white font-black' 
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Panoramic
          </button>
          <button
            onClick={() => { setCurrentView('pitch'); setIsOrbiting(false); }}
            className={`px-2.5 py-1 rounded-lg border transition ${
              currentView === 'pitch' 
                ? 'bg-emerald-600 border-emerald-500 text-white font-black' 
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Pitch Level
          </button>
          <button
            onClick={() => { setCurrentView('suite'); setIsOrbiting(false); }}
            className={`px-2.5 py-1 rounded-lg border transition ${
              currentView === 'suite' 
                ? 'bg-emerald-600 border-emerald-500 text-white font-black' 
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Skybox Suite
          </button>
          <button
            onClick={() => { setCurrentView('press'); setIsOrbiting(false); }}
            className={`px-2.5 py-1 rounded-lg border transition ${
              currentView === 'press' 
                ? 'bg-emerald-600 border-emerald-500 text-white font-black' 
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Press Box
          </button>
        </div>
      </div>

      {/* Render Canvas Container Node */}
      <div className="relative">
        <div 
          ref={containerRef} 
          className="w-full h-[400px] bg-slate-950 cursor-grab active:cursor-grabbing relative overflow-hidden select-none"
        />

        {/* 3D Visual HUD Overlay Compass */}
        <div className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur border border-slate-800/80 p-3 rounded-xl pointer-events-none space-y-1 text-xs select-none shadow">
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#f59e0b] uppercase font-bold tracking-wider">
            <Camera className="w-3.5 h-3.5 text-[#f59e0b]" /> Cameras Active
          </div>
          <p className="text-[11px] font-semibold text-white">
            {currentView === 'panoramic' ? 'Panoramic Helicopter Cam' : 
             currentView === 'pitch' ? 'Pitch Side Monopod #3' : 
             currentView === 'suite' ? 'VVIP Executive Balcony' : 'Press Level Box F'}
          </p>
          <span className="block text-[9px] font-mono text-slate-500">
            DRAG MOUSE TO ROTATE CANVAS STAGE
          </span>
        </div>

        {/* Live Controller overlays */}
        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center bg-slate-950/85 backdrop-blur p-3 rounded-xl border border-slate-800/80 shadow text-xs font-mono">
          <div className="flex items-center gap-3">
            {/* Lights Switcher */}
            <label className="flex items-center gap-1.5 cursor-pointer select-none">
              <span className="text-[10px] text-slate-400 uppercase">Stadium Floods</span>
              <button
                onClick={() => setLightsOn(!lightsOn)}
                className={`p-1 px-2.5 rounded-lg border text-[10px] font-bold ${
                  lightsOn ? 'bg-[#f59e0b] text-black border-[#f59e0b]' : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}
              >
                {lightsOn ? 'ON' : 'OFF'}
              </button>
            </label>

            {/* Crowd Selector */}
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] text-slate-400 uppercase">Fans</span>
              <select
                value={crowdIntensity}
                onChange={(e) => setCrowdIntensity(e.target.value as any)}
                className="bg-slate-900 border border-slate-800 text-[10px] p-1 font-bold text-slate-100 rounded focus:outline-none"
              >
                <option value="dense">Packed (82K)</option>
                <option value="medium">Half Full</option>
                <option value="empty">Empty Arena</option>
              </select>
            </div>
          </div>

          {/* Auto spin state switcher */}
          <button
            onClick={() => setIsOrbiting(!isOrbiting)}
            className={`p-1 px-2.5 select-none rounded border text-[10px] cursor-pointer ${
              isOrbiting ? 'bg-indigo-950/40 text-indigo-400 border-indigo-500/40' : 'bg-slate-800 text-slate-400 border-slate-700'
            }`}
          >
            {isOrbiting ? '✓ Auto-Orbit active' : '⏸ Orbit paused'}
          </button>
        </div>
      </div>

      {/* Info Stats footer */}
      <div className="p-4 bg-slate-950/40 text-xs font-sans text-slate-400 leading-normal flex items-start gap-2 border-t border-slate-850">
        <Info className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5 animate-pulse" />
        <span>
          <strong>Simulated MetLife Stadium Tour:</strong> High fidelity WebGL 3D rendering uses standard shaders to display dynamic spectators, floodlight matrices, and turf marker boundaries. MetLife Stadium hosts several key matchday pools (including the global <strong>FIFA World Cup 2026 Final</strong> on July 19, 2026).
        </span>
      </div>
    </div>
  );
}
