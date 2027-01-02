import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {
  findFirstSidebarItemLink,
  useDocById,
} from '@docusaurus/theme-common/internal';
import isInternalUrl from '@docusaurus/isInternalUrl';
import { translate } from '@docusaurus/Translate';
import {
  ModifiedDocCard,
  ModifiedDocCardItemCategory,
  ModifiedDocCardItemLink,
  ModifiedSidebarItem,
} from '@medusajs/docs';
import { Badge } from 'docs-ui';
import Icons from '../Icon';
import BorderedIcon from '../../components/BorderedIcon';

type ModifiedProps = {
  item: ModifiedDocCard;
};

function CardLayout({
  href,
  icon,
  title,
  description,
  html,
  containerClassName,
  isSoon = false,
  badge,
}: ModifiedDocCard): JSX.Element {
  return (
    <article className="card-wrapper">
      <Link href={href} className={clsx('card', containerClassName, isSoon && 'card--soon')}>
        <span className="card__name">
          {icon && <span className="card__sign">{icon}</span>}
          {title}
          {isSoon && <Badge variant={'purple'}>Guide coming soon</Badge>}
          {badge && <Badge {...badge} />}
        </span>
        {description && <p>{description}</p>}
        {html && <p dangerouslySetInnerHTML={{ __html: html }}></p>}
      </Link>
    </article>
  );
}

function getCardIcon(item: ModifiedSidebarItem): JSX.Element {
  if (item.customProps?.themedImage) {
    return (
      <BorderedIcon
        icon={{
          light: item.customProps.themedImage.light,
          dark: item.customProps.themedImage.dark,
        }}
      />
    );
  } else if (item.customProps?.image) {
    return (
      <BorderedIcon
        icon={{
          light: item.customProps.image,
        }}
      />
    );
  } else if (item.customProps?.icon) {
    return (
      <BorderedIcon
        IconComponent={item.customProps.icon}
      />
    );
  } else if (
    item.customProps?.iconName &&
    Object.hasOwn(Icons, item.customProps?.iconName)
  ) {
    return (
      <BorderedIcon
        IconComponent={Icons[item.customProps?.iconName]}
      />
    );
  } else if (!item.customProps?.disableIcon) {
    // A card that names no icon takes the docs' own: a page, or the way out for a link that leaves the docs
    return (
      <BorderedIcon
        IconComponent={
          isInternalUrl(
            'href' in item ? item.href : 'value' in item ? item.value : '#'
          )
            ? Icons['document-text']
            : Icons['external-link']
        }
      />
    );
  }
}

function CardCategory({
  item,
}: {
  item: ModifiedDocCardItemCategory;
}): JSX.Element | null {
  const href = findFirstSidebarItemLink(item);
  const icon = getCardIcon(item);

  // Unexpected: categories that don't have a link have been filtered upfront
  if (!href) {
    return null;
  }

  return (
    <CardLayout
      {...item}
      href={href}
      icon={icon}
      title={item.label}
      // eslint-disable-next-line @docusaurus/string-literal-i18n-messages
      description={translate(
        {
          message: item.customProps?.description || '{count} items',
          id: 'theme.docs.DocCard.categoryDescription',
          description:
            'The default description for a category card in the generated index about how many items this category includes',
        },
        { count: item.items.length }
      )}
      containerClassName={item.customProps?.className}
      isSoon={item.customProps?.isSoon}
      badge={item.customProps?.badge}
    />
  );
}

function CardLink({ item }: { item: ModifiedDocCardItemLink }): JSX.Element {
  const icon = getCardIcon(item);
  const doc = useDocById(item.docId ?? undefined);
  return (
    <CardLayout
      {...item}
      icon={icon}
      title={item.label}
      description={item.customProps?.description || doc?.description}
      html={item.customProps?.html}
      containerClassName={item.customProps?.className}
      isSoon={item.customProps?.isSoon}
      badge={item.customProps?.badge}
    />
  );
}

export default function DocCard({ item }: ModifiedProps): JSX.Element {
  switch (item.type) {
    case 'link':
      return <CardLink item={item} />;
    case 'category':
      return <CardCategory item={item} />;
    default:
      throw new Error(`unknown item type ${JSON.stringify(item)}`);
  }
}
