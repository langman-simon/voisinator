// inspiration :
// https://chatgpt.com/

export default function DetailPanel({ title, item, fields }) {
  if (!item) {
    return (
      <section className="detail-panel empty-state">
        <p>Aucun élément sélectionné</p>
      </section>
    );
  }

  return (
    <section className="detail-panel">
      <h2>{title}</h2>

      {fields.map((field) => (
        <p key={field.key}>
          <strong>{field.label} : </strong>
          {item[field.key]}
        </p>
      ))}
    </section>
  );
}
