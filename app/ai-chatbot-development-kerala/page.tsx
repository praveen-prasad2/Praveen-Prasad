import ServicePageView from '@/components/ui/ServicePageView';
import { getServicePage } from '@/content/service-pages';
import { pageMetadata } from '@/lib/seo';

const page = getServicePage('ai-chatbot-development-kerala');

export const metadata = pageMetadata({ title: page.metaTitle, description: page.metaDescription, path: `/${page.slug}` });

export default function Page() {
  return <ServicePageView page={page} />;
}
