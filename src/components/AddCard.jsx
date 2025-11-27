import React, { useState, useEffect } from "react";
import { addRoomAPI, getRoomsAPI, deleteRoomAPI } from "../services/allAPI";
import { toast } from "react-toastify";

function AddCard() {
  const [showModal, setShowModal] = useState(false);
  const [cards, setCards] = useState([]);
  const [form, setForm] = useState({ image: "", name: "", rate: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const rooms = await getRoomsAPI();
      setCards(rooms);
    } catch (err) {
      toast.error("Failed to fetch rooms");
    }
  };

  const handleAddCard = async () => {
    if (!form.image || !form.name || !form.rate) {
      return toast.warning("Please fill all fields");
    }

    setLoading(true);
    try {
      const res = await addRoomAPI(form);

      setCards([...cards, res.room]);

      setForm({ image: "", name: "", rate: "" });
      setShowModal(false);
      toast.success("Room added successfully");
    } catch (err) {
      toast.error("Failed to add room");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this room?")) return;

    try {
      await deleteRoomAPI(id);
      setCards(cards.filter((card) => card._id !== id));
      toast.success("Room deleted successfully");
    } catch (err) {
      toast.error("Failed to delete room");
    }
  };

  return (
    <div className="container mt-5">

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

      <div className="row mt-4">
        {cards.map((card) => (
          <div className="col-md-4 mb-4" key={card._id}>
            <div className="card shadow" style={{ borderRadius: "15px", overflow: "hidden" }}>
              <img
                src={card.image}
                alt={card.name}
                style={{ width: "100%", height: "200px", objectFit: "cover" }}
              />
              <div className="card-body text-center">
                <h5 className="fw-bold">{card.name}</h5>
                <p className="text-muted">₹ {card.rate} </p>

                <button
                  className="btn px-4 py-2 fw-semibold text-primary"
                  style={{
                    background: "linear-gradient(135deg,#c4d4f7,#a9c2f3)",
                    borderRadius: "14px",
                    boxShadow: "0px 6px 20px rgba(0,0,0,0.15)",
                    border: "none",
                  }}
                >
                  Book Now
                </button>

               

              </div>
            </div>
          </div>
        ))}
      </div>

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
                  <h5 className="modal-title fw-bold">Add Room Card</h5>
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
                    {loading ? "Adding..." : "Add Card"}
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
