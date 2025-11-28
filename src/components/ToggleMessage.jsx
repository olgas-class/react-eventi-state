import { useState } from "react";

export default function ToggleMessage() {
  const [show, setShow] = useState(true);

  return (
    <div className="container">
      <button onClick={() => setShow((current) => !current)}>
        {show ? "Nascondi" : "Mostra"} il messaggio
      </button>
      {show === true && (
        <div>
          <h2>Questo è il messaggio</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum,
            eligendi! Facilis repellat nam quia, illo obcaecati dolorem vel
            atque corporis a velit neque tempora totam amet soluta eaque
            temporibus laborum!
          </p>
        </div>
      )}
    </div>
  );
}
