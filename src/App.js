import React, { useState } from 'react';
import './App.css';
import helloKitty from './excited.png'; // Use your Hello Kitty image
import cupcake from './cupcake.png';   // Add a cute cupcake image to src
import donut from './donut.png';       // Add a cute donut image to src
import boba from './boba.png';         // Add a cute boba image to src
import excited from './excited.png'; // Add an excited image to src

const treats = [
  { emoji: "🧁", label: "Cupcake", img: cupcake },
  { emoji: "🍩", label: "Donut", img: donut },
  { emoji: "🧋", label: "Boba", img: boba }
];

const gifts = [
  { emoji: "🌸", label: "Flower" },
  { emoji: "🧸", label: "Teddy" },
  { emoji: "💌", label: "Love Letter" },
  { emoji: "🍬", label: "Candy" },
  { emoji: "🎀", label: "Bow" }
];

function Sparkles() {
  // SVG sparkles for extra cuteness
  return (
    <svg className="sparkles" width="80" height="80" viewBox="0 0 80 80">
      <g>
        <circle cx="20" cy="20" r="2" fill="#ffe0f7">
          <animate attributeName="r" values="2;4;2" dur="2s" repeatCount="indefinite"/>
        </circle>
        <circle cx="60" cy="25" r="1.5" fill="#ffb6b9">
          <animate attributeName="r" values="1.5;3;1.5" dur="1.5s" repeatCount="indefinite"/>
        </circle>
        <circle cx="40" cy="60" r="2.5" fill="#fffde1">
          <animate attributeName="r" values="2.5;5;2.5" dur="2.5s" repeatCount="indefinite"/>
        </circle>
      </g>
    </svg>
  );
}

function App() {
  const [offer, setOffer] = useState(null);
  const [treatIndex, setTreatIndex] = useState(0);
  const [gift, setGift] = useState(null);
  const [showThanks, setShowThanks] = useState(false);

  const handleAnswer = (e, answer) => {
    e.preventDefault();
    setOffer(answer);
  };

  const handleTreatChange = () => {
    setTreatIndex((prev) => (prev + 1) % treats.length);
  };

  const handleGift = () => {
    const randomGift = gifts[Math.floor(Math.random() * gifts.length)];
    setGift(randomGift);
    setShowThanks(true);
    setTimeout(() => setShowThanks(false), 7000);
  };

  return (
    <div className="cafe">
      <div className='Navbar'>
        <h1>Happy Birthdayyy</h1>
      </div>
      {offer === false ? (
        <div className='sad-message'>
          <h2>Shivi is now sad 😢</h2>
        </div>
      ) : offer === true ? (
        <div className='date-started'>
          <h2>The date has started!</h2>
          <p>Enjoy your time with Shivi!</p>
          <div className="table-scene">
            <Sparkles />
            <table className="cafe-table">
              <tbody>
                <tr>
                  <td colSpan="3" style={{ textAlign: 'center', background: 'none', border: 'none', boxShadow: 'none' }}>
                    <img
                      src={helloKitty}
                      alt="Hello Kitty"
                      className="teddy"
                      style={{ width: '140px', height: '140px', objectFit: 'contain', borderRadius: '50%', background: '#fffde1', boxShadow: '0 4px 16px #ffd6e0aa' }}
                    />
                  </td>
                </tr>
                <tr>
                  <td colSpan="3" style={{ textAlign: 'center', background: 'none', border: 'none', boxShadow: 'none' }}>
                    <img
                      src={treats[treatIndex].img}
                      alt={treats[treatIndex].label}
                      className="treat"
                      style={{ width: '60px', height: '60px', margin: '0 10px', verticalAlign: 'middle' }}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
            <button className="treat-btn" onClick={handleTreatChange}>
              Change Treat 🍬
            </button>
            <p>Shivi is happy to see you!</p>
            <div className="gift-section">
              <button className="gift-btn" onClick={handleGift}>
                Give Shivi a Gift 🎁
              </button>
              {gift && (
                <div className="gift-emoji" aria-label={gift.label}>
                  {gift.emoji}
                </div>
              )}
              {showThanks && (
                <div className="thanks-msg">Shivi says thank you! It is exactly what i wanted!! 💖</div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <form className='form'>
          <div className='offer'>
            <p>Shivi has asked you on a DATE... Do you accept?</p>
            <button
              type='button'
              className='accepted'
              onClick={(e) => handleAnswer(e, true)}
            >
              YES
            </button>
            <button
              type='button'
              className='rejected'
              onClick={(e) => handleAnswer(e, false)}
            >
              NO
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default App;