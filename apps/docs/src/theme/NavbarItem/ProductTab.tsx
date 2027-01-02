import React from 'react';
import clsx from 'clsx';
import { useActiveDocContext } from '@docusaurus/plugin-content-docs/client';
import DefaultNavbarItem from '@theme/NavbarItem/DefaultNavbarItem';
import { Mark } from '../../components/Look';
import { productOfSidebar, type Product } from '../../utils/product';

type Props = {
  product: Product;
  label: string;
  to: string;
  mobile?: boolean;
  className?: string;
};

/** What all products share is no product, so it gets a plain line icon instead of a mark. */
function BlocksIcon(): JSX.Element {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M3.5 3.5h5.5V9H3.5zM11 3.5h5.5V9H11zM3.5 11H9v5.5H3.5zM11 11h5.5v5.5H11z" />
    </svg>
  );
}

export function SectionIcon({ product, size = 20 }: { product: Product; size?: number }): JSX.Element {
  return product === 'blocks' ? <BlocksIcon /> : <Mark name={product} size={size} />;
}

export default function ProductTab({ product, className, label, ...props }: Props): JSX.Element {
  const { activeDoc } = useActiveDocContext(undefined);
  const sidebar = activeDoc?.sidebar;
  const isActive = Boolean(sidebar && productOfSidebar(sidebar) === product);

  return (
    <DefaultNavbarItem
      {...props}
      label={<><SectionIcon product={product} />{label}</>}
      className={clsx('product-tab', `product-tab--${product}`, className)}
      isActive={() => isActive}
    />
  );
}
