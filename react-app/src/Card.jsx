// src/Card.jsx
import Button from "./Button";

export default function Card() {
  return (
    <div className="card">
      <h2>Card</h2>
      <p>hi there!</p>

      <Button 
        label="Click Me" 
        onClick={() => alert("Button clicked!")} 
      />
    </div>
  );
}