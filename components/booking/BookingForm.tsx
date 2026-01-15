import React, { useState } from "react";
import axios from "axios";
import { useRouter } from "next/router";

const BookingForm = () => {
  const router = useRouter();
  const { propertyName, price } = router.query;

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    cardNumber: "",
    expirationDate: "",
    cvv: "",
    billingAddress: "",
    propertyName: propertyName || "",
    totalPrice: price ? parseFloat(price as string) * 3 : 0 // Assuming 3 nights
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear validation error for this field when user starts typing
    if (validationErrors[name]) {
      setValidationErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    
    // Required field validation
    if (!formData.firstName.trim()) errors.firstName = "First name is required";
    if (!formData.lastName.trim()) errors.lastName = "Last name is required";
    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Email is invalid";
    }
    if (!formData.phoneNumber.trim()) errors.phoneNumber = "Phone number is required";
    if (!formData.cardNumber.trim()) errors.cardNumber = "Card number is required";
    if (!formData.expirationDate.trim()) errors.expirationDate = "Expiration date is required";
    if (!formData.cvv.trim()) errors.cvv = "CVV is required";
    if (!formData.billingAddress.trim()) errors.billingAddress = "Billing address is required";
    
    // Card number validation (basic)
    if (formData.cardNumber && !/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, ''))) {
      errors.cardNumber = "Card number must be 16 digits";
    }
    
    // CVV validation
    if (formData.cvv && !/^\d{3,4}$/.test(formData.cvv)) {
      errors.cvv = "CVV must be 3 or 4 digits";
    }
    
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    
    if (!validateForm()) {
      setError("Please fix the errors in the form");
      return;
    }
    
    setLoading(true);
    
    try {
      // Make API call to submit booking
      
      const response = await axios.post(
  `${process.env.NEXT_PUBLIC_API_BASE_URL || ''}/api/bookings`,
  formData
);

      if (response.data.success) {
        setSuccess(true);
        // Optional: Redirect to success page or show success message
        setTimeout(() => {
          alert("Booking confirmed! You will receive a confirmation email shortly.");
          // You could redirect to a success page here
          // router.push('/booking/success');
        }, 500);
      } else {
        setError(response.data.message || "Failed to submit booking");
      }
    } catch (error: any) {
      console.error("Failed to submit booking:", error);
      setError(
        error.response?.data?.message || 
        error.message || 
        "Failed to submit booking. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Success state
  if (success) {
    return (
      <div className="bg-white p-6 shadow-md rounded-lg">
        <div className="text-center py-8">
          <div className="text-green-500 text-6xl mb-4">✓</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Booking Confirmed!</h2>
          <p className="text-gray-600 mb-4">Your booking has been successfully submitted.</p>
          <p className="text-gray-600">A confirmation email has been sent to {formData.email}</p>
          <div className="mt-6">
            <button
              onClick={() => router.push("/")}
              className="px-6 py-3 bg-[#008489] text-white rounded-lg hover:bg-[#006a6d] transition"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 shadow-md rounded-lg">
      <h2 className="text-xl font-semibold mb-6">Contact Details</h2>
      
      {/* Error message */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
          <p className="text-red-600">{error}</p>
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        {/* Contact Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 mb-1">First Name *</label>
            <input 
              type="text" 
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              className={`border p-2 w-full rounded ${validationErrors.firstName ? 'border-red-500' : 'border-gray-300'}`}
              required
            />
            {validationErrors.firstName && (
              <p className="text-red-500 text-sm mt-1">{validationErrors.firstName}</p>
            )}
          </div>
          <div>
            <label className="block text-gray-700 mb-1">Last Name *</label>
            <input 
              type="text" 
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              className={`border p-2 w-full rounded ${validationErrors.lastName ? 'border-red-500' : 'border-gray-300'}`}
              required
            />
            {validationErrors.lastName && (
              <p className="text-red-500 text-sm mt-1">{validationErrors.lastName}</p>
            )}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-gray-700 mb-1">Email *</label>
            <input 
              type="email" 
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`border p-2 w-full rounded ${validationErrors.email ? 'border-red-500' : 'border-gray-300'}`}
              required
            />
            {validationErrors.email && (
              <p className="text-red-500 text-sm mt-1">{validationErrors.email}</p>
            )}
          </div>
          <div>
            <label className="block text-gray-700 mb-1">Phone Number *</label>
            <input 
              type="tel" 
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              className={`border p-2 w-full rounded ${validationErrors.phoneNumber ? 'border-red-500' : 'border-gray-300'}`}
              required
            />
            {validationErrors.phoneNumber && (
              <p className="text-red-500 text-sm mt-1">{validationErrors.phoneNumber}</p>
            )}
          </div>
        </div>

        {/* Payment Information */}
        <h2 className="text-xl font-semibold mt-6 mb-4">Payment Details</h2>
        <div className="mb-4">
          <label className="block text-gray-700 mb-1">Card Number *</label>
          <input 
            type="text" 
            name="cardNumber"
            value={formData.cardNumber}
            onChange={handleChange}
            placeholder="1234 5678 9012 3456"
            className={`border p-2 w-full rounded ${validationErrors.cardNumber ? 'border-red-500' : 'border-gray-300'}`}
            required
          />
          {validationErrors.cardNumber && (
            <p className="text-red-500 text-sm mt-1">{validationErrors.cardNumber}</p>
          )}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-gray-700 mb-1">Expiration Date *</label>
            <input 
              type="text" 
              name="expirationDate"
              value={formData.expirationDate}
              onChange={handleChange}
              placeholder="MM/YY"
              className={`border p-2 w-full rounded ${validationErrors.expirationDate ? 'border-red-500' : 'border-gray-300'}`}
              required
            />
            {validationErrors.expirationDate && (
              <p className="text-red-500 text-sm mt-1">{validationErrors.expirationDate}</p>
            )}
          </div>
          <div>
            <label className="block text-gray-700 mb-1">CVV *</label>
            <input 
              type="text" 
              name="cvv"
              value={formData.cvv}
              onChange={handleChange}
              placeholder="123"
              className={`border p-2 w-full rounded ${validationErrors.cvv ? 'border-red-500' : 'border-gray-300'}`}
              required
            />
            {validationErrors.cvv && (
              <p className="text-red-500 text-sm mt-1">{validationErrors.cvv}</p>
            )}
          </div>
        </div>

        {/* Billing Address */}
        <h2 className="text-xl font-semibold mt-6 mb-4">Billing Address</h2>
        <div className="mt-4">
          <label className="block text-gray-700 mb-1">Street Address *</label>
          <input 
            type="text" 
            name="billingAddress"
            value={formData.billingAddress}
            onChange={handleChange}
            className={`border p-2 w-full rounded ${validationErrors.billingAddress ? 'border-red-500' : 'border-gray-300'}`}
            required
          />
          {validationErrors.billingAddress && (
            <p className="text-red-500 text-sm mt-1">{validationErrors.billingAddress}</p>
          )}
        </div>

        {/* Submit Button */}
        <button 
          type="submit" 
          disabled={loading}
          className={`mt-6 py-3 px-4 rounded-md w-full font-semibold transition ${
            loading 
              ? 'bg-gray-400 cursor-not-allowed' 
              : 'bg-green-500 hover:bg-green-600 text-white'
          }`}
        >
          {loading ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </span>
          ) : 'Confirm & Pay'}
        </button>
        
        {/* Security Note */}
        <div className="mt-4 text-center">
          <p className="text-gray-500 text-sm">
            <span className="text-green-500 mr-1">✓</span>
            Your payment is secure and encrypted
          </p>
        </div>
      </form>
    </div>
  );
};

export default BookingForm;