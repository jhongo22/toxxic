"use client";

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useToast } from '@/components/Toast';

export default function Contact() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    mensaje: '',
  });
  const { showToast } = useToast();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.nombre || !formData.email || !formData.mensaje) {
      showToast('Por favor completa todos los campos obligatorios', 'error');
      return;
    }

    showToast('¡Mensaje enviado con éxito! Nos contactaremos pronto.', 'success');

    setFormData({
      nombre: '',
      email: '',
      telefono: '',
      mensaje: '',
    });
  };

  return (
    <>
      <Header />

      <main className="bg-secondary text-primary min-h-screen">
        {/* Contact Hero */}
        <section className="pt-40 pb-24 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-accent/5 blur-[100px] rounded-full pointer-events-none"></div>

          <div className="container-custom relative z-10">
            <span className="animate-up block text-sm font-bold tracking-[0.3em] text-accent mb-6 uppercase">
              ESTAMOS AQUÍ
            </span>
            <h1 className="animate-up text-[10vw] md:text-[8rem] font-black leading-[0.8] tracking-tighter uppercase mb-6">
              <span className="text-accent">¿TIENES</span>
              <br />
              <span className="text-primary">DUDAS?</span>
            </h1>
            <p className="text-lg text-primary/60 mt-6 max-w-2xl mx-auto font-light leading-relaxed">
              Estamos aquí para asesorarte en tu compra o resolver cualquier inquietud sobre Toxxic.
            </p>
          </div>
        </section>

        {/* Contact Form & Info Section */}
        <section className="pb-32">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">

              {/* Left Column - Form */}
              <div className="bg-white p-12 md:p-16 rounded-[40px] shadow-2xl border border-gray-100 animate-up">
                <h2 className="text-3xl md:text-4xl font-black mb-12 text-primary text-center uppercase">
                  ENVÍANOS UN MENSAJE
                </h2>

                <form onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block mb-3 text-xs font-bold text-primary/60 uppercase tracking-widest">
                        Nombre completo
                      </label>
                      <input
                        type="text"
                        name="nombre"
                        className="w-full bg-gray-50 border border-gray-200 px-6 py-4 rounded-2xl text-primary outline-none focus:border-accent focus:bg-white transition-all"
                        value={formData.nombre}
                        onChange={handleChange}
                        required
                        placeholder="Ej: Juan Pérez"
                      />
                    </div>
                    <div>
                      <label className="block mb-3 text-xs font-bold text-primary/60 uppercase tracking-widest">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        className="w-full bg-gray-50 border border-gray-200 px-6 py-4 rounded-2xl text-primary outline-none focus:border-accent focus:bg-white transition-all"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="tu@email.com"
                      />
                    </div>
                  </div>

                  <div className="mb-6">
                    <label className="block mb-3 text-xs font-bold text-primary/60 uppercase tracking-widest">
                      Teléfono (opcional)
                    </label>
                    <input
                      type="tel"
                      name="telefono"
                      className="w-full bg-gray-50 border border-gray-200 px-6 py-4 rounded-2xl text-primary outline-none focus:border-accent focus:bg-white transition-all"
                      value={formData.telefono}
                      onChange={handleChange}
                      placeholder="+57 300 000 0000"
                    />
                  </div>

                  <div className="mb-8">
                    <label className="block mb-3 text-xs font-bold text-primary/60 uppercase tracking-widest">
                      Tu mensaje
                    </label>
                    <textarea
                      name="mensaje"
                      rows={6}
                      className="w-full bg-gray-50 border border-gray-200 px-6 py-4 rounded-2xl text-primary outline-none focus:border-accent focus:bg-white transition-all resize-none"
                      value={formData.mensaje}
                      onChange={handleChange}
                      required
                      placeholder="¿En qué podemos ayudarte?"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn-accent w-full py-5 text-base font-bold uppercase tracking-widest"
                  >
                    ENVIAR MENSAJE
                  </button>
                </form>
              </div>

              {/* Right Column - Contact Info Cards Stacked */}
              <div className="flex flex-col gap-6 animate-up [animation-delay:200ms]">
                {[
                  { icon: '📍', label: 'UBICACIÓN', content: 'Medellín, Colombia' },
                  { icon: '📞', label: 'TELÉFONO', content: '+57 314 665 3682' },
                  { icon: '📧', label: 'EMAIL', content: 'ToxxicStreet@gmail.com' }
                ].map((item, idx) => (
                  <div key={idx} className="animate-up" style={{ animationDelay: `${(idx + 2) * 100}ms` }}>
                    <div className="bg-white p-10 rounded-[30px] text-center border border-gray-100 hover:border-accent/30 transition-all duration-300 shadow-lg hover:shadow-2xl group">
                      <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                      <h4 className="text-xs font-black text-accent uppercase tracking-[0.2em] mb-3">{item.label}</h4>
                      <p className="text-lg text-primary font-semibold">{item.content}</p>
                    </div>
                  </div>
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
