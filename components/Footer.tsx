/* Imports */
import React from 'react';
import Link from 'next/link';
import styles from './Footer.module.css';

const FooterComp = ({  }) => {
  return (
    <div className={styles.footer_links}>
      <p>
        <Link href="/contact" className={styles.footer_link_text}>
            Contact
        </Link>

        <span className={styles.divider}>{" ∘ "}</span>

        <Link href="/references" className={styles.footer_link_text}>
            References
        </Link>

        <span className={styles.divider}>{" ∘ "}</span>

        <a
          className={styles.footer_link_text}
          href="https://graham.umich.edu/project/renewable-energy-tax-impacts"
          target="_blank"
          rel="noopener noreferrer"
        >
          Center for EmPowering Communities
        </a>
      </p>
    </div>
  );
};

export default FooterComp;
