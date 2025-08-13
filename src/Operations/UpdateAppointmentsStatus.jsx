import React, { useState } from "react";
import axios from "axios";

const UpdateAppointmentsStatus = ({ id, patient, doctor, date, time,  onUpdated }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [status, setstatus] = useState('');

    const togglePopup = () => {
        setIsOpen(!isOpen);
    };

    const handleUpdate = () => {
        axios.put(`http://localhost:8080/api/v1/appointments/${id}`, {
            patient: patient,
            doctor: doctor,
            date: date,
            time: time,
            status: status,
        })
        .then(() => {
            alert("Patient updated successfully!");
            onUpdated(); // refresh data
        })
        .catch(error => {
            console.error("Error updating patient:", error);
        });
        togglePopup(); // Close the popup after update
    };

    return (
        <div >
            <button onClick={togglePopup} title="Change status" className='bg-yellow-400 text-white pl-2 pr-2 pt-0.5 pb-0.5 rounded-md m-1'>
                Update
            </button>

            {isOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
                <div className="bg-white p-5 rounded-lg w-[300px] shadow-lg">
                    <label className="block text-sm font-medium text-gray-700 mb-4">
                    Update Status:
                    </label>
                    <select id="available" required value={status} onChange={e => setstatus(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Cancelled">Cancelled</option>
                    </select>
                    <div className="mt-8 flex justify-end">
                    <button onClick={handleUpdate} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition m-2">
                        Update
                    </button>
                    <button onClick={togglePopup} className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition m-2">
                        Cancel
                    </button>
                    </div>
                </div>
                </div>
            )}
        </div>
    );
};

export default UpdateAppointmentsStatus;
