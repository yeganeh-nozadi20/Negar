import { whatIsInsolvencyData, whatIsInsolvencyMetadata } from '@/data/knowledge/what-is-insolvency';
import { KnowledgeArticleTemplate } from '@/components/knowledge/KnowledgeArticleTemplate';

export const metadata = whatIsInsolvencyMetadata;

export default function Page() {
  return <KnowledgeArticleTemplate data={whatIsInsolvencyData} />;
}
