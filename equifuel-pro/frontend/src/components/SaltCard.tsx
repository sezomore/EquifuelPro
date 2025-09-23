import React from "react";
import Card, { CardHeader, CardTitle, CardContent } from "./ui/Card";
import Button from "./ui/Button";
import Badge from "./ui/Badge";
import { useStore } from "../store/useStore";

interface SaltCardProps {
  recommendations: Array<{
    title: string;
    why: string;
    how_to_apply: string;
    risk_notes?: string;
    discipline_tag?: string;
  }>;
  onAddSalt: () => void;
  isAnalyzing?: boolean;
}

const SaltCard: React.FC<SaltCardProps> = ({ recommendations, onAddSalt, isAnalyzing }) => {
  const { dietInput } = useStore();

  // Check if salt recommendations exist
  const saltRecs = recommendations.filter(rec => 
    rec.title.includes("Daily Salt Baseline") || 
    rec.title.includes("Electrolyte plan")
  );

  if (saltRecs.length === 0) {
    return null;
  }

  // Check if salt supplement already exists
  const hasSalt = dietInput.supplements.some(supp => 
    supp.name?.toLowerCase().includes("salt") || 
    supp.name?.toLowerCase().includes("nacl")
  );

  const baselineRec = saltRecs.find(rec => rec.title.includes("Daily Salt Baseline"));
  const electrolyteRec = saltRecs.find(rec => rec.title.includes("Electrolyte plan"));

  return (
    <Card className="border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <CardTitle className="text-blue-900">Salt & Electrolytes</CardTitle>
          </div>
          <Badge variant="warning">Priority</Badge>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-4">
          {baselineRec && (
            <div className="bg-white/60 rounded-lg p-4 border border-blue-200">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h4 className="font-semibold text-blue-900 mb-1">
                    {baselineRec.title}
                  </h4>
                  <p className="text-sm text-blue-800 mb-2">
                    {baselineRec.why}
                  </p>
                  <p className="text-sm text-gray-700">
                    {baselineRec.how_to_apply}
                  </p>
                </div>
                <div className="ml-4 flex flex-col gap-2">
                  {!hasSalt && (
                    <Button
                      size="sm"
                      onClick={onAddSalt}
                      disabled={isAnalyzing}
                      className="whitespace-nowrap"
                    >
                      {isAnalyzing ? "Adding..." : "Add 28g NaCl"}
                    </Button>
                  )}
                  {hasSalt && (
                    <Badge variant="success">Salt Added ✓</Badge>
                  )}
                </div>
              </div>
            </div>
          )}

          {electrolyteRec && (
            <div className="bg-white/60 rounded-lg p-4 border border-blue-200">
              <h4 className="font-semibold text-blue-900 mb-1">
                {electrolyteRec.title}
              </h4>
              <p className="text-sm text-blue-800 mb-2">
                {electrolyteRec.why}
              </p>
              <p className="text-sm text-gray-700">
                {electrolyteRec.how_to_apply}
              </p>
            </div>
          )}

          {/* Quick tips */}
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
            <div className="flex items-start gap-2">
              <svg className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <div>
                <p className="text-xs font-medium text-amber-800">Quick Tip</p>
                <p className="text-xs text-amber-700">Always provide fresh water alongside salt. Horses may drink 50-75L/day in hot weather!</p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SaltCard;