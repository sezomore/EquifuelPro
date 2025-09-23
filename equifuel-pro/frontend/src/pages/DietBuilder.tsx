import React from "react";
import { Link } from "react-router-dom";
import HorseProfile from "../components/HorseProfile";
import {
  ForageTable,
  FeedTable,
  SupplementTable,
} from "../components/DietTables";
import LiveTotals from "../components/LiveTotals";
import ScheduleEditor from "../components/ScheduleEditor";
import Button from "../components/ui/Button";
import Card, { CardContent } from "../components/ui/Card";
import Badge from "../components/ui/Badge";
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

  const completedSteps = [
    hasValidProfile && "Profile Complete",
    dietInput.forages.length > 0 && "Forages Added",
    dietInput.feeds.length > 0 && "Feeds Added", 
    dietInput.supplements.length > 0 && "Supplements Added"
  ].filter(Boolean);

  const AnalyzeIcon = () => (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  );

  return (
    <div className="container py-8">
      {/* Header */}
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Diet Builder</h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Create comprehensive feeding plans for sport horses with real-time nutritional analysis
        </p>
      </div>

      {/* Progress Indicator */}
      <div className="mb-8">
        <Card className="bg-slate-50">
          <CardContent className="py-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-medium text-slate-900">Diet Building Progress</h3>
              <div className="flex space-x-2">
                {completedSteps.map((step, index) => (
                  <Badge key={index} variant="success" className="text-xs">
                    {step}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="flex items-center space-x-4 text-sm text-slate-600">
              <div className="flex items-center">
                <div className={`w-3 h-3 rounded-full mr-2 ${hasValidProfile ? 'bg-green-500' : 'bg-slate-300'}`}></div>
                Horse Profile
              </div>
              <div className="flex items-center">
                <div className={`w-3 h-3 rounded-full mr-2 ${hasDietItems ? 'bg-green-500' : 'bg-slate-300'}`}></div>
                Diet Items
              </div>
              <div className="flex items-center">
                <div className={`w-3 h-3 rounded-full mr-2 ${canAnalyze ? 'bg-green-500' : 'bg-slate-300'}`}></div>
                Ready for Analysis
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main content - 3 columns */}
        <div className="lg:col-span-3 space-y-8">
          {/* Horse Profile Section */}
          <div>
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-brand-teal text-white rounded-full flex items-center justify-center font-bold text-sm mr-3">
                1
              </div>
              <h2 className="text-2xl font-semibold text-slate-900">Horse Profile</h2>
              {hasValidProfile && (
                <Badge variant="success" className="ml-3">Complete</Badge>
              )}
            </div>
            <HorseProfile />
          </div>

          {/* Forage Section */}
          <div>
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-brand-teal text-white rounded-full flex items-center justify-center font-bold text-sm mr-3">
                2
              </div>
              <h2 className="text-2xl font-semibold text-slate-900">Forages</h2>
              {dietInput.forages.length > 0 && (
                <Badge variant="success" className="ml-3">
                  {dietInput.forages.length} items
                </Badge>
              )}
            </div>
            <ForageTable />
          </div>

          {/* Feed Section */}
          <div>
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-brand-teal text-white rounded-full flex items-center justify-center font-bold text-sm mr-3">
                3
              </div>
              <h2 className="text-2xl font-semibold text-slate-900">Concentrates & Feeds</h2>
              {dietInput.feeds.length > 0 && (
                <Badge variant="success" className="ml-3">
                  {dietInput.feeds.length} items
                </Badge>
              )}
            </div>
            <FeedTable />
          </div>

          {/* Supplement Section */}
          <div>
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-brand-teal text-white rounded-full flex items-center justify-center font-bold text-sm mr-3">
                4
              </div>
              <h2 className="text-2xl font-semibold text-slate-900">Supplements</h2>
              {dietInput.supplements.length > 0 && (
                <Badge variant="success" className="ml-3">
                  {dietInput.supplements.length} items
                </Badge>
              )}
            </div>
            <SupplementTable />
          </div>

          {/* Schedule Section */}
          <div>
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-brand-teal text-white rounded-full flex items-center justify-center font-bold text-sm mr-3">
                5
              </div>
              <h2 className="text-2xl font-semibold text-slate-900">Feeding & Exercise Schedule</h2>
              <Badge variant="info" className="ml-3">Optional</Badge>
            </div>
            <ScheduleEditor />
          </div>

          {/* Status Messages */}
          {!hasValidProfile && (
            <Card className="bg-amber-50 border-amber-200">
              <CardContent className="py-4">
                <div className="flex items-start">
                  <svg className="h-5 w-5 text-amber-500 mt-0.5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <h4 className="font-medium text-amber-800 mb-1">Profile Required</h4>
                    <p className="text-sm text-amber-700">
                      Please enter a horse name and body weight to get started with diet analysis.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {hasValidProfile && !hasDietItems && (
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="py-4">
                <div className="flex items-start">
                  <svg className="h-5 w-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <h4 className="font-medium text-blue-800 mb-1">Add Diet Items</h4>
                    <p className="text-sm text-blue-700">
                      Add at least one forage, feed, or supplement to start building the diet.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar - 1 column */}
        <div className="lg:col-span-1">
          <div className="sticky top-8">
            <LiveTotals />
          </div>
        </div>
      </div>

      {/* Analyze Button - Sticky Bottom */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 shadow-lg lg:hidden">
        <Link to="/results">
          <Button 
            size="lg" 
            disabled={!canAnalyze} 
            className="w-full"
            leftIcon={<AnalyzeIcon />}
          >
            {canAnalyze
              ? "Analyze Nutrition"
              : "Complete Profile & Diet to Analyze"}
          </Button>
        </Link>
      </div>

      {/* Desktop Analyze Section */}
      <div className="hidden lg:block mt-12">
        <Card className="bg-gradient-to-r from-brand-50 to-slate-50">
          <CardContent className="py-8 text-center">
            <h3 className="text-2xl font-semibold text-slate-900 mb-4">
              Ready for Analysis?
            </h3>
            <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
              Your diet plan is {canAnalyze ? 'ready' : 'almost ready'} for comprehensive nutritional analysis. 
              Get detailed insights and professional recommendations.
            </p>
            <Link to="/results">
              <Button 
                size="lg" 
                disabled={!canAnalyze} 
                className="px-8"
                leftIcon={<AnalyzeIcon />}
              >
                {canAnalyze
                  ? "Analyze Nutrition"
                  : "Complete Profile & Diet First"}
              </Button>
            </Link>
            {canAnalyze && (
              <p className="text-sm text-slate-500 mt-3">
                Analysis includes nutritional adequacy, safety recommendations, and performance insights
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DietBuilder;