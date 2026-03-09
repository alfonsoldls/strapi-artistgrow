import type { Schema, Struct } from '@strapi/strapi';

export interface FaQsFaq extends Struct.ComponentSchema {
  collectionName: 'components_fa_qs_faqs';
  info: {
    displayName: 'faq';
    icon: 'rotate';
  };
  attributes: {
    answer: Schema.Attribute.Text & Schema.Attribute.Required;
    question: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface SectionsFaq extends Struct.ComponentSchema {
  collectionName: 'components_sections_faqs';
  info: {
    displayName: 'FAQ';
  };
  attributes: {
    Faq: Schema.Attribute.Component<'fa-qs.faq', true>;
  };
}

export interface SectionsHero extends Struct.ComponentSchema {
  collectionName: 'components_sections_heroes';
  info: {
    displayName: 'Hero';
    icon: 'monitor';
  };
  attributes: {
    badge: Schema.Attribute.String;
    cta: Schema.Attribute.Component<'ui.button', true>;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files'>;
    title_black: Schema.Attribute.String;
    title_green: Schema.Attribute.String;
  };
}

export interface SectionsWhyUs extends Struct.ComponentSchema {
  collectionName: 'components_sections_why_uses';
  info: {
    displayName: 'why-us';
    icon: 'arrowDown';
  };
  attributes: {
    cta: Schema.Attribute.Component<'ui.button', false>;
    parrafoitem: Schema.Attribute.Component<'ui.paragraph', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SeoMetadata extends Struct.ComponentSchema {
  collectionName: 'components_seo_metadata';
  info: {
    displayName: 'Metadata';
    icon: 'alien';
  };
  attributes: {
    canonicalURL: Schema.Attribute.String;
    keywords: Schema.Attribute.String;
    metaDescription: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 150;
      }>;
    metaTitle: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    ogDescription: Schema.Attribute.Text;
    ogImage: Schema.Attribute.Media<'images' | 'files'>;
    ogTitle: Schema.Attribute.String;
    preventIndexing: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    robots: Schema.Attribute.Enumeration<
      ['index, follow', 'noindex, follow', 'noindex, nofollow']
    > &
      Schema.Attribute.DefaultTo<'index, follow'>;
    twitterCard: Schema.Attribute.Enumeration<
      ['summary', 'summary_large_image']
    > &
      Schema.Attribute.DefaultTo<'summary_large_image'>;
  };
}

export interface UiButton extends Struct.ComponentSchema {
  collectionName: 'components_ui_buttons';
  info: {
    displayName: 'Button';
    icon: 'bold';
  };
  attributes: {
    href: Schema.Attribute.String;
    label: Schema.Attribute.String;
    variant: Schema.Attribute.Enumeration<['primary', 'secondary']>;
  };
}

export interface UiParagraph extends Struct.ComponentSchema {
  collectionName: 'components_ui_paragraphs';
  info: {
    displayName: 'Paragraph';
    icon: 'stack';
  };
  attributes: {
    text: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'fa-qs.faq': FaQsFaq;
      'sections.faq': SectionsFaq;
      'sections.hero': SectionsHero;
      'sections.why-us': SectionsWhyUs;
      'seo.metadata': SeoMetadata;
      'ui.button': UiButton;
      'ui.paragraph': UiParagraph;
    }
  }
}
