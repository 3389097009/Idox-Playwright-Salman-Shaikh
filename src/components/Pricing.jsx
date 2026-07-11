import { CheckCircle2 } from "lucide-react";
import { pricingOptions } from "../constants";

const Pricing = () => {
  return (
    <div
      className="mt-20"
      data-testid="pricing-section"
    >
      <h2
        className="text-3xl sm:text-5xl lg:text-6xl text-center my-8 tracking-wide"
        data-testid="pricing-heading"
      >
        Pricing
      </h2>

      <div
        className="flex flex-wrap"
        data-testid="pricing-container"
      >
        {pricingOptions.map((option, index) => (
          <div
            key={index}
            className="w-full sm:w-1/2 lg:w-1/3 p-2"
            data-testid={`pricing-card-${index}`}
          >
            <div className="p-10 border border-neutral-700 rounded-xl">
              <p
                className="text-4xl mb-8"
                data-testid={`pricing-title-${index}`}
              >
                {option.title}

                {option.title === "Pro" && (
                  <span
                    className="bg-gradient-to-r from-orange-500 to-red-400 text-transparent bg-clip-text text-xl mb-4 ml-2"
                    data-testid="most-popular-badge"
                  >
                    (Most Popular)
                  </span>
                )}
              </p>

              <p
                className="mb-8"
                data-testid={`pricing-price-container-${index}`}
              >
                <span
                  className="text-5xl mt-6 mr-2"
                  data-testid={`pricing-price-${index}`}
                >
                  {option.price}
                </span>

                <span
                  className="text-neutral-400 tracking-tight"
                  data-testid={`pricing-duration-${index}`}
                >
                  /Month
                </span>
              </p>

              <ul data-testid={`pricing-features-${index}`}>
                {option.features.map((feature, featureIndex) => (
                  <li
                    key={featureIndex}
                    className="mt-8 flex items-center"
                    data-testid={`pricing-feature-${index}-${featureIndex}`}
                  >
                    <CheckCircle2
                      data-testid={`pricing-feature-icon-${index}-${featureIndex}`}
                    />

                    <span
                      className="ml-2"
                      data-testid={`pricing-feature-text-${index}-${featureIndex}`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#"
                className="inline-flex justify-center items-center text-center w-full h-12 p-5 mt-20 tracking-tight text-xl hover:bg-orange-900 border border-orange-900 rounded-lg transition duration-200"
                data-testid={`subscribe-button-${index}`}
                aria-label={`Subscribe to ${option.title}`}
              >
                Subscribe
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pricing;