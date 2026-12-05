import { JSX, useState } from 'react';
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

type VehicleComparisonProps = ComponentProps & {
  fields: {
    heading: Field<string>;
    vehicles: Item[];
  };
};

/**
 * Interactive side-by-side vehicle comparison table backed by a Sitecore ContentList.
 */
const VehicleComparison = ({ fields }: VehicleComparisonProps): JSX.Element => {
  const vehicles = fields.vehicles || [];
  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    vehicles.map((v, i) => v.id || `v-${i}`)
  );

  const toggleVehicle = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  };

  const visibleVehicles = vehicles.filter((v, i) => selectedIds.includes(v.id || `v-${i}`));

  return (
    <section className="py-4">
      <Text tag="h1" className="h2 fw-bold mb-3" field={fields.heading} />

      <div className="d-flex flex-wrap gap-2 mb-4">
        {vehicles.map((vehicle, index) => {
          const id = vehicle.id || `v-${index}`;
          const active = selectedIds.includes(id);
          return (
            <button
              key={id}
              type="button"
              onClick={() => toggleVehicle(id)}
              className={`btn btn-sm ${active ? 'btn-dark' : 'btn-outline-secondary'}`}
            >
              {active ? '✓ ' : '+ '}
              <Text field={vehicle.fields.modelName as Field<string>} editable={false} />
            </button>
          );
        })}
      </div>

      <div className="table-responsive">
        <table className="table table-bordered align-middle bg-white shadow-sm">
          <thead className="table-dark">
            <tr>
              <th style={{ width: '18%' }}>Specification</th>
              {visibleVehicles.map((vehicle, index) => (
                <th key={vehicle.id || `head-${index}`}>
                  <Text field={vehicle.fields.modelName as Field<string>} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="fw-semibold">Preview</td>
              {visibleVehicles.map((vehicle, index) => (
                <td key={vehicle.id || `img-${index}`} className="bg-dark text-center p-2">
                  <Image
                    field={vehicle.fields.vehicleImage as ImageField}
                    className="img-fluid rounded"
                    style={{ maxHeight: 110 }}
                  />
                </td>
              ))}
            </tr>
            <tr>
              <td className="fw-semibold">Starting Price</td>
              {visibleVehicles.map((vehicle, index) => (
                <td key={vehicle.id || `price-${index}`} className="fw-bold">
                  <Text field={vehicle.fields.price as Field<string>} />
                </td>
              ))}
            </tr>
            <tr>
              <td className="fw-semibold">Range</td>
              {visibleVehicles.map((vehicle, index) => (
                <td key={vehicle.id || `range-${index}`}>
                  <Text field={vehicle.fields.range as Field<string>} />
                </td>
              ))}
            </tr>
            <tr>
              <td className="fw-semibold">Acceleration</td>
              {visibleVehicles.map((vehicle, index) => (
                <td key={vehicle.id || `accel-${index}`}>
                  <Text field={vehicle.fields.acceleration as Field<string>} />
                </td>
              ))}
            </tr>
            <tr>
              <td className="fw-semibold">Drivetrain</td>
              {visibleVehicles.map((vehicle, index) => (
                <td key={vehicle.id || `drive-${index}`}>
                  <Text field={vehicle.fields.drivetrain as Field<string>} />
                </td>
              ))}
            </tr>
            <tr>
              <td className="fw-semibold">Details</td>
              {visibleVehicles.map((vehicle, index) => (
                <td key={vehicle.id || `link-${index}`}>
                  <Link
                    field={vehicle.fields.detailsLink as LinkField}
                    className="btn btn-sm btn-outline-primary"
                  />
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default withDatasourceCheck()<VehicleComparisonProps>(VehicleComparison);
