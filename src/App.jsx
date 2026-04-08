import { Canvas } from "@react-three/fiber";
import React from "react";
import Scene from "./Scene";
import { DragControls, useCursor} from "@react-three/drei";
import { useRef } from "react";
import { useState } from "react";
import { Vector3 } from "three";

const App = () => {

  useCursor("grabbing", "grab")

  const lastPosition = useRef(new Vector3())
  const lastTime = useRef(performance.now())
  const [velocity, setVelocity] = useState(new Vector3())

  const handleDrag = (localMatrix) => {
    const currentTime = performance.now()
    const deltaTime = (currentTime - lastTime.current) / 1000 // Convert to seconds

    if (deltaTime > 0) {
      // 1. Get current position from the mesh
      const currentPosition = new Vector3().setFromMatrixPosition(localMatrix)

      // 2. Calculate distance moved: (current - last) / time
      let newVelocity = currentPosition
        .clone()
        .sub(lastPosition.current)
        .divideScalar(deltaTime)

      // Limit the velocity magnitude
      const MAX_VELOCITY = 10;
      if (newVelocity.length() > MAX_VELOCITY) {
        newVelocity = newVelocity.setLength(MAX_VELOCITY);
      }

      // 3. Update refs and state
      setVelocity(newVelocity)
      lastPosition.current.copy(currentPosition)
      lastTime.current = currentTime
      
    }
  }

  return (
    <Canvas>
      <DragControls onDrag={handleDrag}>
 
      <Scene velocity={velocity} />
      </DragControls>
      <color attach={"background"} args={["#000"]} />
    </Canvas>
  );
};

export default App;
