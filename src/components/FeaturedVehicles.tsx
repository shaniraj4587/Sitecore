import { JSX } from 'react';
import {
  Text,
  Image,
  Link,
  Field,
  ImageField,
  LinkField,
  Item,
  withDatasourceCheck,
} from '@sitecore-jss/sitecore-jss-nextjs';
import { ComponentProps } from 'lib/component-props';

type FeaturedVehiclesProps = ComponentProps & {
  fields: {
    heading: Field<string>;
    vehicles: Item[];
  };
};

/**
 * Renders a responsive grid of featured vehicles from a Sitecore ContentList field.
 */
const FeaturedVehicles = ({ fields }: FeaturedVehiclesProps): JSX.Element => (
  <section className="py-4 mb-4">
    <Text tag="h2" className="h2 fw-bold mb-4" field={fields.heading} />
    <div className="row g-4">
      {fields.vehicles &&
        fields.vehicles.map((vehicle, index) => (
          <div className="col-md-4" key={vehicle.id || `vehicle-${index}`}>
            <div className="card h-100 shadow-sm border-0">
              <Image
                field={vehicle.fields.vehicleImage as ImageField}
                className="card-img-top bg-dark p-2"
              />
              <div className="card-body d-flex flex-column">
                <Text
                  tag="h3"
                  className="h5 card-title fw-bold"
                  field={vehicle.fields.modelName as Field<string>}
                />
                <Text
                  tag="p"
                  className="card-text text-muted small mb-3"
                  field={vehicle.fields.tagline as Field<string>}
                />
                <div className="mt-auto">
                  <div className="d-flex justify-content-between align-items-center mb-3 small">
                    <span className="fw-semibold">
                      <Text field={vehicle.fields.price as Field<string>} />
                    </span>
                    <span className="badge bg-primary-subtle text-primary-emphasis">
                      <Text field={vehicle.fields.range as Field<string>} />
                    </span>
                  </div>
                  <Link
                    field={vehicle.fields.detailsLink as LinkField}
                    className="btn btn-outline-dark w-100"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
    </div>
  </section>
);

export default withDatasourceCheck()<FeaturedVehiclesProps>(FeaturedVehicles);
