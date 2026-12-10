import { ENDPOINTS } from '../config/apiConfig';

/**
 * @template T
 * @typedef {{content: T[], page: {size: number, number: number, totalElements: number, totalPages: number}}} PaginatedResponse
 */

export async function getAllBuildCharacter(page = 0, filters = {}, signal) {
  const response = await fetch(ENDPOINTS.builds.getAll(page, filters), { signal });

  if (!response.ok) {
    throw new Error(`Could not load builds (HTTP ${response.status}).`);
  }

  const data = await response.json();
  const metadata = data?.page;
  if (
    !Array.isArray(data?.content) ||
    !metadata ||
    !['number', 'size', 'totalElements', 'totalPages'].every(
      (key) => Number.isInteger(metadata[key]) && metadata[key] >= 0,
    )
  ) {
    throw new Error('The API returned an unexpected pagination format.');
  }

  return /** @type {PaginatedResponse<object>} */ (data);
}
