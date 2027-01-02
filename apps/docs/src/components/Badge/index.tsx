// Badge.tsx
import React from 'react';
import clsx from 'clsx';

interface BadgeProps {
  type?: 'optional' | 'required' | 'required-some' | 'custom';
  text?: string;
  className?: string;
}

const NAMES = {
  optional: 'Optional',
  required: 'Required',
  'required-some': 'Required for some runtimes',
};

/**
 * Says beside the name of a setting whether it must be set: a small label in capitals, in a colour of its own
 * where the setting is required.
 */
const Badge: React.FC<BadgeProps> = ({ type = 'optional', text, className = '' }) => {
  return <span className={clsx('z-badge', `z-badge--${type}`, className)}>{type === 'custom' ? text : NAMES[type]}</span>;
};

export default Badge;
