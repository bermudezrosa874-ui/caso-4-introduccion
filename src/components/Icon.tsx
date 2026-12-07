import { iconSet, type IconName } from './iconSet';

export type { IconName } from './iconSet';

export function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  const Component = iconSet[name];
  return <Component className={`icon ${className}`} aria-hidden="true" focusable="false" />;
}
