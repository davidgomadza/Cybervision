'use client';
import { useState } from 'react';
import { assessThreats } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Loader2, ShieldQuestion } from 'lucide-react';
import type { Bin } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

interface ThreatAssessmentProps {
  bins: Bin[];
}

export default function ThreatAssessment({ bins }: ThreatAssessmentProps) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ likelihood: string; justification: string } | null>(null);
  const { toast } = useToast();

  const handleAssess = async () => {
    setLoading(true);
    setResult(null);
    const activeVulnerabilities = bins
      .filter(bin => !bin.removed)
      .map(bin => `Vulnerability ID: ${bin.id}, Status: Active`);
    
    if (activeVulnerabilities.length === 0) {
        setResult({
          likelihood: "Very Low",
          justification: "System is secure. No active vulnerabilities detected on the threat surface."
        })
        setLoading(false);
        return;
    }

    try {
      const assessment = await assessThreats({ activeVulnerabilities });
      setResult(assessment);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Assessment Failed',
        description: 'Could not connect to the Cyber Agent AI.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="control-group">
      <h3 className="text-lg font-headline text-primary mb-2">Cyber Agent Analysis</h3>
      <Button onClick={handleAssess} disabled={loading} className="w-full" variant="secondary">
        {loading ? <Loader2 className="animate-spin mr-2" /> : <ShieldQuestion className="mr-2 h-4 w-4" />}
        Assess Threat Likelihood
      </Button>
      {loading && <p className="text-sm mt-2 text-center animate-pulse">AI Agent is analyzing vectors...</p>}
      {result && (
        <Card className="mt-4 bg-background/50 border-accent/50">
          <CardHeader>
            <CardTitle className="text-accent text-lg">Assessment Complete</CardTitle>
          </CardHeader>
          <CardContent className="text-sm space-y-2">
            <div>
              <p className="font-bold text-primary">Likelihood:</p>
              <p>{result.likelihood}</p>
            </div>
            <div>
              <p className="font-bold text-primary">Justification:</p>
              <p className="text-muted-foreground">{result.justification}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
