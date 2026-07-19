import React, { useState } from "react";
import Reveal from "./data";
import "../style/booking.css";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import GroupsIcon from "@mui/icons-material/Groups";
import NotesIcon from "@mui/icons-material/Notes";
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { submitBooking } from "./booking";

function Reservation() {
  const initialState = {
    name: "",
    phone: "",
    email: "",
    date: "",
    time: "",
    guests: "1",
    notes: "",
  };

  const [formData, setFormData] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    const result = await submitBooking(formData);

    setLoading(false);

    if (result.success) {
      setSubmitted(true);
      setFormData(initialState);
    } else {
      alert(result.message);
    }
  };

  if (submitted) {
    return (
      <section className="booking-page">
        <Reveal>
          <div className="booking-success">
            <CheckCircleIcon className="success-icon" />

            <h2>Booking Request Received</h2>

            <p>
              Thank you for choosing
              <strong> DéjàBreww.</strong>
              <br />
              We've received your workspace booking request.
              <br />
              Our team will contact you shortly to confirm your reservation.
            </p>

            <button
              className="btn-primary"
              onClick={() => setSubmitted(false)}
            >
              Book Another Slot
            </button>
          </div>
        </Reveal>
      </section>
    );
  }

  return (
    <section id="reservation"className="booking-page">
      <Reveal>
        <div className="booking-header">

          <div className="eyebrow">
            Make a Reservation
          </div>

          <h1 className="section-title display">
            Reserve Your Workspace
          </h1>

          <p className="section-text">
            Book your preferred workspace in just a few clicks. <br />
            Whether you're working remotely, studying, or meeting clients, we'll have a comfortable spot waiting for you.
          </p>

        </div>
      </Reveal>

      <Reveal delay={0.12}>
        <form className="booking-form" onSubmit={handleSubmit}>

          {/* Name */}
          <div className="form-group">
            <label>
              <PersonIcon /> Full Name
            </label>

            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          {/* Phone */}
          <div className="form-group">
            <label>
              <PhoneIcon /> Phone Number
            </label>

            <input
              type="tel"
              name="phone"
              placeholder="+91 XXXXX XXXXX"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          {/* Email */}
          <div className="form-group">
            <label>
              <EmailIcon /> Email Address
            </label>

            <input
              type="email"
              name="email"
              placeholder="example@email.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          {/* Date */}
          <div className="form-group">
            <label>
              <CalendarMonthIcon /> Booking Date
            </label>

            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>

          {/* Time */}
          <div className="form-group">
            <label>
              <AccessTimeIcon /> Preferred Time
            </label>

            <select
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
            >
              <option value="">Select Time</option>
              <option>10:00 AM</option>
              <option>11:00 AM</option>
              <option>12:00 PM</option>
              <option>1:00 PM</option>
              <option>2:00 PM</option>
              <option>3:00 PM</option>
              <option>4:00 PM</option>
              <option>5:00 PM</option>
            </select>
          </div>

          {/* Guests */}
          <div className="form-group">
            <label>
              <GroupsIcon /> Number of Guests
            </label>

            <select
              name="guests"
              value={formData.guests}
              onChange={handleChange}
            >
              <option>1</option>
              <option>2</option>
              <option>3</option>
              <option>4</option>
              <option>5+</option>
            </select>
          </div>

          {/* Notes */}
          <div className="form-group full-width">
            <label>
              <NotesIcon /> Special Requests
            </label>

            <textarea
              rows="5"
              name="notes"
              placeholder="Any special requests..."
              value={formData.notes}
              onChange={handleChange}
            />
          </div>

          <div className="full-width submit-wrapper">
            <button
              type="submit"
              className="btn-primary"
              disabled={loading}
            >
              {loading
                ? "Submitting..."
                : "Book Your Workspace"}
            </button>
          </div>

        </form>
      </Reveal>
    </section>
  );
}

export default Reservation;