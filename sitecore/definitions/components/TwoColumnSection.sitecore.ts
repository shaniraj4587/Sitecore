import { CommonFieldTypes, SitecoreIcon, Manifest } from '@sitecore-jss/sitecore-jss-dev-tools';

/**
 * Adds the TwoColumnSection layout component with two nested placeholders.
 * @param {Manifest} manifest Manifest instance to add components to
 */
export default function TwoColumnSection(manifest: Manifest): void {
  manifest.addComponent({
    name: 'TwoColumnSection',
    templateName: 'TwoColumnSection',
    icon: SitecoreIcon.WindowDialog,
    fields: [{ name: 'heading', type: CommonFieldTypes.SingleLineText }],
    placeholders: ['jss-col-left', 'jss-col-right'],
  });
}
