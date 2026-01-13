"use client";

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useCarrito } from '@/contexts/CarritoContext';
import { Producto } from '@/types';
import Image from 'next/image';

export default function Shop() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [filtro, setFiltro] = useState<'todos' | 'busos' | 'camisas'>('todos');
  const [cantidades, setCantidades] = useState<Record<number, number>>({});
  const { agregarProducto } = useCarrito();

  useEffect(() => {
    const cargarProductos = async () => {
      const { productosData } = await import('@/lib/data');
      setProductos(productosData);
      // Initialize quantities to 1 for all products
      const initialCantidades: Record<number, number> = {};
      productosData.forEach(p => initialCantidades[p.idProductos] = 1);
      setCantidades(initialCantidades);
    };
    cargarProductos();
  }, []);

  const productosFiltrados = productos.filter((p) => {
    if (filtro === 'todos') return true;
    if (filtro === 'busos') return p.nombre.toLowerCase().includes('buso');
    if (filtro === 'camisas') return p.nombre.toLowerCase().includes('camisa');
    return true;
  });

  const handleAddToCart = (producto: Producto) => {
    const cantidad = cantidades[producto.idProductos] || 1;
    agregarProducto(producto, cantidad);
  };

  const updateCantidad = (idProducto: number, delta: number) => {
    setCantidades(prev => ({
      ...prev,
      [idProducto]: Math.max(1, (prev[idProducto] || 1) + delta)
    }));
  };

  return (
    <>
      <Header />

      <main className="bg-secondary text-primary min-h-screen pt-32 pb-20">
        <div className="container-custom">
          {/* Header Section */}
          <div className="animate-up text-center mb-16">
            <span className="block text-sm font-bold tracking-[0.3em] text-accent mb-4 uppercase">COLECCIONES</span>
            <h1 className="text-[10vw] md:text-[8rem] font-black leading-[0.8] uppercase mb-6">
              <span className="text-accent">CATÁLOGO</span>
              <br />
              <span className="text-primary">COMPLETO</span>
            </h1>
            <p className="text-lg text-primary/60 mt-6 max-w-2xl mx-auto font-light leading-relaxed">
              Piezas seleccionadas para quienes no temen destacar. La esencia del streetwear en su máxima expresión.
            </p>
          </div>

          {/* Filters */}
          <div className="flex justify-center gap-4 mb-16 animate-up [animation-delay:200ms]">
            {[
              { id: 'todos', label: 'TODO' },
              { id: 'busos', label: 'BUSOS' },
              { id: 'camisas', label: 'CAMISAS' },
            ].map((btn) => (
              <button
                key={btn.id}
                onClick={() => setFiltro(btn.id as any)}
                className={`px-8 py-3 rounded-full font-bold text-sm tracking-widest uppercase transition-all duration-300 ${filtro === btn.id
                  ? 'bg-accent text-white shadow-lg shadow-accent/20'
                  : 'bg-white/5 text-primary border border-primary/10 hover:border-accent/30'
                  }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {productosFiltrados.map((producto, idx) => (
              <div
                key={producto.idProductos}
                className="group cursor-pointer animate-up"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <div className="relative aspect-[3/4] rounded-3xl overflow-hidden mb-6 bg-gray-100">
                  <Image
                    src={producto.imagen}
                    alt={producto.nombre}
                    fill
                    className="object-cover transition-opacity duration-700 group-hover:opacity-0"
                  />
                  <Image
                    src={producto.imagenTrasera || producto.imagen}
                    alt={`${producto.nombre} Back`}
                    fill
                    className="object-cover absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                  />
                  {producto.disponibilidad === 0 && (
                    <div className="absolute top-4 right-4 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      AGOTADO
                    </div>
                  )}

                  {/* Quantity Selector - Visible on hover */}
                  <div className="absolute bottom-4 left-4 right-4 translate-y-20 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="bg-white rounded-2xl p-3 shadow-2xl">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2 flex-1">
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              updateCantidad(producto.idProductos, -1);
                            }}
                            className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors flex items-center justify-center text-primary font-bold"
                          >
                            −
                          </button>
                          <span className="text-primary font-bold text-sm w-8 text-center">
                            {cantidades[producto.idProductos] || 1}
                          </span>
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              updateCantidad(producto.idProductos, 1);
                            }}
                            className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors flex items-center justify-center text-primary font-bold"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            handleAddToCart(producto);
                          }}
                          disabled={producto.disponibilidad === 0}
                          className="flex-1 bg-accent text-white rounded-lg px-4 py-2 font-bold text-xs uppercase tracking-wider hover:bg-accent/90 transition-colors disabled:bg-gray-200 disabled:cursor-not-allowed"
                        >
                          Agregar
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <span className="text-accent text-xs font-bold tracking-widest uppercase block mb-2">
                    {producto.talla}
                  </span>
                  <h4 className="font-bold text-lg text-primary mb-1">{producto.nombre}</h4>
                  <p className="text-accent font-semibold">${producto.precio.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>

          {productosFiltrados.length === 0 && (
            <div className="text-center py-20">
              <p className="text-primary/40 text-lg">No hay productos en esta categoría</p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
