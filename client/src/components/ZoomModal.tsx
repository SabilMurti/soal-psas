import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';

export type ZoomMediaPayload =
  | { kind: 'image'; src: string; alt: string; caption?: string }
  | { kind: 'svg'; svg: string; title: string };

type ZoomModalProps = {
  media: ZoomMediaPayload | null;
  onClose: () => void;
};

export function ZoomModal({ media, onClose }: ZoomModalProps) {
  return (
    <Dialog.Root open={Boolean(media)} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 flex max-h-[90dvh] w-[min(94vw,820px)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] shadow-2xl focus:outline-none">
          <div className="flex items-center justify-between gap-3 border-b border-[var(--border-color)] px-4 py-3">
            <Dialog.Title className="font-mono-meta truncate text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              {media?.kind === 'image' ? media.caption || media.alt : media?.title || 'Diagram Visual'}
            </Dialog.Title>
            <Dialog.Close asChild>
              <button
                type="button"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-color)] bg-[var(--bg-subtle)] text-[var(--text-primary)] transition hover:bg-[var(--bg-muted)]"
                aria-label="Tutup pratinjau"
              >
                <X className="h-4 w-4" />
              </button>
            </Dialog.Close>
          </div>
          <div className="flex-1 overflow-auto bg-white p-4">
            {media?.kind === 'image' && (
              <img
                src={media.src}
                alt={media.alt}
                className="mx-auto max-h-[74dvh] w-auto max-w-full rounded-lg object-contain"
              />
            )}
            {media?.kind === 'svg' && (
              <div
                className="mx-auto w-full min-w-[540px] max-w-[740px] [&>svg]:h-auto [&>svg]:w-full"
                dangerouslySetInnerHTML={{ __html: media.svg }}
              />
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
