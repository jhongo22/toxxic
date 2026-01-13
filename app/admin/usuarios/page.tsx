"use client";

import { useState, useEffect } from 'react';
import { usuariosData } from '@/lib/data';
import { Usuario } from '@/types';
import Swal from 'sweetalert2';

export default function UsuariosAdmin() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [usuarioEditando, setUsuarioEditando] = useState<Usuario | null>(null);
  const [showRegistrar, setShowRegistrar] = useState(false);

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const cargarUsuarios = () => {
    setUsuarios(usuariosData);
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
        setUsuarios(usuarios.filter((u) => u.idUsuario !== id));
        Swal.fire('¡Eliminado!', 'El usuario ha sido eliminado.', 'success');
      }
    });
  };

  const handleCambiarEstado = (id: number) => {
    setUsuarios(
      usuarios.map((u) =>
        u.idUsuario === id ? { ...u, estado: u.estado === 1 ? 0 : 1 } : u
      )
    );
    Swal.fire({
      icon: 'success',
      title: 'Estado cambiado',
      timer: 1000,
      showConfirmButton: false,
    });
  };

  const handleEditar = (usuario: Usuario) => {
    setUsuarioEditando(usuario);
    setModalOpen(true);
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="page-title">Gestión de Usuarios</h1>
        <button
          className="btn btn-success"
          onClick={() => setShowRegistrar(!showRegistrar)}
        >
          + Nuevo Usuario
        </button>
      </div>

      {/* Formulario de Registro */}
      {showRegistrar && (
        <div className="card mb-4">
          <div className="card-header">
            <h5 className="mb-0">Registrar Nuevo Usuario</h5>
          </div>
          <div className="card-body">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                Swal.fire({
                  icon: 'success',
                  title: 'Usuario Registrado',
                  text: 'El usuario ha sido registrado exitosamente',
                  timer: 1500,
                  showConfirmButton: false,
                });
                setShowRegistrar(false);
              }}
            >
              <div className="row">
                <div className="col-lg-6">
                  <div className="form-group">
                    <label>Tipo Documento</label>
                    <select className="form-control" required>
                      <option value="">Seleccionar...</option>
                      <option value="1">Cédula</option>
                      <option value="2">Tarjeta Identidad</option>
                    </select>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="form-group">
                    <label>Documento</label>
                    <input type="text" className="form-control" required />
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-lg-6">
                  <div className="form-group">
                    <label>Nombres</label>
                    <input type="text" className="form-control" required />
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="form-group">
                    <label>Apellidos</label>
                    <input type="text" className="form-control" required />
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-lg-6">
                  <div className="form-group">
                    <label>Email</label>
                    <input type="email" className="form-control" required />
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="form-group">
                    <label>Teléfono</label>
                    <input type="tel" className="form-control" />
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-lg-6">
                  <div className="form-group">
                    <label>Usuario</label>
                    <input type="text" className="form-control" required />
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="form-group">
                    <label>Contraseña</label>
                    <input type="password" className="form-control" required />
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label>Rol</label>
                <select className="form-control" required>
                  <option value="">Seleccionar...</option>
                  <option value="1">Administrador</option>
                  <option value="2">Vendedor</option>
                </select>
              </div>

              <button type="submit" className="btn btn-success">
                Registrar Usuario
              </button>
              <button
                type="button"
                className="btn btn-secondary ml-2"
                onClick={() => setShowRegistrar(false)}
              >
                Cancelar
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Tabla de Usuarios */}
      <div className="card">
        <div className="card-header">
          <h5 className="mb-0">Lista de Usuarios</h5>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>Documento</th>
                  <th>Nombres</th>
                  <th>Apellidos</th>
                  <th>Email</th>
                  <th>Usuario</th>
                  <th>Rol</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {usuarios.map((usuario) => (
                  <tr key={usuario.idUsuario}>
                    <td>{usuario.documento}</td>
                    <td>{usuario.nombres}</td>
                    <td>{usuario.apellidos}</td>
                    <td>{usuario.email}</td>
                    <td>{usuario.usuario}</td>
                    <td>{usuario.rolDescripcion}</td>
                    <td>
                      <span
                        className={`badge ${
                          usuario.estado === 1 ? 'badge-success' : 'badge-danger'
                        }`}
                        style={{
                          padding: '5px 10px',
                          borderRadius: '3px',
                          fontSize: '12px',
                          background: usuario.estado === 1 ? '#2ecc71' : '#e74c3c',
                          color: '#fff',
                        }}
                      >
                        {usuario.estado === 1 ? 'Activo' : 'Inactivo'}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-sm btn-primary"
                        onClick={() => handleEditar(usuario)}
                        style={{ marginRight: '5px' }}
                      >
                        Editar
                      </button>
                      <button
                        className="btn btn-sm btn-warning"
                        onClick={() => handleCambiarEstado(usuario.idUsuario)}
                        style={{ marginRight: '5px' }}
                      >
                        {usuario.estado === 1 ? 'Desactivar' : 'Activar'}
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleEliminar(usuario.idUsuario)}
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

      {/* Modal de Edición */}
      {modalOpen && usuarioEditando && (
        <div className="modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Editar Usuario</h3>
              <span className="modal-close" onClick={() => setModalOpen(false)}>
                ×
              </span>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                Swal.fire({
                  icon: 'success',
                  title: 'Usuario Actualizado',
                  timer: 1500,
                  showConfirmButton: false,
                });
                setModalOpen(false);
              }}
            >
              <div className="form-group">
                <label>Nombres</label>
                <input
                  type="text"
                  className="form-control"
                  defaultValue={usuarioEditando.nombres}
                  required
                />
              </div>
              <div className="form-group">
                <label>Apellidos</label>
                <input
                  type="text"
                  className="form-control"
                  defaultValue={usuarioEditando.apellidos}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  className="form-control"
                  defaultValue={usuarioEditando.email}
                  required
                />
              </div>
              <div className="form-group">
                <label>Teléfono</label>
                <input
                  type="tel"
                  className="form-control"
                  defaultValue={usuarioEditando.telefono}
                />
              </div>
              <button type="submit" className="btn btn-primary">
                Guardar Cambios
              </button>
              <button
                type="button"
                className="btn btn-secondary ml-2"
                onClick={() => setModalOpen(false)}
              >
                Cancelar
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
