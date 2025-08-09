import { ArchiveRestoreIcon, HomeIcon } from "lucide-react";
import { Logo } from "../../../../public/Logo";
import styles from "./Sidebar.module.scss";
import Link from "next/link";

const Sidebar = () => {
  return (
    <aside className={styles.sidebar}>
      <Logo />
      <nav className={styles.sidebar__nav}>
        <Link href="/all-notes" className={styles.sidebar__navLink}>
          <HomeIcon /> All Notes
        </Link>
        <Link href="/archived-notes" className={styles.sidebar__navLink}>
          <ArchiveRestoreIcon />
          Archived Notes
        </Link>
      </nav>
      <button>log out</button>
    </aside>
  );
};

export default Sidebar;
