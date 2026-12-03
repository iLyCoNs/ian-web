import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { withBase } from '../utils/paths';

interface ThreeBackdropCanvasProps {
  imagePath: string;
  isVideoSlide?: boolean;
}

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  precision mediump float;
  uniform sampler2D uTexCurrent;
  uniform sampler2D uTexPrev;
  uniform float uMix;
  uniform float uLoaded;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uResolution;
  uniform vec2 uImageSize;
  uniform float uIsVideo;

  varying vec2 vUv;

  vec2 coverUv(vec2 uv, vec2 res, vec2 img) {
    float rs = res.x / max(res.y, 1.0);
    float is = img.x / max(img.y, 1.0);
    vec2 scale = rs < is ? vec2(img.x * res.y / max(img.y, 1.0), res.y) : vec2(res.x, img.y * res.x / max(img.x, 1.0));
    vec2 offset = (scale - res) / 2.0 / scale;
    return uv * (res / scale) + offset;
  }

  float hashGrain(vec2 p) {
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
  }

  void main() {
    if (uLoaded < 0.01) {
      gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
      return;
    }

    vec2 parallax = (uMouse - 0.5) * 0.012;
    vec2 uvBase = coverUv(vUv, uResolution, uImageSize) + parallax;

    // Subtle crisp optical edge shimmer (never blurs the center frame)
    float edgeDist = distance(vUv, vec2(0.5));
    float shift = (0.00035 + length(uMouse - 0.5) * 0.0009 + uIsVideo * (0.00035 * sin(uTime * 1.5))) * smoothstep(0.15, 0.85, edgeDist);

    vec4 prevR = texture2D(uTexPrev, uvBase + vec2(shift, 0.0));
    vec4 prevG = texture2D(uTexPrev, uvBase);
    vec4 prevB = texture2D(uTexPrev, uvBase - vec2(shift, 0.0));
    vec3 colPrev = vec3(prevR.r, prevG.g, prevB.b);

    vec4 currR = texture2D(uTexCurrent, uvBase + vec2(shift, 0.0));
    vec4 currG = texture2D(uTexCurrent, uvBase);
    vec4 currB = texture2D(uTexCurrent, uvBase - vec2(shift, 0.0));
    vec3 colCurr = vec3(currR.r, currG.g, currB.b);

    vec3 blended = mix(colPrev, colCurr, uMix);

    float grain = (hashGrain(vUv * uResolution * 0.35 + fract(uTime) * 60.0) - 0.5) * 0.028;
    vec3 finalCol = clamp(blended * 0.52 + grain, 0.0, 1.0);

    gl_FragColor = vec4(finalCol, uLoaded);
  }
`;

export function ThreeBackdropCanvas({ imagePath, isVideoSlide = false }: ThreeBackdropCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef<{
    renderer?: THREE.WebGLRenderer;
    material?: THREE.ShaderMaterial;
    textures: Map<string, THREE.Texture>;
    currentUrl: string;
    rafId: number;
  }>({
    textures: new Map(),
    currentUrl: '',
    rafId: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight, false);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const fallbackTex = new THREE.DataTexture(new Uint8Array([12, 14, 14, 255]), 1, 1);
    fallbackTex.needsUpdate = true;

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms: {
        uTexCurrent: { value: fallbackTex },
        uTexPrev: { value: fallbackTex },
        uMix: { value: 1 },
        uLoaded: { value: 0 },
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
        uImageSize: { value: new THREE.Vector2(1600, 900) },
        uIsVideo: { value: isVideoSlide ? 1 : 0 },
      },
      depthWrite: false,
      depthTest: false,
    });

    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(mesh);

    const targetMouse = new THREE.Vector2(0.5, 0.5);
    const clock = new THREE.Clock();

    const onPointerMove = (e: PointerEvent) => {
      targetMouse.set(e.clientX / Math.max(window.innerWidth, 1), 1 - e.clientY / Math.max(window.innerHeight, 1));
    };

    const onResize = () => {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      material.uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    const state = stateRef.current;
    state.renderer = renderer;
    state.material = material;

    const tick = () => {
      const dt = clock.getDelta();
      material.uniforms.uTime.value += dt;
      material.uniforms.uMouse.value.lerp(targetMouse, Math.min(dt * 4.5, 1));
      if (material.uniforms.uMix.value < 1) {
        material.uniforms.uMix.value = Math.min(1, material.uniforms.uMix.value + dt * 2.2);
      }
      renderer.render(scene, camera);
      state.rafId = window.requestAnimationFrame(tick);
    };

    state.rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(state.rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      state.textures.forEach((tex) => tex.dispose());
      state.textures.clear();
      fallbackTex.dispose();
      mesh.geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    const state = stateRef.current;
    const material = state.material;
    if (!material) return;

    material.uniforms.uIsVideo.value = isVideoSlide ? 1 : 0;

    const fullUrl = withBase(imagePath);
    if (state.currentUrl === fullUrl) return;
    state.currentUrl = fullUrl;

    const applyTexture = (tex: THREE.Texture) => {
      const wasLoaded = material.uniforms.uLoaded.value > 0;
      material.uniforms.uTexPrev.value = wasLoaded ? material.uniforms.uTexCurrent.value : tex;
      material.uniforms.uTexCurrent.value = tex;
      const img = tex.image as { width?: number; height?: number } | undefined;
      if (img?.width && img?.height) {
        material.uniforms.uImageSize.value.set(img.width, img.height);
      }
      material.uniforms.uLoaded.value = 1;
      material.uniforms.uMix.value = wasLoaded ? 0 : 1;
    };

    const cached = state.textures.get(fullUrl);
    if (cached) {
      applyTexture(cached);
      return;
    }

    const loader = new THREE.TextureLoader();
    loader.load(fullUrl, (loaded) => {
      loaded.minFilter = THREE.LinearFilter;
      loaded.magFilter = THREE.LinearFilter;
      loaded.generateMipmaps = false;
      state.textures.set(fullUrl, loaded);
      if (state.currentUrl === fullUrl) {
        applyTexture(loaded);
      }
    });
  }, [imagePath, isVideoSlide]);

  return <canvas ref={canvasRef} className="locations-fullscreen__webgl" aria-hidden="true" />;
}
