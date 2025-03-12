import React, { useState } from 'react';
import Input from './Input';
import Button from './Button';

const Update = ({ task, date, data, id, closeUpdate, refreshTasks, completed, showAlert }) => {
    
    const formatDate = (isoDate) => {
        if (!isoDate) return '';
        const dateObj = new Date(isoDate);
        const year = dateObj.getFullYear();
        const month = String(dateObj.getMonth() + 1).padStart(2, '0'); // Ensure 2-digit format
        const day = String(dateObj.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };

    const [taskname, setTaskname] = useState(task);
    const [taskdate, setTaskdate] = useState(formatDate(date));
    const [taskdata, setTaskdata] = useState(data);
    //Update task
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`http://localhost:5000/api/task/update/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ heading: taskname, date: taskdate, content: taskdata }),
            });

            const result = await response.json();
            if (!response.ok) {
                showAlert(result.message||"Can't update task");
                return;
            }

            showAlert(result.message||'Updated successfully');
            refreshTasks(); 
            closeUpdate(); 
        } catch (err) {
            showAlert("Can't update try again ")
            console.error('Error:', err);
        }
    };

    return (
        <div className="update">
            <p className={completed ? "ok" : "notok"}>
                {completed ? 'Completed' : 'Incomplete'}
            </p>
                <Input
                    type="text"
                    value={taskname}
                    className="title"
                    handleChange={(e) => setTaskname(e.target.value)}
                />

                <Input
                    type="date"
                    value={taskdate}
                    className="date"
                    handleChange={(e) => setTaskdate(e.target.value)}
                />
                <textarea
                    maxLength="100"
                    rows="4"
                    cols="50"
                    value={taskdata}
                    onChange={(e) => setTaskdata(e.target.value)}
                ></textarea>

            <div className="btn">
                <Button btnname="Update Task" type="submit" handleSubmit ={handleSubmit} />
                <Button btnname="Cancel" type="button" handleSubmit={closeUpdate} />
            </div>
            
        </div>
    );
};

export default Update;
