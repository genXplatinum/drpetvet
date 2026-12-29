import { Suspense } from 'react';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import { RepeatWrapping, SRGBColorSpace, TextureLoader } from 'three';
import { Cow, Buffalo } from './animals/Bovine';
import Dog from './animals/Dog';
import Cat from './animals/Cat';
import Bird from './animals/Bird';

function Block({ at, size, colour }) {
  return <mesh position={at} receiveShadow castShadow>
    <boxGeometry args={size}/><meshStandardMaterial color={colour} roughness={.92}/>
  </mesh>;
}

function Pot({x,z,scale}) {
  return <group position={[x,0,z]} scale={scale}>
    <mesh position={[0,.31,0]} castShadow>
      <cylinderGeometry args={[.37,.23,.6,24]}/><meshStandardMaterial color="#b54b24"/>
    </mesh>
    <mesh position={[0,.6,0]} castShadow>
      <cylinderGeometry args={[.41,.41,.13,24]}/><meshStandardMaterial color="#e07140"/>
    </mesh>
    {[-.94,-.49,.15,.64,1].map((a,i)=>
      <mesh key={a} position={[-Math.sin(a)*.45,.57+Math.cos(a)*.5,(i%2)*.16]} rotation={[.07*i,0,a]} scale={[.16,.62,.105]} castShadow>
        <sphereGeometry args={[1,16,12]}/><meshStandardMaterial color={['#3a6f40','#89a643','#285937','#67892d','#408144'][i]}/>
      </mesh>)}
  </group>;
}

function PaintedWall() {
  const band = useLoader(TextureLoader, '/patti.svg');
  band.wrapS = RepeatWrapping;
  band.repeat.x = 16;
  band.colorSpace = SRGBColorSpace;
  return <group position={[0,0,-3.1]}>
    <Block at={[0,1.92,-.36]} size={[18,3.84,.6]} colour="#ecc189"/>
    <Block at={[0,.28,0]} size={[18,.56,.28]} colour="#bc5028"/>
    <Block at={[0,3.8,-.08]} size={[18,.25,.76]} colour="#a54024"/>
    <mesh position={[0,3.37,-.053]}>
      <planeGeometry args={[18,.26]}/><meshBasicMaterial map={band}/>
    </mesh>
    <Block at={[0,1.48,.025]} size={[2.51,2.96,.32]} colour="#6c291b"/>
    {[-1,1].map(side=><group key={side}>
      <Block at={[side*.56,1.41,.19]} size={[1.1,2.82,.12]} colour="#1e625a"/>
      {[.76,2.04].map(y=>
        <Block key={y} at={[side*.56,y,.264]} size={[.83,1.1,.06]} colour="#32786a"/>)}
      <mesh position={[side*.16,1.32,.37]} castShadow>
        <sphereGeometry args={[.075,14,10]}/><meshStandardMaterial color="#f9bc30"/>
      </mesh>
    </group>)}
    <Block at={[0,.078,.34]} size={[2.83,.15,.78]} colour="#c68c60"/>
    <Block at={[0,2.97,.21]} size={[2.74,.16,.46]} colour="#a83a1c"/>
    <Pot x={-3.35} z={1.48} scale={1.45}/>
    <Pot x={2.85} z={1} scale={1.72}/>
    <Pot x={3.48} z={1.64} scale={.9}/>
  </group>;
}

function Courtyard({ reduced }) {
  const { camera } = useThree();
  useFrame(({pointer,clock}) => {
    const t = clock.elapsedTime;
    if (!reduced) {
      camera.position.x += (pointer.x*.58 + Math.sin(t*.31)*.24 - camera.position.x)*.05;
      camera.position.y += (2.2+pointer.y*.22-camera.position.y)*.05;
    }
    camera.lookAt(0,1.02,0);
  });
  return (
    <>
      <mesh rotation={[-Math.PI/2,0,0]} receiveShadow>
        <planeGeometry args={[26,26]} /><meshStandardMaterial color="#dca665" roughness={1}/>
      </mesh>
      <PaintedWall/>
      <Cow position={[1.65,0,.02]} rotation={[0,-2.32,0]} scale={1.17} reduced={reduced} />
      <Buffalo position={[-1.69,0,-.45]} rotation={[0,-.72,0]} scale={1.03} reduced={reduced} phase={1.5}/>
      <Dog position={[-.88,0,1.35]} rotation={[0,-1.1,0]} scale={.88} reduced={reduced} phase={2.4}/>
      <Cat position={[.35,0,1.37]} rotation={[0,-1.95,0]} scale={.88} reduced={reduced} phase={3.1}/>
      <Bird position={[-1.76,2.06,0]} rotation={[0,-.39,0]} scale={1.08} reduced={reduced} phase={.8}/>
    </>
  );
}

export default function Scene() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return (
    <Canvas frameloop={reduced ? 'demand' : 'always'} dpr={[1,1.75]} shadows
      camera={{position:[0,2.2,7.3], fov:33}}
      gl={{antialias:true,alpha:false}} onCreated={({gl})=>gl.setClearColor('#ffd48e',1)}>
      <hemisphereLight args={['#fff4dd','#ffcb9b',1.55]}/>
      <directionalLight position={[-3.7,7,4.4]} intensity={2.35} color="#fff5e2"
        castShadow shadow-mapSize={[1024,1024]} shadow-bias={-.00035} shadow-normalBias={.022}
        shadow-camera-far={20} shadow-camera-left={-6} shadow-camera-right={6} shadow-camera-top={6} shadow-camera-bottom={-6}/>
      <directionalLight position={[5,2,1]} intensity={.62} color="#dceaff"/>
      <directionalLight position={[1,4,-2]} intensity={1.6} color="#ffe8b9"/>
      <Suspense fallback={null}><Courtyard reduced={reduced}/></Suspense>
    </Canvas>
  );
}
