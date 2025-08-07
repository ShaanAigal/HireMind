import React, { useState } from 'react';
import InputField from './InputField';
const FormLogo = () => (
  <svg
    width="48"
    height="48"
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="mb-4"
  >
    <rect width="48" height="48" rx="12" fill="url(#logo-gradient)" />
    <path
      d="M24 12C17.373 12 12 17.373 12 24C12 30.627 17.373 36 24 36C30.627 36 36 30.627 36 24C36 17.373 30.627 12 24 12ZM24 29.25C21.063 29.25 18.75 26.937 18.75 24C18.75 21.063 21.063 18.75 24 18.75C26.937 18.75 29.25 21.063 29.25 24C29.25 26.937 26.937 29.25 24 29.25Z"
      fill="white"
      fillOpacity="0.9"
    />
    <defs>
      <linearGradient
        id="logo-gradient"
        x1="0"
        y1="0"
        x2="48"
        y2="48"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#8B5CF6" />
        <stop offset="1" stopColor="#EC4899" />
      </linearGradient>
    </defs>
  </svg>
);

const RegistrationForm = ({ onSwitch }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Recruiter form submitted:', formData);
    alert('Recruiter registration successful! Check console for data.');
  };

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 shadow-2xl max-w-md w-full">
      <div className="flex justify-center">
        <FormLogo />
      </div>
      <div className="text-center">
        <h1 className="text-2xl font-bold text-white mb-2">Recruiter Registration</h1>
        <p className="text-gray-400 mb-6">Create a recruiter account to post jobs and find candidates</p>
      </div>

      <form onSubmit={handleSubmit}>
        <InputField id="name" label="Name" type="text" placeholder="John Doe" value={formData.name} onChange={handleChange} />
        <InputField id="email" label="Email" type="email" placeholder="email@example.com" value={formData.email} onChange={handleChange} />
        <InputField id="password" label="Password" type="password" placeholder="••••••••" value={formData.password} onChange={handleChange} />

        <button type="submit" className="w-full bg-white text-gray-900 font-bold py-3 px-4 rounded-lg mt-4 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white transition duration-200">
          Register
        </button>
      </form>

      <div className="text-center mt-6 text-sm">
        <p className="text-gray-400">
          Already have an account?{' '}
          <a href="#" className="font-medium text-purple-400 hover:text-purple-300 underline">
            Login as Recruiter
          </a>
        </p>
        <p className="text-gray-400 mt-2">
          Not a recruiter?{' '}
          {/* FIX: Changed from <a> to <button> to prevent page reload */}
          <button 
            type="button" 
            onClick={() => onSwitch('candidate')} 
            className="font-medium text-purple-400 hover:text-purple-300 underline bg-transparent border-none p-0 cursor-pointer"
          >
            Register as Candidate
          </button>
        </p>
      </div>
    </div>
  );
};

export default RegistrationForm;
