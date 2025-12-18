import { Badge } from './ui/badge';
import { Clock, Code } from 'lucide-react';

interface FooterProps {
  lastPrediction: Date;
}

export function Footer({ lastPrediction }: FooterProps) {
  return (
    <footer className="mt-12 pt-6 border-t">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-4">
          <Badge variant="outline" className="flex items-center gap-2">
            <Code className="w-3 h-3" />
            Model Version: v2.4.1
          </Badge>
          <Badge variant="outline" className="flex items-center gap-2">
            <Clock className="w-3 h-3" />
            Last Update: {lastPrediction.toLocaleString('en-US', {
              month: 'short',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </Badge>
        </div>
        <div>
          Built with React & Machine Learning • Powered by Advanced AI
        </div>
      </div>
    </footer>
  );
}
