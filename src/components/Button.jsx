export default function Button({ text, gestisciClick }) {
  return <button onClick={gestisciClick}>{text}</button>;
}
