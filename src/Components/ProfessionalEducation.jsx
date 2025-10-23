import { Container, Row, Col, Card, Nav, Tab, Button } from "react-bootstrap"
import { BookOpen, Users, FileText, Microscope } from 'lucide-react'


export function ProfessionalEducation({ scrollToSection }) {
  const handleEnrollClick = () => {
    scrollToSection("contact-us")
  }

  return (
    <div className="py-5">
      <Container>
        <div className="text-center mb-4 animate-fade-in">
          <h2 className="display-5 fw-bold text-blue-900 mb-3">Professional Education</h2>
          <p className="fs-5 text-secondary">Advancing dental education and professional development</p>
        </div>

        <Tab.Container defaultActiveKey="courses">
          <Nav variant="pills" className="mb-4 justify-content-center flex-wrap">
            <Nav.Item>
              <Nav.Link eventKey="courses">Courses</Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link eventKey="help-docs">Help Documents</Nav.Link>
            </Nav.Item>
        
           
          </Nav>

          <Tab.Content>
            <Tab.Pane eventKey="courses">
              <Row xs={1} md={2} lg={3} className="g-5">
                {[
                  { title: "Advanced Periodontics", duration: "40 hours", level: "Advanced" },
                  { title: "Pediatric Dentistry", duration: "30 hours", level: "Intermediate" },
                  { title: "Oral Surgery Techniques", duration: "50 hours", level: "Advanced" },
                  { title: "Dental Radiology", duration: "25 hours", level: "Beginner" },
                  { title: "Endodontic Procedures", duration: "35 hours", level: "Intermediate" },
                  { title: "Cosmetic Dentistry", duration: "45 hours", level: "Advanced" },
                ].map((course, index) => (
                  <Col key={index}>
                    <Card className="h-100 shadow-sm hover-shadow">
                      <Card.Header className="bg-white border-0">
                        <div className="d-flex align-items-center">
                          <BookOpen className="text-primary me-2" size={20} />
                          <Card.Title className="mb-0 fs-5">{course.title}</Card.Title>
                        </div>
                        <Card.Text className="text-muted small mt-1">
                          Duration: {course.duration} | Level: {course.level}
                        </Card.Text>
                      </Card.Header>
                      <Card.Body>
                        <Button variant="primary" className="w-100" onClick={handleEnrollClick}>
                          Enroll Now
                        </Button>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </Tab.Pane>

            <Tab.Pane eventKey="help-docs">
              <Row xs={1} md={2} className="g-5">
                {[
                  {name: "Clinical Guidelines and Protocols", href: "/clinic.pdf"}, 
                  {name: "Equipment Operation Manuals", href: "/Instrumentation_and_Dental_Equipment.pdf"},
                  {name: "Safety and Infection Control", href: "/Infectioncontrol.pdf"},
                  {name: "Patient Management Procedures", href: "/PatientManagement.pdf"},
                  {name: "Emergency Response Protocols", href: "/Emergency.pdf"},
                  {name: "Quality Assurance Standards", href: "/Qualityassurance.pdf"},
                ].map((doc, index) => (
                  <Col key={index}>
                    <Card className="h-100 shadow-sm hover-shadow">
                      <Card.Header className="bg-white border-0">
                        <div className="d-flex align-items-center">
                          <FileText className="text-success me-2" size={20} />
                          <Card.Title className="mb-0 fs-5">{doc.name}</Card.Title>
                        </div>
                      </Card.Header>
                      <Card.Body>
                        <a href={doc.href} download>  <Button variant="outline-primary">Download PDF</Button></a>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </Tab.Pane>


          
          </Tab.Content>
        </Tab.Container>
      </Container>
    </div>
  )
}