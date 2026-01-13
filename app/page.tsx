"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCarrito } from '@/contexts/CarritoContext';
import { Producto } from '@/types';
import { productosData } from '@/lib/data';

const testimonials = [
  {
    id: 1,
    name: "Valentina Lopez",
    role: "CUSTOMER EXPERIENCE",
    image: "/Toxxic/images/valentina_final.jpg",
    quote: "La atención es absolutamente premium. Te asesoran para potenciar tu estilo y la variedad de prendas es inmejorable. Toxxic City es, sin duda, la referencia del streetwear."
  },
  {
    id: 2,
    name: "Mateo Rodriguez",
    role: "BRAND AMBASSADOR",
    image: "/Toxxic/images/mateo.jpg",
    quote: "Cada prenda cuenta una historia. La calidad y el diseño son de otro nivel, perfectos para destacar en cualquier escenario urbano."
  },
  {
    id: 3,
    name: "Sofia Ramirez",
    role: "FASHION INFLUENCER",
    image: "/Toxxic/images/sofia.jpg",
    quote: "Toxxic no es solo ropa, es un movimiento. Me encanta cómo cada colección rompe los esquemas tradicionales."
  }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [featuredProducts, setFeaturedProducts] = useState<Producto[]>(productosData.slice(0, 4));
  const [cantidades, setCantidades] = useState<Record<number, number>>(() => {
    const initial: Record<number, number> = {};
    productosData.slice(0, 4).forEach(p => initial[p.idProductos] = 1);
    return initial;
  });
  const { agregarProducto } = useCarrito();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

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
      <main className="bg-secondary text-primary min-h-screen">
        <section className="min-h-screen relative flex items-center justify-center overflow-hidden py-32">

          {/* Dynamic background accents - Hidden on mobile to prevent side gradients */}
          <div className="hidden md:block absolute -top-[15%] -right-[10%] w-[60%] h-[80%] bg-radial-accent opacity-30 blur-[100px] z-0 pointer-events-none"></div>
          <div className="hidden md:block absolute -bottom-[15%] -left-[10%] w-[50%] h-[70%] bg-radial-accent opacity-20 blur-[100px] z-0 pointer-events-none"></div>

          <div className="container-custom relative z-10 text-center">

            <div className="animate-up mb-12 md:mb-20 px-4">
              <h1 className="text-[14vw] sm:text-[12vw] md:text-[8rem] font-black leading-[0.9] md:leading-[0.8] text-accent tracking-tighter uppercase mb-4 drop-shadow-none md:drop-shadow-xl-accent">
                Bienvenidos
              </h1>
              <h2 className="text-[7vw] sm:text-[6vw] md:text-[4rem] font-black text-primary uppercase tracking-[0.1em] sm:tracking-[0.2em] md:tracking-[0.5em]">
                A TOXXIC CITY
              </h2>
            </div>

            <div className="animate-up mb-24 w-full flex justify-center [animation-delay:200ms]">
              <div className="glass p-12 rounded-[40px] shadow-2xl max-w-2xl transform -rotate-1 border border-white/40">
                <Image
                  src="/Toxxic/images/Toxxics.png"
                  alt="Only Street Toxxic"
                  width={600}
                  height={600}
                  priority
                  className="w-full h-auto drop-shadow-2xl"
                />
              </div>
            </div>

            <div className="animate-up [animation-delay:400ms] px-6 w-full max-w-lg mx-auto">
              <Link href="/shop" className="bg-accent text-white text-lg md:text-xl tracking-[0.2em] uppercase font-black px-8 md:px-16 py-5 md:py-8 block md:inline-block w-full md:w-auto shadow-2xl hover:scale-105 transition-all duration-300 rounded-none">
                EXPLORA LA COLECCIÓN
              </Link>
            </div>
          </div>
        </section>

        {/* Benefits Bar (Trust Signals) */}
        {/* Benefits Bar (Infinite Carousel) */}
        <section className="bg-secondary py-16 overflow-hidden relative">

          {/* Gradient Masks for fading effect - Hidden on mobile */}
          <div className="hidden md:block absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-secondary to-transparent z-20 pointer-events-none"></div>
          <div className="hidden md:block absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-secondary to-transparent z-20 pointer-events-none"></div>

          <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex items-center gap-12 px-6">
                {[
                  { icon: "/Toxxic/images/iconos/envio_gratis.gif", title: "ENVÍO GRATIS", desc: "A todo el país por compras > $200k", isImage: true },
                  { icon: "/Toxxic/images/iconos/envio_seguro.gif", title: "COMPRA SEGURA", desc: "Pagos 100% protegidos y encriptados", isImage: true },
                  { icon: "/Toxxic/images/iconos/entrega_rapida.gif", title: "ENTREGA RÁPIDA", desc: "Recibe tu pedido en 2-4 días hábiles", isImage: true },
                  { icon: "/Toxxic/images/iconos/calidad.gif", title: "CALIDAD PREMIUM", desc: "Garantía de satisfacción total", isImage: true },
                ].map((benefit, idx) => (
                  <div key={`${i}-${idx}`} className="flex items-center gap-6 p-6 rounded-2xl bg-white shadow-lg border border-gray-100 min-w-[350px]">
                    {benefit.isImage ? (
                      <img src={benefit.icon} alt={benefit.title} className="w-12 h-12 object-contain" />
                    ) : (
                      <span className="text-4xl">{benefit.icon}</span>
                    )}
                    <div>
                      <h4 className="text-primary font-black tracking-wider text-sm mb-1">{benefit.title}</h4>
                      <p className="text-primary/60 text-sm">{benefit.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* Featured Products Section (Black BG) */}
        <section className="py-32 bg-primary text-secondary">
          <div className="container-custom">
            <div className="flex justify-between items-end mb-16">
              <div>
                <span className="text-accent font-bold tracking-[0.3em] text-sm block mb-4">
                  TENDENCIAS
                </span>
                <h3 className="text-4xl md:text-6xl font-black text-white uppercase leading-none">
                  LO MÁS VENDIDO
                </h3>
              </div>
              <Link href="/shop" className="hidden md:block text-white font-bold border-b-2 border-accent pb-1 hover:text-accent transition-colors">
                VER TODO EL CATÁLOGO
              </Link>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
              {featuredProducts.length > 0 ? (
                featuredProducts.map((producto, idx) => (
                  <div key={producto.idProductos} className="group cursor-pointer">
                    <div className="relative aspect-[3/4] rounded-2xl md:rounded-3xl overflow-hidden mb-4 md:mb-6 bg-gray-900 border border-white/10">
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
                        <div className="absolute top-2 right-2 md:top-4 md:right-4 bg-primary text-white text-[8px] md:text-[10px] font-bold px-2 py-0.5 md:px-3 md:py-1 rounded-full uppercase tracking-wider">
                          AGOTADO
                        </div>
                      )}

                      {/* Quantity Selector - Visible on hover */}
                      <div className="absolute bottom-2 left-2 right-2 md:bottom-4 md:left-4 md:right-4 translate-y-20 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-20">
                        <div className="bg-white rounded-xl md:rounded-2xl p-2 md:p-3 shadow-2xl">
                          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 md:gap-3">
                            <div className="flex items-center gap-1 md:gap-2 justify-center w-full sm:w-auto">
                              <button
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  updateCantidad(producto.idProductos, -1);
                                }}
                                className="w-6 h-6 md:w-8 md:h-8 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors flex items-center justify-center text-primary font-bold text-xs"
                              >
                                −
                              </button>
                              <span className="text-primary font-bold text-xs md:text-sm min-w-[20px] text-center">
                                {cantidades[producto.idProductos] || 1}
                              </span>
                              <button
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  updateCantidad(producto.idProductos, 1);
                                }}
                                className="w-6 h-6 md:w-8 md:h-8 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors flex items-center justify-center text-primary font-bold text-xs"
                              >
                                +
                              </button>
                            </div>
                            <button
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                handleAddToCart(producto);
                              }}
                              disabled={producto.disponibilidad === 0}
                              className="w-full sm:flex-1 bg-accent text-white rounded-lg px-2 py-1.5 md:px-4 md:py-2 font-bold text-[10px] md:text-xs uppercase tracking-wider hover:bg-accent/90 transition-colors disabled:bg-gray-200 disabled:cursor-not-allowed"
                            >
                              Agregar
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                    <h4 className="font-bold text-sm md:text-lg text-white mb-0.5 md:mb-1 truncate">{producto.nombre}</h4>
                    <p className="text-accent font-semibold text-xs md:text-base">${producto.precio.toLocaleString()}</p>
                  </div>
                ))
              ) : (
                <div className="col-span-full py-20 text-center border-2 border-dashed border-white/5 rounded-3xl">
                  <p className="text-white/20 uppercase tracking-[0.2em] font-bold">Cargando colección principal...</p>
                </div>
              )}
            </div>

            <div className="mt-12 text-center md:hidden">
              <Link href="/shop" className="btn-accent inline-block px-10 py-4 text-sm tracking-widest">
                VER TODO EL CATÁLOGO
              </Link>
            </div>
          </div>
        </section>

        {/* Premium Value Proposition (White BG, No Card) */}
        <section className="py-24 bg-secondary text-primary relative overflow-hidden">
          <div className="container-custom relative z-10">
            <div className="max-w-4xl mx-auto text-center px-4">
              <span className="text-accent font-bold tracking-[0.3em] text-xs md:text-sm block mb-4 md:mb-6">
                NUESTRA ESENCIA
              </span>
              <h3 className="text-3xl sm:text-4xl md:text-7xl font-black mb-8 md:mb-12 uppercase text-primary leading-tight">
                QUE BUSCAMOS EN NUESTROS CLIENTES
              </h3>
              <p className="text-base md:text-2xl text-primary/70 leading-relaxed font-light max-w-3xl mx-auto">
                En Toxxic City, no solo vendemos ropa; ofrecemos una identidad. Buscamos personas que rompan las reglas, que se sientan cómodas en su piel y que vean en el estilo urbano una forma de expresión sin límites.
              </p>
            </div>

            {/* Premium Testimonial Carousel (Floating, No Card) */}
            <div className="animate-up mt-12 md:mt-24 relative min-h-[600px] md:min-h-[500px]">

              {testimonials.map((item, index) => (
                <div
                  key={item.id}
                  className={`absolute inset-0 flex flex-col md:flex-row gap-8 md:gap-24 items-center justify-center transition-all duration-[1500ms] cubic-bezier(0.16, 1, 0.3, 1) ${index === currentSlide ? 'opacity-100 translate-y-0 z-10' : 'opacity-0 translate-y-20 z-0 pointer-events-none'}`}
                >
                  <div className="relative w-full max-w-[280px] sm:max-w-[350px] md:max-w-[400px] flex-shrink-0">
                    <div className="w-full aspect-[4/5] md:aspect-square bg-gray-100 rounded-[20px] md:rounded-[30px] relative z-10 overflow-hidden shadow-2xl">
                      <Image
                        src={item.id === 1 ? "/Toxxic/images/valentina_final.jpg" : item.image}
                        alt={item.name}
                        width={500}
                        height={500}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "/Toxxic/images/Logo2.png";
                        }}
                      />
                    </div>
                    {/* Decorative Elements */}
                    <div className="absolute -bottom-4 -right-4 md:-bottom-6 -right-6 w-16 h-16 md:w-24 md:h-24 bg-accent/10 rounded-full blur-xl -z-10"></div>
                    <div className="absolute -top-4 -left-4 md:-top-6 -left-6 w-24 h-24 md:w-32 md:h-32 border-l-[1px] border-t-[1px] border-primary/20 rounded-tl-[30px] md:rounded-tl-[40px] z-0"></div>
                  </div>

                  <div className="flex-1 text-center md:text-left max-w-xl px-4">
                    <div className="flex justify-center md:justify-start gap-1 mb-4 md:mb-6 text-accent text-xl md:text-2xl">
                      {[1, 2, 3, 4, 5].map(i => <span key={i}>★</span>)}
                    </div>

                    <p className="text-lg md:text-4xl text-primary leading-tight font-light mb-4 md:mb-8 italic">
                      &quot;{item.quote}&quot;
                    </p>

                    <div>
                      <h4 className="text-xl md:text-3xl font-black text-primary uppercase m-0">{item.name}</h4>
                      <span className="text-accent font-bold tracking-[0.2em] text-[10px] md:text-sm block mt-1 md:mt-2">{item.role}</span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Navigation Dots */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3 md:gap-4 items-center z-20">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`h-1.5 md:h-2 rounded-full transition-all duration-300 ${idx === currentSlide ? 'w-8 md:w-12 bg-accent' : 'w-1.5 md:w-2 bg-primary/20 hover:bg-primary/40'}`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

            </div>
          </div>
        </section>
      </main>
    </>
  );
}
