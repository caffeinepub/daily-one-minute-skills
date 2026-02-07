import { useEffect, useState } from 'react';
import { Copy, ExternalLink, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { isValidSlug, generateCompliantSlug, extractSlugFromHostname } from '@/lib/slug';

function DeploymentInfo() {
  const [deploymentUrl, setDeploymentUrl] = useState<string>('');
  const [origin, setOrigin] = useState<string>('');
  const [hostname, setHostname] = useState<string>('');
  const [isDeployed, setIsDeployed] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [slugValidation, setSlugValidation] = useState<{
    isValid: boolean;
    currentSlug: string | null;
    suggestedSlug: string;
  } | null>(null);

  useEffect(() => {
    const currentOrigin = window.location.origin;
    const currentHostname = window.location.hostname;
    
    setOrigin(currentOrigin);
    setHostname(currentHostname);
    
    // Check if deployed to Internet Computer
    const isIC = currentHostname.includes('.ic0.app') || currentHostname.includes('.icp0.io');
    setIsDeployed(isIC);
    
    if (isIC) {
      setDeploymentUrl(currentOrigin);
      
      // Validate the slug
      const slug = extractSlugFromHostname(currentHostname);
      if (slug) {
        const valid = isValidSlug(slug);
        setSlugValidation({
          isValid: valid,
          currentSlug: slug,
          suggestedSlug: valid ? slug : generateCompliantSlug('daily-one-minute-skills')
        });
      }
    } else if (currentHostname === 'localhost' || currentHostname === '127.0.0.1') {
      setDeploymentUrl('Local development (not deployed)');
    } else {
      setDeploymentUrl(currentOrigin);
    }
  }, []);

  const handleCopyUrl = async () => {
    if (deploymentUrl && isDeployed) {
      try {
        await navigator.clipboard.writeText(deploymentUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error('Failed to copy:', err);
      }
    }
  };

  const handleOpenApp = () => {
    if (deploymentUrl && isDeployed) {
      window.open(deploymentUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-foreground mb-4">Deployment Information</h2>
      
      <div className="space-y-4">
        {/* Primary Live App Link */}
        {isDeployed && (
          <div className="p-5 bg-primary/10 border-2 border-primary rounded-lg">
            <div className="flex items-start justify-between gap-4 mb-3">
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-semibold text-foreground mb-1 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                  Your App is Live!
                </h3>
                <p className="text-sm text-muted-foreground">
                  Click the button below to open your deployed application
                </p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-2 mt-4">
              <Button
                onClick={handleOpenApp}
                className="flex-1 sm:flex-initial"
                size="lg"
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Open App
              </Button>
              <Button
                onClick={handleCopyUrl}
                variant="outline"
                size="lg"
                className="flex-1 sm:flex-initial"
              >
                {copied ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy URL
                  </>
                )}
              </Button>
            </div>
            
            <div className="mt-4 p-3 bg-background rounded border border-border">
              <code className="text-xs text-foreground break-all">{deploymentUrl}</code>
            </div>
          </div>
        )}

        {/* Slug Validation Status */}
        {slugValidation && (
          <div className={`p-4 rounded border ${
            slugValidation.isValid
              ? 'bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-900'
              : 'bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900'
          }`}>
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-0.5">
                {slugValidation.isValid ? (
                  <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-sm text-foreground mb-1">
                  Domain Slug Validation
                </h4>
                {slugValidation.isValid ? (
                  <p className="text-sm text-green-700 dark:text-green-300">
                    ✓ Current slug "<strong>{slugValidation.currentSlug}</strong>" is valid
                    (5-50 characters, letters/numbers/hyphens only)
                  </p>
                ) : (
                  <div className="space-y-2">
                    <p className="text-sm text-amber-700 dark:text-amber-300">
                      Current slug "<strong>{slugValidation.currentSlug}</strong>" may not meet platform requirements.
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Platform requires: 5-50 characters, letters, numbers, and hyphens only (no spaces).
                    </p>
                    <div className="mt-2 p-2 bg-background rounded border border-border">
                      <p className="text-xs text-muted-foreground mb-1">Suggested compliant slug:</p>
                      <code className="text-sm text-foreground font-semibold">
                        {slugValidation.suggestedSlug}
                      </code>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Technical Details */}
        <div className="space-y-3 pt-2">
          <div>
            <span className="text-sm font-medium text-muted-foreground">Origin:</span>
            <div className="mt-1 p-3 bg-muted rounded border border-border">
              <code className="text-sm text-foreground break-all">{origin}</code>
            </div>
          </div>
          
          <div>
            <span className="text-sm font-medium text-muted-foreground">Hostname:</span>
            <div className="mt-1 p-3 bg-muted rounded border border-border">
              <code className="text-sm text-foreground break-all">{hostname}</code>
            </div>
          </div>
        </div>

        {/* Frontend Status */}
        <div className="mt-4 p-4 bg-primary/10 border border-primary/20 rounded">
          <p className="text-sm text-foreground">
            ✅ <strong>Frontend Render:</strong> Success - The app is rendering correctly.
          </p>
        </div>
      </div>
    </div>
  );
}

export default DeploymentInfo;
