import axios from "axios";
import { useState } from "react";
import React from "react";

function DeletePatient({ id, onDeleted }) {
  const handleDelete = () => {
    axios.delete(`http://localhost:8080/api/v1/doctors/${id}`)
      .then(() => {
        alert("Doctor deleted successfully!");
        onDeleted(); // callback to refresh list
      })
      .catch(error => {
        console.error("Error deleting patient:", error);
      });
  };

  const [isOpen, setIsOpen] = useState(false);
      
  const togglePopup = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div>
      <button onClick={togglePopup} title="Delete this doctor" className='bg-red-600 text-white pl-2 pr-2 pt-0.5 pb-0.5 rounded-md m-1 w-30'>
        Delete
      </button>

      {isOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
            <div className="bg-white p-5 rounded-lg w-[450px] shadow-lg"> 
              <label className="block text-lg font-medium text-gray-700 mb-4">
                Are you sure you want to delete this Doctor?
              </label>
              <div className="mt-8 flex justify-end">
                <button onClick={handleDelete} className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition m-2">
                  Yes, Delete
                </button>
                <button onClick={() => setIsOpen(false)} className="px-4 py-2 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400 transition m-2">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
  );
}

export default DeletePatient;