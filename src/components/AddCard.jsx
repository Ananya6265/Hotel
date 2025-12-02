import React, { useState } from "react";
import { addRoomAPI } from "../services/allAPI";
import { toast } from "react-toastify";

function AddCard() {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ image: "", name: "", rate: "" });
  const [loading, setLoading] = useState(false);

  const handleAddCard = async () => {
    if (!form.image || !form.name || !form.rate) {
      return toast.warning("Please fill all fields");
    }

    setLoading(true);
    try {
      await addRoomAPI(form);

      setForm({ image: "", name: "", rate: "" });
      setShowModal(false);
      toast.success("Room added successfully");
    } catch (err) {
      toast.error("Failed to add room");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">

      {/* ADMIN — ADD ROOM BUTTON */}
      <div className="text-center mb-4">
        <button
          className="btn btn-primary px-4 py-2"
          style={{ fontSize: "18px", borderRadius: "10px" }}
          onClick={() => {
            setForm({ image: "", name: "", rate: "" });
            setShowModal(true);
          }}
        >
          + Add Room
        </button>
      </div>

      {/* MODAL */}
      {showModal && (
        <>
          <div
            className="modal-backdrop fade show"
            style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          ></div>

          <div className="modal d-block" tabIndex="-1" role="dialog" style={{ top: "20%" }}>
            <div className="modal-dialog">
              <div className="modal-content" style={{ borderRadius: "15px" }}>
                <div className="modal-header">
                  <h5 className="modal-title fw-bold">Add Room</h5>
                  <button className="btn-close" onClick={() => setShowModal(false)}></button>
                </div>

                <div className="modal-body">
                  <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Image URL"
                    value={form.image}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
                  />

                  <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Room Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />

                  <input
                    type="number"
                    className="form-control mb-3"
                    placeholder="Room Rate"
                    value={form.rate}
                    onChange={(e) => setForm({ ...form, rate: e.target.value })}
                  />
                </div>

                <div className="modal-footer">
                  <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                    Cancel
                  </button>

                  <button className="btn btn-primary" onClick={handleAddCard} disabled={loading}>
                    {loading ? "Adding..." : "Add Room"}
                  </button>
                </div>

              </div>
            </div>
          </div>
        </>
      )}

    </div>
  );
}

export default AddCard;
