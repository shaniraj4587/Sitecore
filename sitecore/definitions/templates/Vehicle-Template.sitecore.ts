import { CommonFieldTypes, Manifest } from '@sitecore-jss/sitecore-jss-dev-tools';

/**
 * Data template for an individual vehicle item in the car catalog.
 * @param {Manifest} manifest Manifest instance to add templates to
 */
export default function VehicleTemplate(manifest: Manifest): void {
  manifest.addTemplate({
    name: 'Vehicle-Template',
    fields: [
      { name: 'modelName', type: CommonFieldTypes.SingleLineText },
      { name: 'tagline', type: CommonFieldTypes.SingleLineText },
      { name: 'price', type: CommonFieldTypes.SingleLineText },
      { name: 'range', type: CommonFieldTypes.SingleLineText },
      { name: 'acceleration', type: CommonFieldTypes.SingleLineText },
      { name: 'drivetrain', type: CommonFieldTypes.SingleLineText },
      { name: 'vehicleImage', type: CommonFieldTypes.Image },
      { name: 'detailsLink', type: CommonFieldTypes.GeneralLink },
    ],
  });
}
