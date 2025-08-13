import React , { useState } from "react";
import axios from "axios";
import { Link } from 'react-router-dom';
import { useNavigate } from "react-router-dom";

const AddDoctorsPopup = () => {

    const [isOpen, setIsOpen] = useState(false);
    
        const togglePopup = () => {
            setIsOpen(!isOpen);
        };

    const [name, setName] = useState('');
    const [speciality, setSpeciality] = useState('');
    const [experience, setExperience] = useState('');
    const [contact, setContact] = useState('');
    const [available, setAvailable] = useState('');

    const navigate = useNavigate();

    const handleCreateDoctor = () => {
      if (!name || !speciality || !experience || !contact || !available) {
        alert('Please fill in all the fields before submitting.');
        return; 
      }

      axios.post('http://localhost:8080/api/v1/doctors', {
        name: name,
        speciality: speciality,
        experience: experience,
        contact: contact,
        available: available
      })
      .then(response => {
        alert('Doctor added successfully!');
        navigate('/doctors'); // Redirect to doctors page
        console.log(response.data);
      })
      .catch(error => {
        console.error('Error adding doctor:', error);
      });
    }

  return (
    <div>
        <button onClick={togglePopup} className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
                Add Doctor
        </button>

        {isOpen && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center">
                <div className="bg-white shadow-md rounded-lg p-6">
                    <div className="mb-0">
                        <h1 className="text-2xl font-bold text-black bg-white p-6 rounded-lg">
                            Add New Doctor
                        </h1>
                    </div>
                    <div className="bg-white shadow-md rounded-lg p-6">
                        <form>
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            <div>
                            <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
                                First Name
                            </label>
                            <input type="text" id="firstName" value={name} onChange={e =>setName(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter first name" />
                            </div>
                            <div>
                            <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
                                Last Name
                            </label>
                            <input type="text" id="lastName" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter last name | Optional" />
                            </div>
                            <div>
                            <label htmlFor="specialty" className="block text-sm font-medium text-gray-700 mb-1">
                                Specialty
                            </label>
                            <input type="text" id="specialty" value={speciality} onChange={e => setSpeciality(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter specialty" />
                            </div>
                            <div>
                            <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-1">
                                Years of Experience
                            </label>
                            <input type="number" id="experience" value={experience} onChange={e => setExperience(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter years of experience" />
                            </div>
                            <div>
                            <label htmlFor="contact" className="block text-sm font-medium text-gray-700 mb-1">
                                Contact Number
                            </label>
                            <input type="tel" id="contact" value={contact} onChange={ e=> setContact(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter contact number" />
                            </div>
                            <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                Email
                            </label>
                            <input type="email" id="email" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter email address | Optional" />
                            </div>
                        </div>
                        <div className="mt-6">
                            <label htmlFor="availability" className="block text-sm font-medium text-gray-700 mb-1">
                            Availability
                            </label>
                            <input type="text" id="availability" value={available} onChange={e => setAvailable(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Available or not" />

                        </div>
                        <div className="mt-6">
                            <label htmlFor="bio" className="block text-sm font-medium text-gray-700 mb-1">
                            Professional Bio
                            </label>
                            <textarea id="bio" rows={4} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter professional bio"></textarea>
                        </div>
                        <div className="mt-8 flex justify-end">
                            <Link to="/doctors" onClick={togglePopup} className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md mr-4 hover:bg-gray-300 transition">
                            Cancel
                            </Link>
                            <button type="submit" onClick={handleCreateDoctor} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
                            Add Doctor
                            </button>
                        </div>
                        </form>
                    </div>
                </div>
            </div>
        )}
    </div>
  );
}

export default AddDoctorsPopup;