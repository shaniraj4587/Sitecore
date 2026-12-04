import { CommonFieldTypes, SitecoreIcon, Manifest } from '@sitecore-jss/sitecore-jss-dev-tools';

/**
 * Adds the VehicleDetail component to the disconnected manifest.
 * @param {Manifest} manifest Manifest instance to add components to
 */
export default function VehicleDetail(manifest: Manifest): void {
  manifest.addComponent({
    name: 'VehicleDetail',
    templateName: 'VehicleDetail',
    icon: SitecoreIcon.DocumentTag,
    fields: [
      { name: 'modelName', type: CommonFieldTypes.SingleLineText },
      { name: 'tagline', type: CommonFieldTypes.SingleLineText },
      { name: 'price', type: CommonFieldTypes.SingleLineText },
      { name: 'range', type: CommonFieldTypes.SingleLineText },
      { name: 'acceleration', type: CommonFieldTypes.SingleLineText },
      { name: 'drivetrain', type: CommonFieldTypes.SingleLineText },
      { name: 'description', type: CommonFieldTypes.RichText },
      { name: 'vehicleImage', type: CommonFieldTypes.Image },
      { name: 'backLink', type: CommonFieldTypes.GeneralLink },
    ],
  });
}
