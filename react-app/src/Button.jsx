// src/Button.jsx
export default function Button({ label, onClick }) {
  return (
    <button onClick={onClick} className="my-btn">
      {label}
    </button>
  );
}