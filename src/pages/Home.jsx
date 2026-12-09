import { useState } from 'react';
import { Button } from '../components/ui/Button';
import { BuildCard } from '../components/builds/BuildCard';
import { ClassFilter } from '../components/builds/ClassFilter';
import { Banner } from '../components/layouts/Banner';
import { useHome } from '../hooks/useHome';
import styles from './Home.module.css';

import { LANGUAGE_CODES } from '../components/create-build/buildFormConstants';

export function Home() {
  const { data, error, isLoading, goToPage, reload } = useHome();
  const [selectedClass, setSelectedClass] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedLanguage, setSelectedLanguage] = useState('all');
  const [selectedServer, setSelectedServer] = useState('all');
  const [selectedVideo, setSelectedVideo] = useState('all');

  const { number = 0, totalPages = 0, totalElements = 0 } = data?.page ?? {};
  const hasPrevious = number > 0;
  const hasNext = number + 1 < totalPages;
  const builds = data?.content.filter((build) =>
    (selectedClass === 'all' || build.jobClass === selectedClass) &&
    (selectedType === 'all' || build.buildType === selectedType) &&
    (selectedServer === 'all' || build.server?.toLowerCase() === selectedServer) &&
    (selectedVideo === 'all' || build.isVideo === selectedVideo) &&
    (selectedLanguage === 'all' ||
      build.language === selectedLanguage ||
      build.language === LANGUAGE_CODES[selectedLanguage]),
  ) ?? [];

  return (
    <main className={styles['home-container']}>
      <Banner />

      {totalElements > 0 && (
        <>
          <p>Filter builds on this page only</p>
          <ClassFilter
            selectedClass={selectedClass}
            onClassChange={setSelectedClass}
            selectedType={selectedType}
            onTypeChange={setSelectedType}
            selectedLanguage={selectedLanguage}
            onLanguageChange={setSelectedLanguage}
            selectedServer={selectedServer}
            onServerChange={setSelectedServer}
            selectedVideo={selectedVideo}
            onVideoChange={setSelectedVideo}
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
        {!isLoading && data && builds.length === 0 && (
          <p className={styles['empty-state']}>
            {totalElements === 0
              ? 'No builds have been published yet.'
              : 'No builds on this page match your filters.'}
          </p>
        )}
      </section>

      {totalPages > 0 && totalElements > 0 && (
        <nav className={styles.pagination} aria-label="Build pagination">
          <Button variant="secondary" disabled={isLoading || !hasPrevious} onClick={() => goToPage(0)}>
            First
          </Button>
          <Button variant="secondary" disabled={isLoading || !hasPrevious} onClick={() => goToPage(number - 1)}>
            Previous
          </Button>
          <span className={styles['pagination-info']}>
            Page {number + 1} of {totalPages} · {totalElements} builds
          </span>
          <Button variant="secondary" disabled={isLoading || !hasNext} onClick={() => goToPage(number + 1)}>
            Next
          </Button>
          <Button variant="secondary" disabled={isLoading || !hasNext} onClick={() => goToPage(totalPages - 1)}>
            Last
          </Button>
        </nav>
      )}
    </main>
  );
}
