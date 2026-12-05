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

type HeroTheme = 'dark' | 'light' | 'accent';

type HeroBannerProps = ComponentProps & {
  params?: {
    theme?: HeroTheme;
  };
  fields: {
    title: Field<string>;
    description: Field<string>;
    ctaLink: LinkField;
    heroImage: ImageField;
  };
};

const THEME_CLASSES: Record<HeroTheme, { section: string; desc: string; btn: string }> = {
  dark: { section: 'bg-dark text-white', desc: 'text-light', btn: 'btn-primary' },
  light: { section: 'bg-light text-dark border', desc: 'text-muted', btn: 'btn-dark' },
  accent: { section: 'bg-primary text-white', desc: 'text-white-50', btn: 'btn-light' },
};

/**
 * HeroBanner component supporting Sitecore Rendering Parameters (`theme`: dark | light | accent).
 */
const HeroBanner = ({ fields, params }: HeroBannerProps): JSX.Element => {
  const theme: HeroTheme = params?.theme && THEME_CLASSES[params.theme] ? params.theme : 'dark';
  const styles = THEME_CLASSES[theme];

  return (
    <section className={`py-5 mb-4 rounded-3 px-4 ${styles.section}`}>
      <div className="row align-items-center g-4">
        <div className="col-lg-6">
          <Text tag="h1" className="display-5 fw-bold mb-3" field={fields.title} />
          <RichText className={`lead mb-4 ${styles.desc}`} field={fields.description} />
          <Link field={fields.ctaLink} className={`btn btn-lg ${styles.btn}`} />
        </div>
        <div className="col-lg-6 text-center">
          <Image field={fields.heroImage} className="img-fluid rounded-3" />
        </div>
      </div>
    </section>
  );
};

export default withDatasourceCheck()<HeroBannerProps>(HeroBanner);
