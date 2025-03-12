import React, { useEffect, useState } from 'react';
import Task from './Task';
import "../style/Task.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';

const Tasklist = ({ userid, showAlert }) => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState(""); 
    //Geting data from backend
    const fetchTasks = async () => {
        if (!userid) return;
        setLoading(true);
        try {
            const response = await fetch(`http://localhost:5000/api/task/get/${userid}`, {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' }
            });

            const data = await response.json();

            if (!response.ok) throw new Error(data.message || "Error occurred");

            setTasks(data.tasks);
        } catch (error) {
            console.error("Error fetching tasks:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (userid) fetchTasks();
    }, []);
    //Filters data based on search input
    const filteredTasks = tasks
        .filter(task => task.heading.toLowerCase().includes(search.toLowerCase()))
        .sort((a, b) => a.completed - b.completed || new Date(a.date) - new Date(b.date))

    return (
        <>
            <div className="search">
                <FontAwesomeIcon icon={faMagnifyingGlass} />
                <input
                    type="search"
                    placeholder="Search tasks..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                
            </div>

            <h1>Task List</h1>

            {loading ? (
                <div className="loading"><h2>Loading...</h2></div>
            ) : filteredTasks.length === 0 ? (
                <div className="loading"><h2>No tasks available.</h2></div>
            ) : (
                <div className="tasklist">
                    {filteredTasks.map((task) => (
                        <Task
                            key={task.id}
                            id={task.id}
                            title={task.heading}
                            date={task.date}
                            details={task.content}
                            completed={task.completed}
                            refreshTasks={fetchTasks}
                            showAlert={showAlert}
                        />
                    ))}
                </div>
            )}
        </>
    );
};

export default Tasklist;
