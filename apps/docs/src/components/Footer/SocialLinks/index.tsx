import React from 'react';
import IconTwitter from '@site/src/theme/Icon/Twitter';
import IconGitHub from '@site/src/theme/Icon/GitHub';
import IconDiscord from '@site/src/theme/Icon/Discord';
import IconLinkedIn from '@site/src/theme/Icon/LinkedIn';
import IconModel from '@site/src/theme/Icon/Model';
import { SocialLink } from '@medusajs/docs';
import Link from '@docusaurus/Link';

type SocialLinksProps = {
  links?: SocialLink[];
} & React.HTMLAttributes<HTMLDivElement>;

const SocialLinks: React.FC<SocialLinksProps> = ({ links = [] }) => {
  const socialIcons = {
    model: (
      <IconModel className="!text-ui-fg-muted group-hover:!text-ui-fg-subtle" />
    ),
    twitter: (
      <IconTwitter className="!text-ui-fg-muted group-hover:!text-ui-fg-subtle" />
    ),
    github: (
      <IconGitHub className="!text-ui-fg-muted group-hover:!text-ui-fg-subtle" />
    ),
    discord: (
      <IconDiscord className="!text-ui-fg-muted group-hover:!text-ui-fg-subtle" />
    ),
    linkedin: (
      <IconLinkedIn className="!text-ui-fg-muted group-hover:!text-ui-fg-subtle" />
    ),
  };

  // A sign alone says nothing to a screen reader, and little to a reader who doesn't know it: each link has a name
  const names = {
    model: 'Docs as plain text for AI tools (llms.txt)',
    discord: 'Zerops on Discord',
    twitter: 'Zerops on Twitter',
    linkedin: 'Zerops on LinkedIn',
    github: 'Zerops on GitHub',
  };

  return (
    <div className="flex items-center">
      {links.map((link) => (
        <Link
          className="group ml-1 first:ml-0"
          href={link.href}
          key={link.type}
          aria-label={names[link.type]}
          data-tip={names[link.type]}
        >
          {socialIcons[link.type]}
        </Link>
      ))}

    </div>
  );
};

export default SocialLinks;
