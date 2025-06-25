interface ProgressStepsProps {
  currentStep: number;
}

const ProgressSteps = ({ currentStep }: ProgressStepsProps) => {
  const steps = [
    { number: 1, label: "Recipient" },
    { number: 2, label: "Payment" },
    { number: 3, label: "Delivery" },
    { number: 4, label: "Card Details" },
    { number: 5, label: "Confirm" },
  ];

  return (
    <div className="mb-12">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div
            key={step.number}
            className={`flex items-center ${index < steps.length - 1 ? "flex-1" : ""}`}
          >
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                currentStep >= step.number
                  ? "bg-gradient-to-r from-emerald-600 to-emerald-500 text-white shadow-lg shadow-emerald-500/25"
                  : "bg-gray-200 dark:bg-gray-700 text-gray-500"
              }`}
            >
              {step.number}
            </div>
            {index < steps.length - 1 && (
              <div
                className={`flex-1 h-1 mx-4 rounded-full ${
                  currentStep > step.number
                    ? "bg-gradient-to-r from-emerald-500 to-emerald-400"
                    : "bg-gray-200 dark:bg-gray-700"
                }`}
              />
            )}
          </div>
        ))}
      </div>
      <div className="flex justify-between mt-4 text-base font-medium text-gray-500 dark:text-gray-400">
        {steps.map((step) => (
          <span key={step.number}>{step.label}</span>
        ))}
      </div>
    </div>
  );
};

export default ProgressSteps;
