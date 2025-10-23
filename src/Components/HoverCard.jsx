import { useState } from "react";
import { Card } from "react-bootstrap";
import "./HoverCard.css";

export function HoverCard({ 
  image, 
  title, 
  category, 
  price, 
  description, 
  type = "product",
  className = ""
}) {
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <Card 
      className={`hover-card ${type}-card ${className} ${isHovered ? 'hovered' : ''}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="hover-card-image-container">
        <Card.Img 
          variant="top" 
          src={`/public/${image}`} 
          className="hover-card-image"
          alt={title}
        />
        <div className={`hover-card-overlay ${isHovered ? 'visible' : ''}`}>
          <div className={`hover-card-content ${isHovered ? 'visible' : ''}`}>
            <h5 className="hover-card-title">{title}</h5>
            <p className="hover-card-category">{category}</p>
            {description && (
              <p className="hover-card-description">{description}</p>
            )}
            {price && (
              <p className="hover-card-price">{price}</p>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}