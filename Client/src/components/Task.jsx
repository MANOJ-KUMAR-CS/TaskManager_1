import React, { useState } from 'react';
import Button from './Button';
import { CheckCircle, Pencil, Trash2 } from 'lucide-react';
import Update from './Update';

const Task = ({ title, date, details, id, completed, refreshTasks, showAlert }) => {
  const [isUpdating, setIsUpdating] = useState(false);
  //Formating Time
  const formatDate = (isoDate) => {
    if (!isoDate) return '';
    const dateObj = new Date(isoDate);
    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, '0'); // Ensure 2-digit format
    const day = String(dateObj.getDate()).padStart(2, '0');
    return `${day}-${month}-${year}`;
  };


  //Update task status
  const handleCompleted = async (newStatus) => {
    try {
      const response = await fetch(`http://localhost:5000/api/task/alter/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: newStatus }),
      });

      const data = await response.json();
      if (!response.ok) {
        showAlert(data.message || "Please try again");
        console.error(data.message);
        return;
      }
      refreshTasks(); 
    } catch (err) {
      console.error('Error:', err);
    }
  };
  const checkDate = (date) => {
    const today = new Date();
    const taskDate = new Date(date);
    today.setHours(0, 0, 0, 0);
    taskDate.setHours(0, 0, 0, 0);
    if (today <= taskDate) return "Inprogress";
    return "Incomplete";
  }
  //Delete a task
  const handleDelete = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/task/delete/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
      });

      const data = await response.json();
      if (!response.ok) {
        showAlert(data.message||"Can't delete task");
        console.error(data.message);
        return;
      }
      showAlert(data.message||"Deleted succussfully")
      refreshTasks(); 
    } catch (err) {
      showAlert("Can't delete task");
      console.error('Error:', err);
    }
  };

  return (
    <div className="task-container">
      {isUpdating ? (
        <Update
          id={id}
          task={title}
          date={date}
          data={details}
          completed={completed}
          closeUpdate={() => setIsUpdating(false)} 
          refreshTasks={refreshTasks}
          showAlert={showAlert}
        />
      ) : (
        <div className="task">
          <p className={completed ? "ok" : "notok"}>
            {completed ? 'Completed' : checkDate(date)}
          </p>
          <h2>{title}</h2>
          <h3>{formatDate(date)}</h3>
          <p className="details">{details}</p>
          <div className="taskbutton">
            <Button
              btnname={completed ? 'InComplete' : 'Completed'}
              icon={<CheckCircle size={16} />}
              handleSubmit={() => handleCompleted(completed ? 0 : 1)}
            />
            <Button btnname="Update" icon={<Pencil size={16} />} handleSubmit={() => setIsUpdating(true)} />
            <Button btnname="Remove" icon={<Trash2 size={16} />} handleSubmit={handleDelete} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Task;
