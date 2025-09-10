'use client';

import React, { useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Check, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

export interface WizardStep {
  id: string;
  title: string;
  description?: string;
  icon?: React.ReactNode;
  component: React.ReactNode;
  validation?: () => boolean | Promise<boolean>;
  isOptional?: boolean;
}

export interface MultiStepWizardProps {
  steps: WizardStep[];
  onComplete?: (data: any) => void;
  onStepChange?: (currentStep: number, stepId: string) => void;
  showProgress?: boolean;
  showStepNumbers?: boolean;
  allowStepNavigation?: boolean;
  className?: string;
  initialData?: any;
}

export function MultiStepWizard({
  steps,
  onComplete,
  onStepChange,
  showProgress = true,
  showStepNumbers = true,
  allowStepNavigation = true,
  className = '',
  initialData = {},
}: MultiStepWizardProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState(initialData);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentStepData = steps[currentStep];
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === steps.length - 1;
  const totalSteps = steps.length;

  // Update form data
  const updateFormData = useCallback((data: any) => {
    setFormData((prev: any) => ({ ...prev, ...data }));
  }, []);

  // Validate current step
  const validateCurrentStep = useCallback(async (): Promise<boolean> => {
    if (!currentStepData.validation) return true;

    try {
      const isValid = await currentStepData.validation();
      if (!isValid) {
        setErrors(prev => ({
          ...prev,
          [currentStepData.id]: 'Please complete all required fields'
        }));
      }
      return isValid;
    } catch (error) {
      setErrors(prev => ({
        ...prev,
        [currentStepData.id]: 'Validation failed'
      }));
      return false;
    }
  }, [currentStepData]);

  // Navigate to step
  const goToStep = useCallback(async (stepIndex: number) => {
    if (!allowStepNavigation) return;

    // Validate current step before allowing navigation
    if (currentStepData.validation) {
      const isValid = await validateCurrentStep();
      if (!isValid) return;
    }

    setCurrentStep(stepIndex);
    onStepChange?.(stepIndex, steps[stepIndex].id);
    setErrors(prev => ({ ...prev, [currentStepData.id]: '' }));
  }, [allowStepNavigation, currentStep, currentStepData, validateCurrentStep, onStepChange, steps]);

  // Go to next step
  const goToNextStep = useCallback(async () => {
    if (isLastStep) return;

    const isValid = await validateCurrentStep();
    if (!isValid) return;

    // Mark current step as completed
    setCompletedSteps(prev => new Set([...prev, currentStep]));

    const nextStep = currentStep + 1;
    setCurrentStep(nextStep);
    onStepChange?.(nextStep, steps[nextStep].id);
    setErrors(prev => ({ ...prev, [currentStepData.id]: '' }));
  }, [currentStep, isLastStep, validateCurrentStep, onStepChange, steps, currentStepData.id]);

  // Go to previous step
  const goToPreviousStep = useCallback(() => {
    if (isFirstStep) return;

    const prevStep = currentStep - 1;
    setCurrentStep(prevStep);
    onStepChange?.(prevStep, steps[prevStep].id);
  }, [currentStep, isFirstStep, onStepChange, steps]);

  // Complete wizard
  const completeWizard = useCallback(async () => {
    const isValid = await validateCurrentStep();
    if (!isValid) return;

    setIsSubmitting(true);
    try {
      // Mark current step as completed
      setCompletedSteps(prev => new Set([...prev, currentStep]));

      // Call completion handler
      onComplete?.(formData);
    } catch (error) {
      console.error('Error completing wizard:', error);
    } finally {
      setIsSubmitting(false);
    }
  }, [currentStep, validateCurrentStep, onComplete, formData]);

  // Calculate progress percentage
  const progressPercentage = ((currentStep + 1) / totalSteps) * 100;

  // Check if step is accessible
  const isStepAccessible = (stepIndex: number): boolean => {
    if (stepIndex === 0) return true;
    if (allowStepNavigation) return true;
    return completedSteps.has(stepIndex - 1);
  };

  // Get step status
  const getStepStatus = (stepIndex: number): 'completed' | 'current' | 'upcoming' | 'locked' => {
    if (completedSteps.has(stepIndex)) return 'completed';
    if (stepIndex === currentStep) return 'current';
    if (isStepAccessible(stepIndex)) return 'upcoming';
    return 'locked';
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Progress Bar */}
      {showProgress && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>Step {currentStep + 1} of {totalSteps}</span>
            <span>{Math.round(progressPercentage)}% Complete</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300 ease-in-out"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
      )}

      {/* Step Navigation */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {steps.map((step, index) => {
          const status = getStepStatus(index);
          const isAccessible = isStepAccessible(index);

          return (
            <button
              key={step.id}
              onClick={() => isAccessible && goToStep(index)}
              disabled={!isAccessible}
              className={`
                relative p-4 rounded-lg border-2 transition-all duration-200 text-left
                ${status === 'completed'
                  ? 'border-green-500 bg-green-50 hover:bg-green-100'
                  : status === 'current'
                    ? 'border-blue-500 bg-blue-50'
                    : status === 'upcoming'
                      ? 'border-gray-300 bg-white hover:bg-gray-50 hover:border-gray-400'
                      : 'border-gray-200 bg-gray-100 cursor-not-allowed opacity-50'
                }
                ${isAccessible ? 'cursor-pointer' : 'cursor-not-allowed'}
              `}
            >
              <div className="flex items-center gap-3">
                <div className={`
                  w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                  ${status === 'completed'
                    ? 'bg-green-500 text-white'
                    : status === 'current'
                      ? 'bg-blue-500 text-white'
                      : status === 'upcoming'
                        ? 'bg-gray-300 text-gray-600'
                        : 'bg-gray-200 text-gray-400'
                  }
                `}>
                  {status === 'completed' ? (
                    <Check className="w-4 h-4" />
                  ) : showStepNumbers ? (
                    index + 1
                  ) : (
                    step.icon
                  )}
                </div>
                <div className="flex-1">
                  <h3 className={`font-medium ${status === 'completed' ? 'text-green-800' :
                      status === 'current' ? 'text-blue-800' :
                        status === 'upcoming' ? 'text-gray-800' :
                          'text-gray-500'
                    }`}>
                    {step.title}
                  </h3>
                  {step.description && (
                    <p className={`text-sm ${status === 'completed' ? 'text-green-600' :
                        status === 'current' ? 'text-blue-600' :
                          status === 'upcoming' ? 'text-gray-600' :
                            'text-gray-400'
                      }`}>
                      {step.description}
                    </p>
                  )}
                </div>
              </div>

              {step.isOptional && (
                <span className="absolute top-2 right-2 text-xs text-gray-500 bg-white px-2 py-1 rounded">
                  Optional
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Current Step Content */}
      <Card className="p-6">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            {currentStepData.title}
          </h2>
          {currentStepData.description && (
            <p className="text-gray-600">{currentStepData.description}</p>
          )}
        </div>

        {/* Error Display */}
        {errors[currentStepData.id] && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700">
            <AlertCircle className="w-4 h-4" />
            <span>{errors[currentStepData.id]}</span>
          </div>
        )}

        {/* Step Component with Form Data Context */}
        <div className="mb-6">
          {React.cloneElement(currentStepData.component as React.ReactElement, {
            formData,
            updateFormData,
            errors: errors[currentStepData.id],
          })}
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between pt-6 border-t border-gray-200">
          <div className="flex items-center gap-3">
            {!isFirstStep && (
              <Button
                variant="outline"
                onClick={goToPreviousStep}
                disabled={isSubmitting}
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>
            )}
          </div>

          <div className="flex items-center gap-3">
            {currentStepData.isOptional && (
              <Button
                variant="ghost"
                onClick={goToNextStep}
                disabled={isSubmitting}
              >
                Skip
              </Button>
            )}

            {!isLastStep ? (
              <Button
                onClick={goToNextStep}
                disabled={isSubmitting}
              >
                Next
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={completeWizard}
                disabled={isSubmitting}
                className="bg-green-600 hover:bg-green-700"
              >
                {isSubmitting ? 'Completing...' : 'Complete'}
                <Check className="w-4 h-4 ml-2" />
              </Button>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
