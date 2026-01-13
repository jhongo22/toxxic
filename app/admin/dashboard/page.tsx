"use client";

import { useState, useEffect } from 'react';
import { productosData, usuariosData, contactosData } from '@/lib/data';
import Link from 'next/link';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalProductos: 0,
    totalUsuarios: 0,
    totalContactos: 0,
    productosDisponibles: 0,
  });

  useEffect(() => {
    setStats({
      totalProductos: productosData.length,
      totalUsuarios: usuariosData.length,
      totalContactos: contactosData.length,
      productosDisponibles: productosData.filter((p) => p.disponibilidad === 1).length,
    });
  }, []);

  const statsCards = [
    { title: 'Total Productos', value: stats.totalProductos, icon: '👕', color: 'bg-blue-500/10 text-blue-500' },
    { title: 'Disponibles', value: stats.productosDisponibles, icon: '✅', color: 'bg-green-500/10 text-green-500' },
    { title: 'Usuarios', value: stats.totalUsuarios, icon: '👥', color: 'bg-purple-500/10 text-purple-500' },
    { title: 'Mensajes', value: stats.totalContactos, icon: '✉️', color: 'bg-accent/10 text-accent' },
  ];

  const quickActions = [
    { href: '/admin/productos', label: 'Nuevo Producto', icon: '+', color: 'bg-accent text-primary' },
    { href: '/admin/usuarios', label: 'Nuevo Usuario', icon: '+', color: 'bg-primary text-white' },
    { href: '/admin/contactos', label: 'Ver Mensajes', icon: '✉️', color: 'bg-white text-primary border border-gray-200' },
    { href: '/shop', label: 'Ver Tienda', icon: '🛍️', color: 'bg-gray-100 text-primary' },
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-8 lg:mb-12">
        <h1 className="text-3xl lg:text-5xl font-black text-primary uppercase tracking-tight mb-2">
          Dashboard
        </h1>
        <p className="text-primary/60 text-sm lg:text-lg">Bienvenido al panel de administración</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8 lg:mb-12">
        {statsCards.map((stat, idx) => (
          <div key={idx} className="bg-white p-8 rounded-[30px] shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300">
            <div className="flex items-center justify-between mb-6">
              <div className={`w-16 h-16 rounded-2xl ${stat.color} flex items-center justify-center text-3xl`}>
                {stat.icon}
              </div>
            </div>
            <p className="text-primary/60 text-sm font-bold uppercase tracking-wider mb-2">{stat.title}</p>
            <p className="text-4xl font-black text-primary">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white p-8 rounded-[30px] shadow-lg border border-gray-100 mb-12">
        <h2 className="text-2xl font-black text-primary uppercase mb-6">Acciones Rápidas</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, idx) => (
            <Link
              key={idx}
              href={action.href}
              className={`${action.color} px-6 py-4 rounded-2xl font-bold text-sm uppercase tracking-wider hover:shadow-lg transition-all duration-300 text-center flex items-center justify-center gap-2`}
            >
              <span className="text-lg">{action.icon}</span>
              {action.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Data Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Products */}
        <div className="bg-white p-8 rounded-[30px] shadow-lg border border-gray-100">
          <h2 className="text-2xl font-black text-primary uppercase mb-6">Productos Recientes</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-4 px-4 text-xs font-black text-primary/60 uppercase tracking-wider">Nombre</th>
                  <th className="text-left py-4 px-4 text-xs font-black text-primary/60 uppercase tracking-wider">Precio</th>
                  <th className="text-left py-4 px-4 text-xs font-black text-primary/60 uppercase tracking-wider">Estado</th>
                </tr>
              </thead>
              <tbody>
                {productosData.slice(0, 5).map((producto) => (
                  <tr key={producto.idProductos} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4 font-semibold text-primary">{producto.nombre}</td>
                    <td className="py-4 px-4 text-accent font-bold">${producto.precio.toLocaleString()}</td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${producto.disponibilidad === 1 ? 'bg-green-500/10 text-green-600' : 'bg-red-500/10 text-red-600'
                        }`}>
                        {producto.disponibilidad === 1 ? 'Disponible' : 'Agotado'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Messages */}
        <div className="bg-white p-8 rounded-[30px] shadow-lg border border-gray-100">
          <h2 className="text-2xl font-black text-primary uppercase mb-6">Mensajes Recientes</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-4 px-4 text-xs font-black text-primary/60 uppercase tracking-wider">Nombre</th>
                  <th className="text-left py-4 px-4 text-xs font-black text-primary/60 uppercase tracking-wider">Email</th>
                </tr>
              </thead>
              <tbody>
                {contactosData.slice(0, 5).map((contacto) => (
                  <tr key={contacto.idContactos} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4 font-semibold text-primary">{contacto.nombre}</td>
                    <td className="py-4 px-4 text-primary/60">{contacto.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
