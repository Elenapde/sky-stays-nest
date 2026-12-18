import type { Locale } from "./i18n";

/**
 * Textos críticos (navegación, buscador, resultados y títulos de página) en
 * los tres idiomas. No dependen del traductor automático.
 */
const es = {
  nav: {
    main: "Principal",
    home: "Sky Stays — inicio",
    language: "Idioma",
    openMenu: "Abrir menú",
    book: "Reservar",
    availability: "Ver disponibilidad",
    whatsapp: "Hablar por WhatsApp",
    corporate: "Corporate & Long Stay",
    guide: "Guía de Asunción",
    experiences: "Experiencias",
    labels: { Alojamientos: "Alojamientos", Todos: "Todos", Edificios: "Edificios", Ubicaciones: "Ubicaciones" } as Record<string, string>,
  },
  search: {
    title: "Encontrá tu estadía",
    checkIn: "Check-in",
    checkOut: "Check-out",
    guests: "Huéspedes",
    guest1: "huésped",
    guestN: "huéspedes",
    submit: "Buscar",
    quick: "Accesos rápidos",
    presets: { weekend: "Fin de semana", dayuse: "Day Use", business: "Negocios", longstay: "Long Stay" },
    errDates: "Elegí las fechas de check-in y check-out.",
    errOrder: "El check-out tiene que ser posterior al check-in.",
  },
  results: {
    kicker: "Alquiler de departamentos en Asunción",
    titleDated: "Disponibles para tus fechas.",
    titleAll: "Todos nuestros alojamientos.",
    loading: "Buscando alojamientos…",
    error: "No pudimos cargar los alojamientos en este momento.",
    retry: "Reintentar",
    whatsapp: "Consultar por WhatsApp",
    empty: "No encontramos alojamientos disponibles para esa búsqueda.",
    emptyHelp: "Probá con otras fechas o escribinos y te ayudamos a encontrar opciones.",
  },
  card: {
    bedroom1: "dormitorio",
    bedroomN: "dormitorios",
    bed1: "cama",
    bedN: "camas",
    from: "Desde",
    night: "noche",
    availability: "Ver disponibilidad",
    photoMissing: "Foto no disponible",
    amenities: { Piscina: "Piscina", Gimnasio: "Gimnasio", Coworking: "Coworking", Quincho: "Quincho", Minimarket: "Minimarket", WiFi: "WiFi" } as Record<string, string>,
  },
  home: {
    kicker: "Hospedaje temporal en Asunción",
    h1: "Alquiler de departamentos en Asunción con servicio de hotel.",
    h1b: "Vivilo como si fuera tuyo.",
    lead: "La comodidad de un departamento, con servicios hoteleros y atención 24/7. Estadías flexibles en las mejores ubicaciones de Asunción. Una alternativa a los hoteles en Asunción, con reserva directa.",
    featuredKicker: "Alojamientos",
    featuredTitle: "Elegí dónde querés quedarte.",
    featuredAll: "Ver todos los alojamientos",
    featuredError: "No pudimos cargar los alojamientos en este momento. Escribinos por WhatsApp y te ayudamos.",
    swipe: "Deslizá para ver más alojamientos",
  },
  footer: {
    blurb: "Hospedaje temporal en Asunción. La comodidad de un departamento, con servicios hoteleros y atención 24/7.",
  },
  meta: {
    home: {
      title: "Alquiler de departamentos en Asunción con servicio de hotel | Sky Stays",
      description: "Departamentos equipados en Asunción con servicios hoteleros, check-in digital y atención 24/7. Reservá directo tu estadía en Villa Morra, Ycuá Satí o Recoleta.",
    },
    stays: {
      title: "Alquiler de departamentos en Asunción | Sky Rooms y Sky Suites — Sky Stays",
      description: "Buscá departamentos con servicio hotelero en Asunción por fecha y cantidad de huéspedes. Reservá directo con Sky Stays.",
    },
    corporate: {
      title: "Corporate & Long Stay | Estadías prolongadas en Asunción — Sky Stays",
      description: "Departamentos equipados en Asunción para empresas y profesionales: Corporate Stay y Long Stay con tarifas especiales desde 7 noches, facturación a empresa, workspace y ubicaciones corporativas.",
    },
    guide: {
      title: "Guía de Asunción | Barrios, gastronomía y consejos — Sky Stays",
      description: "Guía de Asunción para huéspedes de Sky Stays: barrios (Villa Morra, Ycuá Satí, Recoleta), gastronomía, compras, negocios y consejos prácticos para aprovechar tu estadía.",
    },
    river: {
      title: "Sky Stays On The River | Paseos privados en yate en Asunción",
      description: "Paseos privados por el río Paraguay con Sky Stays.",
    },
  },
};

export type Dict = typeof es;

const pt: Dict = {
  nav: {
    main: "Principal",
    home: "Sky Stays — início",
    language: "Idioma",
    openMenu: "Abrir menu",
    book: "Reservar",
    availability: "Ver disponibilidade",
    whatsapp: "Falar pelo WhatsApp",
    corporate: "Corporate & Long Stay",
    guide: "Guia de Assunção",
    experiences: "Experiências",
    labels: { Alojamientos: "Acomodações", Todos: "Todas", Edificios: "Edifícios", Ubicaciones: "Localizações" },
  },
  search: {
    title: "Encontre a sua estadia",
    checkIn: "Check-in",
    checkOut: "Check-out",
    guests: "Hóspedes",
    guest1: "hóspede",
    guestN: "hóspedes",
    submit: "Buscar",
    quick: "Acessos rápidos",
    presets: { weekend: "Fim de semana", dayuse: "Day Use", business: "Negócios", longstay: "Long Stay" },
    errDates: "Escolha as datas de check-in e check-out.",
    errOrder: "O check-out deve ser posterior ao check-in.",
  },
  results: {
    kicker: "Aluguel de apartamentos em Assunção",
    titleDated: "Disponíveis para as suas datas.",
    titleAll: "Todas as nossas acomodações.",
    loading: "Buscando acomodações…",
    error: "Não foi possível carregar as acomodações neste momento.",
    retry: "Tentar novamente",
    whatsapp: "Consultar pelo WhatsApp",
    empty: "Não encontramos acomodações disponíveis para essa busca.",
    emptyHelp: "Tente outras datas ou escreva para nós e ajudamos você a encontrar opções.",
  },
  card: {
    bedroom1: "quarto",
    bedroomN: "quartos",
    bed1: "cama",
    bedN: "camas",
    from: "A partir de",
    night: "noite",
    availability: "Ver disponibilidade",
    photoMissing: "Foto indisponível",
    amenities: { Piscina: "Piscina", Gimnasio: "Academia", Coworking: "Coworking", Quincho: "Churrasqueira", Minimarket: "Minimercado", WiFi: "WiFi" },
  },
  home: {
    kicker: "Hospedagem temporária em Assunção",
    h1: "Aluguel de apartamentos em Assunção com serviço de hotel.",
    h1b: "Viva como se fosse seu.",
    lead: "O conforto de um apartamento, com serviços de hotel e atendimento 24 horas. Estadias flexíveis nas melhores localizações de Assunção. Uma alternativa aos hotéis em Assunção, com reserva direta.",
    featuredKicker: "Acomodações",
    featuredTitle: "Escolha onde você quer ficar.",
    featuredAll: "Ver todas as acomodações",
    featuredError: "Não foi possível carregar as acomodações neste momento. Escreva pelo WhatsApp e ajudamos você.",
    swipe: "Deslize para ver mais acomodações",
  },
  footer: {
    blurb: "Hospedagem temporária em Assunção. O conforto de um apartamento, com serviços de hotel e atendimento 24 horas.",
  },
  meta: {
    home: {
      title: "Aluguel de apartamentos em Assunção com serviço de hotel | Sky Stays",
      description: "Apartamentos equipados em Assunção com serviços de hotel, check-in digital e atendimento 24 horas. Reserve direto a sua estadia em Villa Morra, Ycuá Satí ou Recoleta.",
    },
    stays: {
      title: "Aluguel de apartamentos em Assunção | Sky Rooms e Sky Suites — Sky Stays",
      description: "Busque apartamentos com serviço de hotel em Assunção por data e número de hóspedes. Reserve direto com a Sky Stays.",
    },
    corporate: {
      title: "Corporate & Long Stay | Estadias prolongadas em Assunção — Sky Stays",
      description: "Apartamentos equipados em Assunção para empresas e profissionais: Corporate Stay e Long Stay com tarifas especiais a partir de 7 noites, faturamento para empresas, workspace e localizações corporativas.",
    },
    guide: {
      title: "Guia de Assunção | Bairros, gastronomia e dicas — Sky Stays",
      description: "Guia de Assunção para hóspedes da Sky Stays: bairros (Villa Morra, Ycuá Satí, Recoleta), gastronomia, compras, negócios e dicas práticas para aproveitar a sua estadia.",
    },
    river: {
      title: "Sky Stays On The River | Passeios privados de iate em Assunção",
      description: "Passeios privados pelo rio Paraguai com a Sky Stays.",
    },
  },
};

const en: Dict = {
  nav: {
    main: "Main",
    home: "Sky Stays — home",
    language: "Language",
    openMenu: "Open menu",
    book: "Book",
    availability: "Check availability",
    whatsapp: "Chat on WhatsApp",
    corporate: "Corporate & Long Stay",
    guide: "Asunción Guide",
    experiences: "Experiences",
    labels: { Alojamientos: "Stays", Todos: "All", Edificios: "Buildings", Ubicaciones: "Locations" },
  },
  search: {
    title: "Find your stay",
    checkIn: "Check-in",
    checkOut: "Check-out",
    guests: "Guests",
    guest1: "guest",
    guestN: "guests",
    submit: "Search",
    quick: "Quick picks",
    presets: { weekend: "Weekend", dayuse: "Day Use", business: "Business", longstay: "Long Stay" },
    errDates: "Choose your check-in and check-out dates.",
    errOrder: "Check-out must be after check-in.",
  },
  results: {
    kicker: "Apartment rentals in Asunción",
    titleDated: "Available for your dates.",
    titleAll: "All our stays.",
    loading: "Searching stays…",
    error: "We couldn't load the stays right now.",
    retry: "Try again",
    whatsapp: "Ask on WhatsApp",
    empty: "We couldn't find stays available for that search.",
    emptyHelp: "Try other dates or message us and we'll help you find options.",
  },
  card: {
    bedroom1: "bedroom",
    bedroomN: "bedrooms",
    bed1: "bed",
    bedN: "beds",
    from: "From",
    night: "night",
    availability: "Check availability",
    photoMissing: "Photo unavailable",
    amenities: { Piscina: "Pool", Gimnasio: "Gym", Coworking: "Coworking", Quincho: "BBQ area", Minimarket: "Minimarket", WiFi: "WiFi" },
  },
  home: {
    kicker: "Short-term stays in Asunción",
    h1: "Apartment rentals in Asunción with hotel service.",
    h1b: "Live it like it's yours.",
    lead: "The comfort of an apartment, with hotel services and 24/7 support. Flexible stays in the best locations in Asunción. An alternative to hotels in Asunción, with direct booking.",
    featuredKicker: "Stays",
    featuredTitle: "Choose where you want to stay.",
    featuredAll: "See all stays",
    featuredError: "We couldn't load the stays right now. Message us on WhatsApp and we'll help you.",
    swipe: "Swipe to see more stays",
  },
  footer: {
    blurb: "Short-term stays in Asunción. The comfort of an apartment, with hotel services and 24/7 support.",
  },
  meta: {
    home: {
      title: "Apartment rentals in Asunción with hotel service | Sky Stays",
      description: "Fully equipped apartments in Asunción with hotel services, digital check-in and 24/7 support. Book your stay direct in Villa Morra, Ycuá Satí or Recoleta.",
    },
    stays: {
      title: "Apartment rentals in Asunción | Sky Rooms and Sky Suites — Sky Stays",
      description: "Search apartments with hotel service in Asunción by date and number of guests. Book direct with Sky Stays.",
    },
    corporate: {
      title: "Corporate & Long Stay | Extended stays in Asunción — Sky Stays",
      description: "Equipped apartments in Asunción for companies and professionals: Corporate Stay and Long Stay with special rates from 7 nights, company invoicing, workspace and corporate locations.",
    },
    guide: {
      title: "Asunción Guide | Neighbourhoods, dining and tips — Sky Stays",
      description: "Asunción guide for Sky Stays guests: neighbourhoods (Villa Morra, Ycuá Satí, Recoleta), dining, shopping, business and practical tips to make the most of your stay.",
    },
    river: {
      title: "Sky Stays On The River | Private yacht trips in Asunción",
      description: "Private trips on the Paraguay River with Sky Stays.",
    },
  },
};

export const dict: Record<Locale, Dict> = { es, pt, en };
export type PageKey = keyof Dict["meta"];
