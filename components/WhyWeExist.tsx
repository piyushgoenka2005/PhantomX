"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Shield, Gamepad2, Rocket, ArrowRight } from "lucide-react";
import React, { useRef, useEffect } from "react";

// Plasma Animation Component (Adapted from skitbitagency2)
const PlasmaBackground = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Device detection for performance optimization
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    const isMobile = window.innerWidth < 768;

    // Create canvas element
    const canvas = document.createElement("canvas");
    canvas.style.display = "block";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.position = "absolute";
    canvas.style.top = "0";
    canvas.style.left = "0";
    canvas.style.zIndex = "0";
    containerRef.current.appendChild(canvas);

    // WebGL context setup
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    if (!gl) {
      console.warn("WebGL not supported, falling back to CSS animation");
      return;
    }

    // Vertex shader
    const vertexShaderSource = `
      attribute vec2 position;
      attribute vec2 uv;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `;

    // Fragment shader (simplified plasma effect for cybersecurity theme)
    const fragmentShaderSource = `
      precision mediump float;
      uniform vec2 iResolution;
      uniform float iTime;
      uniform float uOpacity;
      varying vec2 vUv;

      void main() {
        vec2 center = iResolution.xy * 0.5;
        vec2 C = gl_FragCoord.xy;
        C = (C - center) / 1.2 + center;
        
        float i, d, z, T = iTime * 0.4;
        vec3 O, p, S;
        vec4 o = vec4(0.0);

        for (vec2 r = iResolution.xy, Q; ++i < 40.; O += o.w/d*o.xyz) {
          p = z*normalize(vec3(C-.5*r,r.y)); 
          p.z -= 4.; 
          S = p;
          d = p.y-T;
          
          p.x += .4*(1.+p.y)*sin(d + p.x*0.1)*cos(.34*d + p.x*0.05); 
          Q = p.xz;
          z+= d = abs(sqrt(dot(Q,Q)) - .25*(5.+S.y))/3.+8e-4; 
          o = 1.+sin(S.y+p.z*.5+S.z-length(S-p)+vec4(2,1,0,8));
        }
        
        vec3 rgb = tanh(O/1e4);
        
        // Cybersecurity blue theme colors
        vec3 blueTheme = vec3(0.2, 0.5, 1.0); // Blue theme for cybersecurity
        float intensity = (rgb.r + rgb.g + rgb.b) / 3.0;
        vec3 finalColor = intensity * blueTheme;
        
        float alpha = length(rgb) * uOpacity * 0.6;
        gl_FragColor = vec4(finalColor, alpha);
      }
    `;

    // Compile shaders
    const compileShader = (source: string, type: number) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error("Shader compile error:", gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vertexShader = compileShader(vertexShaderSource, gl.VERTEX_SHADER);
    const fragmentShader = compileShader(
      fragmentShaderSource,
      gl.FRAGMENT_SHADER
    );
    if (!vertexShader || !fragmentShader) return;

    // Create program
    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("Program linking error:", gl.getProgramInfoLog(program));
      return;
    }
    gl.useProgram(program);

    // Create geometry (fullscreen triangle)
    const vertices = new Float32Array([-1, -1, 0, 0, 3, -1, 2, 0, -1, 3, 0, 2]);
    const vertexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

    const positionLocation = gl.getAttribLocation(program, "position");
    const uvLocation = gl.getAttribLocation(program, "uv");
    gl.enableVertexAttribArray(positionLocation);
    gl.enableVertexAttribArray(uvLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 16, 0);
    gl.vertexAttribPointer(uvLocation, 2, gl.FLOAT, false, 16, 8);

    // Get uniform locations
    const iResolutionLocation = gl.getUniformLocation(program, "iResolution");
    const iTimeLocation = gl.getUniformLocation(program, "iTime");
    const uOpacityLocation = gl.getUniformLocation(program, "uOpacity");

    // Resize handler
    const setSize = () => {
      const rect = containerRef.current!.getBoundingClientRect();
      const width = Math.max(1, Math.floor(rect.width));
      const height = Math.max(1, Math.floor(rect.height));
      canvas.width = width * (isIOS || isMobile ? 0.5 : 1);
      canvas.height = height * (isIOS || isMobile ? 0.5 : 1);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(iResolutionLocation, canvas.width, canvas.height);
    };

    const resizeObserver = new ResizeObserver(setSize);
    resizeObserver.observe(containerRef.current);
    setSize();

    // Animation loop
    let animationId = 0;
    let lastTime = 0;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const delta = currentTime - lastTime;
      if (!isIOS || delta > 33) {
        // 60fps desktop, ~30fps iOS
        const timeValue = (currentTime - startTime) * 0.001;
        gl.uniform1f(iTimeLocation, timeValue);
        gl.uniform1f(uOpacityLocation, 0.4); // Subtle opacity for background

        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        lastTime = currentTime;
      }
      animationId = requestAnimationFrame(animate);
    };
    animationId = requestAnimationFrame(animate);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      try {
        containerRef.current?.removeChild(canvas);
      } catch {}
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none"
    />
  );
};

// Enhanced Animated Background Component with Plasma Integration
const AnimatedBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Plasma Background Animation from skitbitagency2 */}
      <PlasmaBackground />

      {/* Primary Animated Gradient - Reduced opacity to work with Plasma */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-deep/20 via-blue-bright/15 to-blue-sky/20 animate-pulse-slow"></div>

      {/* Floating Animated Orbs - Adjusted for better integration */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-20 left-20 w-40 h-40 bg-blue-bright/15 rounded-full blur-2xl"
      />

      <motion.div
        animate={{
          x: [0, -80, 0],
          y: [0, 60, 0],
          scale: [1, 0.8, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 5,
        }}
        className="absolute top-40 right-32 w-32 h-32 bg-blue-sky/20 rounded-full blur-2xl"
      />

      <motion.div
        animate={{
          x: [0, 60, 0],
          y: [0, -40, 0],
          scale: [0.8, 1.1, 0.8],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 10,
        }}
        className="absolute bottom-32 left-1/4 w-28 h-28 bg-blue-cerulean/25 rounded-full blur-2xl"
      />

      {/* Animated Wave Effects - Reduced intensity */}
      <motion.div
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 100,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-blue-deep/8 via-transparent to-blue-sky/8 rounded-full"
      />

      <motion.div
        animate={{
          rotate: [360, 0],
        }}
        transition={{
          duration: 80,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-blue-bright/8 via-transparent to-blue-cerulean/8 rounded-full"
      />

      {/* Subtle Grid Pattern - Reduced opacity */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
          `,
            backgroundSize: "60px 60px",
          }}
        ></div>
      </div>

      {/* Moving Particles - Adjusted opacity */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.sin(i) * 20, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 8 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.3,
          }}
          className="absolute w-2 h-2 bg-blue-bright/30 rounded-full"
          style={{
            left: `${20 + i * 10}%`,
            top: `${30 + i * 8}%`,
          }}
        />
      ))}
    </div>
  );
};

export default function WhyWeExist() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const pillars = [
    {
      icon: Shield,
      title: "Ultimate Protection",
      description:
        "Defense powered by AI, Zero Trust, and next-gen threat detection.",
      emoji: "🛡️",
      image: "/shield.jpg",
    },
    {
      icon: Gamepad2,
      title: "Hack-to-Learn",
      description:
        "Train like hackers. Defend like pros. (PhantomX inspired learning hub).",
      emoji: "🎮",
      image: "/book.jpg",
    },
    {
      icon: Rocket,
      title: "Enterprise-Grade",
      description:
        "Cloud, DevSecOps, Ransomware recovery, Critical infra defense.",
      emoji: "🚀",
      image: "/grade.jpg",
    },
  ];

  return (
    <section className="relative py-16 sm:py-24 bg-gray-900 overflow-hidden">
      {/* Animated Background */}
      <AnimatedBackground />

      {/* Content Overlay */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          {/* Hook */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg sm:text-xl md:text-2xl text-blue-cerulean mb-8 sm:mb-12 font-medium leading-relaxed max-w-4xl mx-auto"
          >
            <span className="text-4xl">
              "Every 39 seconds, a cyberattack happens. Most are unprepared. We
              decided to change that."
            </span>
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Why We Exist
          </motion.h2>
        </motion.div>

        {/* Three Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 mb-12 cursor-pointer">
          {pillars.map((pillar, index) => {
            // Define gradient colors for each pillar
            const getGradientClasses = (index: number) => {
              switch (index) {
                case 0: // Shield - Red gradient
                  return {
                    cardBg: "bg-gradient-to-br from-red-500/20 via-red-600/15 to-red-700/10",
                    cardHover: "hover:bg-gradient-to-br hover:from-red-500/30 hover:via-red-600/25 hover:to-red-700/20",
                    borderHover: "hover:border-red-400/50",
                    iconBg: "bg-gradient-to-br from-red-400/30 to-red-600/20",
                    iconHover: "group-hover:bg-gradient-to-br group-hover:from-red-400/40 group-hover:to-red-600/30",
                    glowBg: "bg-gradient-to-br from-red-400/10 to-red-600/5"
                  };
                case 1: // Hack-to-Learn - Yellow gradient
                  return {
                    cardBg: "bg-gradient-to-br from-yellow-500/20 via-yellow-600/15 to-yellow-700/10",
                    cardHover: "hover:bg-gradient-to-br hover:from-yellow-500/30 hover:via-yellow-600/25 hover:to-yellow-700/20",
                    borderHover: "hover:border-yellow-400/50",
                    iconBg: "bg-gradient-to-br from-yellow-400/30 to-yellow-600/20",
                    iconHover: "group-hover:bg-gradient-to-br group-hover:from-yellow-400/40 group-hover:to-yellow-600/30",
                    glowBg: "bg-gradient-to-br from-yellow-400/10 to-yellow-600/5"
                  };
                case 2: // Enterprise-Grade - Green gradient
                  return {
                    cardBg: "bg-gradient-to-br from-green-500/20 via-green-600/15 to-green-700/10",
                    cardHover: "hover:bg-gradient-to-br hover:from-green-500/30 hover:via-green-600/25 hover:to-green-700/20",
                    borderHover: "hover:border-green-400/50",
                    iconBg: "bg-gradient-to-br from-green-400/30 to-green-600/20",
                    iconHover: "group-hover:bg-gradient-to-br group-hover:from-green-400/40 group-hover:to-green-600/30",
                    glowBg: "bg-gradient-to-br from-green-400/10 to-green-600/5"
                  };
                default:
                  return {
                    cardBg: "bg-gray-800/40",
                    cardHover: "hover:bg-gray-800/60",
                    borderHover: "hover:border-blue-bright/50",
                    iconBg: "bg-blue-bright/20",
                    iconHover: "group-hover:bg-blue-bright/30",
                    glowBg: "bg-gradient-to-br from-blue-bright/5 to-transparent"
                  };
              }
            };

            const gradientClasses = getGradientClasses(index);

            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.1 * index }}
                className={`relative ${gradientClasses.cardBg} backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 sm:p-8 text-center ${gradientClasses.cardHover} ${gradientClasses.borderHover} transition-all duration-300 group`}
              >
                {/* Card Background Glow */}
                <div className={`absolute inset-0 ${gradientClasses.glowBg} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>

                {/* Icon */}
                <div className="relative flex justify-center mb-6">
                  <div className={`w-16 h-16 ${gradientClasses.iconBg} rounded-full flex items-center justify-center mb-4 ${gradientClasses.iconHover} transition-colors overflow-hidden`}>
                    <img 
                      src={pillar.image} 
                      alt={pillar.title}
                      className="w-10 h-10 object-cover rounded-full"
                    />
                  </div>
                </div>

                {/* Title */}
                <h3 className={`relative text-xl sm:text-2xl font-bold text-white mb-4 transition-colors ${
                  index === 0 ? 'group-hover:text-red-300' : 
                  index === 1 ? 'group-hover:text-yellow-300' : 
                  'group-hover:text-green-300'
                }`}>
                  {pillar.title}
                </h3>

                {/* Description */}
                <p className="relative text-blue-cerulean leading-relaxed text-sm sm:text-base">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center"
        >
          <a
            href="/discover-unstoppable"
            className="blue-button text-lg px-8 py-4 flex items-center justify-center mx-auto group"
          >
            Discover how we make you unstoppable
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
