// CHANGE only the resource path to match server.js.
const URL = import.meta.env.VITE_API_URL + '/api/events';
// These generic function names work for any topic.
export async function getItems() {
  const res = await fetch(URL);
  if (!res.ok) throw new Error('GET failed: ' + res.status);
  return res.json();
}