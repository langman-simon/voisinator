export const searchKeys = [
  "title",
  "author_pseudo",
  "category_label",
  "event_address",
];

// "date_label" est calculée dans la page (la date brute du serveur pas lisible)
export const columns = [
  { key: "title", label: "Publication" },
  { key: "author_pseudo", label: "Auteur" },
  { key: "category_label", label: "Catégorie" },
  { key: "date_label", label: "Date" },
];
