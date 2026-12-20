import React, { useEffect, useId, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Info, X } from 'lucide-react';
import { useContent } from '../../hooks/useContent';

export type GlossaryTermKey =
  | 'atomicDvp'
  | 'bayAlDayn'
  | 'postQuantum'
  | 'gharamah'
  | 'aaoifi'
  | 'qardHasan'
  | 'murabaha'
  | 'rahn'
  | 'grace'
  | 'cure'
  | 'tila'
  | 'base'
  | 'ton';

type PopoverTermKey = Exclude<GlossaryTermKey, 'murabaha' | 'qardHasan'>;

const TERM_DEFINITIONS: Array<{ key: GlossaryTermKey; pattern: string }> = [
  {
    key: 'atomicDvp',
    pattern: '(?:[Aa]tomic\\s+DvP|[Aa]tomik\\s+DvP|DvP\\s+[Aa]t[oó]mico|[Aa]t[oó]mic[oa]s?\\s+DvP|DvP)',
  },
  {
    key: 'bayAlDayn',
    pattern: "Bay['’]\\s+(?:al|ad)-Dayn",
  },
  {
    key: 'postQuantum',
    pattern: '(?:[Pp]ost-[Qq]uantum|[Pp]oscu[aá]ntic[ao]s?|[Pp]ost-kvant)',
  },
  {
    key: 'gharamah',
    pattern: "(?:Gharamah|G[ʻ'’]aroma(?:si|sini|ga|da|dan)?)",
  },
  {
    key: 'aaoifi',
    pattern: 'AAOIFI',
  },
  {
    key: 'qardHasan',
    pattern: '(?:Qard\\s+Hasan|Qarz-i\\s+Hasan(?:da|ga|ni|ning)?)',
  },
  {
    key: 'murabaha',
    pattern: '(?:Digital\\s+Murabaha|Murabaha\\s+Digital|Raqamli\\s+Murobaha|Murabaha|Murobaha(?:da|ga|ning|dan)?)',
  },
  {
    key: 'rahn',
    pattern: 'Rahn(?:ga|da|ni|ning)?',
  },
  {
    key: 'grace',
    pattern: '(?:[Gg]race(?:\\s+period)?|[Gg]racia|[Ii]mtiyoz(?:li\\s+davr)?)',
  },
  {
    key: 'cure',
    pattern:
      '(?:[Cc]ure\\s+(?:windows?|protections?|[Rr]ights?)|[Cc]ures?|[Pp]lazos?\\s+de\\s+subsanaci[oó]n|[Ss]ubsanaci[oó]n|[Ss]ubsanaciones|[Bb]artaraf\\s+(?:etish\\s+muddati|etish|muddatlari|muddati|himoyasi)|avtomatik\\s+bartaraf)',
  },
  {
    key: 'tila',
    pattern: 'TILA',
  },
  {
    key: 'base',
    pattern: 'Base',
  },
  {
    key: 'ton',
    pattern: 'TON',
  },
];

const GLOSSARY_REGEX = new RegExp(
  `(?<![A-Za-z0-9_-])(${TERM_DEFINITIONS.map((t) => `(?<${t.key}>${t.pattern})`).join('|')})(?![A-Za-z0-9_-])`,
  'g',
);

interface GlossaryPopoverTermProps {
  termKey: PopoverTermKey;
  label: string;
}

export const GlossaryPopoverTerm: React.FC<GlossaryPopoverTermProps> = ({ termKey, label }) => {
  const reactId = useId();
  const popoverId = `glossary-${termKey}-${reactId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const popoverRef = useRef<HTMLSpanElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  const siteContent = useContent('sitecontent');
  const entry = siteContent.glossary[termKey];

  const supportsNativePopover =
    typeof HTMLElement !== 'undefined' &&
    Object.prototype.hasOwnProperty.call(HTMLElement.prototype, 'popover');

  useEffect(() => {
    if (!supportsNativePopover) return;
    const el = popoverRef.current;
    if (!el) return;

    const handleToggle = (event: Event) => {
      const toggleEvent = event as Event & { newState?: string };
      setIsOpen(toggleEvent.newState === 'open');
    };

    el.addEventListener('toggle', handleToggle);
    return () => el.removeEventListener('toggle', handleToggle);
  }, [supportsNativePopover]);

  useEffect(() => {
    if (supportsNativePopover || !isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };
    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node | null;
      if (
        target &&
        !popoverRef.current?.contains(target) &&
        !triggerRef.current?.contains(target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [supportsNativePopover, isOpen]);

  const popoverAttrs = supportsNativePopover
    ? ({ popover: 'auto' } as Record<string, string>)
    : undefined;
  const triggerAttrs = supportsNativePopover
    ? ({ popovertarget: popoverId, popovertargetaction: 'toggle' } as Record<string, string>)
    : undefined;
  const closeAttrs = supportsNativePopover
    ? ({ popovertarget: popoverId, popovertargetaction: 'hide' } as Record<string, string>)
    : undefined;

  const popoverBody = (
    <span className="block space-y-2.5 text-left font-body text-secondary-dark">
      <span className="flex items-start justify-between gap-2">
        <span className="block">
          <span className="inline-block rounded-full bg-accent/35 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-secondary-dark">
            {entry.badge}
          </span>
          <span className="mt-1.5 block font-display text-sm sm:text-base font-bold text-secondary-dark">
            {entry.title}
          </span>
        </span>
        <button
          type="button"
          {...(closeAttrs || {})}
          onClick={(e) => {
            e.stopPropagation();
            if (!supportsNativePopover) {
              setIsOpen(false);
              triggerRef.current?.focus();
            }
          }}
          aria-label={entry.closeLabel}
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-secondary hover:bg-gray-100 hover:text-secondary-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d3440]"
        >
          <X size={15} aria-hidden="true" />
        </button>
      </span>

      <span className="block text-xs sm:text-sm text-secondary leading-relaxed">
        {entry.summary}
      </span>

      <span className="block space-y-1.5 border-t border-gray-100 pt-2">
        {entry.bullets.map((bullet: string) => (
          <span
            key={bullet}
            className="flex items-start gap-2 text-xs text-secondary-dark leading-snug"
          >
            <CheckCircle2 size={14} className="shrink-0 text-emerald-600 mt-0.5" aria-hidden="true" />
            <span>{bullet}</span>
          </span>
        ))}
      </span>
    </span>
  );

  return (
    <span className="relative inline">
      <button
        ref={triggerRef}
        type="button"
        {...(triggerAttrs || {})}
        aria-expanded={isOpen}
        aria-controls={popoverId}
        aria-label={`${label} — ${entry.triggerAriaHint}`}
        onClick={(e) => {
          e.stopPropagation();
          if (!supportsNativePopover) {
            setIsOpen((prev) => !prev);
          }
        }}
        className="inline-flex items-baseline gap-1 font-inherit text-inherit underline decoration-dotted decoration-2 underline-offset-4 hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:rounded cursor-pointer"
      >
        <span>{label}</span>
        <Info size={13} className="inline-block shrink-0 self-center opacity-75" aria-hidden="true" />
      </button>

      {supportsNativePopover ? (
        <span ref={popoverRef} id={popoverId} {...(popoverAttrs || {})} className="glossary-popover">
          {popoverBody}
        </span>
      ) : (
        isOpen && (
          <span
            ref={popoverRef}
            id={popoverId}
            role="dialog"
            aria-label={entry.title}
            className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-sm rounded-2xl border border-gray-300 bg-white p-4 shadow-2xl sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2"
          >
            {popoverBody}
          </span>
        )
      )}
    </span>
  );
};

export const AtomicDvpTerm: React.FC<{ label: string }> = ({ label }) => (
  <GlossaryPopoverTerm termKey="atomicDvp" label={label} />
);

interface GlossaryTableLinkProps {
  label: string;
}

export const GlossaryTableLink: React.FC<GlossaryTableLinkProps> = ({ label }) => {
  const location = useLocation();
  const siteContent = useContent('sitecontent');
  const hint = siteContent.glossary.tableLinkHint;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.stopPropagation();
    if (location.pathname === '/shariah' && typeof document !== 'undefined') {
      const target = document.getElementById('comparison');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <Link
      to="/shariah#comparison"
      title={hint}
      aria-label={`${label} — ${hint}`}
      onClick={handleClick}
      className="inline-flex items-baseline gap-0.5 font-inherit text-inherit underline decoration-dotted decoration-2 underline-offset-4 hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:rounded"
    >
      <span>{label}</span>
      <ArrowUpRight size={13} className="inline-block shrink-0 self-center opacity-75" aria-hidden="true" />
    </Link>
  );
};

interface GlossaryTextProps {
  text: string;
  exclude?: GlossaryTermKey[];
}

export const GlossaryText: React.FC<GlossaryTextProps> = ({ text, exclude }) => {
  const excludeSet = exclude && exclude.length > 0 ? new Set(exclude) : null;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;

  GLOSSARY_REGEX.lastIndex = 0;
  for (const match of text.matchAll(GLOSSARY_REGEX)) {
    const start = match.index ?? 0;
    const matchedText = match[0];
    const groups = match.groups || {};

    let matchedKey: GlossaryTermKey | null = null;
    for (const def of TERM_DEFINITIONS) {
      if (groups[def.key] !== undefined) {
        matchedKey = def.key;
        break;
      }
    }

    if (!matchedKey || (excludeSet && excludeSet.has(matchedKey))) {
      continue;
    }

    if (start > lastIndex) {
      parts.push(text.slice(lastIndex, start));
    }

    if (matchedKey === 'murabaha' || matchedKey === 'qardHasan') {
      parts.push(<GlossaryTableLink key={`${start}-${matchedKey}`} label={matchedText} />);
    } else {
      parts.push(
        <GlossaryPopoverTerm
          key={`${start}-${matchedKey}`}
          termKey={matchedKey}
          label={matchedText}
        />,
      );
    }

    lastIndex = start + matchedText.length;
  }

  if (lastIndex === 0) {
    return <>{text}</>;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return <>{parts}</>;
};
