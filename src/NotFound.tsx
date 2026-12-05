import { JSX } from 'react';
import Head from 'next/head';
import Link from 'next/link';

/**
 * Rendered when a requested Sitecore route is not found (404).
 */
const NotFound = (): JSX.Element => (
  <>
    <Head>
      <title>404 — Page Not Found | Apex Motors</title>
    </Head>
    <div className="container py-5 text-center">
      <div className="p-5 bg-dark text-white rounded-3 shadow-sm mx-auto" style={{ maxWidth: 640 }}>
        <span className="badge bg-primary mb-3">404</span>
        <h1 className="display-5 fw-bold mb-3">Wrong Turn — Page Not Found</h1>
        <p className="lead text-light mb-4">
          The Apex Motors route you requested does not exist in Sitecore. Choose a destination below:
        </p>
        <div className="d-flex flex-wrap justify-content-center gap-2">
          <Link href="/" className="btn btn-primary">
            Home
          </Link>
          <Link href="/models" className="btn btn-outline-light">
            Explore Models
          </Link>
          <Link href="/compare" className="btn btn-outline-light">
            Compare Vehicles
          </Link>
          <Link href="/test-drive" className="btn btn-outline-light">
            Book a Test Drive
          </Link>
        </div>
      </div>
    </div>
  </>
);

export default NotFound;
