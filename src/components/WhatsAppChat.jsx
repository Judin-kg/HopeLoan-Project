import React from "react";
import "../styles/WhatsAppChat.css";
import { FaWhatsapp } from "react-icons/fa";

const WhatsAppChat = () => {
  const phoneNumber = "918129530721"; // ✅ Replace with your number (country code + number)
  const message = "Hello! I would like to know more about Hope Loan services.";

  const handleClick = () => {
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, "_blank");
  };

  return (
    <div className="whatsapp-chat" onClick={handleClick}>
      <FaWhatsapp className="whatsapp-icon" />
      <div className="chat-tooltip">Chat with us</div>
    </div>
  );
};

export default WhatsAppChat;
