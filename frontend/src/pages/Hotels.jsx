import React, { useEffect, useState } from "react";
import api from "../services/api";
import { Button, Col, Card, Row } from "react-bootstrap";
import "./hotel.css";
import { useNavigate } from "react-router-dom";

function Hotels() {
  const [hotels, setHotels] = useState([]);
  const navigate = useNavigate();

  const fetchHotels = async () => {
    await api
      .get("/hotels")
      .then((res) => setHotels(res.data))
      .catch((err) => console.log(err));
  };
  useEffect(() => {
    fetchHotels();
  }, []);

  //SHOW REVIEWS
  const [selectedHotel, setSelectedHotel] = useState(null); // store hotel details
  const [showReview, setShowReview] = useState(false);
  async function viewReviews(hotel) {
    try {
      const res = await api.get(`/hotels/${hotel.id}`);
      setSelectedHotel(res.data); // store whole hotel object
      setShowReview(true);
    } catch (err) {
      console.log("Error in view-review", err);
    }
  }
  if (showReview) {
    // console.log(showReview);
    return (
      <div className="container w-50 my-4 p-3 border rounded shadow">
        <h3>Reviews : {selectedHotel.hotelName}</h3>
        {selectedHotel.reviews && selectedHotel.reviews.length > 0 ? (
          selectedHotel.reviews.map((rev, i) => (
            <p key={i} className="text-muted review-box">
              ⭐ {rev}
            </p>
          ))
        ) : (
          <p>No reviews available.</p>
        )}
        <Button 
        variant="secondary" 
        className="mt-3"
        onClick={() => setShowReview(false)}
      >
        ← Back to Hotels
      </Button>
      </div>
    );
  }

  return (
    <div className="hotels-page bg-image">
      <div className="hotels-container w-50 mt-5">
        {hotels.map((hotel) => (
          <Card key={hotel.id} className="hotel-card mb-4">
            <Row className="g-0">
              {/* Left side: Hotel details */}
              <Col md={8} className="hotel-details p-3">
                <h4>{hotel.hotelName}</h4>
                <p>{hotel.description}</p>
                <p>{hotel.city}</p>
                <p>{hotel.address}</p>
                <p>{hotel.phoneNumber}</p>
                <p className="hotel-deals">{hotel.amenities}</p>
              </Col>

              {/* Right side: Buttons */}
              <Col
                md={4}
                className="hotel-buttons d-flex flex-column justify-content-center align-items-center p-3"
              >
                <Button className="mb-2 w-100 " onClick={()=>navigate(`/bookRoom/${hotel.id}`)}>Book A Room</Button>
                <Button
                  className="mb-2 w-100 "
                  onClick={() => viewReviews(hotel)}
                >
                  View Reviews
                </Button>
                <Button className="w-100" onClick={()=>navigate(`/addReview/${hotel.id}`)}>Add Reviews</Button>
              </Col>
            </Row>
          </Card>
        ))}
       
      </div>
    </div>
  );
}

export default Hotels;
