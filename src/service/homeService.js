import { ENDPOINTS } from '../config/apiConfig';

export async function getAllBuildCharacter(page = 0, signal) {
  const response = await fetch(ENDPOINTS.builds.getAll(page), { signal });

  if (!response.ok) {
    throw new Error(`Could not load builds (HTTP ${response.status}).`);
  }

  const data = await response.json();
  if (
    !Array.isArray(data?.content) ||
    !['number', 'size', 'totalElements', 'totalPages', 'numberOfElements'].every(
      (key) => Number.isInteger(data[key]) && data[key] >= 0,
    ) ||
    !['first', 'last', 'empty'].every((key) => typeof data[key] === 'boolean')
  ) {
    throw new Error('The API returned an unexpected pagination format.');
  }

  return data;
}
