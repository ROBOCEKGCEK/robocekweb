"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Grid, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import type { Group, Mesh, Points } from "three";

// ─── Colour constants ─────────────────────────────────────────────────────────
const PHOSPHOR = new THREE.Color("#3dff9a");
const PHOSPHOR_DIM = new THREE.Color("#1a8050");
const BLUE_ACCENT = new THREE.Color("#7ab8ff");

// ─── Pulsing energy core ──────────────────────────────────────────────────────
function EnergyCore() {
  const group = useRef<Group>(null);
  const innerMesh = useRef<Mesh>(null);
  const outerMesh = useRef<Mesh>(null);
  const ringA = useRef<Mesh>(null);
  const ringB = useRef<Mesh>(null);
  const ringC = useRef<Mesh>(null);

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime;
    if (group.current) group.current.rotation.y += delta * 0.18;
    if (innerMesh.current) {
      const pulse = 0.96 + Math.sin(t * 2.8) * 0.04;
      innerMesh.current.scale.setScalar(pulse);
      (innerMesh.current.material as THREE.MeshStandardMaterial).emissiveIntensity =
        2.2 + Math.sin(t * 2.8) * 0.6;
    }
    if (outerMesh.current) {
      outerMesh.current.rotation.x += delta * 0.08;
      outerMesh.current.rotation.z += delta * 0.06;
      (outerMesh.current.material as THREE.MeshStandardMaterial).emissiveIntensity =
        0.18 + Math.sin(t * 1.4 + 1.0) * 0.08;
    }
    if (ringA.current) ringA.current.rotation.z += delta * 0.38;
    if (ringB.current) ringB.current.rotation.x += delta * 0.27;
    if (ringC.current) {
      ringC.current.rotation.y += delta * 0.2;
      ringC.current.rotation.z += delta * 0.12;
    }
  });

  return (
    <group ref={group} position={[0, 0.35, 0]}>
      {/* Outer wireframe icosahedron shell */}
      <mesh ref={outerMesh}>
        <icosahedronGeometry args={[1.18, 1]} />
        <meshStandardMaterial
          color="#040e08"
          emissive={PHOSPHOR}
          emissiveIntensity={0.18}
          metalness={0.9}
          roughness={0.15}
          wireframe
        />
      </mesh>

      {/* Inner glowing orb */}
      <mesh ref={innerMesh}>
        <icosahedronGeometry args={[0.44, 0]} />
        <meshStandardMaterial
          color={PHOSPHOR}
          emissive={PHOSPHOR}
          emissiveIntensity={2.2}
          roughness={0.0}
          metalness={0.0}
        />
      </mesh>

      {/* White-hot nucleus */}
      <mesh>
        <sphereGeometry args={[0.22, 16, 16]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive={PHOSPHOR}
          emissiveIntensity={5.0}
          roughness={0.0}
        />
      </mesh>

      {/* Orbital ring A — phosphor */}
      <mesh ref={ringA} rotation={[Math.PI / 2.4, 0.2, 0]}>
        <torusGeometry args={[1.72, 0.022, 12, 120]} />
        <meshBasicMaterial color={PHOSPHOR} transparent opacity={0.6} />
      </mesh>

      {/* Orbital ring B — soft cyan */}
      <mesh ref={ringB} rotation={[0.3, Math.PI / 2, 0.4]}>
        <torusGeometry args={[2.18, 0.014, 12, 120]} />
        <meshBasicMaterial color="#8affc9" transparent opacity={0.32} />
      </mesh>

      {/* Orbital ring C — blue accent */}
      <mesh ref={ringC} rotation={[1.1, 0.6, 0.8]}>
        <torusGeometry args={[1.94, 0.01, 8, 96]} />
        <meshBasicMaterial color={BLUE_ACCENT} transparent opacity={0.2} />
      </mesh>

      {/* Satellite octahedrons on ring A */}
      {[0, 1, 2].map((i) => {
        const angle = (i / 3) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * 1.72, 0, Math.sin(angle) * 1.72]}
          >
            <octahedronGeometry args={[0.07, 0]} />
            <meshStandardMaterial
              color={PHOSPHOR}
              emissive={PHOSPHOR}
              emissiveIntensity={3.0}
            />
          </mesh>
        );
      })}
    </group>
  );
}

// ─── Mechanical arm ───────────────────────────────────────────────────────────
function MechArm({
  position,
  rotY,
  phase,
}: {
  position: [number, number, number];
  rotY: number;
  phase: number;
}) {
  const shoulder = useRef<Group>(null);
  const elbow = useRef<Group>(null);
  const wrist = useRef<Group>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime + phase;
    if (shoulder.current)
      shoulder.current.rotation.z = Math.sin(t * 0.52) * 0.3 - 0.32;
    if (elbow.current)
      elbow.current.rotation.z = Math.sin(t * 0.78 + 0.8) * 0.42 + 0.5;
    if (wrist.current)
      wrist.current.rotation.z = Math.sin(t * 1.1 + 1.6) * 0.28;
  });

  return (
    <group position={position} rotation={[0, rotY, 0]}>
      {/* Base pedestal */}
      <mesh position={[0, 0.2, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.22, 0.4, 8]} />
        <meshStandardMaterial color="#111a14" metalness={0.88} roughness={0.22} />
      </mesh>
      {/* Lower arm body */}
      <mesh position={[0, 0.55, 0]} castShadow>
        <boxGeometry args={[0.28, 0.72, 0.28]} />
        <meshStandardMaterial color="#111a14" metalness={0.88} roughness={0.22} />
      </mesh>

      <group ref={shoulder} position={[0, 0.95, 0]}>
        {/* Shoulder joint sphere */}
        <mesh>
          <sphereGeometry args={[0.14, 10, 10]} />
          <meshStandardMaterial
            color={PHOSPHOR}
            emissive={PHOSPHOR}
            emissiveIntensity={0.65}
            metalness={0.3}
            roughness={0.18}
          />
        </mesh>
        {/* Upper arm segment */}
        <mesh position={[0.58, 0, 0]} rotation={[0, 0, 0.1]}>
          <boxGeometry args={[1.12, 0.12, 0.12]} />
          <meshStandardMaterial color="#111a14" metalness={0.88} roughness={0.22} />
        </mesh>

        <group ref={elbow} position={[1.12, 0, 0]}>
          {/* Elbow joint */}
          <mesh>
            <sphereGeometry args={[0.1, 8, 8]} />
            <meshStandardMaterial
              color={PHOSPHOR}
              emissive={PHOSPHOR}
              emissiveIntensity={0.65}
              metalness={0.3}
              roughness={0.18}
            />
          </mesh>
          {/* Forearm */}
          <mesh position={[0.44, 0, 0]}>
            <boxGeometry args={[0.88, 0.09, 0.09]} />
            <meshStandardMaterial
              color={PHOSPHOR}
              emissive={PHOSPHOR}
              emissiveIntensity={0.65}
              metalness={0.3}
              roughness={0.18}
            />
          </mesh>

          <group ref={wrist} position={[0.9, 0, 0]}>
            {/* Wrist joint */}
            <mesh>
              <sphereGeometry args={[0.075, 6, 6]} />
              <meshStandardMaterial
                color={PHOSPHOR}
                emissive={PHOSPHOR}
                emissiveIntensity={0.65}
                metalness={0.3}
                roughness={0.18}
              />
            </mesh>
            {/* Three end-effector fingers */}
            {[-0.055, 0, 0.055].map((oz, fi) => (
              <mesh key={fi} position={[0.14, 0, oz]}>
                <boxGeometry args={[0.22, 0.05, 0.04]} />
                <meshStandardMaterial
                  color="#d7ffe9"
                  emissive={PHOSPHOR}
                  emissiveIntensity={1.4}
                />
              </mesh>
            ))}
          </group>
        </group>
      </group>
    </group>
  );
}

// ─── Floating circuit-board tile ─────────────────────────────────────────────
function CircuitTile({
  position,
  rotY,
  scale,
  floatSpeed,
}: {
  position: [number, number, number];
  rotY: number;
  scale: number;
  floatSpeed: number;
}) {
  const mesh = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    mesh.current.position.y =
      position[1] + Math.sin(clock.elapsedTime * floatSpeed + position[0]) * 0.18;
    mesh.current.rotation.y += 0.004;
  });

  return (
    <mesh
      ref={mesh}
      position={position}
      rotation={[0.25, rotY, 0.15]}
      scale={scale}
      castShadow
    >
      <boxGeometry args={[1, 0.04, 0.68]} />
      <meshStandardMaterial
        color="#0c1f14"
        emissive={PHOSPHOR_DIM}
        emissiveIntensity={0.22}
        metalness={0.75}
        roughness={0.35}
      />
    </mesh>
  );
}

// ─── Floating hexagonal data prism ───────────────────────────────────────────
function DataPrism({
  position,
  phase,
}: {
  position: [number, number, number];
  phase: number;
}) {
  const mesh = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const t = clock.elapsedTime + phase;
    mesh.current.position.y = position[1] + Math.sin(t * 0.65) * 0.12;
    mesh.current.rotation.y += 0.012;
    mesh.current.rotation.z = Math.sin(t * 0.4) * 0.1;
    (mesh.current.material as THREE.MeshStandardMaterial).emissiveIntensity =
      0.45 + Math.sin(t * 1.8) * 0.2;
  });

  return (
    <mesh ref={mesh} position={position}>
      <cylinderGeometry args={[0.12, 0.12, 0.28, 6]} />
      <meshStandardMaterial
        color={PHOSPHOR}
        emissive={PHOSPHOR}
        emissiveIntensity={0.45}
        metalness={0.3}
        roughness={0.1}
        transparent
        opacity={0.78}
      />
    </mesh>
  );
}

// ─── Horizontal HUD scan ring pair ───────────────────────────────────────────
function ScanRing() {
  const ring = useRef<Mesh>(null);
  const ring2 = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (ring.current) {
      ring.current.rotation.z = t * 0.14;
      ring.current.scale.setScalar(1 + Math.sin(t * 0.5) * 0.06);
      (ring.current.material as THREE.MeshBasicMaterial).opacity =
        0.12 + Math.sin(t * 0.9) * 0.06;
    }
    if (ring2.current) {
      ring2.current.rotation.z = -t * 0.09;
      (ring2.current.material as THREE.MeshBasicMaterial).opacity =
        0.07 + Math.sin(t * 1.2 + 1) * 0.04;
    }
  });

  return (
    <group position={[0, 0.35, 0]}>
      <mesh ref={ring} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.4, 0.008, 4, 180]} />
        <meshBasicMaterial color={PHOSPHOR} transparent opacity={0.12} />
      </mesh>
      <mesh ref={ring2} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[4.8, 0.005, 4, 180]} />
        <meshBasicMaterial color={BLUE_ACCENT} transparent opacity={0.07} />
      </mesh>
    </group>
  );
}

// ─── Vertical data-stream particle columns ────────────────────────────────────
function DataStream({
  position,
  height,
  phase,
}: {
  position: [number, number, number];
  height: number;
  phase: number;
}) {
  const pts = useRef<Points>(null);

  const initialPositions = useMemo(() => {
    const count = 28;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = 0;
      pos[i * 3 + 1] = (i / count) * height;
      pos[i * 3 + 2] = 0;
    }
    return pos;
  }, [height]);

  useFrame(({ clock }) => {
    if (!pts.current) return;
    const t = clock.elapsedTime * 0.8 + phase;
    const arr = (
      pts.current.geometry.attributes.position as THREE.BufferAttribute
    ).array as Float32Array;
    for (let i = 0; i < 28; i++) {
      arr[i * 3 + 1] =
        (((i / 28 + t * 0.22) % 1) * height) - height * 0.5;
    }
    pts.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pts} position={position}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[initialPositions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color={PHOSPHOR}
        size={0.045}
        transparent
        opacity={0.55}
        sizeAttenuation
      />
    </points>
  );
}

// ─── Camera rig ───────────────────────────────────────────────────────────────
function CameraRig() {
  useFrame(({ camera, pointer }) => {
    camera.position.x += (pointer.x * 0.9 - camera.position.x) * 0.032;
    camera.position.y += (1.5 + pointer.y * 0.38 - camera.position.y) * 0.032;
    camera.lookAt(0, 0.35, 0);
  });
  return null;
}

// ─── Exported scene ───────────────────────────────────────────────────────────
export default function LabScene() {
  return (
    <>
      {/* Lights */}
      <ambientLight intensity={0.18} />
      <pointLight position={[2.5, 3.5, 3]} intensity={22} color={PHOSPHOR} distance={16} decay={2} />
      <pointLight position={[-4, 2.5, -2]} intensity={10} color={BLUE_ACCENT} distance={14} decay={2} />
      <pointLight position={[0, 5, 0]} intensity={6} color="#ffffff" distance={10} decay={2} />
      <directionalLight position={[-3, 6, 4]} intensity={0.6} color="#e8fff4" castShadow />
      {/* Phosphor rim from below */}
      <pointLight position={[0, -1.8, 0]} intensity={4} color={PHOSPHOR} distance={6} decay={2} />

      {/* Core */}
      <EnergyCore />

      {/* Mech arms — mirrored on left and right */}
      <MechArm position={[2.55, -0.65, 0.3]} rotY={-0.4} phase={0} />
      <MechArm position={[-2.55, -0.65, -0.3]} rotY={Math.PI + 0.4} phase={1.8} />

      {/* Floating PCB tiles */}
      <CircuitTile position={[-3.2, 0.6, -1.4]} rotY={0.6} scale={0.9} floatSpeed={0.55} />
      <CircuitTile position={[3.0, 0.9, -1.8]} rotY={-0.4} scale={0.7} floatSpeed={0.7} />
      <CircuitTile position={[0.5, 1.8, -2.5]} rotY={0.2} scale={0.65} floatSpeed={0.45} />

      {/* Hex data prisms */}
      <DataPrism position={[-2.1, 0.3, 1.2]} phase={0} />
      <DataPrism position={[3.2, 0.5, 0.8]} phase={2.1} />
      <DataPrism position={[1.4, 1.4, -2.0]} phase={4.2} />
      <DataPrism position={[-3.6, 0.8, -0.6]} phase={1.1} />

      {/* Vertical data streams */}
      <DataStream position={[-4.5, -1.2, -2.0]} height={4.5} phase={0} />
      <DataStream position={[4.2, -1.2, -1.5]} height={4.5} phase={1.4} />
      <DataStream position={[-1.5, -1.2, 3.0]} height={3.5} phase={2.8} />
      <DataStream position={[2.8, -1.2, 2.5]} height={3.5} phase={0.7} />

      {/* HUD scan rings */}
      <ScanRing />

      {/* Ambient sparkles — dual layer */}
      <Sparkles count={120} scale={[18, 9, 18]} size={2.4} speed={0.3} color="#7dffc0" opacity={0.55} />
      <Sparkles count={40} scale={[8, 5, 8]} size={1.4} speed={0.5} color={BLUE_ACCENT} opacity={0.3} />

      {/* Floor grid */}
      <Grid
        position={[0, -1.25, 0]}
        args={[22, 22]}
        cellSize={0.55}
        cellThickness={0.5}
        cellColor="#122b1a"
        sectionSize={2.75}
        sectionThickness={1.0}
        sectionColor="#3dff9a"
        fadeDistance={18}
        fadeStrength={1.6}
        infiniteGrid
      />

      {/* Camera rig */}
      <CameraRig />
    </>
  );
}
