import React from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyAddressButtonProps {
  targetId: string;
  ariaLabel: string;
  copiedLabel?: string;
  failedLabel?: string;
}

const timers = new WeakMap<HTMLElement, ReturnType<typeof setTimeout>>();
let lastAnnouncement = '';
let listenersRegistered = false;

function reportCopyStatus(button: HTMLElement, ok: boolean) {
  const tip = button.nextElementSibling as HTMLElement | null;
  const existingTimer = timers.get(button);
  if (existingTimer !== undefined) {
    clearTimeout(existingTimer);
  }
  button.removeAttribute('data-copied');
  button.removeAttribute('data-failed');

  const baseMessage = ok
    ? button.getAttribute('data-copied-label') || 'Copied'
    : button.getAttribute('data-failed-label') || 'Copy failed';
  let message = baseMessage;
  if (message === lastAnnouncement) {
    message += '\u00A0';
  }
  lastAnnouncement = message;

  if (tip) {
    tip.textContent = '';
  }
  void button.offsetWidth;
  button.setAttribute(ok ? 'data-copied' : 'data-failed', '');
  if (tip) {
    requestAnimationFrame(() => {
      tip.textContent = message;
    });
  }

  timers.set(
    button,
    setTimeout(() => {
      button.removeAttribute('data-copied');
      button.removeAttribute('data-failed');
      if (tip) {
        tip.textContent = '';
      }
    }, 2000),
  );
}

async function copyFromTarget(button: HTMLElement, target: HTMLElement) {
  const text =
    target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement
      ? target.value
      : target.innerText.trim();
  if (!text) return;

  try {
    await navigator.clipboard.writeText(text);
    reportCopyStatus(button, true);
  } catch {
    reportCopyStatus(button, false);
  }
}

function ensureCopyListeners() {
  if (listenersRegistered || typeof document === 'undefined' || typeof window === 'undefined') {
    return;
  }
  listenersRegistered = true;

  if ('CommandEvent' in window) {
    document.addEventListener(
      'command',
      (event: Event) => {
        const commandEvent = event as Event & {
          command?: string;
          source?: HTMLElement | null;
        };
        if (
          commandEvent.command === '--copy' &&
          commandEvent.source instanceof HTMLElement &&
          commandEvent.target instanceof HTMLElement
        ) {
          void copyFromTarget(commandEvent.source, commandEvent.target);
        }
      },
      true,
    );
    return;
  }

  document.addEventListener('click', (event: MouseEvent) => {
    if (event.defaultPrevented || !(event.target instanceof Element)) return;
    const button = event.target.closest('button[command="--copy"]');
    if (!(button instanceof HTMLElement)) return;
    const targetId = button.getAttribute('commandfor');
    if (!targetId) return;
    const target = document.getElementById(targetId);
    if (target) {
      void copyFromTarget(button, target);
    }
  });
}

ensureCopyListeners();

const CopyAddressButton: React.FC<CopyAddressButtonProps> = ({
  targetId,
  ariaLabel,
  copiedLabel = 'Copied',
  failedLabel = 'Copy failed',
}) => {
  const commandProps = {
    command: '--copy',
    commandfor: targetId,
  } as Record<string, string>;

  return (
    <span className="copy-control shrink-0">
      <button
        type="button"
        {...commandProps}
        aria-label={ariaLabel}
        data-copied-label={copiedLabel}
        data-failed-label={failedLabel}
        className="copy-btn inline-flex items-center justify-center min-w-[28px] min-h-[28px] p-1.5 rounded-lg border border-gray-200 bg-white text-secondary-dark hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d3440] transition-colors cursor-pointer"
      >
        <span className="copy-icon-default inline-flex" aria-hidden="true">
          <Copy size={14} />
        </span>
        <span className="copy-icon-success inline-flex text-emerald-700" aria-hidden="true">
          <Check size={14} />
        </span>
      </button>
      <span className="copy-tip" role="status" />
    </span>
  );
};

export default CopyAddressButton;
