import { useState, useEffect } from "react";
import Form from "../components/Form";

export default function Create() {
  const [burgers, setBurgers] = useState([]);
  const [editingBurger, setEditingBurger] = useState(null);

  // 🔹 Cargar hamburguesas desde MySQL
  useEffect(() => {
    fetch("http://localhost:3001/burgers")
      .then(res => res.json())
      .then(data => setBurgers(data))
      .catch(err => console.error("Error al cargar:", err));
  }, []);

  // 🔹 Crear hamburguesa nueva
  const handleCreateBurger = async (formData) => {
    try {
      const response = await fetch("http://localhost:3001/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const newBurger = await response.json();
      setBurgers([newBurger, ...burgers]);
    } catch (error) {
      console.error("Error al crear la hamburguesa:", error);
    }
  };

  // 🔹 Eliminar hamburguesa
  const handleDelete = async (id) => {
    console.log("ID recibido para eliminar:", id); // 👈 AGREGADO AQUÍ

    await fetch(`http://localhost:3001/delete/${id}`, {
      method: "DELETE",
    });

    setBurgers(burgers.filter(b => b.id !== id));
  };

  // 🔹 Editar hamburguesa (abrir modal)
  const startEditing = (burger) => {
    setEditingBurger(burger);
  };

  // 🔹 Guardar actualización
  const handleUpdate = async () => {
    const response = await fetch(
      `http://localhost:3001/edit/${editingBurger.id}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingBurger),
      }
    );

    if (response.ok) {
      setBurgers(
        burgers.map(b =>
          b.id === editingBurger.id ? editingBurger : b
        )
      );
      setEditingBurger(null);
    }
  };

  return (
    <div id="create" className="py-5">
      <div className="container">
        <h2 className="mb-5">Crear Nueva Hamburguesa</h2>
        <div className="row">
          <div className="col-lg-6 mx-auto">
            <Form onSubmit={handleCreateBurger} />
          </div>
        </div>

        {burgers.length > 0 && (
          <div className="row mt-5">
            <div className="col-lg-8 mx-auto">
              <h3 className="mb-4">Hamburguesas Creadas</h3>

              <div className="list-group">
                {burgers.map((burger) => (
                  <div
                    key={burger.id}
                    className="list-group-item d-flex justify-content-between align-items-center"
                  >
                    <div>
                      <h5>{burger.name}</h5>
                      <p>{burger.message}</p>
                      <small>📧 {burger.email}</small>
                    </div>

                    <div>
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => startEditing(burger)}
                      >
                        Editar
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(burger.id)}
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 🔹 MODAL Editar */}
        {editingBurger && (
          <div className="modal-backdrop">
            <div className="modal-content p-4">
              <h4>Editar Hamburguesa</h4>

              <input
                type="text"
                value={editingBurger.name}
                className="form-control mb-3"
                onChange={(e) =>
                  setEditingBurger({ ...editingBurger, name: e.target.value })
                }
              />

              <input
                type="email"
                value={editingBurger.email}
                className="form-control mb-3"
                onChange={(e) =>
                  setEditingBurger({ ...editingBurger, email: e.target.value })
                }
              />

              <textarea
                className="form-control mb-3"
                value={editingBurger.message}
                onChange={(e) =>
                  setEditingBurger({ ...editingBurger, message: e.target.value })
                }
              />

              <button className="btn btn-success" onClick={handleUpdate}>
                Guardar cambios
              </button>

              <button
                className="btn btn-secondary ms-2"
                onClick={() => setEditingBurger(null)}
              >
                Cancelar
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
