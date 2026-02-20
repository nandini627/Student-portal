import { useState } from 'react';
import './AddStudent.css';

const emptyForm = { name: '', email: '', phone: '', gender: '' };
const emptyErrors = { name: '', email: '', phone: '', gender: '' };

function AddStudent({ onAdd }) {
    const [form, setForm] = useState(emptyForm);
    const [errors, setErrors] = useState(emptyErrors);
    const [success, setSuccess] = useState('');
    const [newStudent, setNewStudent] = useState(null);

    const validate = () => {
        const errs = { ...emptyErrors };
        let valid = true;

        if (!form.name.trim()) {
            errs.name = 'Name cannot be empty.';
            valid = false;
        }
        if (!form.email.includes('@')) {
            errs.email = 'Email must contain "@".';
            valid = false;
        }
        if (!/^\d{10}$/.test(form.phone)) {
            errs.phone = 'Phone must be exactly 10 digits.';
            valid = false;
        }
        if (!form.gender) {
            errs.gender = 'Please select a gender.';
            valid = false;
        }

        setErrors(errs);
        return valid;
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setErrors({ ...errors, [e.target.name]: '' });
        setSuccess('');
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;

        const student = { ...form };
        onAdd(student); // delegate to App.jsx

        setSuccess('✅ Student added successfully!');
        setNewStudent(student);
        setForm(emptyForm);
        setErrors(emptyErrors);
    };

    return (
        <div className="add-container">
            <div className="add-card">
                <h2 className="page-title">➕ Add New Student</h2>
                <p className="page-subtitle">Fill in the details and submit</p>

                <form onSubmit={handleSubmit} noValidate className="student-form">
                    {/* Name */}
                    <div className="form-group">
                        <label htmlFor="name">Full Name</label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Enter full name"
                            className={errors.name ? 'input-error' : ''}
                        />
                        {errors.name && <span className="error-msg">{errors.name}</span>}
                    </div>

                    {/* Email */}
                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input
                            id="email"
                            name="email"
                            type="text"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="Enter email address"
                            className={errors.email ? 'input-error' : ''}
                        />
                        {errors.email && <span className="error-msg">{errors.email}</span>}
                    </div>

                    {/* Phone */}
                    <div className="form-group">
                        <label htmlFor="phone">Phone Number</label>
                        <input
                            id="phone"
                            name="phone"
                            type="text"
                            value={form.phone}
                            onChange={handleChange}
                            placeholder="Enter 10-digit phone number"
                            className={errors.phone ? 'input-error' : ''}
                        />
                        {errors.phone && <span className="error-msg">{errors.phone}</span>}
                    </div>

                    {/* Gender */}
                    <div className="form-group">
                        <label>Gender</label>
                        <div className="radio-group">
                            <label className="radio-label">
                                <input
                                    type="radio"
                                    name="gender"
                                    value="Male"
                                    checked={form.gender === 'Male'}
                                    onChange={handleChange}
                                />
                                <span>Male</span>
                            </label>
                            <label className="radio-label">
                                <input
                                    type="radio"
                                    name="gender"
                                    value="Female"
                                    checked={form.gender === 'Female'}
                                    onChange={handleChange}
                                />
                                <span>Female</span>
                            </label>
                        </div>
                        {errors.gender && <span className="error-msg">{errors.gender}</span>}
                    </div>

                    <button type="submit" className="submit-btn">Submit</button>
                </form>

                {success && <div className="success-msg">{success}</div>}

                {newStudent && (
                    <div className="new-student-preview">
                        <h4>🎉 Newly Added Student</h4>
                        <div className="preview-row"><span>Name:</span> {newStudent.name}</div>
                        <div className="preview-row"><span>Email:</span> {newStudent.email}</div>
                        <div className="preview-row"><span>Phone:</span> {newStudent.phone}</div>
                        <div className="preview-row"><span>Gender:</span> {newStudent.gender}</div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default AddStudent;
