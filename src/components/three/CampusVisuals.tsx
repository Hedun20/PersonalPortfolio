import { useLayoutEffect, useMemo } from 'react';
import { useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

// Directional dusk atmosphere. The sky is independent of the reflection capture,
// and its low horizon luminance blends into the existing distance fog.
export function ArchitecturalSky() {
  const uniforms = useMemo(() => ({
    zenith: { value: new THREE.Color('#050912') },
    horizon: { value: new THREE.Color('#1c3444') },
    haze: { value: new THREE.Color('#36596b') },
  }), []);
  return <mesh renderOrder={-100} raycast={() => null} frustumCulled={false}>
    <sphereGeometry args={[125, 32, 16]}/>
    <shaderMaterial uniforms={uniforms} side={THREE.BackSide} depthWrite={false} toneMapped={false}
      vertexShader={`varying vec3 vDirection;
        void main(){vDirection=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`}
      fragmentShader={`varying vec3 vDirection;
        uniform vec3 zenith;uniform vec3 horizon;uniform vec3 haze;
        void main(){vec3 d=normalize(vDirection);float elevation=max(d.y,0.0);
          vec3 col=mix(horizon,zenith,smoothstep(0.0,0.58,elevation));
          float bank=exp(-pow((d.y-0.045)*9.0,2.0));
          float city=0.35+0.65*pow(max(0.0,dot(normalize(vec3(d.x,0.001,d.z)),normalize(vec3(-0.35,0.0,-1.0)))),3.0);
          col+=haze*bank*city*0.32;
          gl_FragColor=vec4(col,1.0);
          #include <colorspace_fragment>
        }`}/>
  </mesh>;
}

// three.js keeps the shadow policy on the renderer instance, so it is applied
// through a plain helper that receives the renderer rather than writing to the
// hook-returned value inside the component body.
function applyShadowPolicy(renderer: THREE.WebGLRenderer, autoUpdate: boolean) {
  renderer.shadowMap.autoUpdate=autoUpdate;
  renderer.shadowMap.needsUpdate=true;
}

// Static outdoor shadows are captured once per mount / quality change, rather
// than rebuilding the shadow map on every animation frame. Interiors restore
// the renderer's previous shadow policy on unmount.
function ExteriorShadowPolicy({ enabled }: { enabled: boolean }) {
  const gl=useThree(state=>state.gl);
  useLayoutEffect(()=>{
    if(!enabled)return;
    const previous=gl.shadowMap.autoUpdate;
    applyShadowPolicy(gl,false);
    return ()=>{applyShadowPolicy(gl,previous);};
  },[gl,enabled]);
  return null;
}

export function CityLighting() {
  const width=useThree(state=>state.size.width);
  const detailed=width>=900;
  return <>
    <ExteriorShadowPolicy enabled={detailed}/>
    <hemisphereLight args={['#c1d9f0','#3b4c58',.66]}/>
    <directionalLight position={[14,24,12]} color="#e7efff" intensity={2.25}
      castShadow={detailed} shadow-mapSize-width={2048} shadow-mapSize-height={2048}
      shadow-camera-left={-25} shadow-camera-right={25} shadow-camera-top={24} shadow-camera-bottom={-24}
      shadow-camera-near={.5} shadow-camera-far={85} shadow-normalBias={.045} shadow-bias={-.00015}/>
    <directionalLight position={[-15,9,-18]} color="#7bb9fa" intensity={.95}/>
    <directionalLight position={[20,5,-12]} color="#e3c9a3" intensity={.55}/>
    <Environment resolution={detailed?512:128} frames={1}>
      <Lightformer form="rect" intensity={2.4} color="#e6f0ff" position={[0,9,3]} rotation={[Math.PI/2,0,0]} scale={[14,7,1]}/>
      <Lightformer form="rect" intensity={1.55} color="#6aa1d6" position={[-10,4,1]} rotation={[0,Math.PI/2,0]} scale={[9,5,1]}/>
      <Lightformer form="rect" intensity={1.15} color="#d4b792" position={[10,4,-3]} rotation={[0,-Math.PI/2,0]} scale={[5,6,1]}/>
      <Lightformer form="rect" intensity={2.5} color="#e8f5ff" position={[0,5,13]} rotation={[0,Math.PI,0]} scale={[12,1.1,1]}/>
      <Lightformer form="rect" intensity={1.35} color="#8ecfe3" position={[0,2,-12]} scale={[16,.50,1]}/>
      {[-1,1].map(side=><group key={side} position={[side*9,1,-5]} rotation={[0,-side*Math.PI/2,0]}>
        {[0,1,2].map(i=><Lightformer key={i} form="rect" intensity={.65} color={i===1?'#dfba8c':'#9ccfe3'} position={[i*1.9,0,0]} scale={[.18,4,1]}/>)}
      </group>)}
    </Environment>
  </>;
}
