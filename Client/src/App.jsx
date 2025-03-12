
import { Route, Routes, useNavigate } from 'react-router-dom'
import Login from './components/Login'
import Register from './components/Register'
import Home from './components/Home';
import Addtask from './components/Addtask';
import Navbar from './components/Navbar';
import { useState } from 'react';
import Tasklist from './components/Tasklist';
import Footer from './components/Footer';
import Alert from './components/Alert';


function App() {
  const navigate = useNavigate();
  const [login, setLogin] = useState(false);
  const [id, setId] = useState('');
  const [name, setName] = useState('');
  const [alert, setAlert] = useState(false);
  const [message, setMessage] = useState('');

  const showAlert = (message) => {
    setAlert(true);
    setMessage(message);
    setTimeout(() => {
      setAlert(false);
    }, 2000);
  };

  return (
    <>
      <Navbar name={name} setLogin={setLogin} setId={setId} showAlert={showAlert} setName={setName}/>
      <Alert alert={alert} message={message}  />
      
      <Routes>
        <Route path="/" element={<Home name={name} />} />
        {login ? (
          <>
            <Route path="/task" element={<Tasklist userid={id}  showAlert={showAlert} />} />
            <Route path="/addtask" element={<Addtask userid={id}  showAlert={showAlert} />} />
          </>
        ) : (
          <>
              <Route path="/task" element={<Login setLogin={setLogin} setId={setId} setName={setName} showAlert={showAlert} />} />
              <Route path="/addtask" element={<Login setLogin={setLogin} setId={setId} setName={setName} showAlert={showAlert} />} />
          </>
        )}
        <Route path="/login" element={<Login setLogin={setLogin} setId={setId} setName={setName} showAlert={showAlert} />} />
        <Route path='/register' element={<Register setLogin={setLogin} setId={setId} setName={setName} showAlert={showAlert} />} />

      </Routes>
      <Footer/>
    </>
  )
}

export default App
