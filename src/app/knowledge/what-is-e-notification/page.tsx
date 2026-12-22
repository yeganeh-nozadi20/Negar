import { notFound } from 'next/navigation';
import { whatIsENotificationData, whatIsENotificationMetadata } from '@/data/knowledge/what-is-e-notification';
import { KnowledgeArticleTemplate } from '@/components/knowledge/KnowledgeArticleTemplate';
import { getArticleBySlug } from '@/lib/stores/articles-store';

export const metadata = whatIsENotificationMetadata;

export default async function Page() {
  const article = await getArticleBySlug('what-is-e-notification');
  if (!article || article.status !== 'published') {
    notFound();
  }

  // The static article is the complete source; the database row only controls publication status.
  const data = whatIsENotificationData;
  return <KnowledgeArticleTemplate data={data} />;
}
