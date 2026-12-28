import React from 'react';
import NavbarSearch from '@theme/Navbar/Search';
import DocsSearch from '../../components/DocsSearch';

export default function SearchNavbarItem({
  mobile,
}: {
  mobile?: boolean;
}): JSX.Element | null {
  // The phone menu has its own search button in the navbar.
  if (mobile) {
    return null;
  }
  return (
    <NavbarSearch>
      <DocsSearch />
    </NavbarSearch>
  );
}
