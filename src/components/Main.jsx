import Button from "./components/Button";

export default function Main() {
  function mostraDettagli() {
    alert("Dettagli");
  }

  function mostraContatti() {
    console.log("Contatti");
  }
  return (
    <main>
      <div className="container">
        <section>
          <h2>Hero section</h2>
          <Button text="Scopri di più" gestisciClick={mostraDettagli} />
        </section>

        <hr />

        <section>
          <h2>Nostri contatti</h2>
          <Button text={"Contattaci"} gestisciClick={mostraContatti} />
        </section>
      </div>
    </main>
  );
}
