import React from 'react';
import clsx from 'clsx';
import { useActiveDocContext } from '@docusaurus/plugin-content-docs/client';
import DefaultNavbarItem from '@theme/NavbarItem/DefaultNavbarItem';
import { productOfSidebar, type Product } from '../../utils/product';

type Props = {
  product: Product;
  label: string;
  to: string;
  mobile?: boolean;
  className?: string;
};

export default function ProductTab({ product, className, ...props }: Props): JSX.Element {
  const { activeDoc } = useActiveDocContext(undefined);
  const sidebar = activeDoc?.sidebar;
  const isActive = Boolean(sidebar && productOfSidebar(sidebar) === product);

  return (
    <DefaultNavbarItem
      {...props}
      className={clsx('product-tab', className)}
      isActive={() => isActive}
    />
  );
}
