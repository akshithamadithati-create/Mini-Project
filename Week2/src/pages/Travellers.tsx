
import { useNavigate } from 'react-router-dom';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import {
  travellerSchema,
  type TravellerFormData,
} from '../schema/travellerSchema';

import './Travellers.css';

function getSavedTravellerDetails(): TravellerFormData {
  const savedDetails = localStorage.getItem('travellerDetails');

  if (savedDetails) {
    try {
      return JSON.parse(savedDetails) as TravellerFormData;
    } catch {
      localStorage.removeItem('travellerDetails');
    }
  }

  return {
    travellers: [{ name: '', email: '', phone: '' }],
  };
}

function Travellers() {
  const navigate = useNavigate();

  const {
    register,
    control,
    handleSubmit: handleFormSubmit,
    formState: { errors },
  } = useForm<TravellerFormData>({
    resolver: zodResolver(travellerSchema),
    defaultValues: getSavedTravellerDetails(),
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'travellers',
  });

  function onSubmit(data: TravellerFormData) {
    localStorage.setItem('travellerDetails', JSON.stringify(data));
    navigate('/checkout/payment');
  }

  return (
    <main className="traveller-page">
      <div className="traveller-heading">
        <p className="eyebrow">ALMOST THERE</p>
        <h1>Traveller Details</h1>
        <p>Enter the details of everyone joining your trip.</p>
      </div>

      <div className="traveller-layout">
        <form
          className="traveller-form"
          onSubmit={handleFormSubmit(onSubmit)}
        >
          {fields.map((field, index) => (
            <section className="traveller-card" key={field.id}>
              <div className="traveller-card-heading">
                <div>
                  <span className="traveller-number">
                    TRAVELLER {index + 1}
                  </span>
                  <h2>Personal Information</h2>
                </div>

                {fields.length > 1 && (
                  <button
                    type="button"
                    className="remove-traveller"
                    onClick={() => remove(index)}
                  >
                    Remove
                  </button>
                )}
              </div>

              {/* Full Name */}
              <div className="traveller-field">
                <label htmlFor={`name-${index}`}>
                  Full Name
                </label>

                <input
                  id={`name-${index}`}
                  type="text"
                  placeholder="Enter full name"
                  {...register(`travellers.${index}.name`)}
                  aria-invalid={
                    !!errors.travellers?.[index]?.name
                  }
                  aria-describedby={
                    errors.travellers?.[index]?.name
                      ? `name-error-${index}`
                      : undefined
                  }
                />

                {errors.travellers?.[index]?.name && (
                  <p
                    id={`name-error-${index}`}
                    className="field-error"
                    role="alert"
                  >
                    {errors.travellers[index].name.message}
                  </p>
                )}
              </div>

              {/* Email Address */}
              <div className="traveller-field">
                <label htmlFor={`email-${index}`}>
                  Email Address
                </label>

                <input
                  id={`email-${index}`}
                  type="email"
                  placeholder="Enter email address"
                  {...register(`travellers.${index}.email`)}
                  aria-invalid={
                    !!errors.travellers?.[index]?.email
                  }
                  aria-describedby={
                    errors.travellers?.[index]?.email
                      ? `email-error-${index}`
                      : undefined
                  }
                />

                {errors.travellers?.[index]?.email && (
                  <p
                    id={`email-error-${index}`}
                    className="field-error"
                    role="alert"
                  >
                    {errors.travellers[index].email.message}
                  </p>
                )}
              </div>

              {/* Phone Number */}
              <div className="traveller-field">
                <label htmlFor={`phone-${index}`}>
                  Phone Number
                </label>

                <input
                  id={`phone-${index}`}
                  type="tel"
                  placeholder="Enter phone number"
                  {...register(`travellers.${index}.phone`)}
                  aria-invalid={
                    !!errors.travellers?.[index]?.phone
                  }
                  aria-describedby={
                    errors.travellers?.[index]?.phone
                      ? `phone-error-${index}`
                      : undefined
                  }
                />

                {errors.travellers?.[index]?.phone && (
                  <p
                    id={`phone-error-${index}`}
                    className="field-error"
                    role="alert"
                  >
                    {errors.travellers[index].phone.message}
                  </p>
                )}
              </div>
            </section>
          ))}

          <button
            type="button"
            className="add-traveller-button"
            disabled={fields.length >= 6}
            onClick={() =>
              append({ name: '', email: '', phone: '' })
            }
          >
            + Add Another Traveller
          </button>

          <div className="traveller-actions">
            <button
              type="button"
              className="back-button"
              onClick={() => navigate('/cart')}
            >
              Back to Cart
            </button>

            <button
              type="submit"
              className="continue-button"
            >
              Continue to Payment →
            </button>
          </div>
        </form>

        <aside className="traveller-info">
          <div className="info-icon">✈️</div>

          <h2>Travelling together?</h2>

          <p>
            Add the details of everyone included in your hotel
            booking. Make sure the information is correct.
          </p>

          <div className="info-divider" />

          <p className="traveller-limit">
            Maximum 6 travellers per booking.
          </p>
        </aside>
      </div>
    </main>
  );
}

export default Travellers;
