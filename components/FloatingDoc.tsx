
import React, { useRef, useState, useMemo, memo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Text, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { Skill } from '../types';
import { 
  Layout, Server, Database, Code2, Palette, Cloud, Wrench, 
  TestTube, Brain, Cpu, Smartphone, Globe, Terminal, PenTool 
} from 'lucide-react';

interface FloatingSkillProps {
  skill: Skill;
  onSelect: (skill: Skill) => void;
  activeSkill: Skill | null;
  forceHighlight?: boolean;
  targetPosition?: THREE.Vector3; 
}

// Helper to calculate contrasting text color
const getContrastColor = (hexColor: string) => {
  if (!hexColor || !hexColor.startsWith('#')) return '#ffffff';
  const r = parseInt(hexColor.slice(1, 3), 16);
  const g = parseInt(hexColor.slice(3, 5), 16);
  const b = parseInt(hexColor.slice(5, 7), 16);
  const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
  return yiq >= 140 ? '#0a0a0a' : '#ffffff';
};

// Helper to map category to icon
const getCategoryIcon = (category: string) => {
  const c = category.toLowerCase();
  if (c.includes('frontend')) return Layout;
  if (c.includes('backend')) return Server;
  if (c.includes('database')) return Database;
  if (c.includes('data')) return Brain;
  if (c.includes('ai')) return Brain;
  if (c.includes('creative')) return Palette;
  if (c.includes('design')) return PenTool;
  if (c.includes('devops')) return Cloud;
  if (c.includes('tools')) return Wrench;
  if (c.includes('testing')) return TestTube;
  if (c.includes('mobile')) return Smartphone;
  if (c.includes('hardware')) return Cpu;
  if (c.includes('os')) return Terminal;
  if (c.includes('language')) return Code2;
  if (c.includes('web3')) return Globe;
  return Globe;
};

// Optimize: Use memo to prevent unnecessary re-renders of the entire list
export const FloatingSkill = memo<FloatingSkillProps>(({ 
    skill, 
    onSelect, 
    activeSkill,
    forceHighlight = false,
    targetPosition
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  // Scratchpad vectors to avoid garbage collection in the loop
  const positionRef = useRef(new THREE.Vector3());
  const quaternionRef = useRef(new THREE.Quaternion());
  const targetQuaternionRef = useRef(new THREE.Quaternion());
  const upVec = useMemo(() => new THREE.Vector3(0, 1, 0), []);
  const fallbackBasePos = useMemo(() => new THREE.Vector3(...skill.position), [skill.position]);

  // Determine state based on selection
  const isSelected = activeSkill?.id === skill.id;
  const isAnySelected = activeSkill !== null;
  const isDimmed = isAnySelected && !isSelected;
  
  const shouldHighlight = isSelected || hovered || forceHighlight;

  // Random floating offset
  const [randomOffset] = useState(() => Math.random() * 100);

  // Memoize values
  const textColor = useMemo(() => getContrastColor(skill.color), [skill.color]);
  const CategoryIcon = useMemo(() => getCategoryIcon(skill.category), [skill.category]);
  
  // Initialize position ref
  const currentAnimatedPos = useRef(targetPosition ? targetPosition.clone() : fallbackBasePos.clone());

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime() + randomOffset;

    if (groupRef.current) {
        // 1. Target Position
        const targetBase = targetPosition || fallbackBasePos;

        // 2. Smooth Lerp
        currentAnimatedPos.current.lerp(targetBase, 0.1);

        // 3. Floating Calculation
        const floatIntensity = isSelected ? 0.05 : 0.15;
        const floatY = Math.sin(t * 0.5) * floatIntensity;
        const organicWobbleY = Math.sin(t * 1.35) * (floatIntensity * 0.2);
        const driftX = Math.sin(t * 0.32) * (floatIntensity * 0.1);
        const driftZ = Math.cos(t * 0.28) * (floatIntensity * 0.1);

        // Update group position directly without creating new Vector3
        groupRef.current.position.set(
            currentAnimatedPos.current.x + driftX,
            currentAnimatedPos.current.y + floatY + organicWobbleY,
            currentAnimatedPos.current.z + driftZ
        );
      
        // Rotation
        groupRef.current.rotation.x = Math.sin(t * 0.25) * 0.02;
        groupRef.current.rotation.z = (Math.sin(t * 0.3) * 0.05) + (Math.cos(t * 1.1) * 0.01);
    }

    if (meshRef.current) {
      if (isSelected) {
        // Face camera logic
        const targetRotationY = Math.atan2(2.0, 8.0);
        targetQuaternionRef.current.setFromAxisAngle(upVec, targetRotationY);
        meshRef.current.quaternion.slerp(targetQuaternionRef.current, 0.1);
      } else {
        // Idle sway
        const sway = Math.sin(t * 0.5) * 0.15; 
        targetQuaternionRef.current.setFromAxisAngle(upVec, sway);
        meshRef.current.quaternion.slerp(targetQuaternionRef.current, 0.05);
      }
      
      // Scale
      let targetScale = 1;
      if (isSelected) targetScale = 1.3;
      else if (isDimmed) targetScale = 0.8;
      else if (shouldHighlight) targetScale = 1.15;

      const scaleVec = positionRef.current.set(targetScale, targetScale, targetScale);
      meshRef.current.scale.lerp(scaleVec, 0.1);

      // --- Manual Backface Culling for Icon ---
      if (iconRef.current) {
        const worldQuat = new THREE.Quaternion();
        meshRef.current.getWorldQuaternion(worldQuat);
        
        // Z+ is where the icon is placed
        const forward = new THREE.Vector3(0, 0, 1).applyQuaternion(worldQuat);
        const meshWorldPos = new THREE.Vector3();
        meshRef.current.getWorldPosition(meshWorldPos);
        
        const toCam = state.camera.position.clone().sub(meshWorldPos).normalize();
        
        // Dot product > 0 means facing camera
        const dot = forward.dot(toCam);
        const isVisible = dot > 0.15; // Cutoff before exact 90 deg for cleaner look
        
        const targetOpacity = isVisible ? (isDimmed ? 0.05 : 0.9) : 0;
        
        iconRef.current.style.opacity = targetOpacity.toString();
        // Also toggle visibility to ensure it doesn't intercept clicks when hidden behind
        iconRef.current.style.visibility = isVisible ? 'visible' : 'hidden';
      }
    }
  });

  // Optimize Icon visibility: No complex transforms, simple CSS
  // Opacity is now handled by useFrame for backface culling
  const iconStyle = {
    transition: 'opacity 0.2s ease-out', // Smoother transition
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    filter: 'drop-shadow(0px 1px 2px rgba(0,0,0,0.3))'
  };

  return (
    <group ref={groupRef} position={fallbackBasePos}>
      <RoundedBox
        ref={meshRef}
        args={[1.1, 1.1, 1.1]} 
        radius={0.2} 
        smoothness={2}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(skill);
        }}
        onPointerOver={(e) => {
          if (isDimmed) return;
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        {/* Increased emissive intensity and lowered roughness to make blocks more visible in dark mode */}
        <meshStandardMaterial
          color={skill.color} 
          roughness={0.4} 
          metalness={0.2}
          emissive={skill.color}
          emissiveIntensity={isSelected ? 2.0 : (shouldHighlight ? 1.5 : 0.4)}
          transparent={isDimmed}
          opacity={isDimmed ? 0.2 : 1.0}
        />
        
        <Text
            position={[0, 0.05, 0.57]} // Slight Z push
            fontSize={0.4}
            fontWeight={800}
            color={textColor}
            fillOpacity={isDimmed ? 0.3 : 0.9}
            font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
            anchorX="center"
            anchorY="middle"
        >
            {skill.abbr}
        </Text>

        {/* Category Icon Overlay - Manual Backface Culling implemented via useFrame */}
        <Html
            transform
            position={[0.35, 0.35, 0.6]} // Moved forward to avoid Z-fighting
            scale={0.15}
            style={{ pointerEvents: 'none' }}
        >
            <div ref={iconRef} style={iconStyle}>
                <CategoryIcon 
                    size={20} 
                    color={textColor} 
                    strokeWidth={2.5}
                />
            </div>
        </Html>

         <Text
            position={[0, -0.35, 0.57]} // Slight Z push
            fontSize={0.08}
            color={textColor}
            fillOpacity={isDimmed ? 0 : 0.8}
            font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.05}
        >
            {skill.category.toUpperCase()}
        </Text>
      </RoundedBox>

      {/* Tooltip */}
      {!isDimmed && !isSelected && (hovered || forceHighlight) && (
        <Html position={[0, 1.2, 0]} center distanceFactor={10} style={{ pointerEvents: 'none' }} zIndexRange={[50, 0]}>
            <div className="bg-black/80 backdrop-blur-md text-white font-bold px-3 py-1.5 rounded-lg border border-white/20 shadow-xl whitespace-nowrap">
                {skill.name}
            </div>
        </Html>
      )}
    </group>
  );
});
