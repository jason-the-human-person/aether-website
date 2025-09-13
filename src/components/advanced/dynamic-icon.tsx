'use client';

import * as HeroIcons from '@heroicons/react/24/outline';
import * as HeroIconsSolid from '@heroicons/react/24/solid';

interface DynamicIconProps {
  name: string;
  solid?: boolean;
  className?: string;
  [key: string]: any;
}

const DynamicIcon = ({ name, solid = false, className = '', ...props }: DynamicIconProps) => {
  const IconSet = solid ? HeroIconsSolid : HeroIcons;
  const IconComponent = (IconSet as any)[name];

  if (!IconComponent) {
    // Fallback icon
    return <HeroIcons.QuestionMarkCircleIcon className={className} {...props} />;
  }

  return <IconComponent className={className} {...props} />;
};

export default DynamicIcon;
