import React from "react";
import "./App.css";
import foto from "./foto.jpeg"; // 👈 Importa la imagen

function App() {
  return (
    <div className="app">
      <div className="card">
        <img
          src={foto} // 👈 Ahora sí funciona
          alt="Andrés Julián Suárez"
          className="avatar"
        />

        <h1 className="name">Andrés Julián Suárez Ortega</h1>
        <p className="role">
          Desarrollador Fullstack con enfoque en IA | Frontend | UX/UI
        </p>

        <section>
          <h2>Contacto</h2>
          <p>
            📧 <b>andresssuarez11@gmail.com</b>
            <br />
            📱 +57 318 525 1155
            <br />
            📍 Neiva, Huila – Colombia
          </p>
        </section>

        <section>
          <h2>Perfil Profesional</h2>
          <p>
            Técnico en Desarrollo de Software con experiencia en ventas de
            productos tangibles e intangibles en calle y de manera presencial.
            Me destaco por mi capacidad para asesorar de forma efectiva,
            comunicarme con claridad y cumplir objetivos comerciales. Además,
            cuento con formación en herramientas tecnológicas que potencian mi
            capacidad de análisis, organización y seguimiento comercial.
          </p>
        </section>

        <section>
          <h2>Experiencia Laboral</h2>

          <div className="job">
            <h3>Asesor Comercial – TECNOTIENDAS</h3>
            <span>2022 – 6 meses</span>
            <p>
              ● Comercialización de productos tangibles e intangibles en calle.
              <br />
              ● Venta directa de dispositivos móviles.
              <br />
              ● Cumplimiento de metas semanales, generando ingresos por
              comisiones entre $1.000.000 y $1.500.000 mensuales.
              <br />
              ● Atención al cliente y cierre de ventas bajo turnos rotativos de
              8 horas.
            </p>
          </div>

          <div className="job">
            <h3>Desarrollador Fullstack con enfoque en IA – Freelance</h3>
            <span>2023 – Actualidad</span>
            <p>
              ● Desarrollo de soluciones en Python orientadas a la automatización
              y análisis de datos.
              <br />
              ● Implementación de modelos de machine learning y creación de APIs
              REST con FastAPI.
              <br />
              ● Habilidades que aportan valor en la organización y seguimiento
              de indicadores comerciales.
            </p>
          </div>

          <div className="job">
            <h3>Desarrollador Frontend – Portafolio y Blog Personal</h3>
            <span>2022 – Actualidad</span>
            <p>
              ● Diseño de interfaces web responsivas y atractivas.
              <br />
              ● Mejora de experiencia de usuario y posicionamiento en buscadores.
              <br />
              ● Aplicación de buenas prácticas en desarrollo y atención al
              detalle.
            </p>
          </div>
        </section>

        <section>
          <h2>Formación Académica</h2>
          <p>
            <b>Tecnólogo en Desarrollo de Software</b>
            <br />
            Universidad Surcolombiana – En curso (Finalización estimada: 2025)
          </p>
        </section>

        <section>
          <h2>Cursos y Certificaciones</h2>
          <ul>
            <li>Curso Profesional de Python – Platzi</li>
            <li>Introducción a la Inteligencia Artificial – Google AI</li>
            <li>Machine Learning con Scikit-learn – Coursera</li>
            <li>Fundamentos de UX/UI – Platzi</li>
            <li>Desarrollo Frontend con React – Platzi</li>
          </ul>
        </section>

        <section>
          <h2>Idiomas</h2>
          <p>
            ● Español: Nativo <br />
            ● Inglés: Intermedio – Avanzado
          </p>
        </section>
      </div>
    </div>
  );
}

export default App;
