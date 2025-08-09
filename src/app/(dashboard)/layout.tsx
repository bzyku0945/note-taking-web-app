import {
  ArchiveRestoreIcon,
  HomeIcon,
  SearchIcon,
  SettingsIcon,
  TagIcon,
} from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";
import Sidebar from "../components/sidebar/Sidebar";
import Header from "../components/header/Header";

import styles from "./DashboardLayout.module.scss";

const DashboardLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className={styles.layout}>
      <Sidebar />
      <div className={styles.content}>
        <Header />
        <main>{children}</main>
      </div>
      <nav role="navigation" aria-label="Mobile Navigation">
        <Link href="/all-notes">
          <HomeIcon />
        </Link>
        <Link href="/search">
          <SearchIcon />
        </Link>
        <Link href="/archived-notes">
          <ArchiveRestoreIcon />
        </Link>
        <Link href="/tags">
          <TagIcon />
        </Link>
        <Link href="/settings">
          <SettingsIcon />
        </Link>
      </nav>
    </div>
  );
};

export default DashboardLayout;
