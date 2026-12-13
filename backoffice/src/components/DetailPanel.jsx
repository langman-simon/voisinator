// inspiration :
// https://chatgpt.com/


export default function DetailPanel({ title, item, fields }) {
  if (!item) {
    return <p>Aucun élément sélectionné</p>;
  }

  return (
    <section>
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
