import { CommonFieldTypes, SitecoreIcon, Manifest } from '@sitecore-jss/sitecore-jss-dev-tools';

/**
 * Adds the TestDriveForm component to the disconnected manifest.
 * @param {Manifest} manifest Manifest instance to add components to
 */
export default function TestDriveForm(manifest: Manifest): void {
  manifest.addComponent({
    name: 'TestDriveForm',
    templateName: 'TestDriveForm',
    icon: SitecoreIcon.DocumentTag,
    fields: [
      { name: 'heading', type: CommonFieldTypes.SingleLineText },
      { name: 'subheading', type: CommonFieldTypes.RichText },
      { name: 'submitButtonText', type: CommonFieldTypes.SingleLineText },
      { name: 'successMessage', type: CommonFieldTypes.RichText },
    ],
  });
}
