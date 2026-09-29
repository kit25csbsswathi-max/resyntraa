import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { MaterialRecord } from '../types';
import {
  RotateCcw,
  Layers,
  Ruler,
  Eye,
  Sliders,
  ArrowRight,
  Palette,
  Play,
  Pause,
  Box,
  Cpu,
} from 'lucide-react';

interface ThreeDViewerProps {
  material: MaterialRecord;
  onProceedToMechanics: () => void;
}

export const ThreeDViewer: React.FC<ThreeDViewerProps> = ({
  material,
  onProceedToMechanics,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [explodedVal, setExplodedVal] = useState(0); // 0 to 100
  const [showDimensions, setShowDimensions] = useState(true);
  const [showWireframe, setShowWireframe] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [activeMaterialFinish, setActiveMaterialFinish] = useState<
    'natural' | 'impregnated' | 'compression' | 'carbonized'
  >('compression');
  const [selectedLayerIndex, setSelectedLayerIndex] = useState<number | null>(null);

  // Three.js internal references
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const groupRef = useRef<THREE.Group | null>(null);
  const meshLayersRef = useRef<THREE.Mesh[]>([]);
  const dimensionsGroupRef = useRef<THREE.Group | null>(null);
  const reqAnimIdRef = useRef<number | null>(null);

  const prod = material.productConcept;

  // Material finish configurations (Light Studio Aesthetic)
  const finishPalette = {
    natural: { color: 0xd6c5a5, roughness: 0.85, metalness: 0.05 },
    impregnated: { color: 0x8b6d48, roughness: 0.45, metalness: 0.15 },
    compression: { color: 0x3d4b3c, roughness: 0.65, metalness: 0.1 },
    carbonized: { color: 0x22262c, roughness: 0.92, metalness: 0.2 },
  };

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // 1. Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color(0xf8fafc); // Clean off-white studio background

    // 2. Camera setup
    const width = mount.clientWidth;
    const height = mount.clientHeight;
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(16, 12, 20);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // 3. Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    rendererRef.current = renderer;

    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    // 4. Lighting setup (Studio 3-point lighting for light background)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xfff8ee, 1.2);
    dirLight1.position.set(20, 30, 20);
    dirLight1.castShadow = true;
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xe2e8f0, 0.6);
    dirLight2.position.set(-20, 15, -20);
    scene.add(dirLight2);

    const rimLight = new THREE.DirectionalLight(0x15803d, 0.3);
    rimLight.position.set(0, -15, 20);
    scene.add(rimLight);

    // 5. Studio Ground Grid
    const grid = new THREE.GridHelper(30, 30, 0xcbd5e1, 0xe2e8f0);
    grid.position.y = -4;
    scene.add(grid);

    // 6. Root Product Group
    const productGroup = new THREE.Group();
    groupRef.current = productGroup;
    scene.add(productGroup);

    // Build application-specific 3D geometry
    buildGeometry(productGroup, prod.geometryType);

    // Build dimensions annotations
    const dimGroup = buildDimensionGuides(prod.geometryType);
    dimensionsGroupRef.current = dimGroup;
    productGroup.add(dimGroup);

    // 7. Interactive Orbit Mouse/Touch Controls
    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - prevMouseX;
      const deltaY = e.clientY - prevMouseY;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;

      productGroup.rotation.y += deltaX * 0.01;
      productGroup.rotation.x += deltaY * 0.01;
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const zoomFactor = e.deltaY * 0.015;
      camera.position.z = Math.max(6, Math.min(45, camera.position.z + zoomFactor));
    };

    const dom = renderer.domElement;
    dom.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    dom.addEventListener('wheel', onWheel, { passive: false });

    // 8. Animation Loop
    let animId: number = 0;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (autoRotate && !isDragging) {
        productGroup.rotation.y += 0.005;
      }
      renderer.render(scene, camera);
    };
    animate();
    reqAnimIdRef.current = animId;

    // 9. Resize observer
    const handleResize = () => {
      if (!mount || !renderer || !camera) return;
      const newW = mount.clientWidth;
      const newH = mount.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      dom.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      dom.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, [material.id]);

  // Geometry builder based on geometry type
  const buildGeometry = (rootGroup: THREE.Group, geometryType: string) => {
    meshLayersRef.current = [];

    const finish = finishPalette[activeMaterialFinish];

    if (geometryType === 'tray') {
      // 3-Layer Molded Food / Platter Tray
      const trayWidth = 10;
      const trayDepth = 7;
      const layerCount = 3;

      for (let i = 0; i < layerCount; i++) {
        const shape = new THREE.Shape();
        const r = 0.8;
        const w = trayWidth - i * 0.2;
        const d = trayDepth - i * 0.2;
        shape.moveTo(-w / 2 + r, -d / 2);
        shape.lineTo(w / 2 - r, -d / 2);
        shape.quadraticCurveTo(w / 2, -d / 2, w / 2, -d / 2 + r);
        shape.lineTo(w / 2, d / 2 - r);
        shape.quadraticCurveTo(w / 2, d / 2, w / 2 - r, d / 2);
        shape.lineTo(-w / 2 + r, d / 2);
        shape.quadraticCurveTo(-w / 2, d / 2, -w / 2, d / 2 - r);
        shape.lineTo(-w / 2, -d / 2 + r);
        shape.quadraticCurveTo(-w / 2, -d / 2, -w / 2 + r, -d / 2);

        const extrudeSettings = {
          steps: 1,
          depth: 0.6,
          bevelEnabled: true,
          bevelThickness: 0.2,
          bevelSize: 0.2,
          bevelSegments: 3,
        };

        const geom = new THREE.ExtrudeGeometry(shape, extrudeSettings);
        geom.center();

        const mat = new THREE.MeshStandardMaterial({
          color: i === 0 ? finish.color : i === 1 ? 0x2e3d30 : 0x1b281d,
          roughness: finish.roughness,
          metalness: finish.metalness,
          wireframe: showWireframe,
        });

        const mesh = new THREE.Mesh(geom, mat);
        mesh.position.y = (i - 1) * 0.9;
        mesh.userData = { initialY: mesh.position.y, index: i };
        rootGroup.add(mesh);
        meshLayersRef.current.push(mesh);
      }
    } else if (geometryType === 'panel' || geometryType === 'board') {
      // 3-Layer Structural Acoustic Panel / Board
      const layerConfigs = [
        { height: 0.4, color: finish.color, offset: -0.6 },
        { height: 1.2, color: 0x3d4b3c, offset: 0 },
        { height: 0.4, color: 0x1f2b20, offset: 0.6 },
      ];

      layerConfigs.forEach((cfg, i) => {
        const geom = new THREE.BoxGeometry(10, cfg.height, 10);
        const mat = new THREE.MeshStandardMaterial({
          color: cfg.color,
          roughness: finish.roughness,
          metalness: finish.metalness,
          wireframe: showWireframe,
        });
        const mesh = new THREE.Mesh(geom, mat);
        mesh.position.y = cfg.offset;
        mesh.userData = { initialY: cfg.offset, index: i };
        rootGroup.add(mesh);
        meshLayersRef.current.push(mesh);
      });
    } else if (geometryType === 'beam') {
      // Pultruded Structural Beam Profile
      const length = 14;
      const height = 4;
      const width = 3;

      const layerConfigs = [
        { h: 0.5, color: finish.color, y: 1.8 },
        { h: 3.0, color: 0x2e3d30, y: 0 },
        { h: 0.5, color: 0x1b281d, y: -1.8 },
      ];

      layerConfigs.forEach((cfg, i) => {
        const geom = new THREE.BoxGeometry(length, cfg.h, width);
        const mat = new THREE.MeshStandardMaterial({
          color: cfg.color,
          roughness: finish.roughness,
          metalness: finish.metalness,
          wireframe: showWireframe,
        });
        const mesh = new THREE.Mesh(geom, mat);
        mesh.position.y = cfg.y;
        mesh.userData = { initialY: cfg.y, index: i };
        rootGroup.add(mesh);
        meshLayersRef.current.push(mesh);
      });
    } else {
      // Container / Baffle
      const outerGeom = new THREE.BoxGeometry(9, 6, 7);
      const innerGeom = new THREE.BoxGeometry(8.2, 5.8, 6.2);
      const mat = new THREE.MeshStandardMaterial({
        color: finish.color,
        roughness: finish.roughness,
        metalness: finish.metalness,
        wireframe: showWireframe,
      });
      const mesh = new THREE.Mesh(outerGeom, mat);
      mesh.userData = { initialY: 0, index: 0 };
      rootGroup.add(mesh);
      meshLayersRef.current.push(mesh);
    }
  };

  // Build dimension guides
  const buildDimensionGuides = (geomType: string) => {
    const dimGroup = new THREE.Group();
    const lineMat = new THREE.LineBasicMaterial({ color: 0x15803d, transparent: true, opacity: 0.6 });

    // X-axis dimension line
    const xGeom = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-6, -3, 6),
      new THREE.Vector3(6, -3, 6),
    ]);
    dimGroup.add(new THREE.Line(xGeom, lineMat));

    // Y-axis dimension line
    const yGeom = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(6, -3, 6),
      new THREE.Vector3(6, 3, 6),
    ]);
    dimGroup.add(new THREE.Line(yGeom, lineMat));

    return dimGroup;
  };

  // Handle Explode Animation Update
  useEffect(() => {
    meshLayersRef.current.forEach((mesh) => {
      const initY = mesh.userData.initialY || 0;
      const idx = mesh.userData.index || 0;
      const spreadFactor = (idx - 1) * (explodedVal / 100) * 3.5;
      mesh.position.y = initY + spreadFactor;
    });
  }, [explodedVal]);

  // Handle Wireframe Toggle
  useEffect(() => {
    meshLayersRef.current.forEach((mesh) => {
      if (mesh.material instanceof THREE.MeshStandardMaterial) {
        mesh.material.wireframe = showWireframe;
      }
    });
  }, [showWireframe]);

  // Handle Material Finish Change
  useEffect(() => {
    const finish = finishPalette[activeMaterialFinish];
    meshLayersRef.current.forEach((mesh, idx) => {
      if (mesh.material instanceof THREE.MeshStandardMaterial) {
        mesh.material.roughness = finish.roughness;
        mesh.material.metalness = finish.metalness;
        if (idx === 0) mesh.material.color.setHex(finish.color);
      }
    });
  }, [activeMaterialFinish]);

  // Handle Dimensions Toggle
  useEffect(() => {
    if (dimensionsGroupRef.current) {
      dimensionsGroupRef.current.visible = showDimensions;
    }
  }, [showDimensions]);

  const handleResetCamera = () => {
    if (groupRef.current && cameraRef.current) {
      groupRef.current.rotation.set(0, 0, 0);
      cameraRef.current.position.set(16, 12, 20);
      cameraRef.current.lookAt(0, 0, 0);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      {/* Editorial Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-mono text-emerald-800 font-semibold uppercase tracking-wider">
            <span>Stage 08</span>
            <span aria-hidden="true">·</span>
            <span>Interactive 3D Spatial Synthesis Laboratory</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">
            3D CAD: {prod.productName}
          </h2>
          <p className="text-sm text-slate-600 font-sans">
            Real-time WebGL spatial synthesis model. Drag to orbit, wheel to zoom, and explode layers to inspect composite strata.
          </p>
        </div>

        <button
          onClick={onProceedToMechanics}
          className="flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg transition-colors font-mono uppercase tracking-wider self-start sm:self-auto shadow-sm"
        >
          <span>Finite-Element Stress Analysis</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Main 3D Viewport & Tooling Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Three.js Interactive Canvas */}
        <div className="lg:col-span-8 space-y-4">
          <div className="relative rounded-2xl bg-white border border-slate-200 shadow-md overflow-hidden">
            {/* Viewport Canvas */}
            <div ref={mountRef} className="w-full h-[520px] cursor-grab active:cursor-grabbing" />

            {/* Floating Top Controls Overlay */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
              <div className="px-3 py-1.5 bg-white/90 backdrop-blur-md rounded-lg border border-slate-200 text-xs font-mono text-slate-800 font-semibold shadow-xs pointer-events-auto">
                CAD Model: {prod.geometryType.toUpperCase()} ({prod.dimensions})
              </div>

              <div className="flex items-center gap-2 pointer-events-auto">
                <button
                  onClick={() => setAutoRotate((prev) => !prev)}
                  className={`p-2 rounded-lg border text-xs transition-all shadow-xs ${
                    autoRotate
                      ? 'bg-emerald-800 text-white border-emerald-800'
                      : 'bg-white/90 text-slate-700 border-slate-200 hover:bg-white'
                  }`}
                  title={autoRotate ? 'Pause Rotation' : 'Auto Rotate'}
                >
                  {autoRotate ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>

                <button
                  onClick={handleResetCamera}
                  className="p-2 bg-white/90 text-slate-700 hover:text-slate-900 rounded-lg border border-slate-200 shadow-xs hover:bg-white transition-all"
                  title="Reset Camera Position"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Bottom Overlay Tool Ribbon */}
            <div className="absolute bottom-4 inset-x-4 bg-white/95 backdrop-blur-md p-3 rounded-xl border border-slate-200 shadow-md flex flex-wrap items-center justify-between gap-4">
              {/* Exploded View Slider */}
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-semibold text-slate-700 flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Explode Layers:</span>
                </span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={explodedVal}
                  onChange={(e) => setExplodedVal(Number(e.target.value))}
                  className="w-32 sm:w-44 accent-emerald-700 cursor-pointer"
                />
                <span className="text-xs font-mono font-bold text-slate-900">{explodedVal}%</span>
              </div>

              {/* Toggles */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowWireframe((prev) => !prev)}
                  className={`px-2.5 py-1 text-xs font-mono rounded border transition-all ${
                    showWireframe
                      ? 'bg-emerald-800 text-white border-emerald-800 font-semibold'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  Wireframe
                </button>

                <button
                  onClick={() => setShowDimensions((prev) => !prev)}
                  className={`px-2.5 py-1 text-xs font-mono rounded border transition-all ${
                    showDimensions
                      ? 'bg-emerald-800 text-white border-emerald-800 font-semibold'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  Dimensions
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Material Finish & Layer Stratigraphy Inspector */}
        <div className="lg:col-span-4 space-y-6">
          {/* Surface Resin Finish Presets */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-900 flex items-center gap-2">
              <Palette className="w-4 h-4 text-emerald-700" />
              <span>Bio-Resin Surface Finish</span>
            </h3>

            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'natural', label: 'Raw Unbleached', sub: 'Natural Tan' },
                { id: 'impregnated', label: 'Bio-Polymer Infused', sub: 'Wax-Treated' },
                { id: 'compression', label: 'Thermo-Pressed', sub: 'Botanical Green' },
                { id: 'carbonized', label: 'Pyrolyzed Biochar', sub: 'Dark Slate' },
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setActiveMaterialFinish(f.id as any)}
                  className={`p-2.5 text-left rounded-lg border text-xs transition-all ${
                    activeMaterialFinish === f.id
                      ? 'bg-emerald-50 border-emerald-700 text-emerald-950 font-bold'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="font-semibold">{f.label}</div>
                  <div className="text-[10px] text-slate-400 font-mono mt-0.5">{f.sub}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Layer Stratigraphy Inspector */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-900 flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-700" />
              <span>Composite Layer Stratigraphy</span>
            </h3>

            <div className="space-y-2.5">
              {prod.layers.map((layer, idx) => (
                <div
                  key={idx}
                  onClick={() => setSelectedLayerIndex(selectedLayerIndex === idx ? null : idx)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all ${
                    selectedLayerIndex === idx
                      ? 'bg-emerald-50 border-emerald-700 shadow-xs'
                      : 'bg-slate-50/70 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-3 h-3 rounded-full border border-slate-300"
                        style={{ backgroundColor: layer.colorHex }}
                      />
                      <span className="font-bold text-slate-800 font-display">{layer.name}</span>
                    </div>
                    <span className="font-mono text-[11px] font-semibold text-slate-600">
                      t = {layer.thickness}
                    </span>
                  </div>

                  <div className="text-[11px] text-slate-500 font-mono mt-1">
                    Role: <span className="font-semibold text-slate-700">{layer.role}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                onClick={onProceedToMechanics}
                className="w-full py-3 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl font-bold text-xs transition-colors font-mono uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm"
              >
                <span>Run FEA Mechanical Stress Simulation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
