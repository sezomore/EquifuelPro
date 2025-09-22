import React from "react";
import { Link } from "react-router-dom";
import HorseProfile from "../components/HorseProfile";
import {
  ForageTable,
  FeedTable,
  SupplementTable,
} from "../components/DietTables";
import LiveTotals from "../components/LiveTotals";
import Button from "../components/ui/Button";
import { useStore } from "../store/useStore";

const DietBuilder: React.FC = () => {
  const { horseProfile, dietInput } = useStore();

  // Check if we have enough data for analysis
  const hasValidProfile = horseProfile.name && horseProfile.weight_kg > 0;
  const hasDietItems =
    dietInput.forages.length > 0 ||
    dietInput.feeds.length > 0 ||
    dietInput.supplements.length > 0;

  const canAnalyze = hasValidProfile && hasDietItems;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Diet Builder</h1>
        <p className="mt-2 text-lg text-gray-600">
          Create comprehensive feeding plans for sport horses
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main content - 3 columns */}
        <div className="lg:col-span-3 space-y-8">
          {/* Horse Profile */}
          <HorseProfile />

          {/* Forage Table */}
          <ForageTable />

          {/* Feed Table */}
          <FeedTable />

          {/* Supplement Table */}
          <SupplementTable />

          {/* Analysis Button */}
          <div className="flex justify-center pt-6">
            <Link to="/results">
              <Button size="lg" disabled={!canAnalyze} className="px-8 py-3">
                {canAnalyze
                  ? "Analyze Nutrition"
                  : "Complete Profile & Diet to Analyze"}
              </Button>
            </Link>
          </div>

          {!hasValidProfile && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg
                    className="h-5 w-5 text-yellow-400"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-yellow-700">
                    Please enter a horse name and body weight to get started
                    with diet analysis.
                  </p>
                </div>
              </div>
            </div>
          )}

          {hasValidProfile && !hasDietItems && (
            <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg
                    className="h-5 w-5 text-blue-400"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-blue-700">
                    Add at least one forage, feed, or supplement to start
                    building the diet.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar - 1 column */}
        <div className="lg:col-span-1">
          <div className="sticky top-8">
            <LiveTotals />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DietBuilder;
