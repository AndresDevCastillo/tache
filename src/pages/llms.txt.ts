import type { APIRoute } from 'astro';
import { servicios } from '~/data/servicios';
import { fetchPosts } from '~/utils/blog';

/** Resumen del sitio en Markdown para asistentes de IA (https://llmstxt.org). */
export const GET: APIRoute = async () => {
  const base = 'https://tachetech.com';
  const posts = await fetchPosts();
  const texto = `# Tache Technology

> Empresa de desarrollo de software en Montería, Córdoba, Colombia. Crea software a medida, páginas web, automatizaciones y bots con IA para empresas de Montería, Córdoba y toda Colombia.

- Ubicación: Montería, Córdoba, Colombia. Atiende todo el país de forma remota.
- Contacto: contacto@tachetech.com, WhatsApp +57 310 453 9077
- Reconocimiento: ganadora del Programa Transformación Digital para MiPYMES, Cámara de Comercio de Montería (noviembre de 2024)
- La primera asesoría es gratuita.

## Servicios

- [Desarrollo de software en Montería y Córdoba](${base}/desarrollo-de-software-monteria): qué hacemos, precios de referencia y forma de trabajo
${servicios.map((s) => `- [${s.nombre}](${base}/servicios/${s.slug}): ${s.descripcionSeo}`).join('\n')}

## Artículos

${posts.map((p) => `- [${p.title}](${base}/${p.permalink.replace(/^\//, '')}): ${p.excerpt ?? ''}`).join('\n')}

## Empresa

- [Nosotros](${base}/nosotros)
- [Proceso de trabajo](${base}/proceso)
- [Soluciones](${base}/proyectos)
- [Contacto](${base}/contacto)
`;
  return new Response(texto, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
