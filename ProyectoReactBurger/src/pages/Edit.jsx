import { useState } from 'react'
import Form from '../components/Form'

export default function Edit() {
  const [burgers, setBurgers] = useState([
    { id: 1, name: 'Hamburguesa Clásica', email: 'admin@burgerking.com', message: 'Deliciosa' },
    {
      id: 2,
      name: 'Hamburguesa BBQ',
      email: 'chef@burgerking.com',
      message: 'Con salsa BBQ',
    },
  ])
  const [editingId, setEditingId] = useState(null)
  const [selectedBurger, setSelectedBurger] = useState(null)

  const handleEdit = (burger) => {
    setEditingId(burger.id)
    setSelectedBurger(burger)
  }

  const handleSaveEdit = (formData) => {
    setBurgers(
      burgers.map((burger) =>
        burger.id === editingId ? { ...burger, ...formData } : burger
      )
    )
    setEditingId(null)
    setSelectedBurger(null)
    console.log('Hamburguesa actualizada:', formData)
  }

  const handleDelete = (id) => {
    setBurgers(burgers.filter((burger) => burger.id !== id))
    setEditingId(null)
    setSelectedBurger(null)
  }

  return (
    <div id="edit" className="py-5">
      <div className="container">
        <h2 className="mb-5">Editar Hamburguesas</h2>
        <div className="row">
          <div className="col-lg-8 mx-auto">
            {editingId ? (
              <div className="card mb-4 shadow">
                <div className="card-body">
                  <h5 className="card-title mb-4">Editando: {selectedBurger.name}</h5>
                  <Form
                    onSubmit={handleSaveEdit}
                    initialData={{
                      name: selectedBurger.name,
                      email: selectedBurger.email,
                      message: selectedBurger.message,
                    }}
                  />
                  <button
                    className="btn btn-secondary w-100 mt-3"
                    onClick={() => {
                      setEditingId(null)
                      setSelectedBurger(null)
                    }}
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            ) : (
              <div className="list-group">
                {burgers.length > 0 ? (
                  burgers.map((burger) => (
                    <div key={burger.id} className="list-group-item d-flex justify-content-between align-items-center">
                      <div>
                        <h5 className="mb-1">{burger.name}</h5>
                        <p className="mb-1">{burger.message}</p>
                        <small className="text-muted">📧 {burger.email}</small>
                      </div>
                      <div className="btn-group" role="group">
                        <button
                          className="btn btn-sm btn-warning"
                          onClick={() => handleEdit(burger)}
                        >
                          Editar
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(burger.id)}
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="alert alert-info">No hay hamburguesas para editar</div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )

  
}
