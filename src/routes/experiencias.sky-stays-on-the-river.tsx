import { createFileRoute, notFound } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { riverQuery } from '@/lib/river.query';
import { pageHead } from '@/lib/i18n-head';
import { RiverExperiencePage } from '@/components/river/RiverExperience';
import { SiteHeader } from '@/components/sky/SiteHeader';
import { SiteFooter } from '@/components/sky/SiteFooter';
import { WhatsAppFab } from '@/components/sky/WhatsAppFab';

export const Route = createFileRoute('/experiencias/sky-stays-on-the-river')({
  loader: async ({ context }) => { const data = await context.queryClient.ensureQueryData(riverQuery); if (!data?.active) throw notFound(); return data; },
  head: ({ loaderData, match }) => {
    const base = pageHead(match.context.i18n.prefix, 'river', '/experiencias/sky-stays-on-the-river', loaderData?.content.description);
    const image = loaderData?.content.hero;
    return { meta: [...base.meta, ...(!loaderData ? [{ name: 'robots', content: 'noindex' }] : []), ...(image?.startsWith('https://') ? [{ property: 'og:image', content: image }, { name: 'twitter:image', content: image }] : [])], links: loaderData ? base.links : [] };
  },
  component: RiverPage,
});
function RiverPage() { const { data } = useSuspenseQuery(riverQuery); if (!data) return null; return <div className="min-h-screen bg-background"><SiteHeader /><main><RiverExperiencePage experience={data} /></main><SiteFooter /><WhatsAppFab /></div>; }