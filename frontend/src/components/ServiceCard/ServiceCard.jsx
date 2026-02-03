import React from 'react';
import { images } from '../../assets/images';

// Map service ID to image
const serviceImages = {
  1: images.services.cut,
  2: images.services.perm,
  3: images.services.color,
  4: images.services.spa,
  5: images.services.treatment,
  6: images.services.vip,
};

// Format price to VND
const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN').format(price) + 'đ';
};

// Format duration
const formatDuration = (minutes) => {
  if (minutes < 60) return `${minutes} phút`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins ? `${hours} giờ ${mins} phút` : `${hours} giờ`;
};

const ServiceCard = ({ service, selected, onClick }) => {
  const imageUrl = serviceImages[service.id] || images.services.vip;

  return (
    <div 
      className={`service-card ${selected ? 'selected' : ''}`}
      onClick={() => onClick(service)}
    >
      <div className="service-image">
        <img src={imageUrl} alt={service.name} />
        {service.badge && (
          <span className="service-badge">{service.badge}</span>
        )}
      </div>
      
      <div className="service-content">
        <h3 className="service-title">
          <span>{service.icon}</span>
          {service.name}
        </h3>
        <p className="service-description">{service.description}</p>
        <div className="service-meta">
          <span className="service-price">{formatPrice(service.price)}</span>
          <span className="service-duration">
            <i className="fas fa-clock" style={{ marginRight: 5 }}></i>
            {formatDuration(service.duration)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
