'use client';

import React, { useState } from 'react';
import { Mail, Phone, User, MessageSquare, Loader } from 'lucide-react';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({
    success: false,
    message: ''
  });

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ success: false, message: '' });

    try {
      // Simulate form submission delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setSubmitStatus({
        success: true,
        message: 'Thank you! This is a demo – no real email was sent.',
      });

      // Reset form after successful submission
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        message: '',
      });
    } catch (error) {
      setSubmitStatus({
        success: false,
        message: 'Something went wrong. Please try again later.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleContactClick = () => {
    // Scroll to form or trigger some action
    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="contact" className="grid grid-cols-1 md:grid-cols-2 min-h-screen w-full font-sans">
      {/* Left Side - Company Info */}
      <div 
        className="bg-cover bg-center text-white relative p-8 md:p-10 flex flex-col justify-center"
        style={{ backgroundImage: "url('/1.jpg')" }}
      >
        <div className="absolute inset-0 bg-blue-900 bg-opacity-70 z-0" />
        <div className="relative z-10 space-y-6">
          <h2 className="text-yellow-400 text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
            GET IN TOUCH
          </h2>
          
          <p className="text-lg leading-relaxed max-w-md text-blue-100">
            Looking for an experienced construction consultant? We'll always offer the best solutions tailored to your project's needs and requirements.
          </p>

          <div className="space-y-6 pt-4">
            <div className="bg-blue-800/30 p-4 rounded-lg backdrop-blur-sm">
              <h4 className="font-semibold text-yellow-400 mb-2">Company Details</h4>
              <div className="text-blue-100 space-y-1">
                <p className="font-medium">NCCFO LTD</p>
                <p>6 St Katherines Street</p>
                <p>Northampton</p>
                <p>NN1 7HD</p>
                <p className="pt-2">Company No: 16545602</p>
                <p>Tel: 07918453068</p>
              </div>
            </div>
          </div>

          <button 
            onClick={handleContactClick}
            className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-semibold px-8 py-3 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
          >
            Contact Today
          </button>
        </div>
      </div>

      {/* Right Side - Contact Form */}
      <div id="contact-form" className="bg-yellow-400 text-blue-900 px-8 md:px-10 py-12 md:py-16 flex flex-col justify-center">
        <h3 className="text-3xl md:text-4xl font-bold mb-8">Request a Call Back</h3>

        {submitStatus.message && (
          <div className={`mb-6 p-4 rounded-lg font-medium ${
            submitStatus.success 
              ? 'bg-green-100 text-green-800 border border-green-300' 
              : 'bg-red-100 text-red-800 border border-red-300'
          }`}>
            {submitStatus.message}
          </div>
        )}

        <div className="space-y-6">
          {/* Full Name Field */}
          <div className="relative">
            <label htmlFor="fullName" className="block text-sm font-semibold mb-2">
              Full Name <span className="text-red-600">*</span>
            </label>
            <div className="flex items-center border-b-2 border-blue-900 bg-transparent focus-within:border-blue-700 transition-colors">
              <User className="text-blue-900 mr-3" size={18} />
              <input
                id="fullName"
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full p-3 bg-transparent focus:outline-none placeholder-blue-700"
                required
              />
            </div>
          </div>

          {/* Email Address Field */}
          <div className="relative">
            <label htmlFor="email" className="block text-sm font-semibold mb-2">
              Email Address <span className="text-red-600">*</span>
            </label>
            <div className="flex items-center border-b-2 border-blue-900 bg-transparent focus-within:border-blue-700 transition-colors">
              <Mail className="text-blue-900 mr-3" size={18} />
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email address"
                className="w-full p-3 bg-transparent focus:outline-none placeholder-blue-700"
                required
              />
            </div>
          </div>

          {/* Phone Number Field */}
          <div className="relative">
            <label htmlFor="phone" className="block text-sm font-semibold mb-2">
              Phone Number
            </label>
            <div className="flex items-center border-b-2 border-blue-900 bg-transparent focus-within:border-blue-700 transition-colors">
              <Phone className="text-blue-900 mr-3" size={18} />
              <input
                id="phone"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                className="w-full p-3 bg-transparent focus:outline-none placeholder-blue-700"
              />
            </div>
          </div>

          {/* Message Field */}
          <div className="relative">
            <label htmlFor="message" className="block text-sm font-semibold mb-2">
              Message
            </label>
            <div className="flex items-start border-2 border-blue-900 bg-transparent rounded-lg p-3 focus-within:border-blue-700 transition-colors">
              <MessageSquare className="text-blue-900 mt-1 mr-3 flex-shrink-0" size={18} />
              <textarea
                id="message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your project requirements..."
                className="w-full bg-transparent focus:outline-none resize-none placeholder-blue-700"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="bg-blue-900 hover:bg-blue-800 disabled:bg-blue-700 px-8 py-3 text-white font-semibold rounded-lg mt-8 shadow-lg transition-all duration-300 w-full md:w-auto flex items-center justify-center min-w-40"
          >
            {isSubmitting ? (
              <>
                <Loader className="animate-spin mr-2" size={18} />
                Submitting...
              </>
            ) : (
              'Request Quote'
            )}
          </button>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;