import React from 'react';
import Link from '@docusaurus/Link';
import { useThemeConfig } from '@docusaurus/theme-common';
import { splitNavbarItems, useNavbarMobileSidebar } from '@docusaurus/theme-common/internal';
import NavbarItem, { type Props as NavbarItemConfig } from '@theme/NavbarItem';
import NavbarColorModeToggle from '@theme/Navbar/ColorModeToggle';
import NavbarMobileSidebarToggle from '@theme/Navbar/MobileSidebar/Toggle';
import NavbarLogo from '@theme/Navbar/Logo';

function NavbarItems({ items }: { items: NavbarItemConfig[] }): JSX.Element {
  return (
    <>
      {items.map((item, i) => (
        <NavbarItem {...item} key={i} />
      ))}
    </>
  );
}

/** The brand on the left, the sections in the middle, search and sign-in on the right. */
export default function NavbarContent(): JSX.Element {
  const mobileSidebar = useNavbarMobileSidebar();
  const [sections, tools] = splitNavbarItems(useThemeConfig().navbar.items as NavbarItemConfig[]);

  return (
    <div className="z-bar">
      <NavbarLogo />
      <div className="z-bar__sections">
        <NavbarItems items={sections} />
      </div>
      <div className="z-bar__tools">
        <NavbarItems items={tools} />
        <NavbarColorModeToggle />
        <Link className="z-login" href="https://hq.zerops.io">
          Log in
        </Link>
        {!mobileSidebar.disabled && <NavbarMobileSidebarToggle />}
      </div>
    </div>
  );
}
