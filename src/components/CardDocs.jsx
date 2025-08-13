import React from 'react';
import { Link } from 'react-router-dom';

const CardPatient = () => {
  return (
      <div className="box-border 
        w-[300px] h-[254px] 
        bg-[rgba(217,217,217,0.58)] 
        border border-white 
        shadow-[12px_17px_51px_rgba(0,0,0,0.22)] 
        backdrop-blur-[6px] 
        rounded-[17px] 
        text-center 
        cursor-pointer 
        transition-all duration-500 
        flex flex-col items-center justify-center 
        select-none 
        font-extrabold 
        text-black 
        hover:border-black hover:scale-105 
        active:scale-95 active:rotate-[1.7deg]">
        <h3 className="text-xl font-semibold text-gray-800 mb-3">Doctor Directory</h3>
        <p className="text-gray-600 mb-4">
          Manage your healthcare providers, their specialties, schedules, and patient assignments.
        </p>
        <Link to="/doctors" className="text-blue-600 hover:underline">
            View doctors →
        </Link>
      </div>
  );
}

export default CardPatient;
