import { Container, Row, Col, Card, Tab, Nav, Button } from "react-bootstrap"
import { FileText, Download } from 'lucide-react'

export function Research() {
  return (
    <div className="py-5">
      <Container>
        <div className="text-center mb-4 animate-fade-in">
          <h2 className="display-5 fw-bold text-blue-900 mb-3">Latest Research</h2>
          <p className="fs-5 text-secondary">Cutting-edge developments in dental science and technology</p>
        </div>

        <Tab.Container defaultActiveKey="documents">
          <Nav variant="tabs" className="mb-4 justify-content-center">
            <Nav.Item>
              <Nav.Link eventKey="documents">Research Documents</Nav.Link>
            </Nav.Item>
           
          </Nav>

          <Tab.Content>
            <Tab.Pane eventKey="documents">
              <Row xs={1} md={2} className="g-4">
                {[
                  {
                    title: "AI in Dental Diagnostics: A Comprehensive Review",
                    authors: "Dr. Smith, Dr. Johnson",
                    date: "2024",
                   category: "Technology",
                 href: "/Artificial_Intelligence_in_Dentistry.pdf",                   
    abstract: "Explores how AI is transforming the dental industry"

                  },
                  {
                    title: "Minimally Invasive Periodontal Therapy Outcomes",
                    authors: "Dr. Brown, Dr. Davis",
                    date: "2024",
                   category: "Periodontics",
                 href: "/minimalinvasive.pdf",
                 abstract:"Explores invasive periodontal techniques, comparing results or outcomes."
                  },
                  {
                    title: "Biocompatible Materials in Dental Implants",
                    authors: "Dr. Wilson, Dr. Taylor",
                    date: "2023",
                   category: "Materials Science",
                 href: "/biomaterials.pdf",
                  abstract:"Analysis on biocompatible materials used in dental implants and their interactions with surrounding tissues for long-term success."
                  },
                  {
                    title: "Pediatric Dental Anxiety Management Techniques",
                    authors: "Dr. Anderson, Dr. Martinez",
                    date: "2023",
                   category: "Pediatric Dentistry",
                 href: "/anxiety.pdf",
                  abstract:"Information on how to deal with patient stress and anxiety"
                  },
                  {
                    title: "3D Printing Applications in Oral Surgery",
                    authors: "Dr. Thompson, Dr. Garcia",
                    date: "2024",
                   category: "Oral Surgery",
                 href: "/3D-printing.pdf",
                abstract:"Investigates how 3D printing is being applied in oral surgery"
                  },
                  {
                    title: "Microbiome and Oral Health: Recent Discoveries",
                    authors: "Dr. Lee, Dr. Rodriguez",
                    date: "2024",
                   category: "Microbiology",
                 href: "/Oral.pdf",
                     abstract: "Summarizes recent research on the oral microbiome’s impact on dental and systemic health, with implications for diagnostics and prevention."

                  },
                ].map((paper, index) => (
                  <Col key={index}>
                    <Card className="h-100 shadow-sm hover-shadow">
                      <Card.Header className="bg-white border-0">
                        <div className="d-flex align-items-center">
                          <FileText className="text-primary me-2" size={20} />
                          <Card.Title className="mb-0 fs-5">{paper.title}</Card.Title>
                        </div>
                        <Card.Text className="text-muted small mt-1">
                          {paper.authors} | {paper.date} | {paper.category}
                        </Card.Text>
                      </Card.Header>
                      <Card.Body>
                        <div className="d-flex gap-2">
                          <a href={paper.href} download>

                          <Button size="sm" variant="outline-primary">
                            <Download size={16} className="me-1" />
                            Download PDF
                          </Button>
                          </a>
                          
                    
                        </div>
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