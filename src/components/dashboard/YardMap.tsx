"use client"

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Truck } from '@/app/lib/mock-data';

interface YardMapProps {
  trucks: Truck[];
}

export const YardMap: React.FC<YardMapProps> = ({ trucks }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<{ scene: THREE.Scene; camera: THREE.PerspectiveCamera; renderer: THREE.WebGLRenderer } | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = null; // Transparent background

    const camera = new THREE.PerspectiveCamera(45, containerRef.current.clientWidth / containerRef.current.clientHeight, 1, 1000);
    camera.position.set(100, 100, 100);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    containerRef.current.appendChild(renderer.domElement);

    // Yard base polygon (simplified grid for visual representation)
    const geometry = new THREE.PlaneGeometry(120, 120, 20, 20);
    const material = new THREE.MeshBasicMaterial({ 
      color: 0x00e5ff, 
      wireframe: true, 
      transparent: true, 
      opacity: 0.1 
    });
    const plane = new THREE.Mesh(geometry, material);
    plane.rotation.x = -Math.PI / 2;
    scene.add(plane);

    // Heatmap mock - points on the yard
    for (let i = 0; i < 50; i++) {
      const heatGeo = new THREE.SphereGeometry(Math.random() * 2 + 1, 8, 8);
      const heatMat = new THREE.MeshBasicMaterial({ 
        color: 0xff9500, 
        transparent: true, 
        opacity: Math.random() * 0.5 
      });
      const heatPoint = new THREE.Mesh(heatGeo, heatMat);
      heatPoint.position.set(Math.random() * 80 - 40, 0, Math.random() * 80 - 40);
      scene.add(heatPoint);
    }

    // Grid helper
    const gridHelper = new THREE.GridHelper(120, 20, 0x00e5ff, 0x121212);
    gridHelper.material.opacity = 0.2;
    gridHelper.material.transparent = true;
    scene.add(gridHelper);

    // Truck markers
    const truckGroup = new THREE.Group();
    scene.add(truckGroup);

    const updateTrucks = () => {
      truckGroup.clear();
      trucks.forEach(t => {
        const truckGeo = new THREE.BoxGeometry(4, 3, 6);
        const truckMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff });
        const truck = new THREE.Mesh(truckGeo, truckMat);
        truck.position.set(t.location.x, 2, t.location.y);
        
        // Add glow
        const glowGeo = new THREE.SphereGeometry(5, 16, 16);
        const glowMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.2 });
        const glow = new THREE.Mesh(glowGeo, glowMat);
        glow.position.copy(truck.position);
        
        truckGroup.add(truck);
        truckGroup.add(glow);
      });
    };

    updateTrucks();

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);
      renderer.render(scene, camera);
      // Subtle camera rotation
      camera.position.x = 100 * Math.cos(Date.now() * 0.0001);
      camera.position.z = 100 * Math.sin(Date.now() * 0.0001);
      camera.lookAt(0, 0, 0);
    };
    animate();

    sceneRef.current = { scene, camera, renderer };

    const handleResize = () => {
      if (!containerRef.current || !sceneRef.current) return;
      const { camera, renderer } = sceneRef.current;
      camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (containerRef.current) {
        containerRef.current.removeChild(renderer.domElement);
      }
    };
  }, [trucks]);

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center">
      <div ref={containerRef} className="w-full h-full" />
      <div className="absolute top-4 left-4 p-4 hud-panel border-l-2 border-secondary pointer-events-none">
        <h2 className="text-xs font-bold uppercase tracking-widest text-secondary hud-glow-text">Map Status</h2>
        <div className="mt-2 space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_5px_rgba(255,149,0,0.8)]"></div>
            <span className="text-[10px] text-muted-foreground">ACTIVE DUMP ZONE</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_5px_rgba(0,229,255,0.8)]"></div>
            <span className="text-[10px] text-muted-foreground">FLEET MARKERS (RT)</span>
          </div>
        </div>
      </div>
      
      {/* HUD Compass / Coordinate display */}
      <div className="absolute bottom-4 right-4 flex gap-4 text-[10px] font-mono text-secondary/60">
        <div>X: 42.1245</div>
        <div>Y: -12.9082</div>
        <div>Z: 145.221</div>
      </div>
    </div>
  );
};
