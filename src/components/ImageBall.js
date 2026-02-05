import { Sphere, useTexture } from '@react-three/drei/native';
import { useFrame } from '@react-three/fiber/native';
import { Suspense, useRef } from 'react';

function Ball() {
  const meshRef = useRef();
  
  // Load your logo - ensure the path is correct!
  const texture = useTexture(require('../../assets/logo.png'));

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
      meshRef.current.rotation.x += 0.005;
    }
  });

  return (
    <Sphere ref={meshRef} args={[1, 64, 64]} scale={1.5}>
      <meshStandardMaterial map={texture} antialias={true} />
    </Sphere>
  );
}

export default function ImageBall() {
  return (
    <Suspense fallback={null}>
      <Ball />
    </Suspense>
  );
}