import { CheckCircle2 } from "lucide-react";
import codeImg from "../assets/code.jpg";
import { checklistItems } from "../constants";

const Workflow = () => {
  return (
    <div
      className="mt-20"
      data-testid="workflow-section"
    >
      <h2
        className="text-3xl sm:text-5xl lg:text-6xl text-center mt-6 tracking-wide"
        data-testid="workflow-heading"
      >
        Accelerate your{" "}
        <span
          className="bg-gradient-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text"
          data-testid="workflow-heading-highlight"
        >
          coding workflow.
        </span>
      </h2>

      <div
        className="flex flex-wrap justify-center"
        data-testid="workflow-container"
      >
        {/* Left Image */}
        <div
          className="p-2 w-full lg:w-1/2"
          data-testid="workflow-image-container"
        >
          <img
            src={codeImg}
            alt="Coding Workflow"
            data-testid="workflow-image"
          />
        </div>

        {/* Checklist */}
        <div
          className="pt-12 w-full lg:w-1/2"
          data-testid="workflow-checklist"
        >
          {checklistItems.map((item, index) => (
            <div
              key={index}
              className="flex mb-12"
              data-testid={`workflow-item-${index}`}
            >
              <div
                className="text-green-400 mx-6 bg-neutral-900 h-10 w-10 p-2 justify-center items-center rounded-full"
                data-testid={`workflow-icon-container-${index}`}
              >
                <CheckCircle2
                  data-testid={`workflow-icon-${index}`}
                />
              </div>

              <div>
                <h5
                  className="mt-1 mb-2 text-xl"
                  data-testid={`workflow-title-${index}`}
                >
                  {item.title}
                </h5>

                <p
                  className="text-md text-neutral-500"
                  data-testid={`workflow-description-${index}`}
                >
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Workflow;