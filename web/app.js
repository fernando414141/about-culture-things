const LANGS=['en','es','pt'];
const pathLocale=()=>location.pathname.match(/^\/(es|pt)(?:\/|$)/)?.[1];
const localePath=(path,l=lang())=>(l==='en'?'':'/'+l)+path.replace(/^\/(es|pt)(?=\/|$)/,'');

const TOURS=[
  {
    "id": "shared",
    "price": 68.6,
    "hours": 6,
    "image": "/site/images/Cabo%20da%20Roca-640.webp",
    "title": {
      "en": "Sintra, Cabo da Roca & Cascais — Shared Tour",
      "pt": "Sintra, Cabo da Roca e Cascais — Tour partilhado",
      "es": "Sintra, Cabo da Roca y Cascais — Tour compartido"
    },
    "summary": {
      "en": "Discover Sintra and the Atlantic coast with a local guide in a small shared group.",
      "pt": "Descubra Sintra e a costa atlântica num grupo reduzido com guia local.",
      "es": "Descubre Sintra y la costa atlántica en grupo reducido con guía local."
    },
    "route": {
      "en": [
        "Meet in Lisbon (details confirmed after booking)",
        "Historic Sintra",
        "Cabo da Roca",
        "Cascais",
        "Return to Lisbon"
      ],
      "pt": [
        "Encontro em Lisboa (detalhes após a reserva)",
        "Centro histórico de Sintra",
        "Cabo da Roca",
        "Cascais",
        "Regresso a Lisboa"
      ],
      "es": [
        "Encuentro en Lisboa (detalles tras reservar)",
        "Centro histórico de Sintra",
        "Cabo da Roca",
        "Cascais",
        "Regreso a Lisboa"
      ]
    },
    "minGuests": 2,
    "maxGuests": 6,
    "startTime": "08:30",
    "listPrice": 98
  },
  {
    "id": "private",
    "price": 96.6,
    "hours": 6,
    "image": "/site/images/sintra-pena-960.webp",
    "title": {
      "en": "Sintra, Cabo da Roca & Cascais — Private Tour",
      "pt": "Sintra, Cabo da Roca e Cascais — Tour privado",
      "es": "Sintra, Cabo da Roca y Cascais — Tour privado"
    },
    "summary": {
      "en": "Your vehicle and guide, exclusively for your group. Discover Sintra and the Atlantic coast.",
      "pt": "Veículo e guia exclusivos para o seu grupo. Descubra Sintra e a costa atlântica.",
      "es": "Vehículo y guía exclusivos para tu grupo. Descubre Sintra y la costa atlántica."
    },
    "route": {
      "en": [
        "Pickup at your accommodation",
        "Historic Sintra",
        "Cabo da Roca",
        "Cascais",
        "Return to your accommodation"
      ],
      "pt": [
        "Recolha no seu alojamento",
        "Centro histórico de Sintra",
        "Cabo da Roca",
        "Cascais",
        "Regresso ao seu alojamento"
      ],
      "es": [
        "Recogida en tu alojamiento",
        "Centro histórico de Sintra",
        "Cabo da Roca",
        "Cascais",
        "Regreso a tu alojamiento"
      ]
    },
    "minGuests": 2,
    "maxGuests": 6,
    "startTime": "08:30",
    "listPrice": 138
  },
  {
    "id": "walk",
    "price": 24.5,
    "hours": 2,
    "image": "/site/images/sintra-pastries-960.webp",
    "title": {
      "en": "Sintra Walking Tour — History, Pastries & Culture",
      "pt": "Sintra a Pé — História, Doçaria e Cultura",
      "es": "Sintra a Pie — Historia, Dulces y Cultura"
    },
    "summary": {
      "en": "Explore royal Sintra on foot. A traditional queijada and travesseiro are included.",
      "pt": "Descubra Sintra a pé. Inclui uma queijada e um travesseiro tradicionais.",
      "es": "Descubre Sintra a pie. Incluye una queijada y un travesseiro tradicionales."
    },
    "route": {
      "en": [
        "Meet at Sintra Town Hall (Câmara Municipal)",
        "Queijadas da Sapa — queijada tasting included",
        "Fonte Mourisca",
        "National Palace of Sintra (exterior)",
        "Casa Piriquita — travesseiro tasting included",
        "Views of the Moorish Castle"
      ],
      "pt": [
        "Encontro na Câmara Municipal de Sintra",
        "Queijadas da Sapa: prova de queijada incluída",
        "Fonte Mourisca",
        "Palácio Nacional de Sintra (exterior)",
        "Casa Piriquita: prova de travesseiro incluída",
        "Vista para o Castelo dos Mouros"
      ],
      "es": [
        "Encuentro en la Câmara Municipal de Sintra",
        "Queijadas da Sapa: degustación de queijada incluida",
        "Fonte Mourisca",
        "Palacio Nacional de Sintra (exterior)",
        "Casa Piriquita: degustación de travesseiro incluida",
        "Vistas al Castillo de los Moros"
      ]
    },
    "minGuests": 1,
    "maxGuests": 10,
    "startTime": "09:30",
    "listPrice": 35
  }
];
const COPY={
  "en": {
    "navLabel": "Main navigation",
    "navTours": "Tours",
    "navReviews": "Reviews",
    "navFAQ": "FAQ",
    "book": "Book now",
    "heroKicker": "Sintra & the Atlantic coast",
    "heroTitle": "Explore Sintra & the Atlantic coast.",
    "heroText": "Discover Sintra, Cabo da Roca and Cascais in a small-group or private tour. Or explore Sintra’s history and pastries on foot.",
    "explore": "Choose your tour",
    "rating": "5.0/5 · 53 Tripadvisor reviews (1 Dec 2026)",
    "liveCalendar": "Open the live booking calendar",
    "heroFacts": "Small groups · Local guides · EN / ES / PT",
    "trust1": "Local guide",
    "trust2": "2–6 travellers per booking",
    "trust3": "Free cancellation up to 48 hours",
    "toursKicker": "Choose your day",
    "toursTitle": "Sintra, your way.",
    "productListHint": "Choose a tour to see current dates, available places and prices directly from Bókun.",
    "toursText": "Shared tours: 2–6 guests. Private tours: 3–6 guests (minimum 4 from 9 February to 21 March 2027). Walking tour: 1–10. Check live prices in Bókun; private bookings are priced per group.",
    "whyKicker": "Why book with us",
    "whyTitle": "A local day, without the logistics.",
    "why1Title": "Local knowledge",
    "why1Text": "Stories, roads and timing chosen by someone who knows each place.",
    "why2Title": "A clear meeting point",
    "why2Text": "Meet in Lisbon for the shared tour, enjoy accommodation pickup on the private tour, or meet in central Sintra for the walk.",
    "why3Title": "Personal attention",
    "why3Text": "A local guide, clear meeting details and help from Rita before your experience.",
    "reviewsKicker": "Guest reviews",
    "reviewsTitle": "The days travellers remember.",
    "faqTitle": "Good to know before booking",
    "footerText": "Local guided tours across Portugal.",
    "directTitle": "Book direct. Discover Portugal.",
    "directText": "Book with live availability and personal support from Rita.",
    "directCta": "Choose a tour",
    "flowLabel": "How booking works",
    "flow": [
      [
        "Choose a tour",
        "Compare three clear options."
      ],
      [
        "Select your date",
        "Check available dates and times."
      ],
      [
        "Pay securely",
        "Receive immediate confirmation."
      ]
    ],
    "view": "View tour & book",
    "from": "From",
    "perPerson": "per person",
    "hours": "hours",
    "pickup": "Hotel pickup & return",
    "cancelShort": "Free cancellation up to 48 hours",
    "bookTour": "Choose your date and book",
    "date": "Tour date",
    "guests": "Travellers",
    "language": "Tour language",
    "hotel": "Pickup accommodation (optional)",
    "name": "Full name",
    "email": "Email",
    "phone": "Phone / WhatsApp",
    "requests": "Notes or special requests",
    "pay": "Continue to secure payment",
    "bookingHelp": "Booking deadlines depend on the experience and departure time. Check the live calendar.",
    "minGuests": "2–6 travellers per booking",
    "terms": "I accept the booking terms and cancellation policy.",
    "termsLink": "View terms",
    "total": "Total",
    "secure": "Secure Stripe payment in EUR. No booking surcharge.",
    "dateRequired": "Choose a tour date.",
    "unavailable": "This date is unavailable. Please choose another day.",
    "cutoff": "This departure is no longer available for booking. Please choose another date or time.",
    "formError": "Please complete the required fields.",
    "paymentError": "We could not open secure payment. Please try again or contact us.",
    "processing": "Opening secure payment…",
    "close": "Close",
    "menuOpen": "Open menu",
    "menuClose": "Close menu",
    "languageLabel": "Language",
    "currencyLabel": "Reference currency",
    "whatsapp": "Ask us on WhatsApp",
    "google": "View Google profile and reviews",
    "tripadvisor": "Read all Tripadvisor reviews",
    "reviews": [
      [
        "Friendly, knowledgeable and made everything feel relaxed and personal.",
        "Jose M. · Tripadvisor"
      ],
      [
        "Rita made the entire day incredibly comfortable and enjoyable for our family.",
        "Kristina P. · Tripadvisor"
      ],
      [
        "It was the highlight of our trip: flexible, passionate and full of local knowledge.",
        "Tripadvisor guest"
      ]
    ],
    "faq": [
      [
        "Are monument tickets included?",
        "No. Monument tickets and meals are not included unless explicitly stated."
      ],
      [
        "Where does the tour begin?",
        "Meet in Lisbon for the shared tour, enjoy accommodation pickup on the private tour, or meet in central Sintra for the walk."
      ],
      [
        "How many people can book?",
        "Shared tours: 2–6 guests. Private tours: 3–6 guests (minimum 4 from 9 February to 21 March 2027). Walking tour: 1–10. Check live prices in Bókun; private bookings are priced per group."
      ],
      [
        "Which tour languages are available?",
        "Shared and private tours are available in English, Spanish or Portuguese. The walking tour is available in English or Spanish."
      ],
      [
        "What is the cancellation policy?",
        "Cancel at least 48 hours before departure for a full refund."
      ]
    ],
    "catalogueNote": "Shared and private tours follow the same route. Choose the company of other travellers or a vehicle and guide exclusively for your group.",
    "cardHighlights": ["Up to 6 guests · Shared transport", "Exclusive guide & vehicle · Hotel pickup", "2 hours · Two pastries included"],
    "badge": [
      "Shared",
      "Private",
      "Walking tour"
    ],
    "includedTour": [
      "Local guide · Shared transport",
      "Local guide · Vehicle exclusively for your group · Pickup and return",
      "Local guide · Queijada at Sapa · Travesseiro at Piriquita"
    ],
    "help": "Questions? Talk to Rita",
    "call": "Call Rita",
    "whatsappMessage": "Hello Rita, I would like some help choosing my Sintra experience.",
    "cancelled": "Payment was cancelled. Your booking is not confirmed. You can try again when ready.",
    "departure": "Departure: 08:30 · Lisbon time",
    "legal": [
      "Terms",
      "Cancellation",
      "Privacy"
    ],
    "limit": "guests per booking",
    "included": "Included",
    "excluded": "Not included",
    "routeLabel": "Your route",
    "detailsLabel": "Your details",
    "optional": "Optional requests",
    "saveDirect": "Book direct",
    "fxNote": "USD prices are estimates. Payment is charged in EUR; your bank determines the final exchange rate.",
    "rateDate": "Reference rate",
    "referencePrice": "Standard rate"
  },
  "pt": {
    "navLabel": "Navegação principal",
    "navTours": "Tours",
    "navReviews": "Avaliações",
    "navFAQ": "Perguntas frequentes",
    "book": "Reservar",
    "heroKicker": "Sintra e a costa atlântica",
    "heroTitle": "Descubra Sintra e a costa atlântica.",
    "heroText": "Conheça Sintra, Cabo da Roca e Cascais num passeio em grupo reduzido ou privado. Ou descubra a história e a doçaria de Sintra a pé.",
    "explore": "Escolher tour",
    "rating": "5,0/5 · 53 avaliações no Tripadvisor (1 dez. 2026)",
    "liveCalendar": "Abrir o calendário de reservas atualizado",
    "heroFacts": "Grupos reduzidos · Guias locais · PT / EN / ES",
    "trust1": "Guia local",
    "trust2": "2–6 viajantes por reserva",
    "trust3": "Cancelamento gratuito até 48 horas",
    "toursKicker": "Escolha o seu dia",
    "toursTitle": "Sintra, à sua maneira.",
    "productListHint": "Escolha um tour para consultar as datas, lugares disponíveis e preços diretamente no Bókun.",
    "toursText": "Partilhado: 2–6 pessoas. Privado: 3–6 pessoas (mínimo de 4 de 9 de fevereiro a 21 de março de 2027). A pé: 1–10. Consulte os preços no Bókun; o passeio privado tem preço por grupo.",
    "whyKicker": "Porquê reservar connosco",
    "whyTitle": "Um dia local, sem complicações.",
    "why1Title": "Conhecimento local",
    "why1Text": "Histórias, estradas e horários escolhidos por quem conhece cada lugar.",
    "why2Title": "Um ponto de encontro claro",
    "why2Text": "Encontro em Lisboa no passeio partilhado, recolha no alojamento no privado e encontro no centro de Sintra no passeio a pé.",
    "why3Title": "Atenção pessoal",
    "why3Text": "Guia local, ponto de encontro claro e apoio da Rita antes da experiência.",
    "reviewsKicker": "Avaliações",
    "reviewsTitle": "Os dias que os viajantes recordam.",
    "faqTitle": "O que saber antes de reservar",
    "footerText": "Experiências com guia local em Portugal.",
    "directTitle": "Reserve diretamente. Descubra Portugal.",
    "directText": "Reserve com disponibilidade atualizada e apoio pessoal da Rita.",
    "directCta": "Escolher tour",
    "flowLabel": "Como reservar",
    "flow": [
      [
        "Escolha um tour",
        "Compare três opções claras."
      ],
      [
        "Selecione a data",
        "Consulte as datas e os horários disponíveis."
      ],
      [
        "Pague com segurança",
        "Receba confirmação imediata."
      ]
    ],
    "view": "Ver experiência e reservar",
    "from": "A partir de",
    "perPerson": "por pessoa",
    "hours": "horas",
    "pickup": "Recolha e regresso ao alojamento",
    "cancelShort": "Cancelamento gratuito até 48 horas",
    "bookTour": "Escolha a data e reserve",
    "date": "Data do tour",
    "guests": "Viajantes",
    "language": "Idioma do tour",
    "hotel": "Alojamento para recolha (opcional)",
    "name": "Nome completo",
    "email": "Email",
    "phone": "Telefone / WhatsApp",
    "requests": "Notas ou pedidos especiais",
    "pay": "Continuar para pagamento seguro",
    "bookingHelp": "O prazo de reserva depende da experiência e do horário de partida. Consulte o calendário atualizado.",
    "minGuests": "2–6 viajantes por reserva",
    "terms": "Aceito os termos da reserva e a política de cancelamento.",
    "termsLink": "Ver termos",
    "total": "Total",
    "secure": "Pagamento seguro pela Stripe em EUR. Sem taxas de reserva.",
    "dateRequired": "Escolha a data do tour.",
    "unavailable": "Esta data não está disponível. Escolha outro dia.",
    "cutoff": "Esta partida já não está disponível para reserva. Escolha outra data ou horário.",
    "formError": "Preencha os campos obrigatórios.",
    "paymentError": "Não foi possível abrir o pagamento seguro. Tente novamente ou contacte-nos.",
    "processing": "A abrir pagamento seguro…",
    "close": "Fechar",
    "menuOpen": "Abrir menu",
    "menuClose": "Fechar menu",
    "languageLabel": "Idioma",
    "currencyLabel": "Moeda de referência",
    "whatsapp": "Fale connosco no WhatsApp",
    "google": "Ver perfil e avaliações no Google",
    "tripadvisor": "Ler todas as avaliações no Tripadvisor",
    "reviews": [
      [
        "Amigável, conhecedora e tornou tudo tranquilo e pessoal.",
        "Jose M. · Tripadvisor"
      ],
      [
        "A Rita tornou o dia inteiro muito confortável e agradável para a nossa família.",
        "Kristina P. · Tripadvisor"
      ],
      [
        "Foi o ponto alto da viagem: flexível, apaixonada e cheia de conhecimento local.",
        "Visitante no Tripadvisor"
      ]
    ],
    "faq": [
      [
        "Os bilhetes dos monumentos estão incluídos?",
        "Não. Bilhetes e refeições não estão incluídos, salvo indicação expressa."
      ],
      [
        "Onde começa o tour?",
        "Encontro em Lisboa no passeio partilhado, recolha no alojamento no privado e encontro no centro de Sintra no passeio a pé."
      ],
      [
        "Quantas pessoas podem reservar?",
        "Partilhado: 2–6 pessoas. Privado: 3–6 pessoas (mínimo de 4 de 9 de fevereiro a 21 de março de 2027). A pé: 1–10. Consulte os preços no Bókun; o passeio privado tem preço por grupo."
      ],
      [
        "Que idiomas estão disponíveis?",
        "Os passeios partilhados e privados estão disponíveis em inglês, espanhol ou português. A visita a pé está disponível em inglês ou espanhol."
      ],
      [
        "Qual é a política de cancelamento?",
        "Cancele com pelo menos 48 horas de antecedência para receber o reembolso total."
      ]
    ],
    "catalogueNote": "Os passeios partilhado e privado seguem o mesmo percurso. Viaje com outros participantes ou desfrute de veículo e guia exclusivos para o seu grupo.",
    "cardHighlights": ["Até 6 pessoas · Transporte partilhado", "Guia e veículo exclusivos · Recolha no alojamento", "2 horas · Dois doces incluídos"],
    "badge": [
      "Partilhado",
      "Privado",
      "A pé"
    ],
    "includedTour": [
      "Guia local · Transporte partilhado",
      "Guia local · Veículo exclusivo para o seu grupo · Recolha e regresso",
      "Guia local · Queijada na Sapa · Travesseiro na Piriquita"
    ],
    "help": "Tem dúvidas? Fale com a Rita",
    "call": "Ligar à Rita",
    "whatsappMessage": "Olá Rita, gostaria de ajuda para escolher a minha experiência em Sintra.",
    "cancelled": "O pagamento foi cancelado. A sua reserva não está confirmada. Pode tentar novamente quando quiser.",
    "departure": "Partida: 08:30 · Hora de Lisboa",
    "legal": [
      "Termos",
      "Cancelamento",
      "Privacidade"
    ],
    "limit": "pessoas por reserva",
    "included": "Incluído",
    "excluded": "Não incluído",
    "routeLabel": "O seu percurso",
    "detailsLabel": "Os seus dados",
    "optional": "Pedidos opcionais",
    "saveDirect": "Reserve diretamente",
    "fxNote": "Os preços em USD são indicativos. O pagamento é cobrado em EUR; o seu banco determina o câmbio final.",
    "rateDate": "Câmbio de referência",
    "referencePrice": "Tarifa habitual"
  },
  "es": {
    "navLabel": "Navegación principal",
    "navTours": "Tours",
    "navReviews": "Opiniones",
    "navFAQ": "Preguntas frecuentes",
    "book": "Reservar",
    "heroKicker": "Sintra y la costa atlántica",
    "heroTitle": "Descubre Sintra y la costa atlántica.",
    "heroText": "Conoce Sintra, Cabo da Roca y Cascais en un tour de grupo reducido o privado. O descubre la historia y los dulces de Sintra a pie.",
    "explore": "Elegir tour",
    "rating": "5,0/5 · 53 opiniones de Tripadvisor (1 dic. 2026)",
    "liveCalendar": "Abrir el calendario de reservas actualizado",
    "heroFacts": "Grupos reducidos · Guías locales · ES / EN / PT",
    "trust1": "Guía local",
    "trust2": "2–6 viajeros por reserva",
    "trust3": "Cancelación gratuita hasta 48 horas",
    "toursKicker": "Elige tu día",
    "toursTitle": "Sintra, a tu manera.",
    "productListHint": "Elige un tour para consultar las fechas, plazas disponibles y precios directamente en Bókun.",
    "toursText": "Compartido: 2–6 personas. Privado: 3–6 personas (mínimo de 4 del 9 de febrero al 21 de marzo de 2027). A pie: 1–10. Consulta los precios en Bókun; el tour privado tiene precio por grupo.",
    "whyKicker": "Por qué reservar con nosotros",
    "whyTitle": "Un día local, sin complicaciones.",
    "why1Title": "Conocimiento local",
    "why1Text": "Historias, carreteras y horarios elegidos por quien conoce cada lugar.",
    "why2Title": "Un punto de encuentro claro",
    "why2Text": "Encuentro en Lisboa para el compartido, recogida en tu alojamiento para el privado y encuentro en el centro de Sintra para el recorrido a pie.",
    "why3Title": "Atención personal",
    "why3Text": "Guía local, punto de encuentro claro y ayuda de Rita antes de tu experiencia.",
    "reviewsKicker": "Opiniones",
    "reviewsTitle": "Los días que recuerdan los viajeros.",
    "faqTitle": "Lo que debes saber antes de reservar",
    "footerText": "Experiencias con guía local en Portugal.",
    "directTitle": "Reserva directamente. Descubre Portugal.",
    "directText": "Reserva de forma segura con disponibilidad actualizada y atención personal de Rita.",
    "directCta": "Elegir tour",
    "flowLabel": "Cómo reservar",
    "flow": [
      [
        "Elige un tour",
        "Compara tres opciones claras."
      ],
      [
        "Selecciona la fecha",
        "Consulta las fechas y horas disponibles."
      ],
      [
        "Paga con seguridad",
        "Recibe confirmación inmediata."
      ]
    ],
    "view": "Ver experiencia y reservar",
    "from": "Desde",
    "perPerson": "por persona",
    "hours": "horas",
    "pickup": "Recogida y regreso al alojamiento",
    "cancelShort": "Cancelación gratuita hasta 48 horas",
    "bookTour": "Elige la fecha y reserva",
    "date": "Fecha del tour",
    "guests": "Viajeros",
    "language": "Idioma del tour",
    "hotel": "Alojamiento de recogida (opcional)",
    "name": "Nombre completo",
    "email": "Email",
    "phone": "Teléfono / WhatsApp",
    "requests": "Notas o peticiones especiales",
    "pay": "Continuar al pago seguro",
    "bookingHelp": "El plazo de reserva depende de la experiencia y de la hora de salida. Consulta el calendario actualizado.",
    "minGuests": "2–6 viajeros por reserva",
    "terms": "Acepto los términos de reserva y la política de cancelación.",
    "termsLink": "Ver condiciones",
    "total": "Total",
    "secure": "Pago seguro con Stripe en EUR. Sin recargos de reserva.",
    "dateRequired": "Elige la fecha del tour.",
    "unavailable": "Esta fecha no está disponible. Elige otro día.",
    "cutoff": "Esta salida ya no se puede reservar. Elige otra fecha u horario.",
    "formError": "Completa los campos obligatorios.",
    "paymentError": "No pudimos abrir el pago seguro. Inténtalo de nuevo o contáctanos.",
    "processing": "Abriendo pago seguro…",
    "close": "Cerrar",
    "menuOpen": "Abrir menú",
    "menuClose": "Cerrar menú",
    "languageLabel": "Idioma",
    "currencyLabel": "Moneda de referencia",
    "whatsapp": "Pregúntanos por WhatsApp",
    "google": "Ver perfil y opiniones en Google",
    "tripadvisor": "Leer todas las opiniones en Tripadvisor",
    "reviews": [
      [
        "Amable, experta e hizo que todo fuera tranquilo y personal.",
        "Jose M. · Tripadvisor"
      ],
      [
        "Rita hizo que todo el día fuera muy cómodo y agradable para nuestra familia.",
        "Kristina P. · Tripadvisor"
      ],
      [
        "Fue lo mejor del viaje: flexible, apasionada y llena de conocimiento local.",
        "Visitante de Tripadvisor"
      ]
    ],
    "faq": [
      [
        "¿Están incluidas las entradas a monumentos?",
        "No. Las entradas y comidas no están incluidas salvo indicación expresa."
      ],
      [
        "¿Dónde comienza el tour?",
        "Encuentro en Lisboa para el compartido, recogida en tu alojamiento para el privado y encuentro en el centro de Sintra para el recorrido a pie."
      ],
      [
        "¿Cuántas personas pueden reservar?",
        "Compartido: 2–6 personas. Privado: 3–6 personas (mínimo de 4 del 9 de febrero al 21 de marzo de 2027). A pie: 1–10. Consulta los precios en Bókun; el tour privado tiene precio por grupo."
      ],
      [
        "¿Qué idiomas están disponibles?",
        "Los tours compartidos y privados están disponibles en inglés, español o portugués. El recorrido a pie está disponible en inglés o español."
      ],
      [
        "¿Cuál es la política de cancelación?",
        "Cancela al menos 48 horas antes para recibir el reembolso total."
      ]
    ],
    "catalogueNote": "Los tours compartido y privado recorren la misma ruta. Elige viajar con otros participantes o disfrutar de vehículo y guía exclusivos para tu grupo.",
    "cardHighlights": ["Hasta 6 personas · Transporte compartido", "Guía y vehículo exclusivos · Recogida", "2 horas · Dos dulces incluidos"],
    "badge": [
      "Compartido",
      "Privado",
      "A pie"
    ],
    "includedTour": [
      "Guía local · Transporte compartido",
      "Guía local · Vehículo exclusivo para tu grupo · Recogida y regreso",
      "Guía local · Queijada en Sapa · Travesseiro en Piriquita"
    ],
    "help": "¿Tienes dudas? Habla con Rita",
    "call": "Llamar a Rita",
    "whatsappMessage": "Hola Rita, me gustaría que me ayudaras a elegir mi experiencia en Sintra.",
    "cancelled": "El pago se ha cancelado. Tu reserva no está confirmada. Puedes volver a intentarlo cuando quieras.",
    "departure": "Salida: 08:30 · Hora de Lisboa",
    "legal": [
      "Condiciones",
      "Cancelación",
      "Privacidad"
    ],
    "limit": "personas por reserva",
    "included": "Incluido",
    "excluded": "No incluido",
    "routeLabel": "Tu ruta",
    "detailsLabel": "Tus datos",
    "optional": "Peticiones opcionales",
    "saveDirect": "Reserva directa",
    "fxNote": "Los precios en USD son orientativos. El cobro se realiza en EUR; tu banco determina el cambio final.",
    "rateDate": "Cambio de referencia",
    "referencePrice": "Tarifa habitual"
  }
};

// Clear expectations on each product page, especially for travellers comparing tour operators.
// Do not advertise entrance to monuments: the published 6h road tour does not include it.
const TOUR_DECISIONS={
 en:{
  heading:"Before you book",
  trust:"Read genuine guest reviews on Tripadvisor",
  private:["Exclusive guide and vehicle for your group","Pickup and return at your accommodation","6-hour tour · 3–6 guests"],
  shared:["Small shared group · up to 6 guests","Meet at the designated location in Lisbon","6-hour tour · Sintra, Cabo da Roca and Cascais"],
  walk:["2-hour guided walk in historic Sintra","Two tastings included: queijada and travesseiro","Meet at Sintra Town Hall · 1–10 guests"],
  notices:{
   private:"Important: The Pena Palace is pictured as a Sintra landmark. The published tour covers historic Sintra, Cabo da Roca and Cascais; admission to Pena Palace or other monuments is not included.",
   shared:"Monument admissions, including Pena Palace tickets, and meals are not included. Meet at the confirmed Lisbon meeting point.",
   walk:"Pastry tastings are included. Admission to monument interiors and transport to Sintra are not included."
  },
  bookHint:"The live Bókun calendar shows current dates, available places and the final total.",
  reviews:"See independent reviews"
 },
 es:{
  heading:"Antes de reservar",
  trust:"Lee opiniones auténticas en Tripadvisor",
  private:["Guía y vehículo exclusivos para tu grupo","Recogida y regreso a tu alojamiento","Tour de 6 horas · 3–6 personas"],
  shared:["Grupo compartido reducido · hasta 6 personas","Encuentro en el punto indicado de Lisboa","Tour de 6 horas · Sintra, Cabo da Roca y Cascais"],
  walk:["Visita guiada de 2 horas por Sintra","Dos degustaciones incluidas: queijada y travesseiro","Encuentro en el Ayuntamiento de Sintra · 1–10 personas"],
  notices:{
   private:"Importante: la imagen del Palacio da Pena representa Sintra. El recorrido publicado visita el centro histórico, Cabo da Roca y Cascais; las entradas al Palacio da Pena y otros monumentos no están incluidas.",
   shared:"No incluye entradas a monumentos, incluido el Palacio da Pena, ni comidas. El punto de encuentro en Lisboa se confirma con la reserva.",
   walk:"Las degustaciones están incluidas. Las entradas a monumentos y el transporte hasta Sintra no están incluidos."
  },
  bookHint:"El calendario de Bókun muestra las fechas, plazas disponibles y el precio final.",
  reviews:"Ver opiniones independientes"
 },
 pt:{
  heading:"Antes de reservar",
  trust:"Leia avaliações autênticas no Tripadvisor",
  private:["Guia e veículo exclusivos para o seu grupo","Recolha e regresso ao alojamento","Passeio de 6 horas · 3–6 pessoas"],
  shared:["Grupo partilhado reduzido · até 6 pessoas","Encontro no local indicado em Lisboa","Passeio de 6 horas · Sintra, Cabo da Roca e Cascais"],
  walk:["Visita guiada de 2 horas pelo centro histórico de Sintra","Duas degustações incluídas: queijada e travesseiro","Encontro na Câmara Municipal de Sintra · 1–10 pessoas"],
  notices:{
   private:"Importante: a fotografia do Palácio da Pena ilustra Sintra. O percurso anunciado inclui o centro histórico, Cabo da Roca e Cascais; os bilhetes para o Palácio da Pena e outros monumentos não estão incluídos.",
   shared:"Não estão incluídos bilhetes para monumentos, incluindo o Palácio da Pena, nem refeições. O ponto de encontro em Lisboa é confirmado na reserva.",
   walk:"As provas de doçaria estão incluídas. Os bilhetes para monumentos e o transporte até Sintra não estão incluídos."
  },
  bookHint:"O calendário do Bókun mostra as datas, lugares disponíveis e o preço final.",
  reviews:"Ver avaliações independentes"
 }
};
const TRIPADVISOR_REVIEWS='https://www.tripadvisor.co.uk/Attraction_Review-g189158-d28016472-Reviews-About_Culture_Things-Lisbon_Lisbon_District_Central_Portugal.html';
function decisionBlock(t){
 const copy=TOUR_DECISIONS[lang()];
 return `<section class="tour-decision" aria-label="${esc(copy.heading)}">
   <h3>${esc(copy.heading)}</h3>
   <ul>${copy[t.id].map(item=>`<li>${esc(item)}</li>`).join('')}</ul>
   <p class="tour-expectation">${esc(copy.notices[t.id])}</p>
   <a href="${TRIPADVISOR_REVIEWS}" target="_blank" rel="noopener noreferrer">${esc(c().rating)} ↗</a>
  </section>`;
}

const BOKUN_CALENDARS={shared:'https://widgets.bokun.io/online-sales/0ad24c27-4662-4b4a-84b5-529459e1edd9/experience-calendar/1333724',private:'https://widgets.bokun.io/online-sales/0ad24c27-4662-4b4a-84b5-529459e1edd9/experience-calendar/1333723',walk:'https://widgets.bokun.io/online-sales/0ad24c27-4662-4b4a-84b5-529459e1edd9/experience-calendar/1333725'};
// The site's language must also be passed to the third-party checkout iframe.
// Bókun documents ?lang=en|es|pt as the highest-priority widget locale override.
const localizedBokunUrl=id=>BOKUN_CALENDARS[id]+'?lang='+encodeURIComponent(lang());
const grid=document.getElementById('tour-grid');
const dialog=document.getElementById('tour-dialog');
const dialogContent=document.getElementById('dialog-content');
const languageSelect=document.getElementById('language');
const currencySelect=document.getElementById('currency');
let currency=['EUR','USD'].includes(localStorage.getItem('act-currency'))?localStorage.getItem('act-currency'):'EUR';
let exchange={rate:1.1215,date:'2026-10-20'};

const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const lang=()=>LANGS.includes(languageSelect?.value)?languageSelect.value:'en';
const c=()=>COPY[lang()];
const SEO_HOME={
  en:{title:'Sintra Tours from Lisbon | About Culture Things',description:'Book small-group and private Sintra tours from Lisbon via Cabo da Roca and Cascais. Local guides, live availability and secure direct booking. Sintra walking tours too.'},
  pt:{title:'Tours em Sintra desde Lisboa | About Culture Things',description:'Reserve tours em grupo pequeno ou privados por Sintra, Cabo da Roca e Cascais, com guia local. Consulte a disponibilidade e reserve diretamente. Passeios a pé em Sintra.'},
  es:{title:'Tours por Sintra desde Lisboa | About Culture Things',description:'Reserva tours en grupos pequeños o privados por Sintra, Cabo da Roca y Cascais con guía local. Consulta la disponibilidad y reserva directamente. También visitas a pie por Sintra.'}
};

const tourText=(tour,key)=>tour[key]?.[lang()]||tour[key]?.en||'';
const money=(price,unit=currency)=>(unit==='USD'?'≈ ':'')+new Intl.NumberFormat(lang()==='pt'?'pt-PT':lang(),{style:'currency',currency:unit}).format(price*(unit==='USD'?exchange.rate:1));
const otherMoney=price=>money(price,currency==='EUR'?'USD':'EUR');
function privateBookingHelp(t){
 if(t.id!=='private')return '';
 const copy={
  en:['Select 3–6 guests in the booking calendar. From 9 February to 21 March 2027, a minimum of 4 guests applies, subject to availability. If you cannot select your preferred date, please ask Rita to check availability.','Ask Rita about a date','Hello Rita, I would like to check availability for a private Sintra tour. Date: ; Number of guests: '],
  es:['Selecciona entre 3 y 6 personas en el calendario. Del 9 de febrero al 21 de marzo de 2027, el mínimo es de 4 personas, sujeto a disponibilidad. Si no puedes elegir tu fecha, consulta la disponibilidad con Rita.','Consultar una fecha con Rita','Hola Rita, quisiera consultar disponibilidad para un tour privado por Sintra. Fecha: ; Número de personas: '],
  pt:['Selecione entre 3 e 6 pessoas no calendário. De 9 de fevereiro a 21 de março de 2027, o mínimo é de 4 pessoas, sujeito a disponibilidade. Se não conseguir escolher a sua data, confirme a disponibilidade com a Rita.','Consultar uma data com a Rita','Olá Rita, gostaria de confirmar a disponibilidade para um tour privado em Sintra. Data: ; Número de pessoas: ']
 }[lang()];
 return '<p>'+esc(copy[0])+'</p><p><a href="https://wa.me/351968510019?text='+encodeURIComponent(copy[2])+'" target="_blank" rel="noopener noreferrer">'+esc(copy[1])+' ↗</a></p>';
}
function priceBlock(t){return '<span class="bokun-price-prompt">'+esc(({en:'See live price and availability',pt:'Ver preço e disponibilidade',es:'Ver precio y disponibilidad'})[lang()])+'</span>';}
function refreshPrices(){renderTours();document.querySelectorAll('[data-price-tour]').forEach(n=>{const t=TOURS.find(t=>t.id===n.dataset.priceTour);if(t)n.innerHTML=priceBlock(t);});const note=document.getElementById('fx-note');if(note)note.textContent='';}

function renderTours(){
  if(!grid)return;
  const x=c();
  const urls={shared:'sintra-coast',private:'private-sintra',walk:'sintra-walk'};
  grid.innerHTML=TOURS.map((t,i)=>{
    const srcset=t.id==='walk'?'/site/images/sintra-pastries-480.webp 480w, /site/images/sintra-pastries-960.webp 960w':t.id==='private'?'/site/images/sintra-pena-480.webp 480w, /site/images/sintra-pena-960.webp 960w':'';
    return `<article class="tour-card">
      <div class="tour-media"><span class="tour-badge">${esc(x.badge[i])}</span><img src="${t.image}" ${srcset?'srcset="'+srcset+'"':''} alt="${esc(tourText(t,'title'))}" loading="lazy" decoding="async" sizes="(max-width:760px) 100vw, 33vw" width="640" height="480"></div>
      <div class="tour-body"><span class="tour-meta">${t.hours} ${esc(x.hours)}</span><h3>${esc(tourText(t,'title'))}</h3><p>${esc(tourText(t,'summary'))}</p>
      <div class="tour-keyline">${esc(x.cardHighlights[i])}</div>
      <p class="booking-review-link"><a href="${TRIPADVISOR_REVIEWS}" target="_blank" rel="noopener noreferrer">${esc(TOUR_DECISIONS[lang()].trust)}</a></p><div class="tour-bottom"><p class="price">${priceBlock(t)}</p><a data-open-tour="${t.id}" href="${localePath('/experiences/'+urls[t.id]+'/')}" class="button card-cta" aria-label="${esc(x.view)}: ${esc(tourText(t,'title'))}">${esc(x.view)}</a></div></div></article>`;
  }).join('');
}

async function openTour(id){const t=TOURS.find(item=>item.id===id);if(!t)return;const x=c(),title=tourText(t,'title'),route=t.route[lang()]||t.route.en;dialogContent.innerHTML=`<div class="tour-visuals"><img class="dialog-hero" src="${t.image}" srcset="${t.id==='walk'?'/site/images/sintra-pastries-480.webp 480w, /site/images/sintra-pastries-960.webp 960w':t.id==='private'?'/site/images/sintra-pena-480.webp 480w, /site/images/sintra-pena-960.webp 960w, /site/images/sintra-pena-1440.webp 1440w':'/site/images/Cabo%20da%20Roca-640.webp 640w'}" sizes="(max-width:760px) 100vw, 780px" decoding="async" alt="${esc(title)}">
  <div class="tour-visuals-side">
   <img src="/site/images/${t.id==='walk'?'castelo-640.webp':t.id==='shared'?'pena-640.webp':'Cabo%20da%20Roca-640.webp'}" loading="lazy" decoding="async" width="640" height="420" alt="${esc(({en:t.id==='walk'?'Moorish Castle views from Sintra':t.id==='shared'?'Sintra landscape':'Cabo da Roca on the Atlantic coast',es:t.id==='walk'?'Vistas del Castillo de los Moros':t.id==='shared'?'Paisaje de Sintra':'Cabo da Roca y la costa atlántica',pt:t.id==='walk'?'Vista do Castelo dos Mouros':t.id==='shared'?'Paisagem de Sintra':'Cabo da Roca e a costa atlântica'})[lang()])}">
   <img src="/site/images/${t.id==='walk'?'sintra-pastries-480.webp':'cascais-640.webp'}" loading="lazy" decoding="async" width="640" height="420" alt="${esc(({en:t.id==='walk'?'Traditional Sintra pastries':'Cascais coast',es:t.id==='walk'?'Dulces típicos de Sintra':'Costa de Cascais',pt:t.id==='walk'?'Doçaria tradicional de Sintra':'Costa de Cascais'})[lang()])}">
  </div></div><div class="dialog-body"><section class="tour-detail"><p class="eyebrow dark">${t.hours} ${esc(x.hours)} · ${t.id==='private'?3:t.minGuests}–${t.maxGuests} ${esc(x.limit)}</p><${document.body.dataset.tour?'h1':'h2'} id="tour-title" tabindex="-1">${esc(title)}</${document.body.dataset.tour?'h1':'h2'}><p>${esc(tourText(t,'summary'))}</p><p class="tour-keyline tour-keyline-detail">${esc(x.cardHighlights[TOURS.indexOf(t)])}</p><div class="mobile-book-jump"><span class="price" data-price-tour="${t.id}">${priceBlock(t)}</span><button class="button" type="button" data-jump-booking>${esc(x.bookTour)}</button></div><h3>${esc(x.routeLabel)}</h3><ol class="route">${route.map(item=>`<li>${esc(item)}</li>`).join('')}</ol>${decisionBlock(t)}<div class="booking-inclusions"><div><h3>${esc(x.included)}</h3><p>${esc(x.includedTour[TOURS.indexOf(t)])}</p></div><div><h3>${esc(x.excluded)}</h3><p>${esc(({en:t.id==='walk'?'Monument tickets and other meals.':'Monument tickets and meals.',pt:t.id==='walk'?'Bilhetes de monumentos e outras refeições.':'Bilhetes de monumentos e refeições.',es:t.id==='walk'?'Entradas a monumentos y otras comidas.':'Entradas a monumentos y comidas.'})[lang()])}</p></div></div><p class="cancellation-note"><a href="/cancellation/?lang=${lang()}" target="_blank" rel="noopener">${esc(({en:"Cancellation terms",pt:"Condições de cancelamento",es:"Condiciones de cancelación"})[lang()])} ↗</a></p></section><aside id="booking" class="quick-booking bokun-booking"><h3>${esc(x.bookTour)}</h3><p>${esc(TOUR_DECISIONS[lang()].bookHint)}</p>${privateBookingHelp(t)}<p class="booking-review-link"><a href="${TRIPADVISOR_REVIEWS}" target="_blank" rel="noopener noreferrer">${esc(TOUR_DECISIONS[lang()].trust)}</a></p><div class="bokunWidget" data-src="${localizedBokunUrl(t.id)}"></div><noscript>Please enable JavaScript to book.</noscript><p class="bokun-fallback"><a href="${localizedBokunUrl(t.id)}" target="_blank" rel="noopener noreferrer">${esc(({en:"Open booking in new tab",es:"Abrir reserva en otra pestaña",pt:"Abrir reserva noutra janela"})[lang()])} ↗</a></p></aside></div>`;dialog.querySelector('.dialog-close').setAttribute('aria-label',x.close);dialog.scrollTop=0;if(!dialog.open)dialog.showModal();if(!document.body.dataset.tour)document.body.classList.add('dialog-open');window.ACT_ANALYTICS?.track('view_item',{items:[{item_id:t.id,item_name:title}]});if(!document.body.dataset.tour)requestAnimationFrame(()=>dialog.querySelector('#tour-title')?.focus({preventScroll:true}));}

function setText(selector,value){const node=document.querySelector(selector);if(node)node.textContent=value;}
function applyCopy(){const x=c();localStorage.setItem('act-lang',lang());document.querySelector('.product-heading')?.remove();document.querySelector('.header nav')?.setAttribute('aria-label',x.navLabel);document.documentElement.lang=lang()==='pt'?'pt-PT':lang();const currentTour=document.body.dataset.tour?TOURS.find(t=>t.id===document.body.dataset.tour):null;document.title=currentTour?tourText(currentTour,'title')+' | About Culture Things':SEO_HOME[lang()].title;const description=currentTour?(pathLocale()||lang()==='en'?document.querySelector('meta[name="description"]')?.content:tourText(currentTour,'summary')):SEO_HOME[lang()].description;document.querySelector('meta[name="description"]')?.setAttribute('content',description);document.querySelector('meta[property="og:description"]')?.setAttribute('content',description);document.querySelector('meta[property="og:title"]')?.setAttribute('content',document.title);document.querySelectorAll('[data-copy]').forEach(node=>{if(x[node.dataset.copy])node.textContent=x[node.dataset.copy];});setText('.skip',({en:'Skip to content',es:'Saltar al contenido',pt:'Saltar para o conteúdo',})[lang()]);setText('.direct-benefit strong',x.directTitle);setText('.direct-benefit span',x.directText);setText('.direct-benefit a',x.directCta+' →');document.querySelector('.booking-flow')?.setAttribute('aria-label',x.flowLabel);document.querySelectorAll('.booking-flow>div').forEach((node,i)=>{const pair=x.flow[i];if(pair){node.querySelector('strong').textContent=pair[0];node.querySelector('span').lastChild.textContent=pair[1];}});document.querySelector('.credential-strip')?.setAttribute('aria-label',x.directTitle);const credentialLinks=document.querySelectorAll('.credential-strip a');if(credentialLinks[1])credentialLinks[1].setAttribute('aria-label',x.google);const reviews=document.querySelector('.review-grid');if(reviews)reviews.innerHTML=x.reviews.map(([quote,by])=>`<blockquote><p>“${esc(quote)}”</p><footer>${esc(by)}</footer></blockquote>`).join('');const calendarLink=document.querySelector('[data-live-calendar]');if(calendarLink){const url=new URL(calendarLink.href);url.searchParams.set('lang',lang());calendarLink.href=url.href;}const reviewLinks=document.querySelectorAll('.review-links a');if(reviewLinks[0])reviewLinks[0].textContent=x.tripadvisor+' ↗';if(reviewLinks[1])reviewLinks[1].textContent=x.google+' ↗';const faq=document.getElementById('faq-list');if(faq)faq.innerHTML=x.faq.map(([question,answer])=>`<details><summary>${esc(question)}<span aria-hidden="true">+</span></summary><p>${esc(answer)}</p></details>`).join('');const footerLinks=document.querySelectorAll('body>footer a');const mobileCta=document.querySelector('.mobile-cta');if(mobileCta)mobileCta.textContent=x.book;languageSelect.setAttribute('aria-label',x.languageLabel);currencySelect?.setAttribute('aria-label',x.currencyLabel);const whatsapp=document.querySelector('.whatsapp-float');if(whatsapp)whatsapp.setAttribute('aria-label',x.whatsapp);document.querySelectorAll('a[href^="/terms/"],a[href^="/cancellation/"],a[href^="/privacy/"]').forEach(a=>{const i=['terms','cancellation','privacy'].indexOf(a.pathname.split('/')[1]);a.textContent=x.legal[i];a.search='?lang='+lang()});document.querySelectorAll('a[href^="https://wa.me/"]').forEach(a=>a.href='https://wa.me/351968510019?text='+encodeURIComponent(x.whatsappMessage));document.querySelectorAll('a[href^="/#"],a[href^="/?lang="],a.brand[href="/"]').forEach(a=>{const original=a.getAttribute('href');const hash=original.includes('#')?'#'+original.split('#')[1]:'';a.href=localePath('/')+hash;});document.querySelectorAll('a[href^="mailto:"]').forEach(a=>{a.textContent=({en:'Email',es:'Correo electrónico',pt:'Email'})[lang()];});const help=document.getElementById('rita-help');help.innerHTML=`<h2>${esc(x.help)}</h2><a href="https://wa.me/351968510019?text=${encodeURIComponent(x.whatsappMessage)}" target="_blank" rel="noopener">WhatsApp ↗</a><a href="tel:+351968510019">${esc(x.call)}</a>`;refreshPrices();window.ACT_MOBILE_COPY={navTours:x.navTours,navWhy:x.navWhy,navReviews:x.navReviews,book:x.book,language:x.languageLabel,currency:x.currencyLabel,open:x.menuOpen,close:x.menuClose};dispatchEvent(new CustomEvent('act:language-changed',{detail:window.ACT_MOBILE_COPY}));}

document.addEventListener('click',event=>{
 const opener=event.target.closest('[data-open-tour]');
 if(opener){const dest={shared:'sintra-coast',private:'private-sintra',walk:'sintra-walk'}[opener.dataset.openTour];if(dest){if(!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey){event.preventDefault();location.href=localePath('/experiences/'+dest+'/');}}}
 if(event.target.closest('.dialog-close')){if(document.body.dataset.tour)location.href=localePath('/')+'#tours';else dialog.close();}
 if(event.target.closest('[data-jump-booking]')){window.ACT_ANALYTICS?.track('booking_section_click',{tour_id:document.body.dataset.tour||'unknown'});dialog.querySelector('.bokun-booking')?.scrollIntoView({behavior:'smooth',block:'start'});} if(event.target.closest('.bokun-fallback a'))window.ACT_ANALYTICS?.track('external_booking_click',{tour_id:document.body.dataset.tour||'unknown'});
});
dialog.addEventListener('close',()=>document.body.classList.remove('dialog-open'));
dialog.addEventListener('click',event=>{const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();});

const detected=(navigator.language||'en').slice(0,2),requested=new URLSearchParams(location.search).get('lang');
languageSelect.value=pathLocale()||(LANGS.includes(requested)?requested:'en');
if(currencySelect)currencySelect.value=currency;
languageSelect.addEventListener('change',()=>{localStorage.setItem('act-lang',lang());const params=new URLSearchParams(location.search);params.delete('lang');location.assign(localePath(location.pathname)+(params.size?'?'+params.toString():'')+(location.hash||''));});
currencySelect?.addEventListener('change',()=>{currency=currencySelect.value;localStorage.setItem('act-currency',currency);refreshPrices();});
applyCopy();
const bookingParam=document.body.dataset.tour||new URLSearchParams(location.search).get('book');
const requestedTour=({'sintra-coast':'shared','sintra':'shared'})[bookingParam]||bookingParam;
if(TOURS.some(t=>t.id===requestedTour)){if(document.body.dataset.tour)openTour(requestedTour);else location.replace(localePath('/experiences/'+({shared:'sintra-coast',private:'private-sintra',walk:'sintra-walk'})[requestedTour]+'/'));}
