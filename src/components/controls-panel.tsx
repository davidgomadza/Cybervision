'use client';

import {
  RotateCw,
  Play,
  Pause,
  RefreshCw,
  Eye,
  EyeOff,
  Shield,
  ShieldOff,
} from 'lucide-react';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { Label } from './ui/label';
import { ScrollArea } from './ui/scroll-area';
import ThreatAssessment from './threat-assessment';
import type { Bin } from '@/lib/types';

interface ControlsPanelProps {
  // State values
  rotationAngle: number;
  rotationCount: number;
  bins: Bin[];
  autoRotate: boolean;
  rotationSpeed: number;
  manualRotationAngle: number;
  showAgents: boolean;
  agentsMoving: boolean;
  agentSpeed: number;
  protocolStatus: string;

  // Handlers
  onRotate: () => void;
  onToggleAutoRotate: () => void;
  onReset: () => void;
  onSetRotationSpeed: (value: number) => void;
  onSetManualRotationAngle: (value: number) => void;
  onToggleAgents: () => void;
  onToggleMovement: () => void;
  onSetAgentSpeed: (value: number) => void;
}

export default function ControlsPanel({
  rotationAngle,
  rotationCount,
  bins,
  autoRotate,
  rotationSpeed,
  manualRotationAngle,
  showAgents,
  agentsMoving,
  agentSpeed,
  protocolStatus,
  onRotate,
  onToggleAutoRotate,
  onReset,
  onSetRotationSpeed,
  onSetManualRotationAngle,
  onToggleAgents,
  onToggleMovement,
  onSetAgentSpeed,
}: ControlsPanelProps) {
  const vulnerabilitiesRemaining = bins.filter(bin => !bin.removed).length;

  return (
    <div className="w-full md:w-[320px] lg:w-[380px] bg-card text-card-foreground border-l border-border flex-shrink-0 flex flex-col h-full">
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-6">
          <div className="control-group">
            <h3 className="text-lg font-headline text-primary mb-2">Vector Field Controls</h3>
            <div className="space-y-2">
              <Button onClick={onRotate} variant="secondary" className="w-full">
                <RotateCw className="mr-2 h-4 w-4" /> Analyze Threat Sector ({manualRotationAngle}°)
              </Button>
              <Button onClick={onToggleAutoRotate} variant="secondary" className="w-full">
                {autoRotate ? <Pause className="mr-2 h-4 w-4" /> : <Play className="mr-2 h-4 w-4" />}
                {autoRotate ? 'Stop Automated Scan' : 'Start Automated Scan'}
              </Button>
              <Button onClick={onReset} variant="destructive" className="w-full">
                <RefreshCw className="mr-2 h-4 w-4" /> Reset Threat Surface
              </Button>
            </div>
            <div className="space-y-4 mt-4">
              <div className="slider-container">
                <Label htmlFor="rotationSpeed">Scan Frequency: {rotationSpeed.toFixed(1)}x</Label>
                <Slider
                  id="rotationSpeed"
                  min={0.1}
                  max={5}
                  step={0.1}
                  value={[rotationSpeed]}
                  onValueChange={value => onSetRotationSpeed(value[0])}
                />
              </div>
              <div className="slider-container">
                <Label htmlFor="rotationAngleInput">Manual Sector Jump: {manualRotationAngle}°</Label>
                <Slider
                  id="rotationAngleInput"
                  min={1}
                  max={180}
                  step={1}
                  value={[manualRotationAngle]}
                  onValueChange={value => onSetManualRotationAngle(value[0])}
                />
              </div>
            </div>
            <div className="stats mt-4 p-3 bg-muted rounded-md border border-border text-sm space-y-1">
              <p>Current Sector Angle: <span className="text-primary font-mono">{rotationAngle.toFixed(1)}°</span></p>
              <p>Scan Cycles: <span className="text-primary font-mono">{Math.floor(rotationCount)}</span></p>
              <p>Vulnerabilities: <span className="text-accent font-mono">{vulnerabilitiesRemaining}</span>/{bins.length}</p>
            </div>
          </div>

          <div className="control-group">
            <h3 className="text-lg font-headline text-primary mb-2">Data Packet Status</h3>
            <div className="grid grid-cols-12 gap-1 p-2 bg-muted rounded-md border">
              {bins.map(bin => (
                <div
                  key={bin.id}
                  className={`aspect-square rounded-full transition-all ${bin.removed ? 'bg-accent opacity-60' : 'bg-primary animate-pulse'}`}
                  title={`Vulnerability ID: ${bin.id} ${bin.removed ? '(Mitigated)' : '(Active)'}`}
                />
              ))}
            </div>
          </div>

          <div className="control-group">
            <h3 className="text-lg font-headline text-primary mb-2">Cyber Agent Controls</h3>
            <div className="space-y-2">
              <Button onClick={onToggleAgents} variant="secondary" className="w-full">
                {showAgents ? <EyeOff className="mr-2 h-4 w-4" /> : <Eye className="mr-2 h-4 w-4" />}
                {showAgents ? 'Hide Agent Visualization' : 'Show Agent Visualization'}
              </Button>
              <Button onClick={onToggleMovement} variant="secondary" className="w-full">
                {agentsMoving ? <ShieldOff className="mr-2 h-4 w-4" /> : <Shield className="mr-2 h-4 w-4" />}
                {agentsMoving ? 'Pause Patrol' : 'Resume Patrol'}
              </Button>
            </div>
            <div className="slider-container mt-4">
              <Label htmlFor="agentSpeed">Agent Velocity: {agentSpeed.toFixed(1)}x</Label>
              <Slider
                id="agentSpeed"
                min={0.1}
                max={3}
                step={0.1}
                value={[agentSpeed]}
                onValueChange={value => onSetAgentSpeed(value[0])}
              />
            </div>
          </div>
          
          <ThreatAssessment bins={bins} />

          <div className="control-group">
            <h3 className="text-lg font-headline text-primary mb-2">Protocol Status</h3>
            <p className="text-sm text-muted-foreground font-mono break-all p-3 bg-muted rounded-md border">{protocolStatus}</p>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
