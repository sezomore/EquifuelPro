import React from "react";

const About: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">About EquiFuel Pro</h1>
        <p className="mt-2 text-lg text-gray-600">
          Professional equine sports nutrition methodology and safety
          information
        </p>
      </div>

      <div className="space-y-8">
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Methodology
          </h2>
          <div className="prose text-gray-600">
            <p className="mb-4">
              EquiFuel Pro uses scientifically-based nutritional requirements
              established by the National Research Council (NRC) for horses,
              adapted for different activity levels and sport disciplines.
            </p>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Key Features:
            </h3>
            <ul className="list-disc list-inside space-y-2">
              <li>
                Digestible energy calculations based on horse weight and work
                intensity
              </li>
              <li>
                Protein and amino acid requirements for athletic performance
              </li>
              <li>
                Electrolyte balance for different climates and exercise levels
              </li>
              <li>Calcium:Phosphorus ratio optimization</li>
              <li>Starch load management for metabolic health</li>
              <li>Vitamin and mineral adequacy assessment</li>
            </ul>
          </div>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Disciplines Supported
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Show Jumping</h3>
              <p className="text-sm text-gray-600">
                High-intensity anaerobic work with specific energy and
                electrolyte needs
              </p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Dressage</h3>
              <p className="text-sm text-gray-600">
                Sustained moderate work requiring balanced nutrition for focus
                and stamina
              </p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Endurance</h3>
              <p className="text-sm text-gray-600">
                Long-duration aerobic exercise with critical electrolyte and fat
                requirements
              </p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Racing</h3>
              <p className="text-sm text-gray-600">
                Maximum intensity performance requiring optimized carbohydrate
                and protein intake
              </p>
            </div>
          </div>
        </div>

        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-red-900 mb-4">
            Safety & Disclaimers
          </h2>
          <div className="space-y-4 text-red-800">
            <div className="flex items-start">
              <svg
                className="flex-shrink-0 h-5 w-5 text-red-400 mt-0.5 mr-3"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              <div>
                <h3 className="font-medium">
                  Professional Consultation Required
                </h3>
                <p className="text-sm mt-1">
                  This tool provides nutritional analysis for informational
                  purposes only. Always consult with a qualified equine
                  nutritionist, veterinarian, or feed specialist before making
                  significant changes to your horse's diet.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <svg
                className="flex-shrink-0 h-5 w-5 text-red-400 mt-0.5 mr-3"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              <div>
                <h3 className="font-medium">Individual Variation</h3>
                <p className="text-sm mt-1">
                  Every horse is unique. Factors such as body condition, health
                  status, metabolism, and individual preferences may require
                  adjustments to calculated recommendations.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <svg
                className="flex-shrink-0 h-5 w-5 text-red-400 mt-0.5 mr-3"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              <div>
                <h3 className="font-medium">Gradual Changes</h3>
                <p className="text-sm mt-1">
                  Make dietary changes gradually over 7-14 days to prevent
                  digestive upset. Monitor your horse closely when implementing
                  any feeding program changes.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-blue-900 mb-4">
            Data Sources
          </h2>
          <p className="text-blue-800 text-sm">
            Nutritional requirements and feed composition data are based on:
          </p>
          <ul className="mt-2 text-sm text-blue-800 list-disc list-inside space-y-1">
            <li>
              National Research Council (NRC) Nutrient Requirements of Horses
              (2007)
            </li>
            <li>
              Association of American Feed Control Officials (AAFCO) feed
              composition tables
            </li>
            <li>Published research on equine sports nutrition</li>
            <li>Commercial feed manufacturer specifications</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;
