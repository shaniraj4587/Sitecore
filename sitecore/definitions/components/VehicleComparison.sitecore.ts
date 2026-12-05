import { CommonFieldTypes, SitecoreIcon, Manifest } from '@sitecore-jss/sitecore-jss-dev-tools';
import packageJson from '../../../package.json';

/**
 * Adds the VehicleComparison component to the disconnected manifest.
 * @param {Manifest} manifest Manifest instance to add components to
 */
export default function VehicleComparison(manifest: Manifest): void {
  manifest.addComponent({
    name: 'VehicleComparison',
    templateName: 'VehicleComparison',
    icon: SitecoreIcon.ListStyle_numbered,
    fields: [
      { name: 'heading', type: CommonFieldTypes.SingleLineText },
      {
        name: 'vehicles',
        type: CommonFieldTypes.ContentList,
        source: `dataSource=/sitecore/content/${packageJson.config.appName}/Content/Vehicles`,
      },
    ],
  });
}
