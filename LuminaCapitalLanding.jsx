export default function LuminaCapitalLanding() { return ( <div className="min-h-screen bg-white text-gray-900 p-6 md:p-12"> <div className="max-w-5xl mx-auto space-y-16"> {/* HERO */} <section className="text-center space-y-6"> <h1 className="text-4xl md:text-6xl font-bold tracking-tight"> Lúmina Capital </h1> <p className="text-xl md:text-2xl text-gray-600"> Arquitectura de patrimonio inmobiliario y rentas inteligentes </p> <p className="text-gray-500 max-w-2xl mx-auto"> No somos una inmobiliaria. Diseñamos, estructuramos y optimizamos activos inmobiliarios para convertirlos en sistemas de generación de riqueza sostenibles. </p> </section>

{/* PROBLEMA */}
    <section className="space-y-4">
      <h2 className="text-2xl md:text-3xl font-semibold">El problema del mercado inmobiliario</h2>
      <p className="text-gray-600">
        El mercado está saturado de inmobiliarias tradicionales que solo intermedian compra y arriendo.
        La mayoría de propietarios tiene activos subutilizados y rentabilidades bajas.
      </p>
    </section>

    {/* PROPUESTA */}
    <section className="space-y-4">
      <h2 className="text-2xl md:text-3xl font-semibold">Nuestra propuesta</h2>
      <p className="text-gray-600">
        Convertimos inmuebles en estructuras de rentabilidad inteligente mediante análisis, diseño
        estratégico, optimización operativa y estructuración legal.
      </p>
    </section>

    {/* SERVICIOS */}
    <section className="space-y-6">
      <h2 className="text-2xl md:text-3xl font-semibold">Servicios</h2>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="border rounded-2xl p-6 space-y-2">
          <h3 className="font-semibold text-lg">Diseño de Patrimonio</h3>
          <p className="text-sm text-gray-600">
            Diagnóstico + estrategia inmobiliaria + estructura legal.
          </p>
          <p className="font-semibold">Desde $1.500.000 COP</p>
        </div>

        <div className="border rounded-2xl p-6 space-y-2">
          <h3 className="font-semibold text-lg">Optimización de Inmuebles</h3>
          <p className="text-sm text-gray-600">
            Conversión a Airbnb o renta híbrida con maximización de ingresos.
          </p>
          <p className="font-semibold">Desde $4.000.000 COP</p>
        </div>

        <div className="border rounded-2xl p-6 space-y-2">
          <h3 className="font-semibold text-lg">Estructuración de Inversión</h3>
          <p className="text-sm text-gray-600">
            Diseño de proyectos inmobiliarios con inversionistas.
          </p>
          <p className="font-semibold">Desde 3% del capital estructurado</p>
        </div>
      </div>
    </section>

    {/* DIFERENCIAL */}
    <section className="space-y-4">
      <h2 className="text-2xl md:text-3xl font-semibold">Nuestro diferencial</h2>
      <ul className="list-disc pl-6 text-gray-600 space-y-2">
        <li>No intermediamos propiedades: diseñamos estrategias</li>
        <li>No administramos arriendos: optimizamos rentabilidad</li>
        <li>No vendemos inmuebles: estructuramos patrimonio</li>
      </ul>
    </section>

    {/* CTA */}
    <section className="text-center space-y-4">
      <h2 className="text-2xl md:text-3xl font-semibold">
        Convierte tu inmueble en un activo inteligente
      </h2>
      <p className="text-gray-600">
        Agenda una asesoría inicial con Lúmina Capital
      </p>
      <button className="px-6 py-3 rounded-2xl bg-black text-white">
        Solicitar asesoría
      </button>
    </section>
  </div>
</div>

); }
