import React from 'react';
import { useState, useEffect } from 'react';
import axios from 'axios';
/* import { Link } from 'react-router-dom';
import { PlusIcon } from 'lucide-react'; */
import DeletePatient from '../Operations/DeleteDocs';
import UpdateDocAvailability from '../Operations/UpdateDocAvailability';
import AddDoctorsPopup from '../PopUps/AddDoctorsPopup';

const Doctors = () => {

  const [doctors, setDoctors] = useState([]);

  const fetchDoctors = () => {
    axios.get('http://localhost:8080/api/v1/doctors')
    .then(response => setDoctors(response.data))
    .catch(error => console.error('Error fetching users:', error));
  }

    useEffect(() => {
       fetchDoctors();
    }, []);

  return <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Doctor Directory</h1>
        {/* <Link to="/add-doctor" className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
          <PlusIcon size={18} className="mr-2" />
          Add Doctor
        </Link> */}
        <AddDoctorsPopup/>
      </div>
      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Specialty
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Experience
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Availability
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {doctors.map(doctor => <tr key={doctor.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {doctor.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {doctor.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {doctor.speciality}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {doctor.experience}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {doctor.contact}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {doctor.available}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <UpdateDocAvailability id={doctor.id} name={doctor.name} speciality={doctor.speciality} experience={doctor.experience} contact={doctor.contact} onUpdated={fetchDoctors}/>
                    <DeletePatient id={doctor.id} onDeleted={fetchDoctors} />
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>
      </div>
    </div>;
};
export default Doctors;