import React, { useState} from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Home = () => {
	const [tasks, setTasks] = useState([]);
	const [newTask, setNewTask] = useState("");

	const handleAddTask = () => {
		if (newTask.trim() !== "") {
			setTasks([...tasks, newTask.trim()]);
			setNewTask("" );
			
		}
	};

	const handleKeyDown = (e) => {
		if (e.key === "Enter") handleAddTask();
	};

	const handleDelete = (index) => {
		setTasks(tasks.filter((_, i) => i !== index));
	};

	return (
		<>
			<h1 className="text-center mb-4">Todo List</h1>
			<div className="container mt-5 d-flex justify-content-center">
				<div
					className="p-4 rounded shadow"
					style={{ width: "100%", maxWidth: "400px", backgroundColor: "#f8f9fa" }}
				>
					<div className="input-group mb-3">
						<input
							type="text"
							className="form-control form-control-sm"
							placeholder="Add a task..."
							value={newTask}
							onChange={(e) => setNewTask(e.target.value)}
							onKeyDown={handleKeyDown}
						/>
					</div>

					<ul className="list-group">
						{tasks.map((task, index) => (
							<li
								key={index}
								className="list-group-item d-flex justify-content-between align-items-center task-item"
							>
								<span>{task}</span>
								<button
									className="btn btn-sm btn-danger task-delete"
									onClick={() => handleDelete(index)}
									aria-label={`Delete task ${task}`}
								>
									X
								</button>
							</li>
						))}
					</ul>

					<style>{`
            .task-delete {
              opacity: 0;
              transition: opacity 0.2s;
            }
            .task-item:hover .task-delete {
              opacity: 1;
            }
          `}</style>
				</div>
			</div>
		</>
	);
};

export default Home;
