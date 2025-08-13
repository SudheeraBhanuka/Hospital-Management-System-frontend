import React, { useState, useEffect } from "react";
import axios from "axios";

const UpdateAppointmentsStatus = () => {
    const [isOpen, setIsOpen] = useState(false);

    const togglePopup = () => {
        setIsOpen(!isOpen);
    };

    const [patients, setPatients] = useState([]);

     const fetchPatients = () => {
        axios.get('http://localhost:8080/api/v1/patients')
        .then(response => setPatients(response.data))
        .catch(error => console.error('Error fetching users:', error));
    }

    useEffect(() => {
        fetchPatients();
    }, []);

    const [doctors, setDoctors] = useState([]);

    const fetchDoctors = () => {
        axios.get('http://localhost:8080/api/v1/doctors')
        .then(response => setDoctors(response.data))
        .catch(error => console.error('Error fetching users:', error));
  }

    useEffect(() => {
       fetchDoctors();
    }, []);

    const [patient, setPatient] = useState('');
        const [doctor, setDoctor] = useState('');
        const [date, setDate] = useState('');
        const [time, setTime] = useState('');
        const [status, setStatus] = useState('confirmed');

    const handleCreateAppointment = () => {
      if (!patient || !doctor || !date || !time) {
        alert('Please fill in all the fields before submitting.');
        return; 
      }

      axios.post('http://localhost:8080/api/v1/appointments', {
        patient: patient,
        doctor: doctor,
        date: date,
        time: time,
        status: status
      })
      .then(response => {
        alert('Appointment created successfully!');
        //navigate('/appointments');
        //window.location.href="http://localhost:5173/appointments";
        console.log(response.data);
      })
      .catch(error => {
        console.error('Error creating appointment:', error);
      });
    }

    return (
        <div >
            <button onClick={togglePopup} className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
                Schedule Appointment
            </button>

            {isOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center">
                    <div className="bg-white shadow-md rounded-lg p-6">
                        <div className="mb-0">
                            <h1 className="text-2xl font-bold text-black bg-white p-6 rounded-lg">
                            Schedule New Appointment
                            </h1>
                        </div>
                        <div className="bg-white shadow-lg rounded-lg p-6">
                            <form>
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <div>
                                <label htmlFor="patient" className="block text-sm font-medium text-gray-700 mb-1">
                                    Patient
                                </label>
                                <select id="patient" value={patient} onChange={e => setPatient(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                                    <option value="">Select patient</option>
                                    {patients.map((patient) => (
                                    <option key={patient.id} value={patient.name}>
                                        {patient.name}
                                    </option>
                                    ))}
                                    
                                </select>
                                </div>
                                <div>
                                <label htmlFor="doctor" className="block text-sm font-medium text-gray-700 mb-1">
                                    Doctor
                                </label>
                                <select id="doctor" value={doctor} onChange={e => setDoctor(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                                    <option value="">Select doctor</option>
                                    {doctors.map((doctor) => (
                                        <option key={doctor.id} value={doctor.name}>
                                        {doctor.name}
                                        </option>
                                    ))}
                                    
                                </select>
                                </div>
                                <div>
                                <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
                                    Date
                                </label>
                                <input type="date" id="date" value={date} onChange={e => setDate(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
                                </div>
                                <div>
                                <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-1">
                                    Time
                                </label>
                                <input type="time" id="time" value={time} onChange={e => setTime(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
                                </div>
                                <div>
                                <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
                                    Status
                                </label>
                                <select id="status" value={status} onChange={e => setStatus(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                                    <option value="pending">Pending</option>
                                    <option value="confirmed">Confirmed</option>
                                    <option value="cancelled">Cancelled</option>
                                </select>
                                </div>
                            </div>
                            <div className="mt-6">
                                <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
                                Appointment Notes
                                </label>
                                <textarea id="notes" rows={4} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter appointment details or special instructions | Optional"></textarea>
                            </div>
                            <div className="mt-8 flex justify-end space-x-20">
                                {/* <Link to="/appointments" className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md mr-4 hover:bg-gray-300 transition">
                                Cancel
                                </Link> */}
                                <button onClick={togglePopup} className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md mr-4 hover:bg-gray-300 transition">
                                    Cancel
                                </button>
                                <button type="submit" onClick={handleCreateAppointment} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
                                Schedule Appointment
                                </button>
                            </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UpdateAppointmentsStatus;
