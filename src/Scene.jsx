import { Text, useTexture } from '@react-three/drei';
import { useFrame } from '@react-three/fiber'
import React ,{ useMemo} from 'react'
import { useRef } from 'react'
import { Vector3 } from 'three'

const TEXTURES = [
  "https://images.unsplash.com/photo-1758644648352-4d384cc015b4?q=80&w=1285&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1775312819198-3585d19254c7?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1774871111697-c6bd90d74299?q=80&w=1227&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1774931112148-7ca296d596e6?q=80&w=1285&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1775312766885-378b00762a72?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1775029676778-5a43b2edc4bd?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
];

const Scene = ({velocity}) => {

  const meshRef = useRef()

  const tex = useTexture(TEXTURES)

const vertex = `
  varying vec2 vUv;
  uniform vec3 uVelo;

  void main() {
    vUv = uv;
    vec3 nPosition = position;

    nPosition.y += sin(uv.x * 3.14159265) * uVelo.y * 0.2;
    nPosition.x += sin(uv.y * 3.14159265) * uVelo.x * 0.2;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(nPosition, 1.0);
  }
`

const fragment = `
  varying vec2 vUv;
  uniform vec3 uVelo;
  uniform sampler2D uTexture;

  void main() {

  float r = texture2D(uTexture, vUv + vec2(uVelo.x * 0.05, 0.)).r;
  float g = texture2D(uTexture, vUv + vec2(uVelo.y * 0.05,0.)).g;
  float b = texture2D(uTexture, vUv).b;

  // tex.r += uVelo.x * 0.01;
  // tex.g += uVelo.y * 0.01;

  gl_FragColor = vec4(r, g, b, 1.0);

  }
`
const uniforms = useMemo(() => ({
  uVelo: { value: new Vector3(0, 0, 0) },
  uTexture: { value: tex[Math.floor(Math.random() * tex.length)] }
}), [tex])

useFrame(() => {
  if (meshRef.current) {
    meshRef.current.material.uniforms.uVelo.value.lerp(velocity, 0.1)
  }
})


  return (
    <group>
      {[
        // Row 1 (sparse)
        { pos: [-6, 9, 0] }, { pos: [-3, 9, 0] }, { pos: [0, 9, 0] }, { pos: [3, 9, 0] }, { pos: [6, 9, 0] },
        // Row 2 (denser at sides)
        { pos: [-7.5, 6.75, 0] }, { pos: [-4.5, 6.75, 0] }, { pos: [-1.5, 6.75, 0] }, { pos: [1.5, 6.75, 0] }, { pos: [4.5, 6.75, 0] }, { pos: [7.5, 6.75, 0] },
        // Row 3 (sparse center)
        { pos: [-6, 5, 0] }, { pos: [-3, 5, 0] }, { pos: [0, 5, 0] }, { pos: [3, 5, 0] }, { pos: [6, 5, 0] },
        // Row 4 (nearly full)
        { pos: [-7.5, 3.25, 0] }, { pos: [-6, 3.25, 0] }, { pos: [-4.5, 3.25, 0] }, { pos: [-3, 3.25, 0] }, { pos: [-1.5, 3.25, 0] }, { pos: [0, 3.25, 0] }, { pos: [1.5, 3.25, 0] }, { pos: [3, 3.25, 0] }, { pos: [4.5, 3.25, 0] }, { pos: [6, 3.25, 0] }, { pos: [7.5, 3.25, 0] },
        // Row 5 (mostly right)
        { pos: [3.5, 1, 0] }, { pos: [5, 1, 0] }, { pos: [6.5, 1, 0] }, { pos: [8, 1, 0] }, { pos: [9.5, 1, 0] },
        // Row 6 (mostly bottom left)
        { pos: [-8, -0.75, 0] }, { pos: [-6, -0.75, 0] }, { pos: [-4, -0.75, 0] }, { pos: [-2, -0.75, 0] }, { pos: [0, -0.75, 0] },
        // Row 7 (mostly right, bottom)
        { pos: [2, -3, 0] }, { pos: [4, -3, 0] }, { pos: [6, -3, 0] }, { pos: [8, -3, 0] },
        // Row 8 (fewer & scattered)
        { pos: [-5, -5.5, 0] }, { pos: [-2.5, -5.5, 0] }, { pos: [2, -5.5, 0] }, { pos: [4.5, -5.5, 0] }, { pos: [7, -5.5, 0] },
        // Little more bottom scatter
        { pos: [0, -7, 0] }, { pos: [-4, -7, 0] },
        
      ].map((obj, idx) => (
        <mesh
          ref={meshRef}
          key={idx}
          position={obj.pos}
        >
          <planeGeometry args={[1, 1, 64, 64]} />
          <shaderMaterial
            uniforms={uniforms}
            vertexShader={vertex}
            fragmentShader={fragment}
          />
        </mesh>
      ))}
      <mesh scale={100}>
      <planeGeometry />
      <meshBasicMaterial transparent opacity={0} />
    </mesh>
    <Text position={[-2, 2, -1]}>
      Drag Velocity Shader
    </Text>
    </group>
  )
}

export default Scene