import { ENDPOINTS } from "../../config/apiConfig";

export async function uploadBuildImage(file) {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch(ENDPOINTS.images.saveImage, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`Could not upload the image (HTTP ${response.status}).`);
  }

  const data = await response.json();
  if (typeof data.publicUrl !== 'string' || data.publicUrl.length === 0) {
    throw new Error('The server did not return a valid image URL.');
  }

  return data.publicUrl;
}
