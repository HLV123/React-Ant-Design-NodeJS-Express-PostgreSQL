import React from 'react';
import { Rate, Tag } from 'antd';
import { images } from '../../assets/images';

// Map stylist ID to image
const stylistImages = {
  1: images.stylists.tung,
  2: images.stylists.anh,
  3: images.stylists.long,
  4: images.stylists.ha,
};

const availabilityColors = {
  high: 'green',
  medium: 'orange',
  low: 'red',
};

const availabilityText = {
  high: 'Còn nhiều lịch',
  medium: 'Còn ít lịch',
  low: 'Gần hết lịch',
};

const StylistCard = ({ stylist, selected, onClick }) => {
  const imageUrl = stylistImages[stylist.id] || images.stylists.tung;

  return (
    <div 
      className={`stylist-card ${selected ? 'selected' : ''}`}
      onClick={() => onClick(stylist)}
    >
      {stylist.availability && (
        <Tag 
          className="stylist-badge"
          color={availabilityColors[stylist.availability]}
        >
          {availabilityText[stylist.availability]}
        </Tag>
      )}

      <div className="stylist-avatar">
        <img src={imageUrl} alt={stylist.name} />
      </div>

      <h3 className="stylist-name">{stylist.name}</h3>
      <p className="stylist-level">{stylist.level}</p>

      <Rate 
        disabled 
        defaultValue={stylist.rating} 
        allowHalf 
        style={{ fontSize: 16 }}
      />
      <span style={{ marginLeft: 8, color: '#8a63d2', fontWeight: 600 }}>
        {stylist.rating}
      </span>

      <div className="stylist-info">
        <span>
          <i className="fas fa-briefcase" style={{ marginRight: 5 }}></i>
          {stylist.experience}
        </span>
        <span>
          <i className="fas fa-star" style={{ marginRight: 5 }}></i>
          {stylist.specialties?.slice(0, 2).join(', ')}
        </span>
      </div>
    </div>
  );
};

export default StylistCard;
