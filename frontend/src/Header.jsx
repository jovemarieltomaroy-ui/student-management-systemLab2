import { useState, useEffect } from 'react';
import './Header.css';
import logo from './assets/logo.png';


const API_URL = 'http://localhost:3000/api/students'; 

function Header() {
  
    const [formData, setFormData] = useState({
        name: '',
        studentID: '',
        course: '',
        email: '',
        yearLevel: ''
    });

    const [students, setStudents] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);

   
    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = async () => {
        try {
            const response = await fetch(API_URL);
            const data = await response.json();
            setStudents(data);
        } catch (error) {
            console.error("Error fetching students:", error);
        }
    };

   
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSave = async (e) => {
        e.preventDefault();
        
        try {
            if (isEditing) {
               
                const response = await fetch(`${API_URL}/${editId}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });

                if (response.ok) {
                    const updatedStudent = await response.json();
                   
                    setStudents(students.map(s => s.id === editId ? updatedStudent : s));
                    alert("Student updated in Database!");
                }
            } else {
                
                const response = await fetch(API_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });

                if (response.ok) {
                    const newStudent = await response.json();
                    setStudents([...students, newStudent]);
                    alert("Student saved to MongoDB!");
                }
            }
            resetForm();
        } catch (error) {
            console.error("Connection error:", error);
            alert("Could not connect to server. Is your backend running?");
        }
    };

    const handleEdit = (student) => {
        setFormData({
            name: student.name,
            studentID: student.studentID,
            course: student.course,
            email: student.email,
            yearLevel: student.yearLevel
        });
        setIsEditing(true);
        setEditId(student.id); 
        window.scrollTo(0, 0); 
    };

    const handleDelete = async (dbId) => {
        if (window.confirm("Are you sure you want to delete this student?")) {
            try {
                const response = await fetch(`${API_URL}/${dbId}`, {
                    method: 'DELETE'
                });

                if (response.ok) {
                    setStudents(students.filter(s => s.id !== dbId));
                    alert("Student deleted from Database!");
                }
            } catch (error) {
                console.error("Delete failed:", error);
            }
        }
    };

    const resetForm = () => {
        setFormData({
            name: '',
            studentID: '',
            course: '',
            email: '',
            yearLevel: ''
        });
        setIsEditing(false);
        setEditId(null);
    };

    return (
        <div className='wrapper'>
            <header className="header">
                <img src={logo} alt="Logo" width="300" /> 
                <h1>STUDENT MANAGEMENT SYSTEM</h1>
            </header>

            <div className='card1'>
                <div className='card1H'>
                    <h2>{isEditing ? '✎ UPDATE STUDENT' : '+ ADD STUDENT'}</h2>
                </div>
                
                <form className='inputField' onSubmit={handleSave}>
                    <div>
                        <label htmlFor="name">Student Name</label> <br/>
                        <input type="text" id="name" name="name" placeholder="Enter name" value={formData.name} onChange={handleChange} required />
                    </div>
                    <div>
                        <label htmlFor="studentID">Student ID </label> <br/>
                        <input type="text" id="studentID" name="studentID" placeholder="Enter ID" value={formData.studentID} onChange={handleChange} required />
                    </div>
                    <div>
                        <label htmlFor="course">Course</label> <br/>
                        <input type="text" id="course" name="course" placeholder="Enter course" value={formData.course} onChange={handleChange} required />
                    </div>
                    <div>
                        <label htmlFor="studentEmail">Email</label> <br/>
                        <input type="email" id="email" name="email" placeholder="Enter email" value={formData.email} onChange={handleChange} required />
                    </div>
                    <div>
                        <label htmlFor="yearLevel">Year Level</label> <br/>
                        <input type="number" id="yearLevel" name="yearLevel" placeholder="1-4" value={formData.yearLevel} onChange={handleChange} required />
                    </div>
                    
                    <div className="buttonGroup">
                        <button type="submit" className="btn-save">{isEditing ? 'Update' : 'Save'}</button>
                        <button type="button" className="btn-reset" onClick={resetForm}>{isEditing ? 'Cancel' : 'Reset'}</button>
                    </div>
                </form>

                <div className='card2'>
                    <div className='card1H'>
                        <h2>STUDENT LIST</h2>
                    </div>
                    <div className="table-container">
                        <table className="modern-table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Student ID</th>
                                    <th>Course</th>
                                    <th>Email</th>
                                    <th>Year</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {students.map((s) => (
                                    <tr key={s.id || s.studentID}>
                                        <td>{s.name}</td>
                                        <td>{s.studentID}</td>
                                        <td>{s.course}</td>
                                        <td>{s.email}</td>
                                        <td>{s.yearLevel}</td>
                                        <td>
                                            <div className="action-buttons">
                                                <button className="btn-edit" onClick={() => handleEdit(s)}>Edit</button>
                                                <button className="btn-delete" onClick={() => handleDelete(s.id)}>Delete</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {students.length === 0 && <p className="no-data">No students found in database.</p>}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Header;