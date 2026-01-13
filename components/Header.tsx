"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useCarrito } from '@/contexts/CarritoContext';

export default function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { carrito, eliminarProducto, incrementarCantidad, decrementarCantidad, vaciarCarrito } = useCarrito();
  const [cartOpen, setCartOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Body scroll lock
  useEffect(() => {
    if (isMobileMenuOpen || cartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen, cartOpen]);

  const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
  const totalPrice = carrito.reduce((sum, item) => sum + item.producto.precio * item.cantidad, 0);

  const navLinks = [
    { name: 'INICIO', path: '/' },
    { name: 'TIENDA', path: '/shop' },
    { name: 'NOSOTROS', path: '/about' },
    { name: 'CONTACTO', path: '/contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 border-b border-gray-100 ${isScrolled ? 'py-3 shadow-md bg-white' : 'py-5 bg-white'
          }`}
      >
        <div className="container-custom flex justify-between items-center relative">
          {/* Logo */}
          <Link href="/" className="relative z-[110] group">
            <h1 className="text-3xl font-black tracking-tighter text-black m-0 leading-none">
              TOXXIC<span className="text-accent">.</span>
            </h1>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`text-sm font-bold tracking-widest hover:text-accent transition-colors duration-300 relative group py-2 ${pathname === link.path ? 'text-accent' : 'text-black'
                  }`}
              >
                {link.name}
                <span className={`absolute bottom-0 left-0 h-[2px] bg-accent transition-all duration-300 ${pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}></span>
              </Link>
            ))}
          </nav>

          {/* Icons / Actions */}
          <div className="flex items-center gap-4 md:gap-6">
            <Link href="/login" className="text-black hover:text-accent transition-colors hidden md:block">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
            </Link>

            {/* Cart Button - Active and Visible */}
            <button
              className="text-black hover:text-accent transition-colors relative p-2"
              onClick={() => setCartOpen(true)}
              aria-label="Open Cart"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 md:w-7 md:h-7">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
              </svg>
              {mounted && totalItems > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-accent text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile Toggle - DEFINITIVELY VISIBLE */}
            <button
              className="md:hidden text-black p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-white z-[150] flex flex-col items-center justify-center gap-8 transition-all duration-500 ease-in-out md:hidden ${isMobileMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0 pointer-events-none'
        }`}>
        <button
          className="absolute top-8 right-8 text-black p-2"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="mb-8">
          <h1 className="text-4xl font-black tracking-tighter text-black m-0 leading-none">
            TOXXIC<span className="text-accent">.</span>
          </h1>
        </Link>

        {navLinks.map((link) => (
          <Link
            key={link.path}
            href={link.path}
            className={`text-4xl font-black transition-colors tracking-tighter ${pathname === link.path ? 'text-accent' : 'text-black hover:text-accent'
              }`}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            {link.name}
          </Link>
        ))}

        <div className="flex items-center gap-12 mt-12">
          <Link href="/login" onClick={() => setIsMobileMenuOpen(false)} className="text-black hover:text-accent transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
            </svg>
          </Link>
          <button
            className="text-black hover:text-accent transition-colors relative"
            onClick={() => {
              setCartOpen(true);
              setIsMobileMenuOpen(false);
            }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
            </svg>
            {mounted && totalItems > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-white text-[12px] font-bold rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Cart Sidebar Overlay */}
      <div
        onClick={() => setCartOpen(false)}
        className={`fixed inset-0 bg-black/50 z-[200] backdrop-blur-sm transition-opacity duration-300 ${cartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
      ></div>

      {/* Cart Sidebar */}
      <div className={`fixed top-0 right-0 h-full w-full max-w-[450px] bg-black z-[210] shadow-2xl transform transition-transform duration-500 ease-out p-8 border-l border-white/10 ${cartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
        <div className="flex justify-between items-center mb-10">
          <h3 className="text-2xl font-black text-accent tracking-tighter m-0">
            TU CARRITO
          </h3>
          <button
            onClick={() => setCartOpen(false)}
            className="text-white/50 hover:text-white text-3xl transition-colors p-2"
          >
            ×
          </button>
        </div>

        {carrito.length === 0 ? (
          <div className="flex flex-col items-center justify-center mt-24 text-center">
            <div className="text-6xl mb-5 opacity-20">🛒</div>
            <p className="text-white/40 text-lg">Tu carrito está vacío</p>
            <button
              onClick={() => setCartOpen(false)}
              className="btn-accent mt-8"
            >
              EXPLORAR PRODUCTOS
            </button>
          </div>
        ) : (
          <div className="flex flex-col h-full">
            <div className="flex-1 overflow-y-auto pr-2">
              {carrito.map((item) => (
                <div key={item.producto.idProductos} className="flex gap-5 mb-6 p-4 bg-white/5 rounded-2xl border border-white/5 items-center">
                  <img src={item.producto.imagen} alt={item.producto.nombre} className="w-20 h-20 object-cover rounded-xl" />
                  <div className="flex-1">
                    <h5 className="text-white font-bold text-sm mb-1">{item.producto.nombre}</h5>
                    <p className="text-accent font-semibold text-sm mb-3">
                      ${item.producto.precio.toLocaleString()} c/u
                    </p>

                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2 bg-white/10 rounded-lg p-1">
                        <button
                          onClick={() => decrementarCantidad(item.producto.idProductos)}
                          disabled={item.cantidad <= 1}
                          className="w-7 h-7 rounded bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed transition-colors flex items-center justify-center text-white font-bold"
                        >
                          −
                        </button>
                        <span className="text-white font-bold text-sm w-8 text-center">{item.cantidad}</span>
                        <button
                          onClick={() => incrementarCantidad(item.producto.idProductos)}
                          className="w-7 h-7 rounded bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center text-white font-bold"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => eliminarProducto(item.producto.idProductos)}
                        className="text-xs font-bold text-white/40 hover:text-red-500 transition-colors tracking-wider"
                      >
                        ELIMINAR
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-white/10 pt-8 mt-4 mb-20">
              <div className="flex justify-between items-center text-xl font-bold text-white mb-8">
                <span>TOTAL ESTIMADO:</span>
                <span className="text-accent">${totalPrice.toLocaleString()}</span>
              </div>

              <div className="flex flex-col gap-3">
                <button
                  onClick={() => {
                    alert('¡Gracias por tu compra!');
                    vaciarCarrito();
                    setCartOpen(false);
                  }}
                  className="btn-accent w-full"
                >
                  FINALIZAR COMPRA
                </button>
                <button
                  onClick={() => vaciarCarrito()}
                  className="w-full py-4 rounded-full border border-white/10 text-white font-bold text-sm tracking-wider hover:bg-white/5 transition-all"
                >
                  VACIAR CARRITO
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}