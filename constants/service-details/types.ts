export type ServicePoint = {
  title: string;
  text: string;
};

export type ServiceFaq = {
  question: string;
  answer: string;
};

export type ServiceDetail = {
  overview: string[];
  includes: ServicePoint[];
  benefits: ServicePoint[];
  process: ServicePoint[];
  industrySlugs: string[];
  faqs: ServiceFaq[];
  seoTitle: string;
  seoDescription: string;
};
