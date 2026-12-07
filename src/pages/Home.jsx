import { useState } from 'react';
import { Button } from '../components/ui/Button';
import { BuildCard } from '../components/builds/BuildCard';
import { ClassFilter } from '../components/builds/ClassFilter';
import { Banner } from '../components/layouts/Banner';
import { useHome } from '../hooks/useHome';
import styles from './Home.module.css';

export function Home() {
  const { page, error, isLoading, goToPage, reload } = useHome();
  const [selectedClass, setSelectedClass] = useState('all');
  const [selectedType, setSelectedType] = useState('all');

  const builds = page?.content.filter((build) =>
    (selectedClass === 'all' || build.jobClass === selectedClass) &&
    (selectedType === 'all' || build.buildType === selectedType),
  ) ?? [];

  return (
    <main className={styles['home-container']}>
      <Banner />

      {page?.totalElements > 0 && (
        <>
          <p>Filter builds on this page only</p>
          <ClassFilter
            selectedClass={selectedClass}
            onClassChange={setSelectedClass}
            selectedType={selectedType}
            onTypeChange={setSelectedType}
          />
        </>
      )}

      {isLoading && <p role="status">Loading builds…</p>}
      {error && (
        <div>
          <p role="alert">{error.message}</p>
          <Button onClick={reload}>Retry</Button>
        </div>
      )}

      <section className={styles['build-list']} aria-busy={isLoading}>
        {builds.map((build) => (
          <BuildCard key={build.id} build={build} onVote={reload} />
        ))}
        {!isLoading && page && builds.length === 0 && (
          <p className={styles['empty-state']}>
            {page.totalElements === 0
              ? 'No builds have been published yet.'
              : 'No builds on this page match your filters.'}
          </p>
        )}
      </section>

      {page?.totalPages > 0 && (
        <nav className={styles.pagination} aria-label="Build pagination">
          <Button variant="secondary" disabled={isLoading || page.first} onClick={() => goToPage(0)}>
            First
          </Button>
          <Button variant="secondary" disabled={isLoading || page.first} onClick={() => goToPage(page.number - 1)}>
            Previous
          </Button>
          <span className={styles['pagination-info']}>
            Page {page.number + 1} of {page.totalPages} · {page.totalElements} builds
          </span>
          <Button variant="secondary" disabled={isLoading || page.last} onClick={() => goToPage(page.number + 1)}>
            Next
          </Button>
          <Button variant="secondary" disabled={isLoading || page.last} onClick={() => goToPage(page.totalPages - 1)}>
            Last
          </Button>
        </nav>
      )}
    </main>
  );
}
