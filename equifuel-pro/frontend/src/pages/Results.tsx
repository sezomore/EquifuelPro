import React, { useState, useEffect } from "react";
import { useStore } from "../store/useStore";
import { Link } from "react-router-dom";
import Card, {
  CardHeader,
  CardTitle,
  CardContent,
} from "../components/ui/Card";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import NutrientBar from "../components/NutrientBar";
import SaltCard from "../components/SaltCard";
import WhatIfPanel from "../components/WhatIfPanel";
import TimingCard from "../components/TimingCard";
import { useToastContext } from "../contexts/ToastContext";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

interface AnalysisResponse {
  requirements: any;
  intake: {
    flagged_supplements?: string[];
    [key: string]: any;
  };
  gaps_excesses: Array<{
    nutrient: string;
    status: string;
    percent_of_requirement?: number;
    delta: number;
  }>;
  recommendations: Array<{
    title: string;
    why: string;
    how_to_apply: string;
    risk_notes?: string;
    discipline_tag?: string;
  }>;
  education_snippets: Array<{
    nutrient: string;
    snippet: string;
  }>;
}

const Results: React.FC = () => {
  const { horseProfile, dietInput, schedule, overrides, isLoading, setIsLoading, error, setError, addSaltSupplement } = useStore();
  const { showError } = useToastContext();
  const [analysisData, setAnalysisData] = useState<AnalysisResponse | null>(
    null,
  );
  const [expandedRecommendations, setExpandedRecommendations] = useState<
    Set<number>
  >(new Set());
  const [isAddingSalt, setIsAddingSalt] = useState(false);
  const [shareLink, setShareLink] = useState<string>("");
  const [isCreatingShare, setIsCreatingShare] = useState(false);
  const [showPrintView, setShowPrintView] = useState(false);
  const [feedSheetData, setFeedSheetData] = useState<any>(null);

  // Check if we have enough data for analysis
  const hasValidProfile = horseProfile.name && horseProfile.weight_kg > 0;
  const hasDietItems =
    dietInput.forages.length > 0 ||
    dietInput.feeds.length > 0 ||
    dietInput.supplements.length > 0;

  const canAnalyze = hasValidProfile && hasDietItems;

  // Check if there are any safety (UL) warnings
  const hasSafetyWarnings = analysisData?.recommendations?.some(rec => 
    rec.title.includes("Over safe upper limit")
  ) || false;

  // Check if there are any competition risk warnings
  const hasCompetitionRisk = analysisData?.recommendations?.some(rec => 
    rec.title.includes("Competition Risk")
  ) || false;

  useEffect(() => {
    if (canAnalyze) {
      performAnalysis();
    }
  }, [canAnalyze]);

  const performAnalysis = async () => {
    if (!canAnalyze) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_URL}/api/analyze`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          horse_profile: {
            ...horseProfile,
            // Map frontend activity_level to backend workload_level
            workload_level: horseProfile.activity_level === "maintenance" ? "maintenance" :
                           horseProfile.activity_level === "light_work" ? "light" :
                           horseProfile.activity_level === "moderate_work" ? "moderate" :
                           horseProfile.activity_level === "heavy_work" ? "heavy" :
                           horseProfile.activity_level === "very_heavy_work" ? "very_heavy" :
                           "moderate" // fallback
          },
          diet: dietInput,
          schedule: schedule.meals.length > 0 ? schedule : undefined,
          overrides: Object.keys(overrides).length > 0 ? overrides : undefined,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setAnalysisData(data);
      } else {
        const errorData = await response.json();
        const errorMsg = errorData.detail || "Analysis failed";
        setError(errorMsg);
        showError(errorMsg, "Analysis Error");
      }
    } catch (error) {
      console.error("Analysis error:", error);
      const errorMsg = "Unable to connect to analysis service";
      setError(errorMsg);
      showError(errorMsg, "Connection Error");
    } finally {
      setIsLoading(false);
    }
  };

  const toggleRecommendation = (index: number) => {
    const newExpanded = new Set(expandedRecommendations);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedRecommendations(newExpanded);
  };

  const handleAddSalt = async () => {
    setIsAddingSalt(true);
    
    try {
      // Add salt supplement to store
      addSaltSupplement();
      
      // Re-analyze with the updated diet
      await performAnalysis();
    } catch (error) {
      console.error("Error adding salt:", error);
    } finally {
      setIsAddingSalt(false);
    }
  };

  const handleExportPDF = async () => {
    if (!analysisData || !horseProfile || !dietInput) {
      showError("No analysis data available for export", "Export Error");
      return;
    }

    try {
      setIsLoading(true);
      
      const response = await fetch(`${API_URL}/api/plan/pdf`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          analyze_response: analysisData,
          horse_profile: {
            ...horseProfile,
            // Map frontend activity_level to backend workload_level for PDF consistency
            workload_level: horseProfile.activity_level === "maintenance" ? "maintenance" :
                           horseProfile.activity_level === "light_work" ? "light" :
                           horseProfile.activity_level === "moderate_work" ? "moderate" :
                           horseProfile.activity_level === "heavy_work" ? "heavy" :
                           horseProfile.activity_level === "very_heavy_work" ? "very_heavy" :
                           "moderate" // fallback
          },
          diet_input: dietInput,
        }),
      });

      if (response.ok) {
        const htmlContent = await response.text();
        
        // Create a new window with the HTML content
        const printWindow = window.open('', '_blank');
        if (printWindow) {
          printWindow.document.write(htmlContent);
          printWindow.document.close();
          
          // Wait for the content to load then trigger print dialog
          printWindow.onload = () => {
            setTimeout(() => {
              printWindow.print();
            }, 500);
          };
        } else {
          showError("Popup blocked. Please allow popups for PDF export.", "Export Error");
        }
      } else {
        showError("Failed to generate nutrition plan", "Export Error");
      }
    } catch (error) {
      console.error("Export error:", error);
      showError("Unable to export nutrition plan", "Export Error");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePrintFeedSheet = async () => {
    if (!horseProfile.name) return;

    try {
      // For now, use horse ID = 1 as a placeholder since we don't have horse management yet
      const response = await fetch(`${API_URL}/api/feedsheet?horse_id=1`);
      
      if (response.ok) {
        const data = await response.json();
        setFeedSheetData(data);
        setShowPrintView(true);
      } else {
        throw new Error("Failed to generate feed sheet");
      }
    } catch (error) {
      showError(`Failed to generate feed sheet: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const handleCreateShareLink = async () => {
    if (!horseProfile.name) return;

    setIsCreatingShare(true);
    try {
      // For now, use horse ID = 1 as a placeholder since we don't have horse management yet
      const response = await fetch(`${API_URL}/api/share`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          horse_id: 1
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const fullUrl = `${window.location.origin}${data.share_url}`;
        setShareLink(fullUrl);
        
        // Copy to clipboard
        await navigator.clipboard.writeText(fullUrl);
        alert("Share link copied to clipboard!");
      } else {
        throw new Error("Failed to create share link");
      }
    } catch (error) {
      showError(`Failed to create share link: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsCreatingShare(false);
    }
  };

  const getRecommendationIcon = (title: string) => {
    const lowerTitle = title.toLowerCase();
    
    if (lowerTitle.includes("timing") || lowerTitle.includes("meal") || lowerTitle.includes("work")) {
      // Clock icon for timing recommendations
      return (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
    } else if (lowerTitle.includes("energy") || lowerTitle.includes("starch")) {
      // Energy icon
      return (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      );
    } else if (lowerTitle.includes("salt") || lowerTitle.includes("electrolyte")) {
      // Water/salt icon
      return (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      );
    } else {
      // Default nutrition icon
      return (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
    }
  };

  const getRecommendationVariant = (title: string): "default" | "secondary" | "destructive" | "outline" | "success" | "warning" | "info" => {
    const lowerTitle = title.toLowerCase();
    
    if (lowerTitle.includes("timing") || (lowerTitle.includes("grain") && lowerTitle.includes("work"))) {
      return "warning";
    } else if (lowerTitle.includes("starch") || lowerTitle.includes("reduce")) {
      return "destructive";
    } else if (lowerTitle.includes("increase") || lowerTitle.includes("add")) {
      return "info";
    } else {
      return "success";
    }
  };

  const getKeyNutrients = () => {
    if (!analysisData) return [];

    const { requirements, intake } = analysisData;

    return [
      {
        name: "Energy (DE)",
        current: intake.de_mcal || 0,
        required: requirements.de_mcal || 0,
        unit: "Mcal",
      },
      {
        name: "Crude Protein",
        current: intake.crude_protein_g || 0,
        required: requirements.crude_protein_g || 0,
        unit: "g",
      },
      {
        name: "Lysine",
        current: intake.lysine_g || 0,
        required: requirements.lysine_g || 0,
        unit: "g",
      },
      {
        name: "Sodium",
        current: intake.sodium_g || 0,
        required: requirements.sodium_g || 0,
        unit: "g",
      },
      {
        name: "Chloride",
        current: intake.chloride_g || 0,
        required: requirements.chloride_g || 0,
        unit: "g",
      },
      {
        name: "Potassium",
        current: intake.potassium_g || 0,
        required: requirements.potassium_g || 0,
        unit: "g",
      },
      {
        name: "Vitamin E",
        current: intake.vitamin_e_iu || 0,
        required: requirements.vitamin_e_iu || 0,
        unit: "IU",
      },
    ].map((nutrient) => {
      const percentage =
        nutrient.required > 0
          ? (nutrient.current / nutrient.required) * 100
          : 0;
      let status: "adequate" | "deficit" | "excess" = "adequate";

      if (percentage < 90) status = "deficit";
      else if (percentage > 120) status = "excess";

      return { ...nutrient, percentage, status };
    });
  };

  const getSpecialRatios = () => {
    if (!analysisData) return null;

    const { intake } = analysisData;
    const calcium = intake.calcium_g || 0;
    const phosphorus = intake.phosphorus_g || 0;
    const starchKg = (intake.starch_g || 0) / 1000;

    const caPRatio = phosphorus > 0 ? calcium / phosphorus : null;
    const starchLoad =
      horseProfile.weight_kg > 0
        ? (starchKg / horseProfile.weight_kg) * 100
        : 0;

    return {
      caPRatio,
      starchLoad,
      caPStatus:
        caPRatio && caPRatio >= 1.2 && caPRatio <= 2.5 ? "good" : "poor",
      starchStatus: starchLoad <= 0.2 ? "good" : "poor",
    };
  };

  if (!canAnalyze) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Analysis Results</h1>
          <p className="mt-2 text-lg text-gray-600">
            Complete your horse profile and diet to see detailed analysis
          </p>
        </div>

        <Card>
          <CardContent>
            <div className="text-center py-12">
              <svg
                className="mx-auto h-12 w-12 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900">
                No Analysis Data
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                {!hasValidProfile
                  ? "Complete your horse profile to get started"
                  : "Add forages, feeds, or supplements to analyze the diet"}
              </p>
              <div className="mt-6">
                <Link to="/diet">
                  <Button>Go to Diet Builder</Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Analysis Results</h1>
        <p className="mt-2 text-lg text-gray-600">
          Detailed nutrition analysis for {horseProfile.name}
        </p>
      </div>

      {isLoading && (
        <Card>
          <CardContent>
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-2 border-blue-600 border-t-transparent mr-4"></div>
              <span className="text-gray-600">Analyzing nutrition...</span>
            </div>
          </CardContent>
        </Card>
      )}

      {error && (
        <Card>
          <CardContent>
            <div className="bg-red-50 border border-red-200 rounded-md p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg
                    className="h-5 w-5 text-red-400"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-red-800">
                    Analysis Error
                  </h3>
                  <p className="mt-1 text-sm text-red-700">{error}</p>
                  <div className="mt-3">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={performAnalysis}
                    >
                      Try Again
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Safety Alert Banner */}
      {hasSafetyWarnings && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">
                ⚠️ SAFETY ALERT - Upper Limit Exceeded
              </h3>
              <p className="text-sm text-red-700 mt-1">
                This diet contains potentially toxic levels of vitamins or minerals. 
                Review recommendations below and consult your veterinarian.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Competition Risk Banner */}
      {hasCompetitionRisk && (
        <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Badge variant="warning" className="flex items-center">
                <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 15.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                Competition Risk
              </Badge>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-yellow-800">
                Competition Restrictions
              </h3>
              <p className="mt-1 text-sm text-yellow-700">
                Some supplements may be restricted in competition. Check FEI/USEF rules before competing.
              </p>
            </div>
          </div>
        </div>
      )}

      {analysisData && (
        <div className="space-y-8">
          {/* Salt & Electrolytes Card */}
          <SaltCard 
            recommendations={analysisData.recommendations}
            onAddSalt={handleAddSalt}
            isAnalyzing={isAddingSalt}
          />

          {/* Timing Card - Show if schedule is configured */}
          {(schedule.meals.length > 0 || schedule.work_blocks.length > 0) && (
            <TimingCard schedule={schedule} />
          )}

          {/* Nutrient Bars */}
          <Card>
            <CardHeader>
              <CardTitle>Nutritional Adequacy</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {getKeyNutrients().map((nutrient) => (
                  <NutrientBar
                    key={nutrient.name}
                    name={nutrient.name}
                    current={nutrient.current}
                    required={nutrient.required}
                    unit={nutrient.unit}
                    status={nutrient.status}
                    percentage={nutrient.percentage}
                  />
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Special Ratios */}
          {(() => {
            const ratios = getSpecialRatios();
            return (
              ratios && (
                <Card>
                  <CardHeader>
                    <CardTitle>Special Considerations</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium text-gray-700">
                            Calcium:Phosphorus Ratio
                          </span>
                          <Badge
                            variant={
                              ratios.caPStatus === "good" ? "success" : "warning"
                            }
                          >
                            {ratios.caPStatus === "good" ? "Optimal" : "Review"}
                          </Badge>
                        </div>
                        <p className="text-lg font-semibold text-gray-900 mt-1">
                          {ratios.caPRatio
                            ? `${ratios.caPRatio.toFixed(2)}:1`
                            : "Unknown"}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          Target: 1.2-2.5:1
                        </p>
                      </div>

                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium text-gray-700">
                            Starch Load
                          </span>
                          <Badge
                            variant={
                              ratios.starchStatus === "good"
                                ? "success"
                                : "destructive"
                            }
                          >
                            {ratios.starchStatus === "good" ? "Safe" : "High"}
                          </Badge>
                        </div>
                        <p className="text-lg font-semibold text-gray-900 mt-1">
                          {ratios.starchLoad.toFixed(2)}% BW
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          Target: ≤ 0.2% body weight
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            );
          })()}

          {/* Recommendations */}
          {analysisData.recommendations &&
            analysisData.recommendations.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Recommendations</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {analysisData.recommendations.map((rec, index) => (
                      <div
                        key={index}
                        className="border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
                      >
                        <div
                          className="p-4 cursor-pointer hover:bg-gray-50"
                          onClick={() => toggleRecommendation(index)}
                        >
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <div className="flex items-center text-gray-600">
                                  {getRecommendationIcon(rec.title)}
                                </div>
                                <Badge variant={getRecommendationVariant(rec.title)}>
                                  {rec.title.includes("timing") ? "Timing Alert" : "Nutrition"}
                                </Badge>
                                {rec.discipline_tag && (
                                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                    {rec.discipline_tag}
                                  </span>
                                )}
                              </div>
                              <h4 className="font-medium text-gray-900 mb-1">
                                {rec.title}
                              </h4>
                              <p className="text-sm text-gray-600">
                                {rec.why}
                              </p>
                            </div>
                            <svg
                              className={`h-5 w-5 text-gray-400 transform transition-transform ${
                                expandedRecommendations.has(index)
                                  ? "rotate-180"
                                  : ""
                              }`}
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 9l-7 7-7-7"
                              />
                            </svg>
                          </div>
                        </div>

                        {expandedRecommendations.has(index) && (
                          <div className="px-4 pb-4 border-t border-gray-100">
                            <div className="mt-3">
                              <h4 className="text-sm font-medium text-gray-900 mb-1">
                                How to Apply:
                              </h4>
                              <p className="text-sm text-gray-600">
                                {rec.how_to_apply}
                              </p>
                            </div>
                            {rec.risk_notes && (
                              <div className="mt-3">
                                <h4 className="text-sm font-medium text-gray-900 mb-1">
                                  Risk Notes:
                                </h4>
                                <p className="text-sm text-amber-700 bg-amber-50 p-2 rounded">
                                  {rec.risk_notes}
                                </p>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

          {/* Education Snippets */}
          {analysisData.education_snippets &&
            analysisData.education_snippets.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Educational Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {analysisData.education_snippets.map((snippet, index) => (
                      <div
                        key={index}
                        className="bg-blue-50 border border-blue-200 rounded-lg p-4"
                      >
                        <h4 className="text-sm font-medium text-blue-900 mb-2">
                          {snippet.nutrient}
                        </h4>
                        <p className="text-sm text-blue-800">
                          {snippet.snippet}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

          {/* What-If Panel */}
          <WhatIfPanel 
            currentIntake={{
              de_mcal_per_day: analysisData.intake.de_mcal_per_day || 0,
              cp_g_per_day: analysisData.intake.cp_g_per_day || 0,
              lysine_g_per_day: analysisData.intake.lysine_g_per_day || 0,
              na_g_per_day: analysisData.intake.na_g_per_day || 0,
              cl_g_per_day: analysisData.intake.cl_g_per_day || 0,
              vit_e_iu_per_day: analysisData.intake.vit_e_iu_per_day || 0,
            }}
            currentGaps={analysisData.gaps_excesses || []}
          />

          {/* Action Buttons */}
          <div className="flex justify-center space-x-4 flex-wrap">
            <Link to="/diet">
              <Button variant="secondary">Modify Diet</Button>
            </Link>
            <Button onClick={performAnalysis}>Re-analyze</Button>
            <Button 
              variant="primary" 
              onClick={handleExportPDF}
              disabled={isLoading || !analysisData}
              className="inline-flex items-center"
            >
              <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Export PDF
            </Button>
            <Button 
              variant="secondary" 
              onClick={handlePrintFeedSheet}
              disabled={isLoading || !analysisData}
              className="inline-flex items-center"
            >
              <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              Print Feed Sheet
            </Button>
            <Button 
              variant="secondary" 
              onClick={handleCreateShareLink}
              disabled={isLoading || !analysisData || isCreatingShare}
              className="inline-flex items-center"
            >
              <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
              </svg>
              {isCreatingShare ? "Creating..." : "Create Share Link"}
            </Button>
          </div>
        </div>
      )}

      {/* Printable Feed Sheet Modal */}
      {showPrintView && feedSheetData && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-4xl shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-gray-900">Feed Sheet - {feedSheetData.horse_name}</h3>
                <div className="space-x-2">
                  <Button 
                    variant="primary" 
                    onClick={() => window.print()}
                    className="inline-flex items-center"
                  >
                    <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                    </svg>
                    Print
                  </Button>
                  <Button 
                    variant="secondary" 
                    onClick={() => setShowPrintView(false)}
                  >
                    Close
                  </Button>
                </div>
              </div>
              
              <div className="print:block">
                <div className="text-center mb-6">
                  <h1 className="text-2xl font-bold text-gray-900">Daily Feed Sheet</h1>
                  <p className="text-lg text-gray-600">{feedSheetData.horse_name}</p>
                  <p className="text-sm text-gray-500">Created: {feedSheetData.created_date}</p>
                </div>

                {/* Feed Schedule Table */}
                <div className="mb-6">
                  <table className="w-full border-collapse border border-gray-300">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="border border-gray-300 px-4 py-2 text-left">Meal</th>
                        <th className="border border-gray-300 px-4 py-2 text-left">Item</th>
                        <th className="border border-gray-300 px-4 py-2 text-left">Amount</th>
                        <th className="border border-gray-300 px-4 py-2 text-left">Scoops</th>
                        <th className="border border-gray-300 px-4 py-2 text-left">Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {feedSheetData.items.map((item: any, index: number) => (
                        <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                          <td className="border border-gray-300 px-4 py-2 font-medium">{item.meal}</td>
                          <td className="border border-gray-300 px-4 py-2">{item.name}</td>
                          <td className="border border-gray-300 px-4 py-2">
                            {item.amount_grams ? `${item.amount_grams.toFixed(0)}g` : 
                             item.amount_ml ? `${item.amount_ml.toFixed(0)}ml` : ""}
                          </td>
                          <td className="border border-gray-300 px-4 py-2">{item.scoops}</td>
                          <td className="border border-gray-300 px-4 py-2 text-sm">{item.notes || ""}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Scoop Constants Reference */}
                <div className="mb-6 p-4 bg-gray-50 rounded">
                  <h3 className="font-medium text-gray-900 mb-2">Scoop Reference:</h3>
                  <div className="text-sm text-gray-700 space-y-1">
                    {Object.entries(feedSheetData.scoop_constants).map(([key, value]) => (
                      <div key={key}>• <strong>{key}:</strong> {value}</div>
                    ))}
                  </div>
                </div>

                <div className="text-xs text-gray-500 text-center">
                  EquiFuel Pro - Professional Equine Sports Nutrition Management
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Results;
