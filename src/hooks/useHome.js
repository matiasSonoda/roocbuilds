import { useEffect, useState } from 'react';
import { getAllBuildCharacter } from '../service/homeService';

export function useHome() {
  const [request, setRequest] = useState({ page: 0 });
  const [result, setResult] = useState(null);
  const isLoading = result?.request !== request;
  const page = result?.data ?? null;
  const error = isLoading ? null : result?.error;

  useEffect(() => {
    const controller = new AbortController();

    async function loadPage() {
      try {
        let data = await getAllBuildCharacter(request.page, controller.signal);
        const lastPage = Math.max(0, data.totalPages - 1);
        if (request.page > lastPage && !controller.signal.aborted) {
          data = await getAllBuildCharacter(lastPage, controller.signal);
        }

        if (!controller.signal.aborted) {
          setResult({ request, data });
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setResult({ request, error });
        }
      }
    }

    loadPage();
    return () => controller.abort();
  }, [request]);

  function goToPage(index) {
    if (isLoading || !page || index < 0 || index >= page.totalPages || index === page.number) return;
    setRequest((pending) => pending === request ? { page: index } : pending);
  }

  function reload() {
    setRequest((pending) => ({
      page: pending === request ? page?.number ?? request.page : pending.page,
    }));
  }

  return { page, error, isLoading, goToPage, reload };
}
