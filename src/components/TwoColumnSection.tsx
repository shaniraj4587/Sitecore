import { JSX } from 'react';
import { Placeholder, Text, Field, withDatasourceCheck } from '@sitecore-jss/sitecore-jss-nextjs';
import { ComponentProps } from 'lib/component-props';

type TwoColumnSectionProps = ComponentProps & {
  fields: {
    heading: Field<string>;
  };
};

/**
 * Layout container exposing two nested Sitecore placeholders: jss-col-left and jss-col-right.
 */
const TwoColumnSection = ({ fields, rendering }: TwoColumnSectionProps): JSX.Element => (
  <section className="py-4 mb-4">
    <Text tag="h2" className="h3 fw-bold mb-3" field={fields.heading} />
    <div className="row g-4">
      <div className="col-md-6">
        <div className="p-4 bg-light rounded-3 h-100">
          <Placeholder name="jss-col-left" rendering={rendering} />
        </div>
      </div>
      <div className="col-md-6">
        <div className="p-4 bg-light rounded-3 h-100">
          <Placeholder name="jss-col-right" rendering={rendering} />
        </div>
      </div>
    </div>
  </section>
);

export default withDatasourceCheck()<TwoColumnSectionProps>(TwoColumnSection);
