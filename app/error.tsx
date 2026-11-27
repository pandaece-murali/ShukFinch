'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import { SITE } from '@/lib/site';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error to console or error tracking service
    console.error('Application Error:', error);
  }, [error]);

  return (
    <div className="err-container" style={{ minHeight: '75vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px' }}>
      <div
        style={{
          maxWidth: '560px',
          width: '100%',
          textAlign: 'center',
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '24px',
          padding: '48px 36px',
          boxShadow: '0 20px 60px -15px rgba(10, 29, 55, 0.12)',
          border: '1px solid #DCE3EE',
        }}
      >
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: '#FEE2E2',
            color: '#DC2626',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '20px',
          }}
          aria-hidden="true"
        >
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>

        <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#0A1D37', marginBottom: '12px' }}>
          Something went wrong
        </h1>

        <p style={{ color: '#51627A', fontSize: '15px', lineHeight: 1.6, marginBottom: '28px' }}>
          An unexpected error occurred while loading this page. You can try refreshing or contact our Mumbai desk if the problem persists.
        </p>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => reset()}
            className="btn b1"
            style={{ minWidth: '150px' }}
          >
            Try Again
          </button>
          <Link href="/" className="btn bblue" style={{ minWidth: '150px' }}>
            Back to Home
          </Link>
        </div>

        <div style={{ marginTop: '32px', paddingTop: '24px', borderTop: '1px solid #E2E8F0', fontSize: '13px', color: '#64748B' }}>
          Need immediate support? Call our trading desk: <a href={SITE.tel} style={{ fontWeight: 700, color: '#0A1D37' }}>{SITE.phone}</a>
        </div>
      </div>
    </div>
  );
}
