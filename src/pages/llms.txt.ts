import type { APIRoute } from 'astro';
import { site } from '../data/site';

/**
 * llms.txt — standard émergent pour guider les LLM (ChatGPT, Claude, Perplexity…)
 * https://llmstxt.org/
 *
 * Généré à partir de src/data/site.ts pour rester synchronisé avec le reste du site.
 */
export const GET: APIRoute = ({ site: astroSite }) => {
  const origin = astroSite?.toString().replace(/\/$/, '') ?? 'https://anxium.github.io/emi-infi';

  const horaires = site.horaires.map((h) => `  - ${h.jour} : ${h.plage}`).join('\n');
  const communes = site.communes.map((c) => `  - ${c}`).join('\n');
  const services = site.services
    .map((s) => `- **${s.titre}** — ${s.description}`)
    .join('\n');
  const faq = site.faq.map((f) => `### ${f.q}\n\n${f.r}`).join('\n\n');

  const body = `# ${site.nom} — ${site.titre}

> ${site.meta.description}

## À propos

- **Nom** : ${site.nom}
- **Profession** : ${site.titre}
- **Adresse** : ${site.rue}, ${site.codePostal} ${site.ville}, ${site.pays}
- **Téléphone** : ${site.telephoneAffiche}
- **Email** : ${site.email}
- **N° INAMI** : ${site.inami}
- **BCE** : ${site.bce}
- **Forme juridique** : ${site.formeJuridique}
- **Conventionnée INAMI** : oui, tarifs officiels, tiers payant appliqué

## Horaires

${horaires}

## Zone d'intervention

Communes desservies à domicile :

${communes}

## Services

${services}

## Questions fréquentes

${faq}

## Liens utiles

- [Site officiel](${origin}/)
- [Mentions légales](${origin}/mentions-legales)
- [Politique de confidentialité](${origin}/confidentialite)
- [Plan du site](${origin}/sitemap-index.xml)
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
