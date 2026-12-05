import { JSX } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useI18n } from 'next-localization';

const Navigation = (): JSX.Element => {
  const { t } = useI18n();
  const { asPath, locale } = useRouter();

  return (
    <header className="d-flex flex-column flex-md-row align-items-center p-3 px-md-4 mb-3 bg-dark text-white border-bottom border-secondary">
      <h5 className="my-0 me-md-auto fw-bold tracking-tight">
        <Link href="/" className="text-white text-decoration-none">
          APEX MOTORS
        </Link>
      </h5>
      <nav className="my-2 my-md-0 me-md-3 d-flex align-items-center gap-3">
        <Link className="p-2 text-light text-decoration-none" href="/">
          {t('NavHome')}
        </Link>
        <Link className="p-2 text-light text-decoration-none" href="/models">
          {t('NavModels')}
        </Link>
        <Link className="p-2 text-light text-decoration-none" href="/compare">
          {t('NavCompare')}
        </Link>
        <Link className="p-2 text-light text-decoration-none" href="/test-drive">
          {t('NavTestDrive')}
        </Link>
        <Link className="p-2 text-secondary text-decoration-none" href="/styleguide">
          {t('Styleguide')}
        </Link>
        <div className="btn-group btn-group-sm ms-2" role="group" aria-label="Language switcher">
          <Link
            href={asPath}
            locale="en"
            className={`btn ${locale === 'en' ? 'btn-primary' : 'btn-outline-light'}`}
          >
            EN
          </Link>
          <Link
            href={asPath}
            locale="da-DK"
            className={`btn ${locale === 'da-DK' ? 'btn-primary' : 'btn-outline-light'}`}
          >
            DA
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Navigation;
