import React from 'react';
import Button from './Button';
import '../style/Home.css';
import Services from './Services';
import { LogIn, UserPlus, ListCheck, PlusCircle, Edit } from 'lucide-react';
import TaskImg from '../assets/Task.jpg';
import AddTaskImg from '../assets/Addtask.png';
import EditTaskImg from '../assets/Edittask.png';
import { useNavigate } from 'react-router-dom';
import Homeimg from '../assets/Home.jpg';

const Home = ({name}) => {
  const navigate = useNavigate();
  return (
    <>
      <div className="introduction">
        <div className="content">
          {name? <h2>Welcome <span>{name}</span></h2>: <h2>Welcome Guest</h2> }
          
          <>
            <p>
              Your Simple Task Manager!
              Stay focused and organized with our easy-to-use task manager. Add, update, and delete tasks effortlessly—all in one place. Whether it's a daily to-do list or important reminders, keep track of everything with ease.
            </p>
            <ol>
              <li>✅ Add Tasks – Quickly create tasks to stay on top of your to-dos.</li>
              <li>✅ Update Tasks – Edit your tasks anytime to reflect changes.</li>
              <li>✅ Delete Tasks – Remove completed or unnecessary tasks with a click.</li>
            </ol>
            <p> Start managing your tasks today and stay organized effortlessly!</p>
           </>
          
          <div className="loginbtn">
            {
              !name && (
                <>
                  <div className="btn">
                    <Button className="loginbtn" btnname="Log-In" icon={<LogIn size={18} />} handleSubmit={() => navigate("/login")} />
                    <Button className="registerbtn" btnname="Register" icon={<UserPlus size={18} />} handleSubmit={() => navigate("/register")} />
                  </div>
                </>
              )
            }
          </div>
        </div>
        <div className="login">
          <img src={Homeimg} alt="" />
          
        </div>
      </div>
      <div className="services">
        <Services src={TaskImg} btn="View-Task" text="Manage your tasks efficiently" icon={<ListCheck size={18} />} handleSubmit={() => navigate("/task")} />
        <Services src={AddTaskImg} btn="Add-Task" text="Create new tasks easily" icon={<PlusCircle size={18} />} handleSubmit={() => navigate("/addtask")} />
        <Services src={EditTaskImg} btn="Edit-Task" text="Modify tasks on the go" icon={<Edit size={18} />} handleSubmit={() => navigate("/task")} />
      </div>
    </>
  );
};

export default Home;
