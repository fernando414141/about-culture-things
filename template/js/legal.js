(function () {
  'use strict';
  const page = document.body.dataset.legal;
  const copy = {
    "en": {
      "terms": [
        "Booking terms",
        "A booking is confirmed only after successful payment and written confirmation. Guests must provide accurate contact, age, accessibility and pickup information. Itineraries may adjust for traffic, weather or monument operations while preserving the essential experience. Monument tickets and meals are excluded unless expressly stated. The Sintra walking tour includes the pastry tastings described in the experience. Check the date, final price and applicable conditions at Bókun checkout."
      ],
      "cancellation": [
        "Cancellation policy",
        "Cancel at least 48 hours before departure for a full refund to the original payment method. Later cancellations and no-shows are non-refundable, except where mandatory consumer law applies. If we cancel, you may choose a full refund or an alternative date. Check the cancellation conditions displayed at Bókun checkout and in your booking confirmation before paying."
      ],
      "privacy": [
        "Privacy policy",
        "About Culture Things uses your contact and booking details to arrange your tour, confirm payment and provide support. We keep records as needed to provide the service and meet legal obligations.",
        "Bókun processes online bookings. The payment provider handles card details. This website does not store full card numbers.",
        "With your permission, Google Analytics measures visits and Meta Pixel measures advertising. You can withdraw either permission in Cookie preferences.",
        "You can contact us to exercise your data protection rights or lodge a complaint with Portugal’s data protection authority."
      ],
      "contact": "Contact",
      "language": "Language",
      "home": "Back to home",
      "provider": "Bókun privacy policy"
    },
    "pt": {
      "terms": [
        "Termos da reserva",
        "A reserva só fica confirmada após pagamento bem-sucedido e confirmação escrita. Os participantes devem fornecer informações corretas de contacto, idade, acessibilidade e recolha. O itinerário pode ser ajustado devido ao trânsito, às condições meteorológicas ou ao funcionamento dos monumentos, mantendo os elementos essenciais da experiência. Os bilhetes para monumentos e as refeições não estão incluídos, salvo indicação expressa. A visita a pé de Sintra inclui as provas de doçaria indicadas na experiência. Confirme a data, o preço final e as condições na reserva Bókun."
      ],
      "cancellation": [
        "Política de cancelamento",
        "Cancele com pelo menos 48 horas de antecedência para reembolso total. Cancelamentos posteriores e faltas não são reembolsáveis, salvo obrigação legal. Se cancelarmos, pode escolher reembolso total ou nova data. Confirme as condições de cancelamento apresentadas na reserva Bókun e na confirmação antes de pagar."
      ],
      "privacy": [
        "Política de privacidade",
        "A About Culture Things usa os seus dados de contacto e de reserva para organizar o passeio, confirmar o pagamento e prestar apoio. Guardamos os registos necessários à prestação do serviço e ao cumprimento das obrigações legais.",
        "A Bókun processa as reservas online. O prestador de pagamentos trata dos dados do cartão. Este site não guarda números completos de cartões.",
        "Com a sua autorização, o Google Analytics mede as visitas e o Meta Pixel mede a publicidade. Pode retirar qualquer uma das autorizações nas Preferências de cookies.",
        "Pode contactar-nos para exercer os seus direitos de proteção de dados ou apresentar uma reclamação à autoridade portuguesa de proteção de dados."
      ],
      "contact": "Contacto",
      "language": "Idioma",
      "home": "Voltar ao início",
      "provider": "Política de privacidade da Bókun"
    },
    "es": {
      "terms": [
        "Condiciones de reserva",
        "La reserva se confirma únicamente tras realizar el pago correctamente y recibir la confirmación por escrito. Los participantes deben proporcionar datos correctos de contacto, edad, accesibilidad y recogida. El itinerario puede cambiar debido al tráfico, las condiciones meteorológicas o el funcionamiento de los monumentos, manteniendo los elementos esenciales de la experiencia. Las entradas a monumentos y las comidas no están incluidas salvo indicación expresa. El recorrido a pie por Sintra incluye las degustaciones indicadas. Comprueba la fecha, el precio final y las condiciones en la reserva de Bókun."
      ],
      "cancellation": [
        "Política de cancelación",
        "Cancela al menos 48 horas antes para obtener un reembolso completo. Las cancelaciones posteriores y ausencias no son reembolsables salvo obligación legal. Si cancelamos, puedes elegir reembolso total o nueva fecha. Comprueba las condiciones de cancelación en Bókun y en la confirmación antes de pagar."
      ],
      "privacy": [
        "Política de privacidad",
        "About Culture Things utiliza tus datos de contacto y reserva para organizar el tour, confirmar el pago y prestar asistencia. Conservamos los registros necesarios para prestar el servicio y cumplir las obligaciones legales.",
        "Bókun procesa las reservas en línea. El proveedor de pagos gestiona los datos de la tarjeta. Esta web no guarda números de tarjeta completos.",
        "Con tu permiso, Google Analytics mide las visitas y Meta Pixel mide la publicidad. Puedes retirar cualquiera de los permisos en Preferencias de cookies.",
        "Puedes escribirnos para ejercer tus derechos de protección de datos o presentar una reclamación ante la autoridad portuguesa de protección de datos."
      ],
      "contact": "Contacto",
      "language": "Idioma",
      "home": "Volver al inicio",
      "provider": "Política de privacidad de Bókun"
    }
  };
  const selector = document.getElementById('legal-language');
  const content = document.getElementById('legal-copy');
  const homeLinks = document.querySelectorAll('a[href="../"]');
  const preferred = new URLSearchParams(location.search).get('lang');
  let saved;
  try { saved = localStorage.getItem('act-lang'); } catch (_) {}

  function paragraph(text) {
    const element = document.createElement('p');
    element.textContent = text;
    return element;
  }

  function link(label, url) {
    const anchor = document.createElement('a');
    anchor.textContent = label;
    anchor.href = url;
    return anchor;
  }

  function render(locale) {
    const strings = copy[locale];
    const [title, ...body] = strings[page];
    document.documentElement.lang = locale === 'pt' ? 'pt-PT' : locale;
    document.getElementById('legal-title').textContent = title;
    document.title = title + ' | About Culture Things';
    content.replaceChildren(...body.map(paragraph));

    if (page === 'privacy') {
      const providers = paragraph('');
      providers.append(link(strings.provider, 'https://www.bokun.io/privacy-policy'));
      content.append(providers);
    }
    const contact = paragraph(strings.contact + ' ');
    contact.append(link('aboutculturethings@gmail.com', 'mailto:aboutculturethings@gmail.com'));
    content.append(contact);
    document.querySelector('.text-link').textContent = '← ' + strings.home;
    const home = locale === 'en' ? '/' : '/' + locale + '/';
    for (const anchor of homeLinks) anchor.href = home;
    selector.setAttribute('aria-label', strings.language);
    selector.value = locale;
    try { localStorage.setItem('act-lang', locale); } catch (_) {}
  }

  selector.addEventListener('change', () => render(selector.value));
  const browser = (navigator.language || 'en').slice(0, 2);
  render([preferred, saved, browser, 'en'].find((locale) => Object.hasOwn(copy, locale)));
}());
