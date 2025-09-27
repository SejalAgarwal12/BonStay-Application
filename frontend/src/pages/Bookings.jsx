import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import './booking.css';
import { Button,  Modal } from "react-bootstrap";
import { useAuth } from '../context/AuthContext';

function Bookings() {
  const [books, setBooks] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);

  const navigate = useNavigate();
  const {authUser} = useAuth();

  const fetchBooking =async () => {
    if (!authUser?.id) return;
    const userId = authUser.id;
    const res = await api.get('/bookings');
    const userBookings = res.data.filter((s) => userId === s.userId);
   // setBooks(userBookings);

    // const hotelId = userBookings.hoteId;
    // const result = await api.get(`/hotels/${hotelId}`);
    // const hotelName = result.data.hotelName;
     
    const hotelName = await Promise.all(
      userBookings.map(async(b) => {
        try {
          const result = await api.get(`/hotels/${b.hotelId}`);
          return{...b , name:result.data.hotelName}
        } catch (error) {
          console.log("error fetching hotelName");
          return{...b , name:"unknown hotel"}
        }
      })
    )
    setBooks(hotelName)
  };

  // to get hotelName from hotelId (WRONG LOGIC)
  // const fetchHotelName = async() => {
  //   const res = await api.get(`/hotels/${hotelId}`);
  //   const hotelName = res.data.hotelName;
  // }
  useEffect(() => {
    fetchBooking();
  },[authUser]);

   const handleCancel = (booking) => {
    setSelectedBooking(booking);
    setShowModal(true);
  };

  // Confirm cancellation
  const confirmCancel = async () => {
    try {
      await api.delete(`/bookings/${selectedBooking.id}`);
      setShowModal(false);
      setSelectedBooking(null);
      fetchBooking(); // refresh list
    } catch (err) {
      console.error("Error cancelling booking:", err);
    }
  };

  return (
    <div className='booking-card-main bg-image'>
      {authUser ? ( 
          <h3 style={{color: "#1c0e01ff"}} className='text-center p-3'><b>Hi {authUser.name}, Happy BonStay</b></h3>
          ): ( <></>)
        }
      <div className='booking-card-content '>
        {books.length===0 ? (
          <p>No booking yet </p>
        ) : (
        books.map((b) => (
            <div key={b.id} className="booking-card mt-3">
              <h5>{b.id}</h5>
              <p>Hotel Name: {b.name}</p>
              <p>Starat Date: {b.startDate}</p>
              <p>End Date: {b.endDate}</p>
              <p>No Of Persons: {b.noOfPersons}</p>
              <p>No Of Rooms: {b.noOfRooms}</p>
              <p>Type of Rooms: {b.typeOfRoom}</p>
              <button onClick={() => navigate(`/reschedule/${b.id}`)} >Reschedule</button>
              <button onClick={() => handleCancel(b)}>Cancel</button>
            </div>
          ))
        )}
         {/* ✅ Cancel Confirmation Modal */}
        <Modal
          show={showModal}
          onHide={() => setShowModal(false)}
          centered
        >
          <Modal.Header closeButton>
            <Modal.Title>Cancel Booking</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            Are you sure you want to cancel your booking for{" "}
            <strong>{selectedBooking?.hotelName}</strong>?
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              No, Keep it
            </Button>
            <Button variant="danger" onClick={confirmCancel}>
              Yes, Cancel
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </div>
  )
}

export default Bookings