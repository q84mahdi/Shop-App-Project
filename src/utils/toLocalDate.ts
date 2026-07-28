export default function toLocalDate(date: string | number | Date) {
  return new Date(date).toLocaleDateString("fa-IR");
}
