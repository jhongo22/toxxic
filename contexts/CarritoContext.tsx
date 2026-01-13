"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Producto, CarritoItem } from '@/types';
import { useToast } from '@/components/Toast';

interface CarritoContextType {
  carrito: CarritoItem[];
  total: number;
  agregarProducto: (producto: Producto, cantidadAAgregar?: number) => void;
  incrementarCantidad: (idProducto: number) => void;
  decrementarCantidad: (idProducto: number) => void;
  eliminarProducto: (idProducto: number) => void;
  vaciarCarrito: () => void;
}

const CarritoContext = createContext<CarritoContextType | undefined>(undefined);

export const CarritoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [carrito, setCarrito] = useState<CarritoItem[]>([]);
  const { showToast } = useToast();

  // Cargar carrito del localStorage al montar
  useEffect(() => {
    const saved = localStorage.getItem('carrito');
    if (saved) {
      setCarrito(JSON.parse(saved));
    }
  }, []);

  // Guardar carrito en localStorage cuando cambie
  useEffect(() => {
    localStorage.setItem('carrito', JSON.stringify(carrito));
  }, [carrito]);

  const agregarProducto = (producto: Producto, cantidadAAgregar: number = 1) => {
    const existe = carrito.find((item) => item.producto.idProductos === producto.idProductos);

    if (existe) {
      // Increment quantity if product exists
      setCarrito((prev) =>
        prev.map((item) =>
          item.producto.idProductos === producto.idProductos
            ? { ...item, cantidad: item.cantidad + cantidadAAgregar }
            : item
        )
      );
      showToast(`${producto.nombre} cantidad actualizada`, 'success');
      return;
    }

    showToast(`${producto.nombre} agregado al carrito`, 'success');
    setCarrito((prev) => [...prev, { producto, cantidad: cantidadAAgregar }]);
  };

  const incrementarCantidad = (idProducto: number) => {
    setCarrito((prev) =>
      prev.map((item) =>
        item.producto.idProductos === idProducto
          ? { ...item, cantidad: item.cantidad + 1 }
          : item
      )
    );
  };

  const decrementarCantidad = (idProducto: number) => {
    setCarrito((prev) =>
      prev.map((item) =>
        item.producto.idProductos === idProducto && item.cantidad > 1
          ? { ...item, cantidad: item.cantidad - 1 }
          : item
      )
    );
  };

  const eliminarProducto = (idProducto: number) => {
    setCarrito((prev) => prev.filter((item) => item.producto.idProductos !== idProducto));
  };

  const vaciarCarrito = () => {
    setCarrito([]);
  };

  const total = carrito.reduce((sum, item) => sum + item.producto.precio * item.cantidad, 0);

  return (
    <CarritoContext.Provider
      value={{ carrito, total, agregarProducto, incrementarCantidad, decrementarCantidad, eliminarProducto, vaciarCarrito }}
    >
      {children}
    </CarritoContext.Provider>
  );
};

export const useCarrito = () => {
  const context = useContext(CarritoContext);
  if (!context) {
    throw new Error('useCarrito debe usarse dentro de un CarritoProvider');
  }
  return context;
};
