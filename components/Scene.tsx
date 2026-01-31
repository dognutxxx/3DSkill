
import React, { useRef, useEffect, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { CameraControls, PerspectiveCamera, Line, Float } from '@react-three/drei';
import * as THREE from 'three';
import { FloatingSkill } from './FloatingDoc';
import { StarField } from './Stars';
import { Skill } from '../types';

interface SceneProps {
  onSelectSkill: (skill: Skill) => void;
  activeSkill: Skill | null;
  skills: Skill[];
  isSearching: boolean;
  theme: 'dark' | 'light';
  customStackNames: string[]; // New Prop
}

// --- Background Components ---
const Sun = () => {
    const texture = useMemo(() => {
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 512;
        const ctx = canvas.getContext('2d');
        if (ctx) {
            const gradient = ctx.createRadialGradient(256, 256, 0, 256, 256, 256);
            gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
            gradient.addColorStop(0.1, 'rgba(255, 240, 200, 0.8)');
            gradient.addColorStop(0.2, 'rgba(255, 200, 100, 0.4)');
            gradient.addColorStop(0.5, 'rgba(255, 140, 0, 0.1)');
            gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, 512, 512);
        }
        return new THREE.CanvasTexture(canvas);
    }, []);

    return (
        <group position={[0, 2, -60]}>
            <sprite scale={[60, 60, 1]}>
                <spriteMaterial map={texture} transparent opacity={0.8} blending={THREE.AdditiveBlending} depthWrite={false} />
            </sprite>
            <pointLight intensity={2.0} color="#ffaa00" decay={2} distance={200} />
        </group>
    );
};

const Orbits = ({ theme }: { theme: 'dark' | 'light' }) => {
    const orbits = useMemo(() => {
        const shapes = [];
        const radii = [15, 25, 35, 45, 60];
        
        for (let r of radii) {
            const points = [];
            for (let i = 0; i <= 64; i++) {
                const angle = (i / 64) * Math.PI * 2;
                const x = Math.cos(angle) * r;
                const z = Math.sin(angle) * r;
                points.push(new THREE.Vector3(x, 0, z));
            }
            shapes.push({ points, radius: r });
        }
        return shapes;
    }, []);

    const lineColor = theme === 'dark' ? "#4fc3f7" : "#94a3b8";
    const lineOpacity = theme === 'dark' ? 0.1 : 0.2;

    return (
        <group rotation={[0.2, 0, 0]}>
            {orbits.map((orbit, i) => (
                <group key={i} rotation={[Math.random() * 0.2, Math.random() * Math.PI, 0]}>
                    <Line 
                        points={orbit.points} 
                        color={lineColor} 
                        opacity={lineOpacity} 
                        transparent 
                        lineWidth={1} 
                    />
                </group>
            ))}
        </group>
    );
}

export const Scene: React.FC<SceneProps> = ({ onSelectSkill, activeSkill, skills, isSearching, theme, customStackNames }) => {
  const cameraControlsRef = useRef<CameraControls>(null);
  const isDark = theme === 'dark';

  useEffect(() => {
    if (cameraControlsRef.current) {
      const controls = cameraControlsRef.current;
      controls.minDistance = 5;
      controls.maxDistance = 80;
      controls.dollySpeed = 0.3;
      controls.azimuthRotateSpeed = 0.5;
      controls.polarRotateSpeed = 0.5;
      controls.minPolarAngle = Math.PI / 4;
      controls.maxPolarAngle = Math.PI * 0.75;
    }
  }, []);
  
  // Smart Clustering Logic
  const targetPositions = useMemo(() => {
    const posMap = new Map<string, THREE.Vector3>();
    const count = skills.length;

    // 1. CUSTOM STACK VIEW - "Another Area" Logic
    if (customStackNames.length > 0) {
        // Area Offset: Move everything 40 units to the right
        const AREA_OFFSET_X = 40;
        
        skills.forEach((skill) => {
            const isSelected = customStackNames.includes(skill.name);
            
            if (isSelected) {
                // Arrange selected items in a nice ring/circle at the new area
                const index = customStackNames.indexOf(skill.name);
                const totalSelected = customStackNames.length;
                const angle = (index / totalSelected) * Math.PI * 2;
                const radius = 5; // Ring radius
                
                const x = AREA_OFFSET_X + Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;
                const z = 0;
                
                posMap.set(skill.id, new THREE.Vector3(x, y, z));
            } else {
                // Push unselected items far away or to the side, creating a "background" effect
                // Maintain their relative position but shift them way back or left
                const originalPos = new THREE.Vector3(...skill.position);
                posMap.set(skill.id, originalPos.add(new THREE.Vector3(-50, 0, -20))); 
            }
        });
        return posMap;
    }

    // 2. GRID SEARCH VIEW
    if (isSearching && count > 0) {
        const cols = Math.ceil(Math.sqrt(count));
        const rows = Math.ceil(count / cols);
        const SPACING_X = 2.5; 
        const SPACING_Y = 2.5;

        skills.forEach((s, i) => {
            const col = i % cols;
            const row = Math.floor(i / cols);
            const x = (col - (cols - 1) / 2) * SPACING_X;
            const y = ((rows - 1) / 2 - row) * SPACING_Y;
            const Y_OFFSET = -2.0;
            posMap.set(s.id, new THREE.Vector3(x, y + Y_OFFSET, 0));
        });
        return posMap;
    }

    // 3. DEFAULT GLOBE VIEW
    skills.forEach(s => posMap.set(s.id, new THREE.Vector3(...s.position)));
    
    return posMap;
  }, [skills, isSearching, customStackNames]);

  // Camera focus logic
  useEffect(() => {
    if (cameraControlsRef.current) {
        if (activeSkill) {
            // Focus on specific skill
            const targetPos = targetPositions.get(activeSkill.id) || new THREE.Vector3(...activeSkill.position);
            const { x, y, z } = targetPos;
            const offsetRight = 2.0; 
            const distance = 8.0; 

            cameraControlsRef.current.setLookAt(
                x + offsetRight, y, z + distance,
                x + offsetRight, y, z,
                true 
            );
        } else if (customStackNames.length > 0) {
             // --- CUSTOM STACK CAMERA ---
             // Pan to the "Another Area" (x=40)
             cameraControlsRef.current.setLookAt(
                40, 0, 18, // Camera Position
                40, 0, 0,  // Look at center of ring
                true
             );
        } else if (isSearching) {
             // Grid View Camera
             cameraControlsRef.current.setLookAt(
                0, 0, 22, 
                0, 0, 0,
                true
             );
        } else {
            // Default Globe View
            cameraControlsRef.current.setLookAt(0, 0, 22, 0, 0, 0, true);
        }
    }
  }, [activeSkill, skills, isSearching, targetPositions, customStackNames]);

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 22]} fov={50} />
      
      <ambientLight intensity={isDark ? 0.6 : 0.9} color={isDark ? "#ccccff" : "#ffffff"} /> 
      <spotLight position={[0, 10, -40]} intensity={isDark ? 3 : 1} angle={1} penumbra={1} color={isDark ? "#ffdca8" : "#ffffff"} />
      <pointLight position={[20, 10, 20]} intensity={isDark ? 1.0 : 0.5} color="#ffffff" />
      
      <color attach="background" args={[isDark ? '#020205' : '#f0f4f8']} /> 
      
      {isDark && <Sun />}
      {isDark && <StarField count={4000} />}
      
      <Orbits theme={theme} />

      {/* Additional Decoration for Custom Stack Area */}
      {customStackNames.length > 0 && (
          <group position={[40, 0, -5]}>
              {/* A subtle glowing ring behind the selected stack */}
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                  <ringGeometry args={[6, 6.2, 64]} />
                  <meshBasicMaterial color={isDark ? "#00ffff" : "#000000"} opacity={0.2} transparent side={THREE.DoubleSide} />
              </mesh>
              <pointLight intensity={2} color="#00ffff" distance={20} />
          </group>
      )}

      <group>
        {skills.map((skill) => (
            <FloatingSkill 
                key={skill.id} 
                skill={skill} 
                onSelect={onSelectSkill}
                activeSkill={activeSkill}
                forceHighlight={isSearching || customStackNames.includes(skill.name)}
                targetPosition={targetPositions.get(skill.id)}
            />
        ))}
      </group>

      <CameraControls 
        ref={cameraControlsRef} 
        smoothTime={1.2} 
      />
    </>
  );
};
