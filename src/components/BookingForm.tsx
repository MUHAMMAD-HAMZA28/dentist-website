"use client";

import React, { useState } from "react";

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "Consultation & Checkup",
    date: "",
    time: "17:00",
    notes: ""
  });
  
  const [submitted, setSubmitted] = useState(false);

  const services = [
    "Consultation & Checkup",
    "Dental Implants",
    "Teeth Whitening",
    "Root Canal Treatment",
    "Orthodontics (Braces & Aligners)",
    "Cosmetic Dentistry",
    "Scale & Polish (Cleaning)",
    "Tooth Fillings & Extractions"
  ];

  const timeslots = [
    { value: "17:00", label: "05:00 PM" },
    { value: "17:30", label: "05:30 PM" },
    { value: "18:00", label: "06:00 PM" },
    { value: "18:30", label: "06:30 PM" },
    { value: "19:00", label: "07:00 PM" },
    { value: "19:30", label: "07:30 PM" },
    { value: "20:00", label: "08:00 PM" },
    { value: "20:30", label: "08:30 PM" },
    { value: "21:00", label: "09:00 PM" },
    { value: "21:30", label: "09:30 PM" },
    { value: "22:00", label: "10:00 PM" },
    { value: "22:30", label: "10:30 PM" },
    { value: "23:00", label: "11:00 PM" }
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.date) {
      alert("Please fill in all required fields (Name, Phone, and Date).");
      return;
    }
    setSubmitted(true);
  };

  const getWhatsAppLink = () => {
    const timeLabel = timeslots.find(t => t.value === formData.time)?.label || formData.time;
    const message = `Salaam Ahmad Dental Clinic,\n\nI would like to book an appointment with the following details:\n\n👤 Patient Name: ${formData.name}\n📞 Phone: ${formData.phone}\n🩺 Service: ${formData.service}\n📅 Date: ${formData.date}\n⏰ Time: ${timeLabel}\n📝 Notes: ${formData.notes || "None"}\n\nPlease confirm availability. Thank you!`;
    return `https://wa.me/923334121500?text=${encodeURIComponent(message)}`;
  };

  if (submitted) {
    return (
      <div className="form-container success-box">
        <div className="success-icon">✓</div>
        <h3>Request Received!</h3>
        <p>Your details have been saved. To confirm your appointment instantly, click the button below to send your details via WhatsApp directly to our doctor.</p>
        
        <a 
          href={getWhatsAppLink()} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn btn-primary"
          style={{ 
            backgroundColor: "#25d366", 
            boxShadow: "0 4px 14px rgba(37, 211, 102, 0.3)",
            display: "inline-flex",
            width: "100%",
            justifyContent: "center"
          }}
        >
          <svg 
            viewBox="0 0 24 24" 
            width="20" 
            height="20" 
            fill="currentColor"
            style={{ marginRight: "8px" }}
          >
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.863-9.73.001-2.595-1.006-5.038-2.834-6.87C16.673 2.151 14.24 1.14 11.72 1.14c-5.434 0-9.858 4.37-9.861 9.729-.001 1.738.46 3.43 1.332 4.937l-.997 3.635 3.863-.997zm11.393-7.79c-.274-.136-1.62-.8-1.872-.892-.254-.094-.44-.14-.624.136-.184.276-.713.893-.874 1.077-.162.184-.323.207-.597.071-.274-.136-1.157-.427-2.202-1.359-.815-.728-1.365-1.628-1.525-1.902-.162-.274-.017-.421.12-.557.123-.122.274-.32.411-.48.137-.16.183-.273.274-.456.09-.183.046-.343-.023-.48-.069-.136-.624-1.503-.855-2.058-.225-.541-.453-.467-.624-.476-.162-.007-.347-.009-.533-.009-.185 0-.488.07-.743.346-.256.275-.978.956-.978 2.332 0 1.375 1.002 2.702 1.142 2.89.14.187 1.973 3.012 4.777 4.22.667.288 1.189.46 1.597.59.67.213 1.28.183 1.761.11.536-.08 1.62-.663 1.848-1.27.227-.607.227-1.127.159-1.237-.07-.11-.256-.178-.53-.314z"/>
          </svg>
          Send to WhatsApp
        </a>

        <button 
          onClick={() => setSubmitted(false)} 
          className="btn btn-secondary"
          style={{ marginTop: "12px", width: "100%" }}
        >
          Book Another Appointment
        </button>
      </div>
    );
  }

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="name">Full Name *</label>
          <input 
            type="text" 
            id="name" 
            name="name" 
            required 
            placeholder="Dr. John Doe"
            className="form-input" 
            value={formData.name}
            onChange={handleChange}
          />
        </div>
        
        <div className="form-group">
          <label className="form-label" htmlFor="phone">Phone Number *</label>
          <input 
            type="tel" 
            id="phone" 
            name="phone" 
            required 
            placeholder="0333 XXXXXXX"
            className="form-input" 
            value={formData.phone}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="service">Select Service</label>
          <select 
            id="service" 
            name="service" 
            className="form-select"
            value={formData.service}
            onChange={handleChange}
          >
            {services.map((svc) => (
              <option key={svc} value={svc}>{svc}</option>
            ))}
          </select>
        </div>

        <div className="form-group" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          <div>
            <label className="form-label" htmlFor="date">Preferred Date *</label>
            <input 
              type="date" 
              id="date" 
              name="date" 
              required 
              className="form-input" 
              value={formData.date}
              onChange={handleChange}
              min={new Date().toISOString().split("T")[0]}
            />
          </div>
          <div>
            <label className="form-label" htmlFor="time">Preferred Time</label>
            <select 
              id="time" 
              name="time" 
              className="form-select"
              value={formData.time}
              onChange={handleChange}
            >
              {timeslots.map((slot) => (
                <option key={slot.value} value={slot.value}>{slot.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="notes">Notes / Special Requests</label>
          <textarea 
            id="notes" 
            name="notes" 
            rows={3} 
            placeholder="Any specific symptoms or requirements..."
            className="form-textarea"
            value={formData.notes}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="btn btn-primary submit-btn">
          Request Appointment
        </button>
      </form>
    </div>
  );
}
