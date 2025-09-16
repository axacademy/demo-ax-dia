import React from 'react';

interface StepperProps {
  steps: string[];
  currentStepIndex: number;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStepIndex }) => {
  return (
    <div className="w-full px-4 sm:px-0">
      <div className="flex items-start">
        {steps.map((step, stepIdx) => (
          <React.Fragment key={step}>
            <div className="flex flex-col items-center text-center flex-shrink-0">
              {/* Circle */}
              {stepIdx < currentStepIndex ? (
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500">
                  <svg className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.052-.143z" clipRule="evenodd" />
                  </svg>
                </div>
              ) : stepIdx === currentStepIndex ? (
                <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-blue-500 bg-slate-700">
                  <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                </div>
              ) : (
                <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-slate-600 bg-slate-800">
                   <span className="h-2.5 w-2.5 rounded-full bg-transparent" />
                </div>
              )}
              {/* Text */}
              <p className={`mt-2 text-xs font-semibold w-20 break-keep ${stepIdx <= currentStepIndex ? 'text-blue-400' : 'text-slate-400'}`}>
                {step}
              </p>
            </div>
            {/* Connector */}
            {stepIdx < steps.length - 1 && (
              <div className={`flex-auto border-t-2 transition-colors duration-500 ease-in-out mt-4 ${stepIdx < currentStepIndex ? 'border-blue-500' : 'border-slate-700'}`} />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default Stepper;