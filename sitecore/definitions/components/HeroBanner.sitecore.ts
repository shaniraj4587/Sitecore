import { CommonFieldTypes, SitecoreIcon, Manifest } from '@sitecore-jss/sitecore-jss-dev-tools';

/**
 * Adds the HeroBanner component to the disconnected manifest.
 * This function is invoked by convention (*.sitecore.ts) when `jss manifest` is run.
 * @param {Manifest} manifest Manifest instance to add components to
 */
export default function HeroBanner(manifest: Manifest): void {
  manifest.addComponent({
    name: 'HeroBanner',
    templateName: 'HeroBanner',
    icon: SitecoreIcon.WindowDialog,
    params: ['theme'],
    fields: [
      { name: 'title', type: CommonFieldTypes.SingleLineText },
      { name: 'description', type: CommonFieldTypes.RichText },
      { name: 'ctaLink', type: CommonFieldTypes.GeneralLink },
      { name: 'heroImage', type: CommonFieldTypes.Image },
    ],
  });
}
