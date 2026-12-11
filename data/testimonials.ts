/**
 * Reseñas reales de clientes de Aura, tomadas tal cual de las historias destacadas de Instagram
 * (@aura.soft.solutions). No se corrigen ni se reescriben: si hace falta acortar, se corta entre
 * oraciones y se marca con […]. Para sumar una, agregarla acá con el texto original del cliente.
 */
export type Testimonial = {
  id: string;
  business: string;
  /** Rubro, en pocas palabras. */
  field: string;
  /** Dominio que se muestra y al que se enlaza. */
  site: string;
  url: string;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "orlux",
    business: "ORLUX Joyas Eternas",
    field: "Joyería",
    site: "orluxjoyas.com.ar",
    url: "https://orluxjoyas.com.ar/",
    quote:
      "Mi experiencia con Aura Soft Solutions fue verdaderamente excepcional. Desarrollar la página web de ORLUX significaba mucho más que crear una tienda online: era trasladar al mundo digital la identidad, la elegancia y la esencia de una marca que busca transmitir emociones a través de cada una de sus joyas. […] El resultado es una página sofisticada, moderna, intuitiva y con personalidad propia, que refleja los valores de ORLUX y está a la altura de lo que quiero transmitir a nuestros clientes.",
  },
  {
    id: "kawsay",
    business: "Kawsay Nutrientes",
    field: "Nutrientes para cultivo",
    site: "kawsaynutrientes.com.ar",
    url: "https://kawsaynutrientes.com.ar/",
    quote:
      "Quiero destacar especialmente el excelente trabajo realizado con la página web. Más allá del diseño y la presentación, lo que más valoro es la innovación y la funcionalidad que logró incorporar. La herramienta de dosificación es realmente un diferencial: permite ingresar la cantidad de agua y calcular automáticamente las dosis y todos los valores necesarios para realizar la aplicación de manera precisa y sencilla. […] ¡Excelente trabajo!",
  },
  {
    id: "twister",
    business: "Twister Seeds",
    field: "Genéticas de cannabis",
    site: "twisterseeds.com",
    url: "https://twisterseeds.com/",
    quote:
      "Muy conforme con el resultado y con la buena onda durante todo el proceso, captó al toque la estética que buscábamos para la tienda y nos asesoró en todo y fue agregando las cosas que le pedimos y quedaron espectaculares. Cumplió con los tiempos pactados, nos tuvo paciencia con los contratiempos y la web funciona bárbaro. Recomendadísimo!",
  },
  {
    id: "castelar",
    business: "Castelar Growshop",
    field: "Growshop",
    site: "castelargrowshop.ar",
    url: "https://www.castelargrowshop.ar/",
    quote:
      "¡Quiero agradecer y destacar el excelente trabajo que hizo con la página web de nuestro Grow Shop! Quedé encantada con el resultado: un diseño súper moderno, atractivo, con una hermosa combinación de colores y muy fácil de usar. Destaco especialmente su rapidez, dedicación, compromiso y atención a cada detalle. ¡Gracias por el profesionalismo y la buena predisposición! Sin dudas, un trabajo impecable y totalmente recomendable.",
  },
  {
    id: "jade",
    business: "Jade Burbujas",
    field: "Jabones artesanales · Segovia, España",
    site: "jadeburbujas.es",
    url: "https://jadeburbujas.es/",
    quote:
      "Excelente experiencia de principio a fin. Estamos encantados con el resultado de nuestra página web; ha superado todas nuestras expectativas en calidad, y facilidad de uso para nuestros clientes. Agradecemos muchísimo la dedicación, la comunicación fluida y el soporte brindado durante todo el proceso. Totalmente recomendados para cualquier negocio que busque dar un salto de calidad digital. Muy agradecidos por la profesionalidad y compromiso de Aura Soft Solutions.",
  },
];
