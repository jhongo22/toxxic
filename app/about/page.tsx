import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import Image from 'next/image';

export default function About() {
  return (
    <>
      <Header />

      <main className="bg-secondary text-primary min-h-screen">
        {/* About Hero */}
        <section className="pt-40 pb-24 text-center relative overflow-hidden">
          {/* Background Accents */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 blur-[100px] rounded-full pointer-events-none"></div>

          <div className="container-custom relative z-10">
            <span className="animate-up block text-sm font-bold tracking-[0.3em] text-accent mb-6 uppercase">
              NUESTRA ESENCIA
            </span>
            <h1 className="animate-up text-[10vw] md:text-[7.5rem] font-black leading-[0.9] tracking-tighter text-accent uppercase mb-0">
              MÁS QUE ROPA,<br /><span className="text-primary">UNA ACTITUD.</span>
            </h1>
          </div>
        </section>

        {/* Value Cards - Now White BG and Above History */}
        <section className="py-32 bg-secondary text-primary">
          <div className="container-custom">
            <div className="text-center mb-20">
              <h2 className="animate-up text-5xl md:text-6xl font-black text-primary uppercase tracking-tight">
                NUESTROS PILARES
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: '/Toxxic/images/iconos/calidad_radical.gif', title: 'Calidad Implacable', desc: 'Materiales seleccionados bajo los más altos estándares para durar en el tiempo.' },
                { icon: '/Toxxic/images/iconos/diseño_radical.gif', title: 'Diseño Radical', desc: 'Creaciones únicas que rompen la monotonía del streetwear convencional.' },
                { icon: '/Toxxic/images/iconos/energia_urbana.gif', title: 'Energía Urbana', desc: 'Inspirados por el ritmo frenético de la ciudad y el arte callejero.' }
              ].map((item, idx) => (
                <div key={idx} className="animate-up" style={{ animationDelay: `${idx * 200}ms` }}>
                  <div className="bg-white p-12 rounded-[40px] text-center h-full border border-gray-100 hover:border-accent/30 transition-all duration-300 shadow-lg hover:shadow-2xl group">
                    <div className="mb-8 transform group-hover:scale-110 transition-transform duration-300 flex justify-center">
                      <img src={item.icon} alt={item.title} className="w-20 h-20 object-contain" />
                    </div>
                    <h3 className="text-2xl font-extrabold mb-5 text-accent uppercase">{item.title}</h3>
                    <p className="text-lg text-primary/60 leading-relaxed font-light">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-24">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="animate-up relative flex justify-center lg:justify-start">
                <div className="relative w-full max-w-[500px] aspect-square lg:aspect-auto">
                  <Image
                    src="/Toxxic/images/Logo2.png"
                    alt="Toxxic Logo"
                    width={500}
                    height={500}
                    className="w-full h-auto drop-shadow-xl-accent object-contain"
                  />
                </div>
              </div>
              <div className="animate-up [animation-delay:200ms] lg:pl-10">
                <h2 className="text-4xl md:text-5xl font-black mb-8 text-accent uppercase">
                  Nuestra Historia
                </h2>
                <p className="text-xl leading-relaxed mb-6 font-light text-primary/70">
                  Toxxic nació de las calles, la pasión por el estilo urbano y el deseo insaciable de libertad. No somos solo una marca; somos el eco de una generación que no pide permiso para ser.
                </p>
                <p className="text-xl leading-relaxed mb-10 font-light text-primary/70">
                  Cada costura, cada diseño y cada caída está pensada para ofrecer no solo calidad premium, sino una armadura de actitud para el día a día. Estamos aquí para quienes ven en la moda una forma de rebelión silenciosa.
                </p>
                <Link href="/contact" className="btn-accent text-lg px-12 py-5 tracking-widest uppercase font-bold">
                  CONECTA CON NOSOTROS
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
