/** Minúsculas y sin tildes, para búsquedas que ignoren acentos ("resena" encuentra "Reseña"). */
export function normalizeSearch(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}
