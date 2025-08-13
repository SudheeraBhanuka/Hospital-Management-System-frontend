import React from 'react';

const Button = () => {
  return (
      <button className="px-8 py-4 
        border-none 
        rounded-md 
        font-bold 
        tracking-[5px] 
        uppercase 
        cursor-pointer 
        text-[#2563eb] 
        transition-all duration-[1000ms] 
        text-[15px] 
        relative 
        overflow-hidden 
        outline outline-2 outline-[#2563eb] 
        hover:text-white 
        hover:scale-110 
        hover:outline-[#70bdca] 
        hover:shadow-[4px_5px_17px_-4px_#268391]
        before:content-[''] 
        before:absolute 
        before:left-[-50px] 
        before:top-0 
        before:w-0 
        before:h-full 
        before:bg-[#2563eb] 
        before:skew-x-[45deg] 
        before:-z-10 
        before:transition-[width] 
        before:duration-[1000ms] 
        hover:before:w-[250%]">
            Get Started
    </button>
  );
}

export default Button;
