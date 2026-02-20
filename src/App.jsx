import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Students from './pages/Students';
import AddStudent from './pages/AddStudent';
import Counter from './pages/Counter';
import './index.css';

function App() {
  const [localStudents, setLocalStudents] = useState([]);

  // Load from localStorage once on mount
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('students')) || [];
    setLocalStudents(stored);
  }, []);

  // Persist to localStorage whenever localStudents changes
  const saveStudents = (updated) => {
    localStorage.setItem('students', JSON.stringify(updated));
    setLocalStudents(updated);
  };

  const addStudent = (student) => {
    saveStudents([...localStudents, student]);
  };

  const deleteStudent = (index) => {
    saveStudents(localStudents.filter((_, i) => i !== index));
  };

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={<Home students={localStudents} onDelete={deleteStudent} />}
        />
        <Route
          path="/students"
          element={<Students localStudents={localStudents} onDelete={deleteStudent} />}
        />
        <Route
          path="/add"
          element={<AddStudent onAdd={addStudent} />}
        />
        <Route path="/counter" element={<Counter />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
