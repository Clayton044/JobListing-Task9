// src/components/VerifyEmailPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const VerifyEmailPage = () => {
  const [otp, setOtp] = useState(['', '', '', '']); // Array to hold each digit of the OTP
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  // Handle OTP input changes
  const handleOtpChange = (index, value) => {
    if (value.length <= 1 && /^\d*$/.test(value)) { // Only allow single digits
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      // Auto-focus next input if value is entered
      if (value && index < otp.length - 1) {
        document.getElementById(`otp-${index + 1}`).focus();
      }
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Combine OTP array into a single string
    const otpCode = otp.join('');

    if (otpCode.length !== 4) {
      setError('Please enter a 4-digit code.');
      return;
    }

    try {
      // Send POST request to the verify-email API endpoint
      const response = await fetch('https://akil-backend.onrender.com/verify-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: localStorage.getItem('signupEmail') || '', // Assuming you stored the email after signup
          OTP: otpCode,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSuccess('Email verified successfully! You can now log in.');
        // Optionally, redirect to login page after a delay
        setTimeout(() => navigate('/login'), 3000);
      } else {
        setError(result.message || 'Verification failed. Please try again.');
      }
    } catch (err) {
      setError('An error occurred during verification. Please try again later.');
    }
  };

  // Handle Resend Code (optional)
  const handleResendCode = async () => {
    // In a real app, you would call an endpoint to resend the code.
    // For now, just show a message.
    setError('Resend functionality not implemented yet.');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">Verify Email</h2>
        </div>

        <p className="text-center text-sm text-gray-600 mt-4">
          We've sent a verification code to the email address you provided. To complete the verification process, please enter the code here.
        </p>

        {/* OTP Input */}
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="flex justify-center space-x-4">
            {otp.map((digit, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                type="text"
                maxLength="1"
                value={digit}
                onChange={(e) => handleOtpChange(index, e.target.value)}
                className="w-12 h-12 text-center text-xl border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            ))}
          </div>

          {/* Error Message */}
          {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
          {/* Success Message */}
          {success && <p className="mt-2 text-sm text-green-600">{success}</p>}

          {/* Resend Code Link */}
          <div className="text-center">
            <p className="text-sm text-gray-600">
              You can request to <button type="button" onClick={handleResendCode} className="font-medium text-indigo-600 hover:text-indigo-500">Resend code</button> in
            </p>
            <div className="text-lg font-bold text-indigo-600">0:30</div> {/* Placeholder timer */}
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Continue
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default VerifyEmailPage;