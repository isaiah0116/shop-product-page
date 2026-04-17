function Accordion({ title, content }) {
  return (
    <details className="accordion">
      <summary>
        <span>{title}</span>
      </summary>
      <div className="accordion-content">
        <p>{content}</p>
      </div>
    </details>
  );
}

export default Accordion;
