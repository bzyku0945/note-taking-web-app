"use client";
import styles from "./Header.module.scss";
import { usePathname } from "next/navigation";
import Link from "next/link";

import { Logo } from "../../../../public/Logo";
import { SearchIcon, SettingsIcon } from "lucide-react";

const Header = () => {
  const pathname = usePathname();
  const currentPage = pathname
    .split("/")
    .slice(-1)[0]
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

  return (
    <header className={styles.header}>
      <Logo />
      <h1>{currentPage}</h1>

      <div className={styles.searchBar}>
        <div className={styles.searchBar__inputWrapper}>
          <SearchIcon />
          <input
            type="text"
            className={styles.searchBar__input}
            placeholder="Search by title, content or tags"
          />
        </div>
        <Link href="/settings">
          <SettingsIcon />
        </Link>
      </div>
    </header>
  );
};

export default Header;
