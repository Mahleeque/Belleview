import { useState, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { HoverCard } from "./HoverCard";

export function Gallery() {
  const [galleryImages, setGalleryImages] = useState([]);

  useEffect(() => {
    fetch("/db.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch gallery images");
        return res.json();
      })
      .then((data) => {
        if (data.galleryImages) setGalleryImages(data.galleryImages);
      })
      .catch((error) => {
        console.error("Error loading gallery images:", error);
      });
  }, []);

  return (
    <div className="py-5">
      <Container>
        <div className="text-center mb-4 animate-fade-in">
          <h2 className="display-5 fw-bold text-blue-900 mb-3">Gallery</h2>
          <p className="fs-5 text-secondary">Explore our dental practice and services</p>
        </div>

        <Row xs={1} md={2} lg={3} className="g-4">
          {galleryImages.map((image, index) => (
            <Col key={index}>
              <HoverCard
                type="gallery"
                image={image.src || "placeholder.svg"}
                title={image.alt}
                category={image.category}
              />
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
}