import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { CheckCircle2, XCircle, Info } from 'lucide-react';

interface InlineMessageProps {
  type: 'success' | 'error' | 'info';
  title?: string;
  message: string;
  className?: string;
}

export default function InlineMessage({ type, title, message, className }: InlineMessageProps) {
  const config = {
    success: {
      icon: CheckCircle2,
      variant: 'default' as const,
      defaultTitle: 'Success',
      iconColor: 'text-green-600',
    },
    error: {
      icon: XCircle,
      variant: 'destructive' as const,
      defaultTitle: 'Error',
      iconColor: 'text-destructive',
    },
    info: {
      icon: Info,
      variant: 'default' as const,
      defaultTitle: 'Information',
      iconColor: 'text-blue-600',
    },
  };

  const { icon: Icon, variant, defaultTitle, iconColor } = config[type];

  return (
    <Alert variant={variant} className={className}>
      <Icon className={`h-4 w-4 ${iconColor}`} />
      <AlertTitle>{title || defaultTitle}</AlertTitle>
      <AlertDescription>{message}</AlertDescription>
    </Alert>
  );
}
