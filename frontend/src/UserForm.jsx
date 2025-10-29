import React, { useState, useEffect } from 'react';

export default function UserForm({ initialUser = {}, onSubmit }) {
  // Initialize form data with default values
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dob: '',
    address1: '',
    address2: '',
    city: '',
    postalCode: '',
    country: '',
    phoneNumber: '',
    email: '',
    notes: ''
  });

  // Update form data when initialUser prop changes (for update mode)
  useEffect(() => {
    if (initialUser && Object.keys(initialUser).length > 0) {
      // Format date for input field (YYYY-MM-DD format)
      const formattedUser = {
        ...initialUser,
        dob: initialUser.dob ? new Date(initialUser.dob).toISOString().split('T')[0] : ''
      };
      setFormData(prev => ({ ...prev, ...formattedUser }));
    }
  }, [initialUser]);

  // Handle input field changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle submit event
  const handleSubmit = (e) => {
    e.preventDefault();
    // Pass formData here
    if (typeof onSubmit === 'function') onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="needs-validation" noValidate>

{/* Personal information UI section */}
      <div className="row mb-3">
        <div className="col-md-6">
          <label className="form-label">
            First Name <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            className="form-control"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            required
            placeholder="Enter first name"
          />
        </div>
        <div className="col-md-6">
          <label className="form-label">
            Last Name <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            className="form-control"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            required
            placeholder="Enter last name"
          />
        </div>
      </div>

      <div className="row mb-3">
        <div className="col-md-6">
          <label className="form-label">
            Date of Birth <span className="text-danger">*</span>
          </label>
          <input
            type="date"
            className="form-control"
            name="dob"
            value={formData.dob}
            onChange={handleChange}
            required
            max={new Date().toISOString().split('T')[0]}
          />
        </div>
        <div className="col-md-6">
          <label className="form-label">
            Email <span className="text-danger">*</span>
          </label>
          <input
            type="email"
            className="form-control"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="Enter email address"
          />
        </div>
      </div>

      <div className="row mb-3">
        <div className="col-md-6">
          <label className="form-label">
            Phone Number <span className="text-danger">*</span>
          </label>
          <input
            type="tel"
            className="form-control"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            required
            placeholder="Enter phone number"
          />
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label">
          Address 1 <span className="text-danger">*</span>
        </label>
        <input
          type="text"
          className="form-control"
          name="address1"
          value={formData.address1}
          onChange={handleChange}
          required
          placeholder="Enter primary address"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Address 2</label>
        <input
          type="text"
          className="form-control"
          name="address2"
          value={formData.address2}
          onChange={handleChange}
          placeholder="Enter secondary address (optional)"
        />
      </div>

      <div className="row mb-3">
        <div className="col-md-4">
          <label className="form-label">
            City <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            className="form-control"
            name="city"
            value={formData.city}
            onChange={handleChange}
            required
            placeholder="Enter city"
          />
        </div>
        <div className="col-md-4">
          <label className="form-label">
            Postal Code <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            className="form-control"
            name="postalCode"
            value={formData.postalCode}
            onChange={handleChange}
            required
            placeholder="Enter postal code"
          />
        </div>
        <div className="col-md-4">
          <label className="form-label">
            Country <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            className="form-control"
            name="country"
            value={formData.country}
            onChange={handleChange}
            required
            placeholder="Enter country"
          />
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label">Notes</label>
        <textarea
          className="form-control"
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          rows="3"
          placeholder="Enter any additional notes (optional)"
        />
      </div>

      {/* Submit Button */}
      <div className="d-grid gap-2 d-md-flex justify-content-md-end">
        <button
          type="submit"
          className="btn btn-primary btn-lg px-4"
        >
          {initialUser && initialUser._id ? 'Update' : 'Create'}
        </button>
      </div>

    </form>
  );
}
