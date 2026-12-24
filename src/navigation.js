import { getPermalink, getBlogPermalink, getAsset } from './utils/permalinks';

const PRIVACY_POLICY_URL = getPermalink('/privacidad');
const TERMS_URL = getPermalink('/terminos');
const WHATSAPP_URL = 'https://wa.me/573104539077?text=Hola%2C%20estoy%20interesado%20en%20los%20servicios%20que%20ofrece%20Tache%20Technology.%20%F0%9F%98%80';

export const headerData = {
  links: [
    { text: 'Inicio', href: '/' },
    { text: 'Servicios', href: getPermalink('/servicios') },
    { text: 'Proyectos', href: getPermalink('/proyectos') },
    { text: 'Nosotros', href: getPermalink('/nosotros') },
    { text: 'Blog', href: getBlogPermalink() },
    { text: 'Contacto', href: getPermalink('/contacto') },
  ],
  actions: [
    {
      variant: 'primary',
      text: 'Solicitar asesoría gratis',
      href: getPermalink('/contacto'),
    },
  ],
};

export const footerData = {
  brand: {
    description:
      'Creamos soluciones digitales para empresas que quieren crecer, automatizar procesos y vender más.',
  },
  links: [
    {
      title: 'Servicios',
      links: [
        { text: 'Software a medida', href: getPermalink('/servicios/software-a-medida') },
        { text: 'Páginas web', href: getPermalink('/servicios/paginas-web') },
        { text: 'Automatización', href: getPermalink('/servicios/automatizacion-de-procesos') },
        { text: 'IA y bots', href: getPermalink('/servicios/bots-con-ia') },
        { text: 'Cloud y servidores', href: getPermalink('/servicios#catalogo') },
      ],
    },
    {
      title: 'Empresa',
      links: [
        { text: 'Software en Montería', href: getPermalink('/desarrollo-de-software-monteria') },
        { text: 'Nosotros', href: getPermalink('/nosotros') },
        { text: 'Proyectos', href: getPermalink('/proyectos') },
        { text: 'Blog', href: getBlogPermalink() },
        { text: 'Contacto', href: getPermalink('/contacto') },
      ],
    },
    {
      title: 'Legal',
      links: [
        { text: 'Privacidad', href: PRIVACY_POLICY_URL },
        { text: 'Términos', href: TERMS_URL },
      ],
    },
  ],
  contact: {
    title: 'Contacto',
    email: 'contacto@tachetech.com',
    phone: '+57 310 453 9077',
    phoneHref: 'tel:+573104539077',
    whatsapp: WHATSAPP_URL,
    location: 'Montería, Córdoba, Colombia',
  },
  secondaryLinks: [
    { text: 'Términos y Condiciones', href: TERMS_URL },
    { text: 'Política de privacidad', href: PRIVACY_POLICY_URL },
  ],
  socialLinks: [
    { ariaLabel: 'WhatsApp', icon: 'tabler:brand-whatsapp', href: WHATSAPP_URL },
    { ariaLabel: 'Instagram', icon: 'tabler:brand-instagram', href: 'https://www.instagram.com/tache_technology' },
    { ariaLabel: 'Facebook', icon: 'tabler:brand-facebook', href: 'https://www.facebook.com/409735835553609' },
    { ariaLabel: 'TikTok', icon: 'tabler:brand-tiktok', href: 'https://www.tiktok.com/@tachetech.com' },
  ],
  copyright: `© ${new Date().getFullYear()} Tache Technology. Todos los derechos reservados.`,
  madeIn: 'Hecho con tecnología desde Montería, Colombia.',
};

export { WHATSAPP_URL };
