import React, { useState } from 'react'
import './book.css'
import Footer from '../footer/Footer'

const Book = () => {
  const [formData, setFormData] = useState({
    fullname: '',
    phone: '',
    destination: '',
    people: '',
    arrivals: '',
    leaving: '',
    email: '',
    address: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    const { fullname, phone, destination, people, arrivals, leaving, email, address } = formData;
    if (!fullname || !phone || !destination || !people || !arrivals || !leaving || !email || !address) {
      alert("⚠️ Please fill all fields before booking!");
      return;
    }
    alert("✅ Your trip has been booked successfully!");
  };

  return (
   <>
    
      <div className='heading'>
        <h1>BOOK YOUR TRIP!</h1>
      </div>

      <div className='input'>
        <div className='inp'>
          <label>Full Name:</label><br />
          <input type="text" name="fullname" value={formData.fullname} onChange={handleChange} /><br />

          <label>Phone:</label><br />
          <input type="number" name="phone" value={formData.phone} onChange={handleChange} /><br />

          <label>Where To:</label><br />
          <select name="destination" value={formData.destination} onChange={handleChange}><br />
            <option value="">-- Select Destination --</option><br />
            <option value="Goa">Goa</option>
            <option value="Manali">Manali</option>
            <option value="Kerala">Kerala</option>
            <option value="Jaipur">Jaipur</option>
            <option value="Shimla">Shimla</option>
            <option value="Ooty">Ooty</option>
            <option value="Agra">Agra</option>
            <option value="Ladakh">Ladakh</option>
            <option value="Andaman">Andaman</option>
            <option value="Darjeeling">Darjeeling</option>
          </select>
<br />
          <label>How Many:</label><br />
          <input type="number" name="people" value={formData.people} onChange={handleChange} /><br />
    

        <div className='inp2'>
          <label>Arrivals:</label><br />
          <input type="date" name="arrivals" value={formData.arrivals} onChange={handleChange} /><br />

          <label>Leaving:</label><br />
          <input type="date" name="leaving" value={formData.leaving} onChange={handleChange} /><br />

          <label>Email:</label><br />
          <input type="email" name="email" value={formData.email} onChange={handleChange} /><br />

          <label>Address:</label><br />
          <input type="text" name="address" value={formData.address} onChange={handleChange} /><br />
        </div>
      </div>

      <button className='btn' onClick={handleSubmit}>Book Now</button>
     
     
    </div>
     <Footer />
    </>
  )
}

export default Book
