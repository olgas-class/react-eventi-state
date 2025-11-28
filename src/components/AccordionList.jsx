import { useState } from "react";
import AccordionItem from "./AccordionItem";

const faqs = [
  {
    id: 1,
    title: "Accordion 1",
    content:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet, enim rerum ducimus, ullam ipsam dolorum quo voluptatem tenetur laboriosam qui quia odio aspernatur ratione voluptate, adipisci illum saepe itaque. Corporis.",
  },
  {
    id: 2,
    title: "Accordion 2",
    content:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet, enim rerum ducimus, ullam ipsam dolorum quo voluptatem tenetur laboriosam qui quia odio aspernatur ratione voluptate, adipisci illum saepe itaque. Corporis.",
  },
  {
    id: 3,
    title: "Accordion 3",
    content:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet, enim rerum ducimus, ullam ipsam dolorum quo voluptatem tenetur laboriosam qui quia odio aspernatur ratione voluptate, adipisci illum saepe itaque. Corporis.",
  },
];

export default function AccordionList() {
  const [openId, setOpenId] = useState(null);
  return (
    <div className="container">
      <h2>Accordion</h2>
      {faqs.map((faq) => (
        <AccordionItem
          key={faq.id}
          faq={faq}
          open={faq.id === openId}
          gestisciClick={() =>
            openId === faq.id ? setOpenId(null) : setOpenId(faq.id)
          }
        />
      ))}
    </div>
  );
}
