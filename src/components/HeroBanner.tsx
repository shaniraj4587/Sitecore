import { JSX } from 'react';
import {
  Text,
  RichText,
  Link,
  Image,
  Field,
  LinkField,
  ImageField,
  withDatasourceCheck,
} from '@sitecore-jss/sitecore-jss-nextjs';
import { ComponentProps } from 'lib/component-props';

type HeroBannerProps = ComponentProps & {
  fields: {
    title: Field<string>;
    description: Field<string>;
    ctaLink: LinkField;
    heroImage: ImageField;
  };
};

/**
 * HeroBanner component for showcasing the car company's flagship vehicle.
 */
const HeroBanner = ({ fields }: HeroBannerProps): JSX.Element => (
  <section className="py-5 mb-4 bg-dark text-white rounded-3 px-4">
    <div className="row align-items-center g-4">
      <div className="col-lg-6">
        <Text tag="h1" className="display-5 fw-bold mb-3" field={fields.title} />
        <RichText className="lead text-light mb-4" field={fields.description} />
        <Link field={fields.ctaLink} className="btn btn-primary btn-lg" />
      </div>
      <div className="col-lg-6 text-center">
        <Image field={fields.heroImage} className="img-fluid rounded-3" />
      </div>
    </div>
  </section>
);

export default withDatasourceCheck()<HeroBannerProps>(HeroBanner);
