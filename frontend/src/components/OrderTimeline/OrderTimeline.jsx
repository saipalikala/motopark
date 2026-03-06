import "./OrderTimeline.css";

const OrderTimeline = ({ status }) => {

  const steps = [
    "placed",
    "processing",
    "shipped",
    "delivered"
  ];

  const getStepIndex = () => {
    return steps.indexOf(status);
  };

  const currentStep = getStepIndex();

  return (

    <div className="order-timeline">

      {steps.map((step, index) => (

        <div
          key={step}
          className={`timeline-step 
            ${index <= currentStep ? "active" : ""}`}
        >

          <div className="timeline-circle">
            {index + 1}
          </div>

          <span className="timeline-label">
            {step.charAt(0).toUpperCase() + step.slice(1)}
          </span>

          {index !== steps.length - 1 && (
            <div className="timeline-line"></div>
          )}

        </div>

      ))}

    </div>

  );

};

export default OrderTimeline;