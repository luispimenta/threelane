import { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { cn } from '@/lib/utils';

/** Copies a project's folder path to the clipboard. Never touches the files. */
export function CopyPathButton({
  path,
  className,
}: {
  path: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 1500);
    return () => window.clearTimeout(id);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(path);
      setCopied(true);
    } catch (e) {
      console.error('copy path failed:', e);
      alert(`Failed to copy path: ${e instanceof Error ? e.message : String(e)}`);
    }
  };

  const label = copied ? 'Path copied' : 'Copy path';
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={copy}
      className={cn(
        'p-2 rounded-md shrink-0 transition',
        copied
          ? 'text-green-400'
          : 'text-muted-foreground hover:text-foreground hover:bg-secondary',
        className,
      )}
    >
      {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
    </button>
  );
}
