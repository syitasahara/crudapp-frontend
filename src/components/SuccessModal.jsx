import { Modal, Button } from "react-bootstrap";

export default function SuccessModal({ show, onHide, message }) {
  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>Berhasil!</Modal.Title>
      </Modal.Header>
      <Modal.Body className="text-center">
        <h5>{message}</h5>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="success" onClick={onHide}>
          OK
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
