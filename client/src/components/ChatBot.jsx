import React, { useEffect, useState } from 'react';
import axios from 'axios';

import { FaHeartbeat, FaNotesMedical, FaClock, FaThermometerHalf } from 'react-icons/fa';
import { MdCheckCircle } from 'react-icons/md';
import Section from './Section';
import Button from './Button';


const DiseaseInputForm = () => {
  const [formData, setFormData] = useState({
    symptoms: '',
    medicalHistory: '',
    duration: '',
    severity: '',
  });
  const [answer, setAnswer] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const generateAnswer = async () => {
    try {
      // Set timeout to 60 seconds (60,000ms) to handle long API delays
      const response = await axios.post(
        'http://localhost:3000/disease-prediction',
        {
          symptoms: formData.symptoms,
          medicalHistory: formData.medicalHistory,
          duration: formData.duration,
          severity: formData.severity
        },
        {
          timeout: 60000 // 60 seconds timeout
        }
      );
      
      if (response.data && response.data.success) {
        setAnswer(response.data.answer);
        setErrorMessage('');
        setSuccessMessage('✅ Analysis completed successfully!');
      } else {
        setAnswer('Error: Unable to generate answer. Please try again.');
        setErrorMessage(response.data?.error || 'Unknown error occurred');
        setSuccessMessage('');
      }
    } catch (error) {
      console.error('Error generating answer:', error);
      
      if (error.code === 'ECONNABORTED') {
        setAnswer('⏰ Request timed out after 60 seconds. The AI service may be experiencing high load. Please try again in a few minutes.');
        setErrorMessage('Request timeout - the AI service is taking longer than expected to respond.');
      } else if (error.response) {
        setAnswer('❌ Server error occurred. Please try again later.');
        setErrorMessage(`Server error: ${error.response.status} - ${error.response.data?.error || 'Unknown server error'}`);
      } else if (error.request) {
        setAnswer('🔌 Unable to connect to the server. Please make sure the backend is running.');
        setErrorMessage('Connection failed - please check if the server is running on port 3000.');
      } else {
        setAnswer('❌ An unexpected error occurred. Please try again.');
        setErrorMessage('Unexpected error occurred while processing your request.');
      }
      setSuccessMessage('');
    } finally {
      // Always clear loading state and success message after a delay
      setIsLoading(false);
      setTimeout(() => {
        setSuccessMessage('');
      }, 3000); // Clear success message after 3 seconds
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { symptoms, medicalHistory, duration, severity } = formData;
    
    if (!symptoms || !medicalHistory || !duration || !severity) {
      setErrorMessage('Please fill out all fields.');
      return;
    }
    
    // Prevent multiple submissions
    if (isLoading) {
      return;
    }
    
    // Clear previous messages and set loading state
    setErrorMessage('');
    setAnswer('');
    setIsLoading(true);
    setSuccessMessage('🔄 Generating medical analysis... This may take up to 60 seconds due to AI service load.');
    
    // Generate answer
    await generateAnswer();
    
    // Only clear form after successful submission (not on error)
    if (!errorMessage) {
      setFormData({
        symptoms: '',
        medicalHistory: '',
        duration: '',
        severity: '',
      });
    }
  };

  return (
    <Section>
      <div className="flex flex-col md:flex-row justify-between">
        <div className="left w-full md:w-3/5 left-0 max-w-3xl mx-auto bg-black shadow-md rounded border border-zinc-800 px-8 pt-6 pb-8 mb-4 md:ml-16">
          <h2 className="text-2xl font-light mb-6 ">
            <FaHeartbeat className="inline-block mr-2 text-purple-500" /> Disease Input Form
          </h2>
          {errorMessage && <p className="text-red-500 mb-4">{errorMessage}</p>}
          {successMessage && <p className="text-green-500 mb-4">{successMessage}</p>}
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="block text-white mb-2"><FaNotesMedical className="inline-block mr-2" /> Symptoms:</label>
              <input
                type="text"
                name="symptoms"
                value={formData.symptoms}
                onChange={handleChange}
                className="block appearance-none border border-zinc-800 w-full rounded py-2 px-3 mb-3 leading-tight focus:outline-none focus:shadow-outline text-white"
                placeholder="Enter Symptoms"
                required
              />
            </div>
            <div className="mb-3">
              <label className="block text-white mb-2"><FaNotesMedical className="inline-block mr-2" /> Medical History:</label>
              <input
                type="text"
                name="medicalHistory"
                value={formData.medicalHistory}
                onChange={handleChange}
                className="block appearance-none border border-zinc-800 w-full rounded py-2 px-3 mb-3 leading-tight focus:outline-none focus:shadow-outline text-white"
                placeholder="Enter Medical History"
                required
              />
            </div>
            <div className="mb-3">
              <label className="block text-white mb-2"><FaClock className="inline-block mr-2" /> Duration:</label>
              <input
                type="text"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                className="block appearance-none border border-zinc-800 w-full rounded py-2 px-3 mb-3 leading-tight focus:outline-none focus:shadow-outline text-white"
                placeholder="Enter Duration"
                required
              />
            </div>
            <div className="mb-3">
              <label className="block text-white mb-2"><FaThermometerHalf className="inline-block mr-2" /> Severity:</label>
              <input
                type="text"
                name="severity"
                value={formData.severity}
                onChange={handleChange}
                className="block appearance-none border border-zinc-800 w-full rounded py-2 px-3 mb-3 leading-tight focus:outline-none focus:shadow-outline text-white"
                placeholder="Enter Severity"
                required
              />
            </div>
            <Button disabled={isLoading}>
              {isLoading ? '🔄 Processing...' : 'Submit'}
            </Button>
          </form>
        </div>
        <div className="right md:w-1/2 text-lg mt-4 md:mt-0 md:ml-4 rounded border h-[465px] border-zinc-800 px-8 pt-6 pb-8 mr-16 overflow-y-auto">
          <h1 className="text-2xl font-light mb-4 text-white">
            <MdCheckCircle className="inline-block mr-2 text-green-600" /> Diagnosis and Management Advice:
          </h1>
          {isLoading ? (
            <div className="text-zinc-400 font-light text-lg">
              <div className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-purple-500"></div>
                <span>Analyzing your symptoms...</span>
              </div>
              <p className="mt-2 text-sm text-zinc-500">
                This may take up to 60 seconds due to AI service load. Please be patient.
              </p>
            </div>
          ) : (
            <p className='text-zinc-400 font-light text-lg'>{answer || 'Submit the form to get medical analysis and advice.'}</p>
          )}
        </div>
      </div>
    </Section>
  );
};

export default DiseaseInputForm;
