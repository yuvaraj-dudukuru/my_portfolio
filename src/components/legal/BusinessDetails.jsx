import { Link } from 'react-router-dom';
import EmailLink from '../ui/EmailLink.jsx';
import LegalValue from './LegalValue.jsx';
import { legal } from '../../config/legal.js';

/**
 * Operator / seller identity, rendered site-wide in the footer and again in
 * full on /contact. Adapts cleanly between an unincorporated freelancer and a
 * registered corporate entity once incorporation details are populated.
 *
 * @param {{ variant?: 'compact' | 'full', className?: string, headingId?: string }} props
 */
export default function BusinessDetails({ variant = 'compact', className = '', headingId }) {
  const isIncorporated = Boolean(legal.entity.registrationNumber);

  const rows = [
    {
      label: isIncorporated ? 'Legal entity' : 'Operator',
      value: <LegalValue value={legal.entity.legalName} label="legal entity name" />,
    },
    { label: 'Capacity', value: <LegalValue value={legal.entity.type} label="entity type" /> },
    ...(isIncorporated
      ? [
          {
            label: 'Registration no.',
            value: (
              <LegalValue value={legal.entity.registrationNumber} label="registration number" />
            ),
          },
        ]
      : []),
    {
      label: 'GSTIN',
      value: legal.gst.registered ? (
        <LegalValue value={legal.gst.gstin} label="GSTIN" />
      ) : (
        'Not registered (unincorporated freelancer)'
      ),
    },
    {
      label: isIncorporated ? 'Registered address' : 'Operating location',
      value: <LegalValue value={legal.entity.registeredAddress} label="registered address" />,
    },
    { label: 'Payments', value: 'PayPal (arranged after direct enquiry)' },
    { label: 'Contact', value: <EmailLink className="link-underline text-ink" /> },
    ...(legal.contact.phone ? [{ label: 'Phone', value: legal.contact.phone }] : []),
    {
      label: 'Grievance contact',
      value: (
        <>
          <LegalValue value={legal.grievanceOfficer.name} label="grievance officer name" />
          <span className="block">
            {legal.grievanceOfficer.email ? (
              <LegalValue value={legal.grievanceOfficer.email} label="grievance email" />
            ) : (
              <Link to="/contact" className="link-underline text-ink">
                Via contact form
              </Link>
            )}
          </span>
        </>
      ),
    },
  ];

  const visible = variant === 'compact' ? rows.filter((row) => row.label !== 'Capacity') : rows;

  return (
    <div className={className}>
      <h2 id={headingId} className="label">
        Business details
      </h2>
      <p className="prose-body mt-4 max-w-prose text-[0.9375rem]">
        Courses and mentoring on this site are offered independently by{' '}
        <strong className="font-semibold text-ink">{legal.entity.legalName}</strong> under the
        trading name <strong className="font-semibold text-ink">{legal.entity.tradingName}</strong>.
      </p>
      <dl
        className={
          variant === 'full'
            ? 'mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2'
            : 'mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3'
        }
      >
        {visible.map((row) => (
          <div key={row.label} className="border-t-2 border-hard pt-3">
            <dt className="label">{row.label}</dt>
            <dd className="mt-1.5 text-sm text-muted">{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
