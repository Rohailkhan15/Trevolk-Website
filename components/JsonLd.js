/* Renders one or more schema.org objects as a JSON-LD script tag. `<` is escaped so content can never close the tag. */
export default function JsonLd({ data }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
