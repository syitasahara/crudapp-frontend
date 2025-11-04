import React, { useEffect, useState } from "react";
import { Table, Button, Modal, Form, Container } from "react-bootstrap";
import api from "../api/api";
import SuccessModal from "../components/SuccessModal";

function Dashboard() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ title: "", description: "" });
  const [show, setShow] = useState(false);
  const [editId, setEditId] = useState(null);
  const [successModal, setSuccessModal] = useState({
    show: false,
    message: "",
  });

  const showSuccess = (msg) => {
    setSuccessModal({ show: true, message: msg });
  };

  const token = localStorage.getItem("token");

  const fetchData = async () => {
    try {
      const res = await api.get("/items", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setItems(res.data || []);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  const handleSave = async () => {
    try {
      if (!form.title.trim()) {
        alert("Judul tidak boleh kosong");
        return;
      }

      if (editId) {
        await api.put(`/items/${editId}`, form, {
          headers: { Authorization: `Bearer ${token}` },
        });
        showSuccess("Data berhasil diupdate!");
      } else {
        await api.post("/items", form, {
          headers: { Authorization: `Bearer ${token}` },
        });
        showSuccess("Data berhasil ditambahkan!");
      }

      setForm({ title: "", description: "" });
      setEditId(null);
      setShow(false);
      fetchData();
    } catch (err) {
      console.error("Save error:", err);
      alert("Gagal menyimpan data (cek backend field title)");
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/items/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      showSuccess("Data berhasil dihapus!");
      fetchData();
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  const handleEdit = (item) => {
    setForm({
      title: item.title || "",
      description: item.description || "",
    });
    setEditId(item.id);
    setShow(true);
  };

  const handleClose = () => {
    setShow(false);
    setForm({ title: "", description: "" });
    setEditId(null);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Container className="py-4">
      {/* Modal Sukses */}
      <SuccessModal
        show={successModal.show}
        message={successModal.message}
        onHide={() => setSuccessModal({ ...successModal, show: false })}
      />

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Dashboard</h3>
        <Button onClick={() => setShow(true)}>Tambah Data</Button>
      </div>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>Judul</th>
            <th>Deskripsi</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center">
                Tidak ada data
              </td>
            </tr>
          ) : (
            items.map((item, i) => (
              <tr key={item.id}>
                <td>{i + 1}</td>
                <td>{item.title}</td>
                <td>{item.description}</td>
                <td>
                  <Button
                    size="sm"
                    variant="warning"
                    className="me-2"
                    onClick={() => handleEdit(item)}
                  >
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() => handleDelete(item.id)}
                  >
                    Hapus
                  </Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>

      <Modal show={show} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>{editId ? "Edit Data" : "Tambah Data"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Judul</Form.Label>
              <Form.Control
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Deskripsi</Form.Label>
              <Form.Control
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Batal
          </Button>
          <Button variant="primary" onClick={handleSave}>
            Simpan
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}

export default Dashboard;
