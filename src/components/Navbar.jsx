import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { UserIcon } from 'lucide-react';
const Navbar = () => {
  const location = useLocation();
  const isActive = path => {
    return location.pathname === path;
  };
  return <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0">
              <h1 className="text-xl font-bold text-blue-600">MedCare</h1>
            </Link>
            <div className="hidden md:block ml-10">
              <div className="flex items-center space-x-4">
                <Link to="/" className={`px-3 py-2 rounded-md text-sm font-medium ${isActive('/') ? 'bg-blue-500 text-white' : 'text-gray-700 hover:bg-blue-100 hover:text-blue-700'}`}>
                  Home
                </Link>
                <Link to="/patients" className={`px-3 py-2 rounded-md text-sm font-medium ${isActive('/patients') ? 'bg-blue-500 text-white' : 'text-gray-700 hover:bg-blue-100 hover:text-blue-700'}`}>
                  Patients
                </Link>
                <Link to="/doctors" className={`px-3 py-2 rounded-md text-sm font-medium ${isActive('/doctors') ? 'bg-blue-500 text-white' : 'text-gray-700 hover:bg-blue-100 hover:text-blue-700'}`}>
                  Doctors
                </Link>
                <Link to="/appointments" className={`px-3 py-2 rounded-md text-sm font-medium ${isActive('/appointments') ? 'bg-blue-500 text-white' : 'text-gray-700 hover:bg-blue-100 hover:text-blue-700'}`}>
                  Appointments
                </Link>
              </div>
            </div>
          </div>
          <div>
            <button title='Cannot log in' className="flex items-center px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition cursor-not-allowed">
              <UserIcon size={18} className="mr-2" />
              Log in
            </button>
          </div>
        </div>
      </div>
    </nav>;
};
export default Navbar;