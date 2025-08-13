import React from 'react';
import { useState, useEffect } from 'react';
/* import { Link } from 'react-router-dom';
import { PlusIcon } from 'lucide-react'; */
import axios from 'axios';
import DeletePatient from '../Operations/DeletePatients';
import AddPatientsPopup from '../PopUps/AddPatientsPopup';

const Patients = () => {
  
   const [patients, setPatients] = useState([]);

   const fetchPatients = () => {
      axios.get('http://localhost:8080/api/v1/patients')
        .then(response => setPatients(response.data))
        .catch(error => console.error('Error fetching users:', error));
   }

    useEffect(() => {
        fetchPatients();
    }, []);

  return <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Patient Records</h1>
        <AddPatientsPopup/>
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
                  Age
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Gender
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Condition
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {patients.map(patient => 
              <tr key={patient.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {patient.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {patient.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {patient.age}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {patient.gender}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {patient.contact}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {patient.medicalCondition}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <button title='Users cannot be edited' className='bg-yellow-400 text-white pl-2 pr-2 pt-0.5 pb-0.5 rounded-md m-1 cursor-not-allowed'>Update</button>
                    <DeletePatient id={patient.id} onDeleted={fetchPatients} />
                  </td>
              </tr>)}
            </tbody>
          </table>
        </div>
      </div>
    </div>;
};
export default Patients;