import { useId, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { IconName } from './Icon';
import { Icon } from './Icon';

export interface AccordionItem {
  title: string;
  icon: IconName;
  tone: 'pink' | 'mint';
  paragraphs: readonly string[];
  pullQuotes?: readonly string[];
}

export function AccordionGroup({ items, label }: { items: readonly AccordionItem[]; label: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const instanceId = useId();
  const reduceMotion = useReducedMotion();

  return <div className="accordion-list" aria-label={label}>
    {items.map((item, index) => {
      const expanded = open === index;
      const panelId = `${instanceId}-panel-${index}`;
      const buttonId = `${instanceId}-button-${index}`;
      return <article className={`accordion ${item.tone}`} key={item.title}>
        <button
          id={buttonId}
          type="button"
          className="accordion-trigger"
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={() => setOpen(expanded ? null : index)}
        >
          <Icon name={item.icon} />
          <span>{item.title}</span>
          <Icon name="chevron" className={`accordion-chevron ${expanded ? 'is-open' : ''}`} />
        </button>
        <motion.div
          id={panelId}
          role="region"
          aria-labelledby={buttonId}
          aria-hidden={!expanded}
          inert={!expanded}
          className="accordion-content"
          initial={false}
          animate={{ height: expanded ? 'auto' : 0, opacity: expanded ? 1 : 0 }}
          transition={reduceMotion ? { duration: 0 } : { height: { duration: 0.3, ease: [0.22, 1, 0.36, 1] }, opacity: { duration: 0.16 } }}
        >
          <div className="accordion-content-inner">
            {item.paragraphs.map((paragraph, pIndex) => {
              const pullQuote = item.pullQuotes?.includes(paragraph);
              return pullQuote
                ? <blockquote className="story-pullquote" key={pIndex}>{paragraph}</blockquote>
                : <p key={pIndex}>{paragraph}</p>;
            })}
          </div>
        </motion.div>
      </article>;
    })}
  </div>;
}
