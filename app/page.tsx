"use client";

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import Image from 'next/image';
import { useCarrito } from '@/contexts/CarritoContext';
import { Producto } from '@/types';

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
  const [featuredProducts, setFeaturedProducts] = useState<Producto[]>([]);
  const [cantidades, setCantidades] = useState<Record<number, number>>({});
  const { agregarProducto } = useCarrito();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      const { productosData } = await import('@/lib/data');
      setFeaturedProducts(productosData.slice(0, 4));
      // Initialize quantities
      const initialCantidades: Record<number, number> = {};
      productosData.slice(0, 4).forEach(p => initialCantidades[p.idProductos] = 1);
      setCantidades(initialCantidades);
    };
    fetchProducts();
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
      <Header />

      <main className="bg-secondary text-primary min-h-screen">
        <section className="min-h-screen relative flex items-center justify-center overflow-hidden py-32">

          {/* Dynamic background accents */}
          <div className="absolute -top-[15%] -right-[10%] w-[60%] h-[80%] bg-radial-accent opacity-30 blur-[100px] z-0 pointer-events-none"></div>
          <div className="absolute -bottom-[15%] -left-[10%] w-[50%] h-[70%] bg-radial-accent opacity-20 blur-[100px] z-0 pointer-events-none"></div>

          <div className="container-custom relative z-10 text-center">

            <div className="animate-up mb-20">
              <h1 className="text-[12vw] sm:text-[10vw] md:text-[8rem] font-black leading-[0.8] text-accent tracking-tighter uppercase drop-shadow-xl-accent mb-4">
                Bienvenidos
              </h1>
              <h2 className="text-[5vw] md:text-[4rem] font-black text-primary uppercase tracking-[0.2em] md:tracking-[0.5em]">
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

            <div className="animate-up [animation-delay:400ms]">
              <Link href="/shop" className="btn-accent text-xl tracking-widest uppercase font-extrabold px-24 py-6">
                EXPLORA LA COLECCIÓN
              </Link>
            </div>
          </div>
        </section>

        {/* Benefits Bar (Trust Signals) */}
        {/* Benefits Bar (Infinite Carousel) */}
        <section className="bg-secondary py-16 overflow-hidden">

          {/* Gradient Masks for fading effect */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-secondary to-transparent z-20 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-secondary to-transparent z-20 pointer-events-none"></div>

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

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredProducts.map((producto, idx) => (
                <div key={producto.idProductos} className="group cursor-pointer">
                  <div className="relative aspect-[3/4] rounded-3xl overflow-hidden mb-6 bg-gray-900 border border-white/10">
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
                  <h4 className="font-bold text-lg text-white mb-1">{producto.nombre}</h4>
                  <p className="text-accent font-semibold">${producto.precio.toLocaleString()}</p>
                </div>
              ))}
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
            <div className="max-w-4xl mx-auto text-center">
              <span className="text-accent font-bold tracking-[0.3em] text-sm block mb-6">
                NUESTRA ESENCIA
              </span>
              <h3 className="text-5xl md:text-7xl font-black mb-12 uppercase text-primary leading-tight">
                QUE BUSCAMOS EN NUESTROS CLIENTES
              </h3>
              <p className="text-xl md:text-2xl text-primary/70 leading-relaxed font-light max-w-3xl mx-auto">
                En Toxxic City, no solo vendemos ropa; ofrecemos una identidad. Buscamos personas que rompan las reglas, que se sientan cómodas en su piel y que vean en el estilo urbano una forma de expresión sin límites.
              </p>
            </div>

            {/* Premium Testimonial Carousel (Floating, No Card) */}
            <div className="animate-up mt-24 relative min-h-[500px]">

              {testimonials.map((item, index) => (
                <div
                  key={item.id}
                  className={`absolute inset-0 flex flex-col md:flex-row gap-12 md:gap-24 items-center justify-center transition-all duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 translate-y-0 z-10' : 'opacity-0 translate-y-10 z-0'}`}
                >
                  <div className="relative w-full max-w-[350px] md:max-w-[400px] flex-shrink-0">
                    <div className="w-full aspect-[3/4] md:aspect-square bg-gray-100 rounded-[30px] relative z-10 overflow-hidden shadow-2xl">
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
                    <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-accent/10 rounded-full blur-xl -z-10"></div>
                    <div className="absolute -top-6 -left-6 w-32 h-32 border-l-[1px] border-t-[1px] border-primary/20 rounded-tl-[40px] z-0"></div>
                  </div>

                  <div className="flex-1 text-center md:text-left max-w-xl">
                    <div className="flex justify-center md:justify-start gap-1 mb-6 text-accent text-2xl">
                      {[1, 2, 3, 4, 5].map(i => <span key={i}>★</span>)}
                    </div>

                    <p className="text-2xl md:text-4xl text-primary leading-tight font-light mb-8 italic">
                      &quot;{item.quote}&quot;
                    </p>

                    <div>
                      <h4 className="text-3xl font-black text-primary uppercase m-0">{item.name}</h4>
                      <span className="text-accent font-bold tracking-[0.2em] text-sm block mt-2">{item.role}</span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Navigation Dots */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-4 items-center">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${idx === currentSlide ? 'w-12 bg-accent' : 'w-2 bg-primary/20 hover:bg-primary/40'}`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
