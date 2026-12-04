import { FormEvent, JSX, useState } from 'react';
import { Text, RichText, Field, withDatasourceCheck } from '@sitecore-jss/sitecore-jss-nextjs';
import { ComponentProps } from 'lib/component-props';

type TestDriveFormProps = ComponentProps & {
  fields: {
    heading: Field<string>;
    subheading: Field<string>;
    submitButtonText: Field<string>;
    successMessage: Field<string>;
  };
};

const VEHICLE_OPTIONS = ['Apex EV-1 Sedan', 'Apex Terra SUV', 'Apex GT Coupe'];

/**
 * Interactive test-drive booking form with Sitecore-managed copy.
 */
const TestDriveForm = ({ fields }: TestDriveFormProps): JSX.Element => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [model, setModel] = useState(VEHICLE_OPTIONS[0]);
  const [date, setDate] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-4">
      <div className="row justify-content-center">
        <div className="col-lg-7">
          <div className="card shadow-sm border-0 p-4">
            <Text tag="h2" className="h3 fw-bold mb-2" field={fields.heading} />
            <RichText className="text-muted mb-4" field={fields.subheading} />

            {submitted ? (
              <div className="alert alert-success" role="alert">
                <RichText field={fields.successMessage} />
                <p className="mb-2 small">
                  <strong>Booked:</strong> {model} for {name} ({email}) on {date || 'TBD'}
                </p>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-success"
                  onClick={() => setSubmitted(false)}
                >
                  Book Another Test Drive
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="td-model" className="form-label fw-semibold">
                    Select Vehicle
                  </label>
                  <select
                    id="td-model"
                    className="form-select"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                  >
                    {VEHICLE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label htmlFor="td-name" className="form-label fw-semibold">
                    Full Name
                  </label>
                  <input
                    id="td-name"
                    type="text"
                    className="form-control"
                    required
                    placeholder="Alex Rivera"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <label htmlFor="td-email" className="form-label fw-semibold">
                      Email Address
                    </label>
                    <input
                      id="td-email"
                      type="email"
                      className="form-control"
                      required
                      placeholder="alex@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="td-date" className="form-label fw-semibold">
                      Preferred Date
                    </label>
                    <input
                      id="td-date"
                      type="date"
                      className="form-control"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                    />
                  </div>
                </div>

                <button type="submit" className="btn btn-primary btn-lg w-100">
                  <Text field={fields.submitButtonText} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default withDatasourceCheck()<TestDriveFormProps>(TestDriveForm);
