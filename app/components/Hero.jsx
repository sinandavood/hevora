"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Hero() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ 
      canvas: canvasRef.current,
      alpha: true,
      antialias: true 
    });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    camera.position.z = 6;

    // Background particles
    const bgGeometry = new THREE.BufferGeometry();
    const bgCount = 3000;
    const bgPositions = new Float32Array(bgCount * 3);
    const bgVelocities = new Float32Array(bgCount * 3);
    const bgColors = new Float32Array(bgCount * 3);
    
    for(let i = 0; i < bgCount; i++) {
      const i3 = i * 3;
      bgPositions[i3] = (Math.random() - 0.5) * 20;
      bgPositions[i3 + 1] = (Math.random() - 0.5) * 20;
      bgPositions[i3 + 2] = (Math.random() - 0.5) * 20;
      
      bgVelocities[i3] = (Math.random() - 0.5) * 0.02;
      bgVelocities[i3 + 1] = (Math.random() - 0.5) * 0.02;
      bgVelocities[i3 + 2] = (Math.random() - 0.5) * 0.02;
      
      const colorVariation = 0.7 + Math.random() * 0.3;
      bgColors[i3] = 0.91 * colorVariation;
      bgColors[i3 + 1] = 0.71 * colorVariation;
      bgColors[i3 + 2] = 0.23 * colorVariation;
    }
    
    bgGeometry.setAttribute('position', new THREE.BufferAttribute(bgPositions, 3));
    bgGeometry.setAttribute('color', new THREE.BufferAttribute(bgColors, 3));
    
    const bgMaterial = new THREE.PointsMaterial({
      size: 0.02,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    
    const bgMesh = new THREE.Points(bgGeometry, bgMaterial);
    scene.add(bgMesh);

    // Main particle system
    const particleCount = 12000;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const helixPositions = new Float32Array(particleCount * 3);
    const spherePositions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);
    
    const helixRadius = 1.2;
    const helixHeight = 6;
    const rotations = 4;
    
    for(let i = 0; i < particleCount; i++) {
      const t = i / particleCount;
      const angle = t * Math.PI * 2 * rotations;
      const y = (t - 0.5) * helixHeight;
      
      const strand = i % 2;
      const strandAngle = angle + strand * Math.PI;
      
      const x = Math.cos(strandAngle) * helixRadius;
      const z = Math.sin(strandAngle) * helixRadius;
      
      helixPositions[i * 3] = x;
      helixPositions[i * 3 + 1] = y;
      helixPositions[i * 3 + 2] = z;
      
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = Math.random() * Math.PI * 2;
      const radius = 2;
      
      spherePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      spherePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      spherePositions[i * 3 + 2] = radius * Math.cos(phi);
      
      const colorMix = t;
      colors[i * 3] = 0.91 + (1 - 0.91) * colorMix;
      colors[i * 3 + 1] = 0.71 + (1 - 0.71) * colorMix;
      colors[i * 3 + 2] = 0.23 + (1 - 0.23) * colorMix;
      
      scales[i] = Math.random() * 0.5 + 0.5;
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('scale', new THREE.BufferAttribute(scales, 1));
    
    const material = new THREE.PointsMaterial({
      size: 0.025,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    
    const particleSystem = new THREE.Points(geometry, material);
    particleSystem.position.x = 2;
    scene.add(particleSystem);

    // Energy rings
    const ringCount = 5;
    const rings = [];
    
    for(let r = 0; r < ringCount; r++) {
      const ringGeometry = new THREE.TorusGeometry(2 + r * 0.3, 0.01, 16, 100);
      const ringMaterial = new THREE.MeshBasicMaterial({
        color: 0xEAB308,
        transparent: true,
        opacity: 0.3 - r * 0.05,
        wireframe: true
      });
      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      ring.position.x = 2;
      ring.rotation.x = Math.PI / 2;
      rings.push(ring);
      scene.add(ring);
    }

    // Mouse interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e) => {
      targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    
    document.addEventListener('mousemove', handleMouseMove);

    const cameraTarget = new THREE.Vector3();
    const cameraPosition = new THREE.Vector3(0, 0, 6);

    // Animation loop
    const clock = new THREE.Clock();
    let morphProgress = 0;
    let morphDirection = 1;
    
    const animate = () => {
      const elapsed = clock.getElapsedTime();
      
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;
      
      cameraTarget.x = mouseX * 0.3;
      cameraTarget.y = mouseY * 0.3;
      camera.position.lerp(cameraPosition.clone().add(cameraTarget), 0.05);
      camera.lookAt(new THREE.Vector3(2, 0, 0));
      
      const bgPos = bgMesh.geometry.attributes.position.array;
      for(let i = 0; i < bgCount; i++) {
        const i3 = i * 3;
        
        bgPos[i3] += bgVelocities[i3];
        bgPos[i3 + 1] += bgVelocities[i3 + 1];
        bgPos[i3 + 2] += bgVelocities[i3 + 2];
        
        bgPos[i3] += Math.sin(elapsed * 0.5 + bgPos[i3 + 1] * 0.3) * 0.01;
        bgPos[i3 + 1] += Math.cos(elapsed * 0.3 + bgPos[i3] * 0.3) * 0.01;
        
        if(Math.abs(bgPos[i3]) > 10) bgVelocities[i3] *= -1;
        if(Math.abs(bgPos[i3 + 1]) > 10) bgVelocities[i3 + 1] *= -1;
        if(Math.abs(bgPos[i3 + 2]) > 10) bgVelocities[i3 + 2] *= -1;
      }
      bgMesh.geometry.attributes.position.needsUpdate = true;
      
      morphProgress += 0.002 * morphDirection;
      if(morphProgress >= 1) {
        morphDirection = -1;
        morphProgress = 1;
      } else if(morphProgress <= 0) {
        morphDirection = 1;
        morphProgress = 0;
      }
      
      const easeInOutCubic = (t) => {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      };
      const eased = easeInOutCubic(morphProgress);
      
      const pos = particleSystem.geometry.attributes.position.array;
      for(let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        
        const baseX = helixPositions[i3] + (spherePositions[i3] - helixPositions[i3]) * eased;
        const baseY = helixPositions[i3 + 1] + (spherePositions[i3 + 1] - helixPositions[i3 + 1]) * eased;
        const baseZ = helixPositions[i3 + 2] + (spherePositions[i3 + 2] - helixPositions[i3 + 2]) * eased;
        
        const wave1 = Math.sin(elapsed * 2 + i * 0.05) * 0.08;
        const wave2 = Math.cos(elapsed * 1.5 + i * 0.03) * 0.06;
        const pulse = Math.sin(elapsed * 3) * 0.05;
        
        pos[i3] = baseX + wave1;
        pos[i3 + 1] = baseY + wave2;
        pos[i3 + 2] = baseZ + pulse;
      }
      particleSystem.geometry.attributes.position.needsUpdate = true;
      
      particleSystem.rotation.y = elapsed * 0.15;
      particleSystem.rotation.x = Math.sin(elapsed * 0.3) * 0.2;
      
      rings.forEach((ring, idx) => {
        ring.rotation.z = elapsed * (0.2 + idx * 0.1);
        ring.rotation.y = Math.sin(elapsed * 0.5 + idx) * 0.3;
        ring.scale.setScalar(1 + Math.sin(elapsed * 2 + idx * 0.5) * 0.05);
        ring.material.opacity = 0.2 + Math.sin(elapsed * 3 + idx * 0.7) * 0.1;
      });
      
      particleSystem.position.x = 2 + mouseX * 0.5;
      particleSystem.position.y = mouseY * 0.3;
      rings.forEach(ring => {
        ring.position.x = 2 + mouseX * 0.5;
        ring.position.y = mouseY * 0.3;
      });
      
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    
    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('mousemove', handleMouseMove);
      renderer.dispose();
      bgGeometry.dispose();
      bgMaterial.dispose();
      geometry.dispose();
      material.dispose();
      rings.forEach(ring => {
        ring.geometry.dispose();
        ring.material.dispose();
      });
    };
  }, []);

  return (
    <>
      <style>{`
        .hero-container {
          position: relative;
          width: 100%;
          height: 100vh;
          overflow: hidden;
          background: #000000;
        }
        
        .hero-canvas {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle at 60% 50%, #1a1410 0%, #0a0a0a 50%, #000000 100%);
        }
        
        .hero-content {
          position: absolute;
          inset: 0;
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 0 1.5rem;
          text-align: center;
        }
        
        .hero-title {
          font-size: 3rem;
          font-weight: bold;
          color: #ffffff;
          line-height: 1.2;
          letter-spacing: -0.02em;
        }
        
        .hero-title-highlight {
          position: relative;
          display: inline-block;
          margin: 0.5rem 0;
        }
        
        .hero-underline-blur {
          position: absolute;
          bottom: -0.75rem;
          left: 0;
          right: 0;
          height: 0.25rem;
          background: linear-gradient(to right, transparent, #eab308, transparent);
          opacity: 0.7;
          filter: blur(4px);
        }
        
        .hero-underline {
          position: absolute;
          bottom: -0.75rem;
          left: 0;
          right: 0;
          height: 0.125rem;
          background: linear-gradient(to right, transparent, #eab308, transparent);
        }
        
        .hero-gradient-text {
          background: linear-gradient(to right, #ffffff, #facc15, #ffffff);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        
        .hero-description {
          font-size: 1.125rem;
          color: rgba(255, 255, 255, 0.7);
          max-width: 42rem;
          margin: 1.5rem auto 0;
          line-height: 1.75;
        }
        
        .hero-buttons {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 1.25rem;
          margin-top: 2.5rem;
        }
        
        @media (min-width: 768px) {
          .hero-title {
            font-size: 4.5rem;
          }
          .hero-description {
            font-size: 1.25rem;
          }
        }
        
        @media (min-width: 1024px) {
          .hero-title {
            font-size: 6rem;
          }
        }
      `}</style>
      
      <div className="hero-container">
        <canvas ref={canvasRef} className="hero-canvas" />

        <div className="hero-content">
          <h1 className="hero-title">
            Transform your vision
            <br />
            <span className="hero-title-highlight">
              into reality with
              <span className="hero-underline-blur" />
              <span className="hero-underline" />
            </span>
            <br />
            <span className="hero-gradient-text">
              innovative software
            </span>
          </h1>

          <p className="hero-description">
            Empowering businesses with cutting-edge technology solutions that
            drive growth, efficiency, and digital transformation.
          </p>

          <div className="hero-buttons">
            <button className="btn btn-primary">
              Start Your Project
              <svg
                className="btn-icon btn-icon-arrow"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </button>

            <button className="btn btn-secondary">
              View Our Work
              <svg
                className="btn-icon btn-icon-rotate"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}