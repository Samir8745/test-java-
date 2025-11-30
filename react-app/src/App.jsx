// // // import Card from "./Card";

// // // function App() {
// // //   return (
// // //     <div className="app">
// // //       <Card />
// // //     </div>
// // //   );
// // // }

// // // export default App;
// // // import "./App.css";
// // // src/App.jsx
// // // src/App.jsx
// // import ProductCard from "./ProductCard.jsx";
// // import "./App.css";

// // function App() {
// //   return (
// //     <div className="app-wrapper">

// //       <ProductCard
// //         title="iPhone 17 Pro"
// //         price="222222"
// //         description="The latest Apple flagship A19 Pro chip."
// //         imageUrl="https://qualitycomputer.com.np/shop/apple-iphone-17-pro-max-52082#attr=2052,1800,1799"
        
// //       />

// //       <ProductCard
// //         title="Samsung Galaxy S25"
// //         price="199999"
// //         description="Premium Android phone with great camera."
// //         imageUrl="https://www.gadgetbytenepal.com/product/samsung-galaxy-s25/"
        
// //       />

// //       <ProductCard
// //         title="Google Pixel 10"
// //         price="2000000"
// //         description="Clean Android experience with amazing AI features."
// //         imageUrl="https://www.gadgetbytenepal.com/google-pixel-10-pro-price-nepal/"
// //       />

// //     </div>
// //   );
// // }

// // export default App;

// // src/App.jsx
// import LikeButton from "./LikeButton";

// function App() {
//   return (
//     <div style={{ textAlign: "center", marginTop: "40px" }}>
//       <h1>Like Buttons</h1>

//       <LikeButton />
//       <LikeButton />
//       <LikeButton />
//     </div>
//   );
// }

// export default App;
// src/App.jsx
import { useState } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  // Add new todo
  const addTodo = () => {
    if (input.trim() === "") return; // ignore empty input
    setTodos([...todos, { text: input, completed: false }]);
    setInput(""); // clear input
  };

  // Delete todo by index
  const deleteTodo = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  // Toggle complete
  const toggleComplete = (index) => {
    const newTodos = [...todos];
    newTodos[index].completed = !newTodos[index].completed;
    setTodos(newTodos);
  };

  return (
    <div className="app">
      <h1>Todo App</h1>

      <div className="input-group">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter a todo"
        />
        <button onClick={addTodo}>Add Todo</button>
      </div>

      <ul className="todo-list">
        {todos.map((todo, index) => (
          <li key={index} className={todo.completed ? "completed" : ""}>
            <span>{todo.text}</span>
            <div className="buttons">
              <button onClick={() => toggleComplete(index)}>
                {todo.completed ? "Undo" : "Complete"}
              </button>
              <button onClick={() => deleteTodo(index)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
