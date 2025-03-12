import React, { useState } from 'react';
import Input from './Input';
import Button from './Button';
import '../style/Addtask.css';

const Addtask = ({userid,showAlert}) => {
  const [task, setTask] = useState('');
  const [date, setDate] = useState('');
  const [taskDetails, setTaskDetails] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    addtask();
  };

  const addtask = async () => {
    const newTask = {
      userid: userid,
      heading: task,
      date: date,
      content: taskDetails
    };

    try {
      const response = await fetch(`http://localhost:5000/api/task/add/${userid}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newTask)
      });

      const result = await response.json();

      if (!response.ok) {
        showAlert(result.message || "Try again, can't add task");
        return;
      }

      showAlert(result.message || "Added successfully");

      setTask('');
      setDate('');
      setTaskDetails('');

    } catch (error) {
      showAlert("Error: " + error.message);
      console.error("Fetch error:", error);
    }
  };

  return (
    <div className="addtask">
      <h2>Add Your Daily Task</h2>
      <form onSubmit={handleSubmit}>
        <Input type="text" label="Task Name:" placeholder="Title" value={task} handleChange={(e) => setTask(e.target.value)} />
        <Input type="date" label="Task Date:" placeholder="Date" value={date} handleChange={(e) => setDate(e.target.value)} />
        <label>Task Details:</label>
        <textarea placeholder="Details" maxlength="100" rows="4" cols="50"  value={taskDetails} onChange={(e) => setTaskDetails(e.target.value)}></textarea>
        <Button btnname="Add Task" type="submit" />
      </form>
    </div>
  );
};

export default Addtask;
