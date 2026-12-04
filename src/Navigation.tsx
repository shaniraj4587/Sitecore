import { JSX } from 'react';
import Link from 'next/link';
import { useI18n } from 'next-localization';

const Navigation = (): JSX.Element => {
  const { t } = useI18n();

  return (
    <header className="d-flex flex-column flex-md-row align-items-center p-3 px-md-4 mb-3 bg-dark text-white border-bottom border-secondary">
      <h5 className="my-0 me-md-auto fw-bold tracking-tight">
        <Link href="/" className="text-white text-decoration-none">
          APEX MOTORS
        </Link>
      </h5>
      <nav className="my-2 my-md-0 me-md-3 d-flex gap-3">
        <Link className="p-2 text-light text-decoration-none" href="/">
          Home
        </Link>
        <Link className="p-2 text-light text-decoration-none" href="/models">
          Models
        </Link>
        <Link className="p-2 text-light text-decoration-none" href="/test-drive">
          Test Drive
        </Link>
        <Link className="p-2 text-secondary text-decoration-none" href="/styleguide">
          {t('Styleguide')}
        </Link>
      </nav>
    </header>
  );
};

export default Navigation;
