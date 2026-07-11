import { testimonials } from "../constants";

const Testimonials = () => {
  return (
    <div
      className="mt-20 tracking-wide"
      data-testid="testimonials-section"
    >
      <h2
        className="text-3xl sm:text-5xl lg:text-6xl text-center my-10 lg:my-20"
        data-testid="testimonials-heading"
      >
        What People are saying
      </h2>

      <div
        className="flex flex-wrap justify-center"
        data-testid="testimonials-container"
      >
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="w-full sm:w-1/2 lg:w-1/3 px-4 py-2"
            data-testid={`testimonial-card-${index}`}
          >
            <div className="bg-neutral-900 rounded-md p-6 text-md border border-neutral-800 font-thin">
              <p data-testid={`testimonial-text-${index}`}>
                {testimonial.text}
              </p>

              <div
                className="flex mt-8 items-start"
                data-testid={`testimonial-user-section-${index}`}
              >
                <img
                  className="w-12 h-12 mr-6 rounded-full border border-neutral-300"
                  src={testimonial.image}
                  alt={testimonial.user}
                  data-testid={`testimonial-image-${index}`}
                />

                <div>
                  <h6 data-testid={`testimonial-user-${index}`}>
                    {testimonial.user}
                  </h6>

                  <span
                    className="text-sm font-normal italic text-neutral-600"
                    data-testid={`testimonial-company-${index}`}
                  >
                    {testimonial.company}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;