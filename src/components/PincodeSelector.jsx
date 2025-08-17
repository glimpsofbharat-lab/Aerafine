import React, { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";

const PincodeSelector = () => {
  const [show, setShow] = useState(false);
  const [pincode, setPincode] = useState("201306"); // default pincode
  const [tempPincode, setTempPincode] = useState(pincode);
  const [error, setError] = useState("");

  const handleClose = () => {
    setShow(false);
    setError(""); // reset error when modal closes
  };
  const handleShow = () => setShow(true);

  const handleUpdate = () => {
    if (/^\d{6}$/.test(tempPincode)) {
      setPincode(tempPincode); // update main pincode
      handleClose();
    } else {
      setError("Pincode must be exactly 6 digits");
    }
  };

  const handleChange = (e) => {
    const value = e.target.value;

    // Allow only numbers and max length 6
    if (/^\d{0,6}$/.test(value)) {
      setTempPincode(value);
      setError(""); // clear error while typing valid input
    }
  };

  return (
    <>
      {/* Pincode Box */}
      <div
        className="pincode-box d-flex align-items-center px-3 py-2 border rounded cursor-pointer"
        onClick={handleShow}
        style={{ backgroundColor: "#fff6fb", border: "1px solid #f8c8dc" }}
      >
        <span style={{ marginRight: "8px" }}>⚡</span>
        <div>
          <div className="fw-bold">Where to Deliver?</div>
          <small className="text-muted">
            Fast Delivery to <strong>{pincode}</strong>
          </small>
        </div>
      </div>

      {/* Modal */}
      <Modal show={show} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Enter Pincode</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Control
            type="text"
            placeholder="Enter your 6-digit pincode"
            value={tempPincode}
            onChange={handleChange}
            maxLength={6} // just in case
          />
          {error && <div className="text-danger mt-2">{error}</div>}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button
            variant="danger"
            style={{ backgroundColor: "#f06292", border: "none" }}
            onClick={handleUpdate}
          >
            Update
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default PincodeSelector;
