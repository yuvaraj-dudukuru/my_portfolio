import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import BlochSphere from '../components/ui/BlochSphere.jsx';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import Button from '../components/ui/Button.jsx';
import MetaList from '../components/ui/MetaList.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import StatusBadge from '../components/ui/StatusBadge.jsx';
import Tag from '../components/ui/Tag.jsx';
import { getLab, labStatuses } from '../data/labs.js';
import Seo from '../seo/Seo.jsx';
import { labMeta } from '../seo/routes.js';
import { breadcrumbSchema, projectSchema } from '../seo/schema.js';

export default function LabDetail() {
  const { slug } = useParams();
  const item = getLab(slug);

  if (!item) return <Navigate to="/404" replace />;

  const meta = labMeta(item);
  const status = labStatuses[item.status] ?? labStatuses.planned;
  const hasRepo = Boolean(item.links.source);

  return (
    <>
      <Seo
        title={meta.title}
        description={meta.description}
        path={meta.path}
        type="article"
        schema={[
          ...(hasRepo ? [projectSchema(item, meta.path)] : []),
          breadcrumbSchema([
            { label: 'Home', to: '/' },
            { label: 'Labs', to: '/labs' },
            { label: item.title, to: meta.path },
          ]),
        ]}
      />

      <div className="shell pb-12 pt-28 sm:pt-32">
        <Breadcrumbs
          trail={[
            { label: 'Labs', to: '/labs' },
            { label: `Lab ${item.index}`, to: meta.path },
          ]}
        />

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <p className="label">Lab {item.index}</p>
          <StatusBadge tone={status.tone} pulse={item.status === 'active'}>
            {status.label}
          </StatusBadge>
        </div>

        <h1 className="mt-5 max-w-3xl text-display-lg font-extrabold uppercase tracking-tight text-ink">{item.title}</h1>
        <p className="prose-body mt-5 max-w-prose text-base sm:text-lg">{item.summary}</p>

        {item.links.demo || item.links.source ? (
          <div className="mt-8 flex flex-wrap items-center gap-4">
            {item.links.demo ? (
              <Button href={item.links.demo} target="_blank" rel="noopener noreferrer" size="md">
                Open demo
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            ) : null}
            {item.links.source ? (
              <Button
                href={item.links.source}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="md"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                Source repository
              </Button>
            ) : null}
          </div>
        ) : null}
      </div>

      <article className="shell grid gap-12 pb-10 lg:grid-cols-[1fr_15rem] lg:gap-16 xl:grid-cols-[1fr_20rem]">
        <Reveal className="max-w-prose border-t-2 border-hard pt-8">
          {item.visual === 'bloch' ? <BlochSphere className="mb-10 max-w-72" /> : null}
          <div className="prose-body">
            {item.body.map((paragraph) => (
              <p key={paragraph.slice(0, 28)}>{paragraph}</p>
            ))}
          </div>
        </Reveal>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <MetaList
            items={[
              { label: 'Status', value: status.label },
              { label: 'Started', value: item.date || 'Not started' },
              {
                label: 'Tech',
                value: item.tech.length ? (
                  <ul className="flex flex-wrap gap-1.5">
                    {item.tech.map((tech) => (
                      <li key={tech}>
                        <Tag>{tech}</Tag>
                      </li>
                    ))}
                  </ul>
                ) : (
                  'Not decided yet'
                ),
              },
            ]}
          />
        </aside>
      </article>

      <nav className="shell border-t-2 border-hard py-10">
        <Link
          to="/labs"
          className="group inline-flex items-center gap-2 rounded text-sm text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
            aria-hidden="true"
          />
          All experiments
        </Link>
      </nav>
    </>
  );
}
