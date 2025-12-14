// import node module libraries
import { useState } from "react";
import {
  Col,
  Row,
  Card,
  Modal,
  Button,
  Nav,
  Tab,
  Container,
} from "react-bootstrap";

// import widget/custom components
import { HighlightCode } from "widgets";

// import react code data file
import {

  VerticallyCenteredCode,
} from "data/code/ModalsCode";

const Modals = () => {
  

  interface MyVerticallyCenteredModalProps {
    show: boolean;
    onHide: () => void;
  }

  const MyVerticallyCenteredModal: React.FC<MyVerticallyCenteredModalProps> = (
    props
  ) => {
    return (
      <Modal
        {...props}
        aria-labelledby="contained-modal-title-vcenter"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title id="contained-modal-title-vcenter">
            Modal title
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Cras mattis consectetur purus sit amet fermentum. Cras justo odio,
          dapibus ac facilisis in, egestas eget quam. Morbi leo risus, porta ac
          consectetur ac, vestibulum at eros.
        </Modal.Body>
        <Modal.Footer>
          <Button onClick={props.onHide}>Close</Button>
        </Modal.Footer>
      </Modal>
    );
  };
  const [modalShow, setModalShow] = useState(false);

  return (
    <Container fluid className="p-6">
      <Row>
        <Col lg={12} md={12} sm={12}>
          <div className="border-bottom pb-4 mb-4 d-md-flex align-items-center justify-content-between">
            <div className="mb-3 mb-md-0">
              <h1 className="mb-1 h2 fw-bold">Modal</h1>
              <p className="mb-0 ">
                Add dialogs to your site for lightboxes, user notifications, or
                completely custom content.
              </p>
            </div>
          </div>
        </Col>
      </Row>

    

      <hr className="mb-5 mt-7" />

      {/* vertically-centered */}
      <Row>
        <Col xl={12} lg={12} md={12} sm={12}>
          <div id="vertically-centered" className="mb-4">
            <h3>Vertically centered</h3>
            <p>
              You can vertically center a modal by passing the{" "}
              <code>&#34;centered&#34;</code> prop.
            </p>
          </div>
          <Tab.Container id="tab-container-5" defaultActiveKey="design">
            <Card>
              <Card.Header className="border-bottom-0 p-0">
                <Nav className="nav-lb-tab">
                  <Nav.Item>
                    <Nav.Link eventKey="design" className="mb-sm-3 mb-md-0">
                      Design
                    </Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="react" className="mb-sm-3 mb-md-0">
                      Code
                    </Nav.Link>
                  </Nav.Item>
                </Nav>
              </Card.Header>
              <Card.Body className="p-0">
                <Tab.Content>
                  <Tab.Pane eventKey="design" className="pb-4 p-4">
                    {/* code started */}
                    <Button
                      variant="primary"
                      onClick={() => setModalShow(true)}
                    >
                      Launch demo modal
                    </Button>
                    <MyVerticallyCenteredModal
                      show={modalShow}
                      onHide={() => setModalShow(false)}
                    />
                    {/* end of code */}
                  </Tab.Pane>
                  <Tab.Pane eventKey="react" className="pb-4 p-4 react-code">
                    <HighlightCode code={VerticallyCenteredCode} />
                  </Tab.Pane>
                </Tab.Content>
              </Card.Body>
            </Card>
          </Tab.Container>
        </Col>
      </Row>
      
    </Container>
  );
};

export default Modals;
