
import React from 'react';
import './Reviews.css';

const reviewsData = [
  {
    id: 1,
    name: "Priya & Rahul",
    initial: "P",
    text: "Moments Studio made our wedding day absolutely magical! The team was so professional and captured every single emotion perfectly. The photos are stunning!",
    rating: 5
  },
  {
    id: 2,
    name: "Nithin Manoj",
    initial: "A",
    text: "The best photography team in Alappuzha! They were very patient and creative with the shots. The candid moments they captured are my favorites. Highly recommended!",
    rating: 5
  },
  {
    id: 3,
    name: "Sreenath and Arathi",
    initial: "S",
    text: "We are in love with our wedding album. Nithin and his team have a great eye for detail. They made us feel so comfortable in front of the camera.",
    rating: 5
  },
  {
    id: 4,
    name: "Adithya",
    initial: "L",
    text: "Professional, punctual, and passionate. The quality of the video highlights was cinematic. Thank you for preserving our memories so beautifully.",
    rating: 5
  },
  {
    id: 5,
    name: "Akhil and Vani",
    initial: "K",
    text: "Amazing experience with Moments Wedding Studio. They delivered the photos on time and the editing was top-notch. 5 stars all the way!",
    rating: 5
  },
  {
    id: 6,
    name: "Vidhya",
    initial: "A",
    text: " Thank you for capturing our Dhwan's cute moments",
    rating: 5
  }
];

const Reviews = () => {
  // Determine if we need to duplicate content to fill the screen for smooth looping
  // For a simple CSS marque, duplicating the list once is usually enough if the list is long enough.
  const marqueeContent = [...reviewsData, ...reviewsData];

  return (
    <section className="reviews-section" id="reviews">
      <h2 className="reviews-title">Love Notes</h2>
      
      <div className="marquee-wrapper">
        <div className="marquee-content">
          {marqueeContent.map((review, index) => (
            <div key={`${review.id}-${index}`} className="review-card">
              <div className="reviewer-profile">
                <div className="reviewer-avatar">{review.initial}</div>
                <div className="reviewer-info">
                  <h4>{review.name}</h4>
                  <div className="stars">
                    {'★'.repeat(review.rating)}
                  </div>
                </div>
              </div>
              <p className="review-text">"{review.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
