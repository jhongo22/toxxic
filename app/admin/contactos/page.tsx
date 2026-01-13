"use client";

import { useState, useEffect } from 'react';
import { contactosData } from '@/lib/data';
import { Contacto } from '@/types';
import Swal from 'sweetalert2';

export default function ContactosAdmin() {
  const [contactos, setContactos] = useState<Contacto[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [contactoSeleccionado, setContactoSeleccionado] = useState<Contacto | null>(null);

  useEffect(() => {
    cargarContactos();
  }, []);

  const cargarContactos = () => {
    setContactos(contactosData);
  };

  const handleEliminar = (id: number) => {
    Swal.fire({
      title: '¿Estás seguro?',
      text: '¡No podrás revertir esto!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#e74c3c',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
    }).then((result) => {
      if (result.isConfirmed) {
        setContactos(contactos.filter((c) => c.idContactos !== id));
        Swal.fire('¡Eliminado!', 'El mensaje ha sido eliminado.', 'success');
      }
    });
  };

  const handleVer = (contacto: Contacto) => {
    setContactoSeleccionado(contacto);
    setModalOpen(true);
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="page-title">Gestión de Contactos</h1>
      </div>

      {/* Tabla de Contactos */}
      <div className="card">
        <div className="card-header">
          <h5 className="mb-0">Mensajes Recibidos</h5>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Email</th>
                  <th>Teléfono</th>
                  <th>Mensaje</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {contactos.map((contacto) => (
                  <tr key={contacto.idContactos}>
                    <td>{contacto.nombre}</td>
                    <td>{contacto.email}</td>
                    <td>{contacto.telefono}</td>
                    <td>
                      <div
                        style={{
                          maxWidth: '300px',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {contacto.mensaje}
                      </div>
                    </td>
                    <td>
                      <button
                        className="btn btn-sm btn-primary"
                        onClick={() => handleVer(contacto)}
                        style={{ marginRight: '5px' }}
                      >
                        Ver
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleEliminar(contacto.idContactos)}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal de Visualización */}
      {modalOpen && contactoSeleccionado && (
        <div className="modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Detalle del Mensaje</h3>
              <span className="modal-close" onClick={() => setModalOpen(false)}>
                ×
              </span>
            </div>
            <div>
              <div className="form-group">
                <label>Nombre:</label>
                <p>{contactoSeleccionado.nombre}</p>
              </div>
              <div className="form-group">
                <label>Email:</label>
                <p>{contactoSeleccionado.email}</p>
              </div>
              <div className="form-group">
                <label>Teléfono:</label>
                <p>{contactoSeleccionado.telefono}</p>
              </div>
              <div className="form-group">
                <label>Mensaje:</label>
                <p style={{ background: '#f8f9fa', padding: '15px', borderRadius: '5px' }}>
                  {contactoSeleccionado.mensaje}
                </p>
              </div>
              <button
                className="btn btn-secondary"
                onClick={() => setModalOpen(false)}
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
