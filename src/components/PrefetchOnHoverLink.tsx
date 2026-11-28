'use client';

import NextLink from 'next/link';
import { useState, type ComponentProps } from 'react';

type Props = ComponentProps<typeof NextLink>;

/**
 * Drop-in replacement for next/link that prefetches only on hover/touch
 * (user intent) instead of whenever a link scrolls into the viewport.
 *
 * Why: on Vercel every viewport prefetch of a prerendered page counts as an
 * ISR Read (Next 16 splits each prefetch into several segment requests).
 * The Hobby team shares 1M ISR Reads/month across all projects; viewport
 * prefetching used most of it in Nov 2026. Prefetching on hover keeps
 * navigation fast for links people actually aim at.
 *
 * An explicit `prefetch` prop still wins, so callers can opt back in.
 */
export default function PrefetchOnHoverLink({ prefetch, onMouseEnter, onTouchStart, ...props }: Props) {
  const [active, setActive] = useState(false);

  return (
    <NextLink
      {...props}
      prefetch={prefetch !== undefined ? prefetch : active ? null : false}
      onMouseEnter={(e) => {
        setActive(true);
        onMouseEnter?.(e);
      }}
      onTouchStart={(e) => {
        setActive(true);
        onTouchStart?.(e);
      }}
    />
  );
}
