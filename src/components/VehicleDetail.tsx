import { JSX } from 'react';
import {
  Text,
  RichText,
  Image,
  Link,
  Field,
  ImageField,
  LinkField,
  withDatasourceCheck,
} from '@sitecore-jss/sitecore-jss-nextjs';
import { ComponentProps } from 'lib/component-props';

type VehicleDetailProps = ComponentProps & {
  fields: {
    modelName: Field<string>;
    tagline: Field<string>;
    price: Field<string>;
    range: Field<string>;
    acceleration: Field<string>;
    drivetrain: Field<string>;
    description: Field<string>;
    vehicleImage: ImageField;
    backLink: LinkField;
  };
};

/**
 * Displays full specifications and description for an individual vehicle route.
 */
const VehicleDetail = ({ fields }: VehicleDetailProps): JSX.Element => (
  <section className="py-4">
    <div className="mb-3">
      <Link field={fields.backLink} className="btn btn-sm btn-outline-secondary" />
    </div>
    <div className="row g-4 align-items-center bg-light p-4 rounded-3">
      <div className="col-lg-6">
        <Image field={fields.vehicleImage} className="img-fluid rounded-3 bg-dark p-2" />
      </div>
      <div className="col-lg-6">
        <Text tag="h1" className="display-6 fw-bold mb-2" field={fields.modelName} />
        <Text tag="p" className="lead text-muted mb-3" field={fields.tagline} />
        <div className="row g-3 mb-4">
          <div className="col-6">
            <div className="p-3 bg-white rounded border">
              <div className="small text-muted">Starting Price</div>
              <div className="fw-bold">
                <Text field={fields.price} />
              </div>
            </div>
          </div>
          <div className="col-6">
            <div className="p-3 bg-white rounded border">
              <div className="small text-muted">EPA Est. Range</div>
              <div className="fw-bold">
                <Text field={fields.range} />
              </div>
            </div>
          </div>
          <div className="col-6">
            <div className="p-3 bg-white rounded border">
              <div className="small text-muted">0–60 mph</div>
              <div className="fw-bold">
                <Text field={fields.acceleration} />
              </div>
            </div>
          </div>
          <div className="col-6">
            <div className="p-3 bg-white rounded border">
              <div className="small text-muted">Drivetrain</div>
              <div className="fw-bold">
                <Text field={fields.drivetrain} />
              </div>
            </div>
          </div>
        </div>
        <RichText field={fields.description} className="text-body" />
      </div>
    </div>
  </section>
);

export default withDatasourceCheck()<VehicleDetailProps>(VehicleDetail);
