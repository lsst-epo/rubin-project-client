"use client";

import { FunctionComponent, useState } from "react";
import Link from "next/link";
import { clsx } from "clsx";
import styles from "./styles.module.css";

export interface NavButtonsProps {
  hasDefault?: boolean;
  linkLeft: string;
  linkRight: string;
  textLeft: string;
  textRight: string;
  pathname?: string;
  initialActive?: string;
}

const NavButtons: FunctionComponent<NavButtonsProps> = ({
  hasDefault = true,
  linkLeft,
  linkRight,
  textLeft,
  textRight,
  pathname = "/",
  initialActive,
}) => {
  const [activeType, setActiveType] = useState<string | undefined>(
    initialActive
  );

  const isLeftActive = hasDefault
    ? activeType !== linkRight
    : activeType === linkLeft;
  const isRightActive = activeType === linkRight;

  return (
    <nav className={styles.nav} aria-label="Section view toggle">
      <Link
        href={{ pathname, query: { page: 1, type: linkLeft } }}
        className={clsx(styles.navButton, isLeftActive && styles.active)}
        onClick={() => setActiveType(linkLeft)}
      >
        {textLeft}
      </Link>
      <Link
        href={{ pathname, query: { page: 1, type: linkRight } }}
        className={clsx(styles.navButton, isRightActive && styles.active)}
        onClick={() => setActiveType(linkRight)}
      >
        {textRight}
      </Link>
    </nav>
  );
};

NavButtons.displayName = "Molecule.NavButtons";

export default NavButtons;
