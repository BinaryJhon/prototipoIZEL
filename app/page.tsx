import Image from "next/image";
import { Heart, Zap, ShieldCheck, Target, BarChart3, MessageCircle } from 'lucide-react';

export default function Home() {
  return (
    <main
      className="min-h-screen"
      style={{ fontFamily: "var(--font-dm-sans)", color: "#2A5A3B" }}
    >
      {/* HERO */}
      <section
        className="flex flex-col items-center justify-center text-center px-6"
        style={{ padding: "60px 24px", borderBottom: "1px solid rgba(42,90,59,0.2)" }}
      >
        <p
          style={{
            fontSize: "11px",
            letterSpacing: "4px",
            textTransform: "uppercase",
            color: "#2A5A3B",
            fontWeight: 600,
            marginBottom: "28px",
          }}
        >
          Bienestar · Autoconocimiento
        </p>
        <div style={{ position: "relative", width: "100%", maxWidth: "340px", height: "240px", marginBottom: "24px" }}>
          <Image src="/logo.png" alt="IZEL Logo" fill sizes="340px" style={{ objectFit: "contain" }} priority />
        </div>
        <p
          style={{
            fontSize: "19px",
            fontWeight: 500,
            color: "#2A5A3B",
            lineHeight: 1.65,
            maxWidth: "380px",
            marginBottom: "12px",
          }}
        >
          No es que no puedas mejorar. Es que nadie te enseñó a entenderte.
        </p>
        <p style={{ fontSize: "13px", color: "rgba(42,90,59,0.6)", marginTop: "20px", fontWeight: 500 }}>
          No necesitas registrarte
        </p>
      </section>

      {/* PROBLEMA + SOLUCIÓN */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr", background: "rgba(42,90,59,0.1)", gap: "1px" }}>
        <section style={{ backgroundColor: "#2A5A3B", padding: "48px 24px" }}>
          <div style={{ width: "32px", height: "2px", background: "rgba(248,244,235,0.4)", marginBottom: "24px" }} />
          <p style={{ fontSize: "11px", letterSpacing: "3px", textTransform: "uppercase", color: "rgba(248,244,235,0.7)", fontWeight: 700, marginBottom: "20px" }}>
            El problema
          </p>
          <h2
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "32px",
              fontWeight: 700,
              fontStyle: "italic",
              color: "#F8F4EB",
              marginBottom: "20px",
              lineHeight: 1.15,
            }}
          >
            Algo no<br />está bien
          </h2>
          <div style={{ fontSize: "16px", fontWeight: 400, color: "rgba(248,244,235,0.9)", lineHeight: 1.8 }}>
            <p>En México, millones viven con estrés, ansiedad o problemas de salud sin saber por dónde empezar.</p>
            <p style={{ marginTop: "16px", color: "#F8F4EB", fontWeight: 600 }}>No es falta de disciplina. Es falta de claridad.</p>
          </div>
        </section>

        <section style={{ backgroundColor: "#2A5A3B", padding: "48px 24px", borderTop: "1px solid rgba(248,244,235,0.05)" }}>
          <div style={{ width: "32px", height: "2px", background: "rgba(248,244,235,0.4)", marginBottom: "24px" }} />
          <p style={{ fontSize: "11px", letterSpacing: "3px", textTransform: "uppercase", color: "rgba(248,244,235,0.7)", fontWeight: 700, marginBottom: "20px" }}>
            La solución
          </p>
          <h2
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "32px",
              fontWeight: 700,
              fontStyle: "italic",
              color: "#F8F4EB",
              marginBottom: "20px",
              lineHeight: 1.15,
            }}
          >
            IZEL te<br />acompaña
          </h2>
          <div style={{ fontSize: "16px", fontWeight: 400, color: "rgba(248,244,235,0.9)", lineHeight: 1.8 }}>
            <p>No es otra app de hábitos. Es una mascota que escucha lo que sientes y analiza tu día.</p>
            <p style={{ marginTop: "16px", color: "#F8F4EB", fontWeight: 600 }}>Entenderte es el primer paso para cambiar.</p>
          </div>
        </section>
      </div>

      {/* METODOLOGÍA */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr", borderBottom: "1px solid rgba(42,90,59,0.1)", background: "transparent" }}>
        <section style={{ padding: "48px 24px" }}>
          <div style={{ width: "32px", height: "2px", background: "rgba(42,90,59,0.4)", marginBottom: "24px" }} />
          <p style={{ fontSize: "11px", letterSpacing: "3px", textTransform: "uppercase", color: "rgba(42,90,59,0.7)", fontWeight: 700, marginBottom: "20px" }}>
            Metodología
          </p>
          <h2
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "32px",
              fontWeight: 700,
              fontStyle: "italic",
              color: "#2A5A3B",
              marginBottom: "20px",
              lineHeight: 1.15,
            }}
          >
            El equilibrio<br />en seis ejes
          </h2>
          <div style={{ fontSize: "18px", fontWeight: 400, color: "rgba(42,90,59,0.8)", lineHeight: 1.8 }}>
            <p>No medimos pasos, medimos vida. IZEL analiza tu día a través de seis dimensiones clave para ofrecerte una visión real de tu salud física y mental.</p>
            <p style={{ marginTop: "16px", color: "#2A5A3B", fontWeight: 600 }}>Un enfoque verdaderamente integral.</p>
          </div>
        </section>

        <section style={{ padding: "48px 24px", borderTop: "1px solid rgba(42,90,59,0.1)", display: "flex", flexDirection: "column", justifyContent: "center" }}>
           <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px 24px" }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', color: "#2A5A3B" }}>
                <Heart size={28} opacity={0.6} />
                <span style={{ fontWeight: 600, fontSize: '18px' }}>Ánimo</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', color: "#2A5A3B" }}>
                <Zap size={28} opacity={0.6} />
                <span style={{ fontWeight: 600, fontSize: '18px' }}>Movimiento</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', color: "#2A5A3B" }}>
                <ShieldCheck size={28} opacity={0.6} />
                <span style={{ fontWeight: 600, fontSize: '18px' }}>Nutrición</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', color: "#2A5A3B" }}>
                <Target size={28} opacity={0.6} />
                <span style={{ fontWeight: 600, fontSize: '18px' }}>Mente</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', color: "#2A5A3B" }}>
                <BarChart3 size={28} opacity={0.6} />
                <span style={{ fontWeight: 600, fontSize: '18px' }}>Constancia</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', color: "#2A5A3B" }}>
                <MessageCircle size={28} opacity={0.6} />
                <span style={{ fontWeight: 600, fontSize: '18px' }}>Conexión</span>
              </div>
           </div>
        </section>
      </div>

      {/* HERRAMIENTAS */}
      <section style={{ padding: "48px 24px", borderBottom: "1px solid rgba(42,90,59,0.1)" }}>
        <div style={{ width: "32px", height: "2px", background: "rgba(42,90,59,0.4)", marginBottom: "24px", marginLeft: "auto", marginRight: "auto" }} />
        <p style={{ fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", color: "rgba(42,90,59,0.55)", fontWeight: 700, marginBottom: "20px", textAlign: "center" }}>
          Herramientas
        </p>
        <h2
          style={{
            fontFamily: "var(--font-playfair)",
            fontSize: "30px",
            fontWeight: 700,
            fontStyle: "italic",
            color: "#2A5A3B",
            marginBottom: "36px",
            textAlign: "center"
          }}
        >
          Todo en un solo lugar
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '48px', maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ marginBottom: '20px', color: '#2A5A3B', opacity: 0.8, display: 'flex', justifyContent: 'center' }}>
              <MessageCircle size={42} />
            </div>
            <h3 style={{ fontFamily: 'var(--font-playfair)', fontSize: '26px', fontStyle: 'italic', fontWeight: 700, marginBottom: '12px', color: '#2A5A3B' }}>Chat Consciente</h3>
            <p style={{ fontSize: '16px', color: 'rgba(42,90,59,0.7)', lineHeight: 1.6 }}>Habla con tu guía sobre tu día. Nuestra IA detecta automáticamente tus comidas y estado de ánimo.</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ marginBottom: '20px', color: '#2A5A3B', opacity: 0.8, display: 'flex', justifyContent: 'center' }}>
              <Target size={42} />
            </div>
            <h3 style={{ fontFamily: 'var(--font-playfair)', fontSize: '26px', fontStyle: 'italic', fontWeight: 700, marginBottom: '12px', color: '#2A5A3B' }}>Foco Profundo</h3>
            <p style={{ fontSize: '16px', color: 'rgba(42,90,59,0.7)', lineHeight: 1.6 }}>Sesiones de concentración inspiradas en ritmos naturales para mejorar tu productividad.</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ marginBottom: '20px', color: '#2A5A3B', opacity: 0.8, display: 'flex', justifyContent: 'center' }}>
              <BarChart3 size={42} />
            </div>
            <h3 style={{ fontFamily: 'var(--font-playfair)', fontSize: '26px', fontStyle: 'italic', fontWeight: 700, marginBottom: '12px', color: '#2A5A3B' }}>Progreso Real</h3>
            <p style={{ fontSize: '16px', color: 'rgba(42,90,59,0.7)', lineHeight: 1.6 }}>Visualiza cómo tus acciones diarias afectan tu salud avanzada, desde el estrés hasta tu energía.</p>
          </div>
        </div>
      </section>

      {/* MASCOTAS */}
      <section style={{ padding: "48px 24px" }}>
        <div style={{ width: "32px", height: "2px", background: "rgba(42,90,59,0.4)", marginBottom: "24px" }} />
        <p style={{ fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", color: "rgba(42,90,59,0.55)", fontWeight: 700, marginBottom: "20px" }}>
          Tu compañero
        </p>
        <h2
          style={{
            fontFamily: "var(--font-playfair)",
            fontSize: "32px",
            fontWeight: 700,
            fontStyle: "italic",
            color: "#2A5A3B",
            marginBottom: "32px",
          }}
        >
          Elige tu guía
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))", gap: "12px" }}>
          {[
            { image: "/animales/Aguila Real.png", name: "Águila Real" },
            { image: "/animales/Ajolote Oficial.png", name: "Ajolote", scale: 1.3 },
            { image: "/animales/Cacomixtle Oficial.png", name: "Cacomixtle" },
            { image: "/animales/Cenzontle.png", name: "Cenzontle" },
            { image: "/animales/Iguana Espinosa.png", name: "Iguana Espinosa" },
            { image: "/animales/Jaguar Oficial.png", name: "Jaguar", scale: 1.3 },
            { image: "/animales/Lobo Mexicano.png", name: "Lobo Mexicano" },
            { image: "/animales/Mariposa Monarca.png", name: "Mariposa Monarca", scale: 1.3 },
            { image: "/animales/Mono Aullador.png", name: "Mono Aullador" },
            { image: "/animales/Murcielago Frutero.png", name: "Murciélago Frutero" },
            { image: "/animales/Ocelote.png", name: "Ocelote" },
            { image: "/animales/Oso Hormiguero Sedoso.png", name: "Oso Hormiguero" },
            { image: "/animales/Quetzal Oficial.png", name: "Quetzal", scale: 1.3 },
            { image: "/animales/Sapo de Cresta Grande.png", name: "Sapo de Cresta Grande" },
            { image: "/animales/Tecolote.png", name: "Tecolote" },
            { image: "/animales/Teporingo.png", name: "Teporingo" },
            { image: "/animales/Tlacuache.png", name: "Tlacuache" },
            { image: "/animales/Vaquita Marina.PNG", name: "Vaquita Marina" },
            { image: "/animales/Víbora Cascabel.png", name: "Víbora Cascabel" },
            { image: "/animales/Xoloitzcuintle Oficial.png", name: "Xoloitzcuintle" },
          ].map((pet, index) => (
            <div
              key={pet.name}
              style={{
                background: "#FFFFFF",
                border: "1px solid rgba(42,90,59,0.15)",
                borderRadius: "12px",
                padding: "20px 16px",
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
                boxShadow: "0 4px 12px rgba(42,90,59,0.05)"
              }}
            >
              <div 
                className="animate-floating-pet"
                style={{ 
                  position: "relative", 
                  width: "100%", 
                  height: "80px", 
                  marginBottom: "16px",
                  animationDelay: `${index * 0.15}s`
                }}
              >
                <Image src={pet.image} alt={pet.name} fill sizes="100px" style={{ objectFit: "contain", transform: pet.scale ? `scale(${pet.scale})` : "none" }} />
              </div>
              <span style={{ fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: "#2A5A3B", fontWeight: 700 }}>
                {pet.name}
              </span>
            </div>
          ))}
        </div>
        <p style={{ fontSize: "18px", color: "rgba(42,90,59,0.8)", marginTop: "24px", fontStyle: "italic", fontWeight: "bold" }}>
          Cada mascota tiene una personalidad distinta.
        </p>
      </section>

      {/* CTA */}
      <section style={{ padding: "60px 24px", textAlign: "center", backgroundColor: "#2A5A3B" }}>
        <p
          style={{
            fontFamily: "var(--font-playfair)",
            fontSize: "28px",
            fontWeight: 700,
            fontStyle: "italic",
            color: "#FDF9F1",
            marginBottom: "36px",
          }}
        >
          "Empieza a entenderte hoy."
        </p>

        <a
          href="/onboarding"
          style={{
            display: "inline-block",
            background: "#4CA861",
            color: "#FFFFFF",
            padding: "16px 52px",
            borderRadius: "4px",
            fontSize: "13px",
            fontWeight: 600,
            letterSpacing: "2px",
            textTransform: "uppercase",
            textDecoration: "none",
            fontFamily: "var(--font-dm-sans)",
            boxShadow: "0 0 12px rgba(76, 168, 97, 0.4), 0 4px 10px rgba(76, 168, 97, 0.2)",
            transition: "all 0.3s ease"
          }}
        >
          Comenzar ahora.
        </a>
      </section>
    </main >
  );
}
