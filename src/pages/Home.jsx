import { Button } from '../components/ui/Button';
import { BuildCard } from '../components/builds/BuildCard';
import { ClassFilter } from '../components/builds/ClassFilter';
import { Banner } from '../components/layouts/Banner';
import { useHome } from '../hooks/useHome';
import styles from './Home.module.css';

export function Home() {
  const { filters, changeFilter, data, error, isLoading, goToPage, reload } = useHome();
  const { number = 0, totalPages = 0, totalElements = 0 } = data?.page ?? {};
  const disablePrevious = isLoading || number === 0;
  const disableNext = isLoading || number + 1 >= totalPages;

  return (
    <main className={styles['home-container']}>
      <Banner />
      <ClassFilter filters={filters} onChange={changeFilter} />

      {isLoading && <p role="status">Loading builds…</p>}
      {error && (
        <div>
          <p role="alert">{error.message}</p>
          <Button onClick={reload}>Retry</Button>
        </div>
      )}

      <section className={styles['build-list']} aria-busy={isLoading}>
        {data?.content.map((build) => (
          <BuildCard key={build.id} build={build} onVote={reload} />
        ))}
        {data && !isLoading && totalElements === 0 && (
          <p className={styles['empty-state']}>No builds found.</p>
        )}
      </section>

      {totalPages > 0 && (
        <nav className={styles.pagination} aria-label="Build pagination">
          <Button variant="secondary" disabled={disablePrevious} onClick={() => goToPage(0)}>
            First
          </Button>
          <Button variant="secondary" disabled={disablePrevious} onClick={() => goToPage(number - 1)}>
            Previous
          </Button>
          <span className={styles['pagination-info']}>
            Page {number + 1} of {totalPages} · {totalElements} builds
          </span>
          <Button variant="secondary" disabled={disableNext} onClick={() => goToPage(number + 1)}>
            Next
          </Button>
          <Button variant="secondary" disabled={disableNext} onClick={() => goToPage(totalPages - 1)}>
            Last
          </Button>
        </nav>
      )}
    </main>
  );
}
