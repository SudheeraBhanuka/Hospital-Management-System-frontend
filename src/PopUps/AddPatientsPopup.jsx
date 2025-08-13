import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddPatientsPopup = () => {
    const [isOpen, setIsOpen] = useState(false);
    
    const togglePopup = () => {
        setIsOpen(!isOpen);
    };

    const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [contact, setContact] = useState('');
  const [condition, setCondition] = useState('');

  const navigate = useNavigate();

  const handleCreateUser = () => {

    if (!name || !age || !gender || !contact || !condition) {
        alert('Please fill in all the fields before submitting.');
        return; 
    }

        axios.post('http://localhost:8080/api/v1/patients', {
        name: name,
        age: age,
        gender: gender,
        contact: contact,
        medicalCondition: condition
        })
        .then(response => {
        alert('User created successfully!');
        navigate('/patients');
        console.log(response.data);
        })
        .catch(error => {
        console.error('Error creating user:', error);
        });

    };

    return (
        <div>
            <button onClick={togglePopup} className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
                Add New Patients
            </button>

            {isOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center">
                    <div className="bg-white shadow-md rounded-lg p-6">
                        <div className="mb-0">
                            <h1 className="text-2xl font-bold text-black bg-white p-6 rounded-lg">
                            Add New Patient
                            </h1>
                        </div>
                        <div className="bg-white shadow-md rounded-lg p-6">
                            <form>
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <div>
                                <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
                                    First Name
                                </label>
                                <input type="text" required value={name} onChange={e => setName(e.target.value)} id="firstName" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter first name" />
                                </div>
                                <div>
                                <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
                                    Last Name
                                </label>
                                <input type="text" id="lastName" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter last name | Optional" />
                                </div>
                                <div>
                                <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-1">
                                    Age
                                </label>
                                <input type="number" required value={age} onChange={e => setAge(e.target.value)} id="age" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter age" />
                                </div>
                                <div>
                                <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-1">
                                    Gender
                                </label>
                                <select id="gender" required value={gender} onChange={e => setGender(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                                    <option value="">Select gender</option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    <option value="other">Other</option>
                                </select>
                                </div>
                                <div>
                                <label htmlFor="contact" className="block text-sm font-medium text-gray-700 mb-1">
                                    Contact Number
                                </label>
                                <input type="tel" required value={contact} onChange={e => setContact(e.target.value)} id="contact" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter contact number" />
                                </div>
                                <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                    Email
                                </label>
                                <input type="email" id="email" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter email address | Optional" />
                                </div>
                            </div>
                            <div className="mt-6">
                                <label htmlFor="condition" className="block text-sm font-medium text-gray-700 mb-1">
                                Medical Condition
                                </label>
                                <input type="text" required value={condition} onChange={e => setCondition(e.target.value)} id="condition" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter medical condition" />
                            </div>
                            <div className="mt-6">
                                <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
                                Additional Notes
                                </label>
                                <textarea id="notes" rows={4} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter additional notes | Optoinal"></textarea>
                            </div>
                            <div className="mt-8 flex justify-end">
                                {/* <Link to="/patients" className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md mr-4 hover:bg-gray-300 transition">
                                Cancel
                                </Link> */}
                                <button onClick={togglePopup} className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md mr-4 hover:bg-gray-300 transition">
                                    Cancel
                                </button>
                                <button type="submit" onClick={handleCreateUser} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
                                Add Patient
                                </button>
                            </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default AddPatientsPopup;