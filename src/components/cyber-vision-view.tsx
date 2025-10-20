'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import ControlsPanel from './controls-panel';
import type { Bin, Agent } from '@/lib/types';

const SIDES = 84;
const REMOVAL_INTERVAL = 2.545454545454545;

const CyberVisionView = () => {
  const [rotationAngle, setRotationAngle] = useState(0);
  const [rotationCount, setRotationCount] = useState(0);
  const [bins, setBins] = useState<Bin[]>([]);
  const [autoRotate, setAutoRotate] = useState(false);
  const [rotationSpeed, setRotationSpeed] = useState(1);
  const [manualRotationAngle, setManualRotationAngle] = useState(45);
  const [agents, setAgents] = useState<Agent[]>([]);
  const [showAgents, setShowAgents] = useState(true);
  const [agentsMoving, setAgentsMoving] = useState(true);
  const [agentSpeed, setAgentSpeed] = useState(1);
  const [protocolStatus, setProtocolStatus] = useState("Awaiting Target Lock");

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const stateRef = useRef({
      rotationAngle, rotationCount, bins, autoRotate, rotationSpeed, agents, agentsMoving, agentSpeed, protocolStatus
  });

  useEffect(() => {
    stateRef.current = { rotationAngle, rotationCount, bins, autoRotate, rotationSpeed, agents, agentsMoving, agentSpeed, protocolStatus };
  }, [rotationAngle, rotationCount, bins, autoRotate, rotationSpeed, agents, agentsMoving, agentSpeed, protocolStatus]);
  

  const initAgents = useCallback((canvasWidth: number, canvasHeight: number) => {
    const centerX = canvasWidth / 2;
    const centerY = canvasHeight / 2;
    const radius = Math.min(centerX, centerY) * 0.4;
    const agentTypes = ['Sentinel (Humanoid)', 'Hunter (Lion)', 'Processor (Ox)', 'Recon (Eagle)'];
    const colors = [
      'rgba(255, 50, 50, 0.9)',    // High-Threat/Red
      'rgba(50, 255, 50, 0.9)',    // Secure/Green
      'rgba(50, 50, 255, 0.9)',    // Recon/Blue
      'rgba(255, 255, 50, 0.9)'     // Warning/Yellow
    ];

    const newAgents: Agent[] = [];
    for (let i = 0; i < 4; i++) {
        const angle = (i * Math.PI / 2);
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius;
        
        newAgents.push({
            id: i, x, y, angle, targetX: x, targetY: y, type: agentTypes[i],
            interfaces: 4,
            sensorArray: { x, y, angle: 0, data_points: 24 },
            moving: true, color: colors[i % colors.length]
        });
    }
    setAgents(newAgents);
  }, []);

  const resizeCanvas = useCallback(() => {
    if (canvasRef.current && containerRef.current) {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      canvas.width = container.clientWidth;
      canvas.height = container.clientHeight;
      initAgents(canvas.width, canvas.height);
    }
  }, [initAgents]);

  useEffect(() => {
    setBins(Array.from({ length: SIDES }, (_, i) => ({ id: i, removed: false })));
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    return () => window.removeEventListener('resize', resizeCanvas);
  }, [resizeCanvas]);

  const executeDecryptionProtocol = () => {
    const protocol = "initiate.zerodaydecrypthost127.0.0.1mitigatedeploypatch3333continuouslyforeverbinaryreverseissecurepatchdeployed3333continuouslyforever.start(deploy)";
    let binaryString = '';
    for (let i = 0; i < protocol.length; i++) {
      binaryString += protocol.charCodeAt(i).toString(2).padStart(8, '0');
    }
    const reversedBinary = binaryString.split('').reverse().join('');
    let result = '';
    for (let i = 0; i < reversedBinary.length; i += 8) {
      const byte = reversedBinary.substring(i, i + 8);
      if (byte.length === 8) {
        const charCode = parseInt(byte, 2);
        if (charCode >= 32 && charCode <= 126) {
          result += String.fromCharCode(charCode);
        }
      }
    }
    return result || protocol;
  };
  
  const processVulnerabilities = useCallback(() => {
    setBins(prevBins => {
        const activeVulnerabilities = prevBins.filter(bin => !bin.removed);
        if (activeVulnerabilities.length === 0) return prevBins;

        const protocolResult = executeDecryptionProtocol();
        setProtocolStatus(`Protocol ACTIVE: ${protocolResult.substring(0, 30)}...`);

        const vulnerabilityToMitigate = activeVulnerabilities[0];
        return prevBins.map(bin => bin.id === vulnerabilityToMitigate.id ? { ...bin, removed: true } : bin);
    });
    setRotationCount(0);
  }, []);

  const handleRotate = useCallback((angle?: number) => {
    const angleToRotate = angle !== undefined ? angle : manualRotationAngle;
    const newRotationAngle = (rotationAngle + angleToRotate) % 360;
    const newRotationCount = rotationCount + Math.abs(angleToRotate) / 360;

    setRotationAngle(newRotationAngle);
    setRotationCount(newRotationCount);

    if (newRotationCount >= REMOVAL_INTERVAL) {
        processVulnerabilities();
    }
  }, [manualRotationAngle, rotationAngle, rotationCount, processVulnerabilities]);
  
  const handleReset = useCallback(() => {
    setRotationAngle(0);
    setRotationCount(0);
    setBins(prev => prev.map(bin => ({ ...bin, removed: false })));
    setProtocolStatus("Awaiting Target Lock");
    if(canvasRef.current) {
        initAgents(canvasRef.current.width, canvasRef.current.height);
    }
  }, [initAgents]);

  const drawVectorField = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
    const { bins, rotationAngle } = stateRef.current;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) * 0.8;
    const angleRad = rotationAngle * Math.PI / 180;

    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(angleRad);
    ctx.beginPath();
    for (let i = 0; i < SIDES; i++) {
        const angle = 2 * Math.PI * i / SIDES;
        const x = radius * Math.cos(angle);
        const y = radius * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = `hsl(${rotationAngle % 360}, 100%, 70%)`;
    ctx.lineWidth = 2;
    ctx.stroke();

    for (let i = 0; i < bins.length; i++) {
        const bin = bins[i];
        const angle = 2 * Math.PI * i / SIDES;
        const x = radius * Math.cos(angle);
        const y = radius * Math.sin(angle);
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fillStyle = bin.removed ? '#FF0077' : '#00FFC0';
        ctx.fill();
    }
    ctx.restore();
  };

  const drawAgents = (ctx: CanvasRenderingContext2D) => {
    const { agents, agentSpeed } = stateRef.current;
    agents.forEach(agent => {
        ctx.save();
        ctx.translate(agent.x, agent.y);
        ctx.fillStyle = agent.color;
        ctx.shadowColor = agent.color;
        ctx.shadowBlur = 15;
        ctx.beginPath();
        ctx.arc(0, 0, 10, 0, Math.PI * 2);
        ctx.fill();
        for (let i = 0; i < agent.interfaces; i++) {
            const interfaceAngle = (i * Math.PI / 2) + Date.now() / 500 * agentSpeed;
            const interfaceLength = 20;
            ctx.strokeStyle = 'rgba(0, 255, 192, 0.7)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(Math.cos(interfaceAngle) * interfaceLength, Math.sin(interfaceAngle) * interfaceLength);
            ctx.stroke();
        }
        ctx.restore();
        drawSensorArray(ctx, agent);
    });
  };

  const drawSensorArray = (ctx: CanvasRenderingContext2D, agent: Agent) => {
    ctx.save();
    ctx.translate(agent.sensorArray.x, agent.sensorArray.y);
    ctx.rotate(agent.sensorArray.angle);

    const arrayRadius = 20;
    ctx.strokeStyle = 'rgba(255, 165, 0, 0.8)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, arrayRadius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, arrayRadius * 0.7, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 8; i++) {
        const angle = (i * Math.PI / 4);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(angle) * arrayRadius, Math.sin(angle) * arrayRadius);
        ctx.stroke();
    }

    for (let i = 0; i < agent.sensorArray.data_points/2; i++) {
        const angle = 2 * Math.PI * i / (agent.sensorArray.data_points/2);
        const x = Math.cos(angle) * arrayRadius;
        const y = Math.sin(angle) * arrayRadius;
        ctx.fillStyle = '#00FFFF';
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.restore();
  };


  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    let animationFrameId: number;

    const renderLoop = () => {
      const { autoRotate, rotationSpeed, agentsMoving, agentSpeed } = stateRef.current;
      
      if (autoRotate) {
        setRotationAngle(prev => (prev + 1 * rotationSpeed) % 360);
        setRotationCount(prev => {
            const newCount = prev + Math.abs(1 * rotationSpeed) / 360;
            if (newCount >= REMOVAL_INTERVAL) {
                processVulnerabilities();
                return 0;
            }
            return newCount;
        });
      }

      if (agentsMoving) {
        setAgents(prevAgents => {
            const centerX = canvas.width / 2;
            const centerY = canvas.height / 2;
            const radius = Math.min(centerX, centerY) * 0.4;

            return prevAgents.map(agent => {
                const dx = agent.targetX - agent.x;
                const dy = agent.targetY - agent.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                let newX = agent.x;
                let newY = agent.y;
                let newTargetX = agent.targetX;
                let newTargetY = agent.targetY;

                if (distance > 5) {
                    const speed = 2 * agentSpeed;
                    newX += (dx / distance) * speed;
                    newY += (dy / distance) * speed;
                } else {
                    const angle = Math.random() * Math.PI * 2;
                    newTargetX = centerX + Math.cos(angle) * radius * (0.5 + Math.random() * 0.5);
                    newTargetY = centerY + Math.sin(angle) * radius * (0.5 + Math.random() * 0.5);
                }
                
                return {
                    ...agent,
                    x: newX,
                    y: newY,
                    targetX: newTargetX,
                    targetY: newTargetY,
                    sensorArray: {
                        ...agent.sensorArray,
                        x: newX,
                        y: newY,
                        angle: agent.sensorArray.angle + 0.05 * agentSpeed
                    }
                };
            });
        });
      }

      ctx.fillStyle = '#0A0A1A';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      drawVectorField(ctx, canvas);
      if (showAgents) {
        drawAgents(ctx);
      }

      animationFrameId = window.requestAnimationFrame(renderLoop);
    };

    renderLoop();
    return () => {
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [showAgents, processVulnerabilities]);


  return (
    <div className="flex flex-col h-screen w-full bg-background">
        <header className="text-center p-2.5 bg-card/80 z-10 flex-shrink-0 border-b border-border">
            <h1 className="font-headline text-accent text-xl md:text-2xl">CYBER DEFENSE VECTOR FIELD [S-84]</h1>
            <p className="text-xs md:text-sm text-muted-foreground font-mono">Protocol: **Zero-Day Decryption Protocol v3.3.3**</p>
        </header>
        <div className="flex flex-1 relative overflow-hidden min-h-0 flex-col md:flex-row">
            <div ref={containerRef} className="flex-1 relative flex justify-center items-center min-w-0 h-3/5 md:h-full order-1 md:order-none">
                <canvas ref={canvasRef} />
            </div>
            <div className="md:h-full h-2/5 order-2 md:order-none">
              <ControlsPanel
                rotationAngle={rotationAngle}
                rotationCount={rotationCount}
                bins={bins}
                autoRotate={autoRotate}
                rotationSpeed={rotationSpeed}
                manualRotationAngle={manualRotationAngle}
                showAgents={showAgents}
                agentsMoving={agentsMoving}
                agentSpeed={agentSpeed}
                protocolStatus={protocolStatus}
                onRotate={() => handleRotate()}
                onToggleAutoRotate={() => setAutoRotate(p => !p)}
                onReset={handleReset}
                onSetRotationSpeed={setRotationSpeed}
                onSetManualRotationAngle={setManualRotationAngle}
                onToggleAgents={() => setShowAgents(p => !p)}
                onToggleMovement={() => setAgentsMoving(p => !p)}
                onSetAgentSpeed={setAgentSpeed}
              />
            </div>
        </div>
    </div>
  );
};

export default CyberVisionView;
