import { normalizeCategory, normalizeItem } from '../data';

const API_BASE_URL = import.meta.env.VITE_MARKETPLACE_API_URL
  || 'https://student-marketplace.mlsalnd.workers.dev';

async function request(path, options) {
  const response = await fetch(`${API_BASE_URL}${path}`, options);
  let data;

  try {
    data = await response.json();
  } catch {
    throw new Error(`The marketplace API returned an invalid response (${response.status}).`);
  }

  if (!response.ok || data.success === false) {
    throw new Error(data.message || `Marketplace request failed (${response.status}).`);
  }

  return data;
}

export async function getCategories() {
  const data = await request('/api/categories');
  if (!Array.isArray(data.categories)) {
    throw new Error('The marketplace API returned an invalid categories response.');
  }
  return data.categories.map(normalizeCategory);
}

export async function getItems(categorySlug) {
  const query = categorySlug ? `?category=${encodeURIComponent(categorySlug)}` : '';
  const data = await request(`/api/items${query}`);
  if (!Array.isArray(data.items)) {
    throw new Error('The marketplace API returned an invalid listings response.');
  }
  return data.items.map(normalizeItem);
}

export async function getItem(id) {
  const data = await request(`/api/items/${encodeURIComponent(id)}`);
  if (!data.item) {
    throw new Error('The marketplace API returned an invalid listing response.');
  }
  return normalizeItem(data.item);
}

export async function createItem(item) {
  return request('/api/items', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(item)
  });
}
