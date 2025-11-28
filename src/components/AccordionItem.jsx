export default function AccordionItem({ faq, open, gestisciClick }) {
  return (
    <div className="accordion">
      <div className="flex question">
        <span>{faq.title}</span>{" "}
        <button onClick={gestisciClick}>{open ? "Chiudi" : "Apri"}</button>
      </div>
      {open && <div className="answer">{faq.content}</div>}
    </div>
  );
}
