export interface CommonLegalNeed {
  title: string;
  desc: string;
  icon?: string;
}

export interface LawyerFaqItem {
  q: string;
  a: string;
}

export interface LawyerCitySeoContentDetail {
  title: string;
  body: string;
}

export interface LawyerCitySeoContentSubsection {
  title: string;
  body: string;
  details?: LawyerCitySeoContentDetail[];
}

export interface LawyerCitySeoContentSection {
  title: string;
  intro?: string;
  subsections: LawyerCitySeoContentSubsection[];
}

export interface RelatedItem {
  title: string;
  href: string;
  badge?: string;
  desc: string;
}

export interface LocalOfficeResource {
  category: string;
  name: string;
  address: string;
  phone?: string;
  mapQuery: string;
  sourceUrl: string;
  sourceLabel: string;
  note?: string;
}

export interface LawyerCityData {
  slug: string;
  city: string;
  province: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  intro: string;
  directAnswer: string;
  commonLegalNeedsTitle?: string;
  seoContentSections?: LawyerCitySeoContentSection[];
  localJudicialContext?: string;
  practicalAdvice?: string;
  googleMapsQuery?: string;
  courthouseMapsQuery?: string;
  heroImage?: string;
  heroImageAlt?: string;
  lastUpdated?: string;
  localResources?: LocalOfficeResource[];
  commonLegalNeeds: CommonLegalNeed[];
  faqs: LawyerFaqItem[];
  enableLawyerReferral?: boolean;
  messengerMessage: string;
  relatedServices: RelatedItem[];
  relatedSamples: RelatedItem[];
  relatedKnowledge: RelatedItem[];
}

