import '../App.css';
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ToDoList() {

    const navigate = useNavigate();

    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState(["Task 1"]);

    function addTask(e) {
        e.preventDefault();

        if (task.trim() !== "") {
            setTasks([...tasks, task]);
            setTask("");
        }
    }

    function deleteTask(index) {
        setTasks(tasks.filter((_, i) => i !== index));
    }

    // Create list items using a for loop
    const taskItems = [];

    for (let i = 0; i < tasks.length; i++) {
        taskItems.push(
            <li className="to-do-item" key={i}>
                <input
                    type="checkbox"
                    id={`checkbox-to-do-${i}`}
                />

                <label
                    id="checkbox-label"
                    htmlFor={`checkbox-to-do-${i}`}
                >
                    {tasks[i]}
                </label>

                <button
                    type="button"
                    className="delete-btn"
                    onClick={() => deleteTask(i)}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        height="24px"
                        width="24px"
                        fill="#e3e3e3"
                    >
                        <path d="M7,21q-0.82,0-1.41-0.59T5,19V6H4V4H9V3h6V4h5V6H19V19q0,0.82-0.59,1.41T17,21H7ZM17,6H7V19H17V6ZM9,17h2V8H9v9Zm4,0h2V8H13v9ZM7,6V19V6Z"/>
                    </svg>
                </button>
            </li>
        );
    }

    return (
        <>
            <div className="to-do-div">
                <h1>To Do List</h1>

                <form className="to-do-form" onSubmit={addTask}>
                    <input
                        onChange={(e) => setTask(e.target.value)}
                        value={task}
                        id="to-do"
                        type="text"
                        placeholder="Add a new task..."
                    />

                    <button id="add-btn">Add</button>
                </form>

                <ul className="to-do-list">
                    {taskItems}
                </ul>
            </div>

            <div className="back-div">
                <p id="back" onClick={() => navigate('/')}>
                    ◀ Back to main page
                </p>
            </div>
        </>
    );
}

export default ToDoList;