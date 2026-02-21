"use client"

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Truck } from '@/app/lib/mock-data';

interface YardMapProps {
  trucks: Truck[];
}

export const YardMap: React.FC<YardMapProps> = ({ trucks }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<{ 
    scene: THREE.Scene; 
    camera: THREE.PerspectiveCamera; 
    renderer: THREE.WebGLRenderer;
    truckMeshes: Map<string, THREE.Group>;
    gridCells: THREE.Mesh[];
  } | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = null;

    const camera = new THREE.PerspectiveCamera(50, containerRef.current.clientWidth / containerRef.current.clientHeight, 0.1, 2000);
    camera.position.set(120, 120, 120);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    containerRef.current.appendChild(renderer.domElement);

    // Polygon Grid System
    const gridSize = 20;
    const cellSize = 6;
    const gridCells: THREE.Mesh[] = [];
    
    for (let i = -gridSize/2; i < gridSize/2; i++) {
      for (let j = -gridSize/2; j < gridSize/2; j++) {
        const geometry = new THREE.PlaneGeometry(cellSize - 0.5, cellSize - 0.5);
        // Randomly "fill" some cells to green, others dark grey
        const isFilled = Math.random() > 0.4;
        const material = new THREE.MeshBasicMaterial({ 
          color: isFilled ? 0x00e5ff : 0x1a1a1a, // Cyan for filled, dark grey for empty
          transparent: true,
          opacity: isFilled ? 0.6 : 0.3,
          side: THREE.DoubleSide
        });
        const cell = new THREE.Mesh(geometry, material);
        cell.position.set(i * cellSize, 0, j * cellSize);
        cell.rotation.x = -Math.PI / 2;
        scene.add(cell);
        gridCells.push(cell);
      }
    }

    // Yard Boundary (Geospatial Polygon)
    const polyShape = new THREE.Shape();
    polyShape.moveTo(-70, -70);
    polyShape.lineTo(70, -70);
    polyShape.lineTo(70, 70);
    polyShape.lineTo(-70, 70);
    polyShape.lineTo(-70, -70);
    const polyGeo = new THREE.ShapeGeometry(polyShape);
    const polyMat = new THREE.MeshBasicMaterial({ 
      color: 0x00e5ff, 
      wireframe: true, 
      transparent: true, 
      opacity: 0.1 
    });
    const boundary = new THREE.Mesh(polyGeo, polyMat);
    boundary.rotation.x = -Math.PI / 2;
    boundary.position.y = -0.1;
    scene.add(boundary);

    // Global Grid Helper for depth
    const gridHelper = new THREE.GridHelper(200, 40, 0x00e5ff, 0x121212);
    gridHelper.material.opacity = 0.05;
    gridHelper.material.transparent = true;
    gridHelper.position.y = -0.5;
    scene.add(gridHelper);

    // Truck Tracking
    const truckMeshes = new Map<string, THREE.Group>();

    const updateTrucks = () => {
      trucks.forEach(t => {
        let truckGroup = truckMeshes.get(t.id);
        if (!truckGroup) {
          truckGroup = new THREE.Group();
          
          // Truck Body
          const bodyGeo = new THREE.BoxGeometry(5, 4, 8);
          const bodyMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff });
          const body = new THREE.Mesh(bodyGeo, bodyMat);
          truckGroup.add(body);

          // Glow Sphere
          const glowGeo = new THREE.SphereGeometry(6, 16, 16);
          const glowMat = new THREE.MeshBasicMaterial({ 
            color: 0x00e5ff, 
            transparent: true, 
            opacity: 0.15 
          });
          const glow = new THREE.Mesh(glowGeo, glowMat);
          truckGroup.add(glow);

          // Motion Trail Line (Simplified)
          const trailPoints = [];
          trailPoints.push(new THREE.Vector3(0, 0, 0));
          trailPoints.push(new THREE.Vector3(0, 0, -15));
          const trailGeo = new THREE.BufferGeometry().setFromPoints(trailPoints);
          const trailMat = new THREE.LineBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.3 });
          const trail = new THREE.Line(trailGeo, trailMat);
          truckGroup.add(trail);

          scene.add(truckGroup);
          truckMeshes.set(t.id, truckGroup);
        }
        
        truckGroup.position.set(t.location.x, 2, t.location.y);
        // Simple rotation based on "Navigating" status for effect
        if (t.status === 'Navigating') {
          truckGroup.rotation.y += 0.01;
        }
      });
    };

    updateTrucks();

    // Animation loop
    let frame = 0;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      renderer.render(scene, camera);
      
      // Dynamic camera orbital motion
      camera.position.x = 180 * Math.cos(Date.now() * 0.00005);
      camera.position.z = 180 * Math.sin(Date.now() * 0.00005);
      camera.lookAt(0, 0, 0);

      // Pulse the "vibrant green" cells effect by adjusting opacity
      gridCells.forEach((cell, idx) => {
        const mat = cell.material as THREE.MeshBasicMaterial;
        if (mat.color.getHex() === 0x00e5ff) {
           mat.opacity = 0.4 + Math.sin(Date.now() * 0.002 + idx) * 0.2;
        }
      });
    };
    animate();

    sceneRef.current = { scene, camera, renderer, truckMeshes, gridCells };

    const handleResize = () => {
      if (!containerRef.current || !sceneRef.current) return;
      const { camera, renderer } = sceneRef.current;
      camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', handleResize);
      if (containerRef.current) {
        containerRef.current.removeChild(renderer.domElement);
      }
      // Dispose resources
      scene.clear();
      renderer.dispose();
    };
  }, [trucks]);

  return (
    <div className="relative w-full h-full">
      <div ref={containerRef} className="w-full h-full cursor-crosshair" />
      
      {/* Map Legend HUD */}
      <div className="absolute top-4 left-4 p-4 hud-panel border-l-2 border-secondary bg-black/40 backdrop-blur-md pointer-events-none">
        <h2 className="text-[10px] font-bold uppercase tracking-widest text-secondary hud-glow-text">Geospatial Overlay</h2>
        <div className="mt-3 space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-sm bg-secondary animate-pulse shadow-[0_0_8px_var(--secondary)]"></div>
            <span className="text-[9px] text-muted-foreground font-bold uppercase tracking-tighter">Filled Cell (Vibrant Cyan)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-sm bg-neutral-800"></div>
            <span className="text-[9px] text-muted-foreground font-bold uppercase tracking-tighter">Empty Sector (Dark Grey)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-1 bg-primary"></div>
            <span className="text-[9px] text-muted-foreground font-bold uppercase tracking-tighter">Active Trajectory Path</span>
          </div>
        </div>
      </div>
      
      {/* Telemetry Stats */}
      <div className="absolute bottom-6 left-6 flex flex-col gap-1 font-mono text-[9px] text-secondary/60 uppercase">
        <div className="flex gap-4">
          <span>Lat: -21.4922</span>
          <span>Lng: 117.1543</span>
        </div>
        <div className="flex gap-4">
          <span>Alt: 245.2m</span>
          <span>Azimuth: 14.5°</span>
        </div>
      </div>

      <div className="absolute bottom-6 right-6 flex items-center gap-2">
         <div className="px-2 py-1 border border-secondary/20 bg-black/40 text-[9px] font-bold text-secondary rounded-sm">
            POLY_RENDER: VULKAN_ENABLED
         </div>
      </div>
    </div>
  );
};
