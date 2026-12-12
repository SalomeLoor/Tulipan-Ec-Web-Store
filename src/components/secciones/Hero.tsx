const Hero = () => {
  return (
    <section id="inicio" className="hero">
      <div className="contenedor hero-contenido">
        <div>
          <span className="ojo-de-texto">Tejidos a mano, con amor y dedicación.</span>
          <h1 className="hero-titulo">
            Bienvenida <em>a Tulipan Store Ec</em>
          </h1>
          <p className="hero-texto">
            En Tulipán tejemos amigurumis, bolsos, accesorios y prendas a pedido y totalmente personalizadas. Cada pieza nace de un
            ovillo y horas de trabajo manual, pensada para durar y para hacerte sentir diva y especial en cada momento.
          </p>
          <div className="hero-acciones">
            <a href="#catalogo" className="boton boton-primario">
              Ver catálogo
            </a>
            <a href="#contacto" className="boton boton-secundario">
              Personalizado
            </a>
          </div>
        </div>
        <div className="hero-vitrina">
          <div className="hero-vitrina-tarjeta"></div>
          <div className="hero-vitrina-tarjeta"></div>
          <div className="hero-vitrina-tarjeta"></div>
          <div className="hero-vitrina-tarjeta"></div>
        </div>
      </div>
    </section>
  )
}

export default Hero
