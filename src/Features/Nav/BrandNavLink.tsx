import clsx from "clsx";
import { NavLink, type NavLinkProps } from "react-router-dom";

import styles from './Nav.module.css'

type BrandNavLinksProps = Omit<NavLinkProps, 'className'> & {
    className?: string;
}

export function BrandNavLink({className,  ...props }: BrandNavLinksProps) {
  return (
    <NavLink className={({ isActive }) => clsx(className,  { [styles.active]: isActive})}
    {...props} />
  );
}
