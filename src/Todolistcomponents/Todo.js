import React, { useState} from 'react'
import Todocss from './Todo.css'
const Todo = () => {

  const [names,setNames] = useState(["dran"]);

  const addButton = () => {
    const newName = document.querySelector("#namesInput").value;
    document.querySelector("#namesInput").value = "";

    setNames(n => ([...n, newName]))
  }

  const deleteButton = (index) => {
    setNames(names.filter((_, i) => i !== index))
  }
  
  return(
    <div className="todo">
      <h1>To do list</h1>
      <ul>
        {names.map((name, index) => (
          <li key={index} onClick={() => deleteButton(index)}>{name}</li>
        ))}
      </ul>
      <input type="text" id="namesInput" placeholder="Enter yoyr name..." />
      <br />
      <button onClick={addButton}>Add</button>
    </div>
  );
}

export default Todo