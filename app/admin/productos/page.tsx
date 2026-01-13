"use client";

import NextImage from 'next/image';
import { useState, useEffect } from 'react';
import { productosData } from '@/lib/data';
import { Producto } from '@/types';
import { useToast } from '@/components/Toast';

export default function ProductosAdmin() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [productoEditando, setProductoEditando] = useState<Producto | null>(null);
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    nombre: '',
    precio: 0,
    talla: 'M',
    disponibilidad: 1,
    imagen: '',
    imagenTrasera: '',
  });

  const [imagenFrentePreview, setImagenFrentePreview] = useState<string | null>(null);
  const [imagenTraseraPreview, setImagenTraseraPreview] = useState<string | null>(null);

  useEffect(() => {
    setProductos(productosData);
  }, []);

  const abrirModalNuevo = () => {
    setProductoEditando(null);
    setFormData({
      nombre: '',
      precio: 0,
      talla: 'M',
      disponibilidad: 1,
      imagen: '',
      imagenTrasera: '',
    });
    setImagenFrentePreview(null);
    setImagenTraseraPreview(null);
    setModalOpen(true);
  };

  const abrirModalEditar = (producto: Producto) => {
    setProductoEditando(producto);
    setFormData({
      nombre: producto.nombre,
      precio: producto.precio,
      talla: producto.talla || 'M',
      disponibilidad: producto.disponibilidad,
      imagen: producto.imagen,
      imagenTrasera: producto.imagenTrasera || '',
    });
    setImagenFrentePreview(producto.imagen);
    setImagenTraseraPreview(producto.imagenTrasera || null);
    setModalOpen(true);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>, tipo: 'frente' | 'trasera') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        if (tipo === 'frente') {
          setImagenFrentePreview(result);
          setFormData({ ...formData, imagen: result });
        } else {
          setImagenTraseraPreview(result);
          setFormData({ ...formData, imagenTrasera: result });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (productoEditando) {
      showToast('Producto actualizado exitosamente', 'success');
    } else {
      showToast('Producto creado exitosamente', 'success');
    }

    setModalOpen(false);
  };

  const handleEliminar = (id: number) => {
    setProductos(productos.filter((p) => p.idProductos !== id));
    showToast('Producto eliminado', 'success');
  };

  const handleCambiarDisponibilidad = (id: number) => {
    setProductos(
      productos.map((p) =>
        p.idProductos === id
          ? { ...p, disponibilidad: p.disponibilidad === 1 ? 0 : 1 }
          : p
      )
    );
    showToast('Disponibilidad actualizada', 'success');
  };

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 lg:mb-12">
        <div>
          <h1 className="text-3xl lg:text-5xl font-black text-primary uppercase tracking-tight mb-2">
            Productos
          </h1>
          <p className="text-primary/60 text-sm lg:text-lg">Gestiona el catálogo de productos</p>
        </div>
        <button
          onClick={abrirModalNuevo}
          className="bg-accent text-primary px-6 lg:px-8 py-3 lg:py-4 rounded-2xl font-bold text-xs lg:text-sm uppercase tracking-wider hover:shadow-lg hover:shadow-accent/20 transition-all duration-300 flex items-center gap-2 w-full sm:w-auto justify-center"
        >
          <span className="text-xl">+</span>
          <span className="hidden sm:inline">Nuevo Producto</span>
          <span className="sm:hidden">Nuevo</span>
        </button>
      </div>

      {/* Products Grid */}
      <div className="bg-white rounded-[30px] shadow-lg border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-6 px-6 text-xs font-black text-primary/60 uppercase tracking-wider">Imagen</th>
                <th className="text-left py-6 px-6 text-xs font-black text-primary/60 uppercase tracking-wider">Nombre</th>
                <th className="text-left py-6 px-6 text-xs font-black text-primary/60 uppercase tracking-wider">Precio</th>
                <th className="text-left py-6 px-6 text-xs font-black text-primary/60 uppercase tracking-wider">Talla</th>
                <th className="text-left py-6 px-6 text-xs font-black text-primary/60 uppercase tracking-wider">Estado</th>
                <th className="text-right py-6 px-6 text-xs font-black text-primary/60 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productos.map((producto) => (
                <tr key={producto.idProductos} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-100">
                      <NextImage
                        src={producto.imagen}
                        alt={producto.nombre}
                        width={64}
                        height={64}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </td>
                  <td className="py-4 px-6 font-semibold text-primary">{producto.nombre}</td>
                  <td className="py-4 px-6 text-accent font-bold">${producto.precio.toLocaleString()}</td>
                  <td className="py-4 px-6 text-primary/70">{producto.talla || '-'}</td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${producto.disponibilidad === 1 ? 'bg-green-500/10 text-green-600' : 'bg-red-500/10 text-red-600'
                      }`}>
                      {producto.disponibilidad === 1 ? 'Disponible' : 'Agotado'}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex flex-col sm:flex-row gap-2 justify-end">
                      <button
                        onClick={() => abrirModalEditar(producto)}
                        className="px-3 lg:px-4 py-2 bg-accent/10 text-accent rounded-lg font-bold text-xs uppercase hover:bg-accent hover:text-white transition-all min-h-[44px] sm:min-h-0"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => handleCambiarDisponibilidad(producto.idProductos)}
                        className="px-3 lg:px-4 py-2 bg-gray-100 text-primary rounded-lg font-bold text-xs uppercase hover:bg-gray-200 transition-all min-h-[44px] sm:min-h-0"
                      >
                        {producto.disponibilidad === 1 ? 'Agotar' : 'Activar'}
                      </button>
                      <button
                        onClick={() => handleEliminar(producto.idProductos)}
                        className="px-3 lg:px-4 py-2 bg-red-500/10 text-red-600 rounded-lg font-bold text-xs uppercase hover:bg-red-500 hover:text-white transition-all min-h-[44px] sm:min-h-0"
                      >
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setModalOpen(false)}>
          <div className="bg-white rounded-[40px] max-w-4xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl" onClick={(e) => e.stopPropagation()}>
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 p-8 rounded-t-[40px] flex justify-between items-center z-10">
              <h2 className="text-3xl font-black text-primary uppercase">
                {productoEditando ? 'Editar Producto' : 'Nuevo Producto'}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-2xl text-primary transition-all"
              >
                ×
              </button>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleSubmit} className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block mb-3 text-xs font-bold text-primary/60 uppercase tracking-widest">
                    Nombre del Producto
                  </label>
                  <input
                    type="text"
                    className="w-full bg-gray-50 border border-gray-200 px-6 py-4 rounded-2xl text-primary outline-none focus:border-accent focus:bg-white transition-all"
                    value={formData.nombre}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                    required
                    placeholder="Ej: Buso Hotel Toxxic"
                  />
                </div>

                <div>
                  <label className="block mb-3 text-xs font-bold text-primary/60 uppercase tracking-widest">
                    Precio
                  </label>
                  <input
                    type="number"
                    className="w-full bg-gray-50 border border-gray-200 px-6 py-4 rounded-2xl text-primary outline-none focus:border-accent focus:bg-white transition-all"
                    value={formData.precio}
                    onChange={(e) => setFormData({ ...formData, precio: parseInt(e.target.value) })}
                    required
                    placeholder="60000"
                  />
                </div>

                <div>
                  <label className="block mb-3 text-xs font-bold text-primary/60 uppercase tracking-widest">
                    Talla
                  </label>
                  <select
                    className="w-full bg-gray-50 border border-gray-200 px-6 py-4 rounded-2xl text-primary outline-none focus:border-accent focus:bg-white transition-all"
                    value={formData.talla}
                    onChange={(e) => setFormData({ ...formData, talla: e.target.value })}
                  >
                    <option value="S">S</option>
                    <option value="M">M</option>
                    <option value="L">L</option>
                    <option value="XL">XL</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-3 text-xs font-bold text-primary/60 uppercase tracking-widest">
                    Estado
                  </label>
                  <select
                    className="w-full bg-gray-50 border border-gray-200 px-6 py-4 rounded-2xl text-primary outline-none focus:border-accent focus:bg-white transition-all"
                    value={formData.disponibilidad}
                    onChange={(e) => setFormData({ ...formData, disponibilidad: parseInt(e.target.value) })}
                  >
                    <option value={1}>Disponible</option>
                    <option value={0}>Agotado</option>
                  </select>
                </div>
              </div>

              {/* Image Uploads */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {/* Imagen Frente */}
                <div>
                  <label className="block mb-3 text-xs font-bold text-primary/60 uppercase tracking-widest">
                    Imagen Frontal
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageChange(e, 'frente')}
                    className="hidden"
                    id="imagen-frente"
                  />
                  <label
                    htmlFor="imagen-frente"
                    className="block cursor-pointer"
                  >
                    {imagenFrentePreview ? (
                      <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-gray-100 group">
                        <NextImage
                          src={imagenFrentePreview}
                          alt="Preview Frente"
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="text-white font-bold uppercase text-sm">Reemplazar</span>
                        </div>
                      </div>
                    ) : (
                      <div className="aspect-[3/4] rounded-2xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center hover:border-accent transition-all">
                        <span className="text-5xl mb-4">📸</span>
                        <span className="text-primary/60 font-bold text-sm uppercase">Click para subir</span>
                      </div>
                    )}
                  </label>
                </div>

                {/* Imagen Trasera */}
                <div>
                  <label className="block mb-3 text-xs font-bold text-primary/60 uppercase tracking-widest">
                    Imagen Trasera
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageChange(e, 'trasera')}
                    className="hidden"
                    id="imagen-trasera"
                  />
                  <label
                    htmlFor="imagen-trasera"
                    className="block cursor-pointer"
                  >
                    {imagenTraseraPreview ? (
                      <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-gray-100 group">
                        <NextImage
                          src={imagenTraseraPreview}
                          alt="Preview Trasera"
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="text-white font-bold uppercase text-sm">Reemplazar</span>
                        </div>
                      </div>
                    ) : (
                      <div className="aspect-[3/4] rounded-2xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center hover:border-accent transition-all">
                        <span className="text-5xl mb-4">📸</span>
                        <span className="text-primary/60 font-bold text-sm uppercase">Click para subir</span>
                      </div>
                    )}
                  </label>
                </div>
              </div>

              {/* Form Actions */}
              <div className="flex gap-4">
                <button
                  type="submit"
                  className="flex-1 bg-accent text-primary px-8 py-5 rounded-2xl font-bold text-base uppercase tracking-wider hover:shadow-lg transition-all duration-300"
                >
                  {productoEditando ? 'Guardar Cambios' : 'Crear Producto'}
                </button>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="flex-1 bg-gray-100 text-primary px-8 py-5 rounded-2xl font-bold text-base uppercase tracking-wider hover:bg-gray-200 transition-all duration-300"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
