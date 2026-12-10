import { useEffect, useState } from 'react';
import { getAllBuildCharacter } from '../service/homeService';

export function useHome() {
  const [request, setRequest] = useState({ page: 0, filters: {} });
  const [result, setResult] = useState(null);
  const isLoading = result?.request !== request;
  const data = result?.request.filters === request.filters ? result.data : null;
  const page = data?.page;
  const error = isLoading ? null : result?.error;

  useEffect(() => {
    const controller = new AbortController();

    async function loadPage() {
      try {
        let data = await getAllBuildCharacter(request.page, request.filters, controller.signal);
        const lastPage = Math.max(0, data.page.totalPages - 1);
        if (request.page > lastPage && !controller.signal.aborted) {
          data = await getAllBuildCharacter(lastPage, request.filters, controller.signal);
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

  function changeFilter(key, value) {
    setRequest((pending) => ({ page: 0, filters: { ...pending.filters, [key]: value } }));
  }

  function goToPage(index) {
    if (isLoading || !page || index < 0 || index >= page.totalPages || index === page.number) return;
    setRequest((pending) => pending === request ? { ...pending, page: index } : pending);
  }

  function reload() {
    setRequest((pending) => ({
      ...pending,
      page: pending === request ? page?.number ?? request.page : pending.page,
    }));
  }

  return { filters: request.filters, changeFilter, data, error, isLoading, goToPage, reload };
}
