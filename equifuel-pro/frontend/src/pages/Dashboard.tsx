import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Card, { CardHeader, CardTitle, CardContent } from "../components/ui/Card";
import Button from "../components/ui/Button";
import StatusCard, { StatusCardStatus } from "../components/ui/StatusCard";
import { useStore } from "../store/useStore";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const Dashboard: React.FC = () => {
  const { horseProfile, dietInput, addSaltSupplement, addFeed, setIsLoading } = useStore();
  const [analysisData, setAnalysisData] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const hasValidProfile = horseProfile.name && horseProfile.weight_kg > 0;
  const hasDietItems =
    dietInput.forages.length > 0 ||
    dietInput.feeds.length > 0 ||
    dietInput.supplements.length > 0;

  const canAnalyze = hasValidProfile && hasDietItems;

  useEffect(() => {
    if (canAnalyze) {
      performQuickAnalysis();
    }
  }, []);

  const performQuickAnalysis = async () => {
    if (!canAnalyze) return;

    try {
      const response = await fetch(`${API_URL}/api/analyze`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          horse_profile: {
            ...horseProfile,
            workload_level: horseProfile.activity_level === "maintenance" ? "maintenance" :
                           horseProfile.activity_level === "light_work" ? "light" :
                           horseProfile.activity_level === "moderate_work" ? "moderate" :
                           horseProfile.activity_level === "heavy_work" ? "heavy" :
                           horseProfile.activity_level === "very_heavy_work" ? "very_heavy" :
                           "moderate"
          },
          diet: dietInput,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setAnalysisData(data);
      }
    } catch (error) {
      console.error("Quick analysis error:", error);
    }
  };

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    await performQuickAnalysis();
    setIsAnalyzing(false);
  };

  const handleAddSalt = () => {
    addSaltSupplement();
    setTimeout(() => performQuickAnalysis(), 100);
  };

  const handleAddOil = () => {
    addFeed({
      name: "Vegetable Oil",
      amount_kg: 0.12,
      brand: "",
    });
    setTimeout(() => performQuickAnalysis(), 100);
  };

  const getStatusCardData = () => {
    if (!analysisData) return [];

    const { requirements, intake } = analysisData;

    const getStatus = (current: number, required: number): StatusCardStatus => {
      if (required === 0) return "ok";
      const percentage = (current / required) * 100;
      if (percentage < 90) return "danger";
      if (percentage > 120) return "warning";
      return "ok";
    };

    const getPercentage = (current: number, required: number): string => {
      if (required === 0) return "0%";
      const percentage = (current / required) * 100;
      return `${percentage.toFixed(0)}%`;
    };

    const energyStatus = getStatus(intake.de_mcal || 0, requirements.de_mcal || 0);
    const proteinStatus = getStatus(intake.crude_protein_g || 0, requirements.crude_protein_g || 0);
    const sodiumStatus = getStatus(intake.sodium_g || 0, requirements.sodium_g || 0);
    const vitEStatus = getStatus(intake.vitamin_e_iu || 0, requirements.vitamin_e_iu || 0);

    const calcium = intake.calcium_g || 0;
    const phosphorus = intake.phosphorus_g || 0;
    const caPRatio = phosphorus > 0 ? calcium / phosphorus : 0;
    const caPStatus: StatusCardStatus =
      caPRatio >= 1.2 && caPRatio <= 2.5 ? "ok" : "warning";

    const starchKg = (intake.starch_g || 0) / 1000;
    const starchLoad = horseProfile.weight_kg > 0
      ? (starchKg / horseProfile.weight_kg) * 100
      : 0;
    const starchStatus: StatusCardStatus = starchLoad <= 0.2 ? "ok" : "danger";

    return [
      {
        title: "Energy (DE)",
        value: `${(intake.de_mcal || 0).toFixed(1)} Mcal`,
        delta: getPercentage(intake.de_mcal || 0, requirements.de_mcal || 0),
        status: energyStatus,
        subtitle: `Target: ${(requirements.de_mcal || 0).toFixed(1)} Mcal`,
        icon: (
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        ),
      },
      {
        title: "Protein/Lysine",
        value: `${(intake.crude_protein_g || 0).toFixed(0)}g`,
        delta: getPercentage(intake.crude_protein_g || 0, requirements.crude_protein_g || 0),
        status: proteinStatus,
        subtitle: `Lysine: ${(intake.lysine_g || 0).toFixed(1)}g`,
        icon: (
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        ),
      },
      {
        title: "Electrolytes",
        value: `${(intake.sodium_g || 0).toFixed(1)}g Na`,
        delta: getPercentage(intake.sodium_g || 0, requirements.sodium_g || 0),
        status: sodiumStatus,
        subtitle: `Cl: ${(intake.chloride_g || 0).toFixed(1)}g, K: ${(intake.potassium_g || 0).toFixed(1)}g`,
        icon: (
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
          </svg>
        ),
      },
      {
        title: "Vitamin E",
        value: `${(intake.vitamin_e_iu || 0).toFixed(0)} IU`,
        delta: getPercentage(intake.vitamin_e_iu || 0, requirements.vitamin_e_iu || 0),
        status: vitEStatus,
        subtitle: `Target: ${(requirements.vitamin_e_iu || 0).toFixed(0)} IU`,
        icon: (
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
          </svg>
        ),
      },
      {
        title: "Ca:P Ratio",
        value: caPRatio > 0 ? `${caPRatio.toFixed(2)}:1` : "N/A",
        delta: "",
        status: caPStatus,
        subtitle: "Target: 1.2-2.5:1",
        icon: (
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
        ),
      },
      {
        title: "Starch Load",
        value: `${starchLoad.toFixed(2)}%`,
        delta: "",
        status: starchStatus,
        subtitle: "Target: ≤0.2% BW",
        icon: (
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        ),
      },
    ];
  };

  const SparkleIcon = () => (
    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );

  if (!canAnalyze) {
    return (
      <div className="container py-8 space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            Welcome to EquiFuel Pro
          </h1>
          <p className="text-xl text-slate-600 mb-8">
            Professional equine sports nutrition management platform
          </p>
        </div>

        <Card className="border-2 border-dashed border-slate-300 bg-slate-50">
          <CardContent className="py-16">
            <div className="text-center max-w-2xl mx-auto">
              <div className="w-24 h-24 mx-auto mb-6 bg-brand-50 rounded-full flex items-center justify-center">
                <svg className="h-12 w-12 text-brand-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                Get Started with Your First Analysis
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Create a horse profile and build a diet plan to see comprehensive nutritional analysis with professional insights.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                <Link to="/diet">
                  <Button size="lg" leftIcon={<SparkleIcon />}>
                    Build Your First Diet
                  </Button>
                </Link>
                <Link to="/library">
                  <Button variant="secondary" size="lg">
                    Browse Feed Library
                  </Button>
                </Link>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 text-left">
                <div>
                  <div className="w-10 h-10 bg-brand-teal text-white rounded-lg flex items-center justify-center font-bold text-lg mb-3">
                    1
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">Create Profile</h3>
                  <p className="text-sm text-slate-600">Enter horse details: weight, age, discipline, and activity level</p>
                </div>
                <div>
                  <div className="w-10 h-10 bg-brand-teal text-white rounded-lg flex items-center justify-center font-bold text-lg mb-3">
                    2
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">Build Diet</h3>
                  <p className="text-sm text-slate-600">Select forages, feeds, and supplements from our comprehensive database</p>
                </div>
                <div>
                  <div className="w-10 h-10 bg-brand-teal text-white rounded-lg flex items-center justify-center font-bold text-lg mb-3">
                    3
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">Get Insights</h3>
                  <p className="text-sm text-slate-600">Receive detailed analysis, safety recommendations, and performance tips</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-amber-50 border-amber-200">
          <CardContent className="py-4">
            <div className="flex items-start">
              <svg className="h-5 w-5 text-amber-500 mt-0.5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <div>
                <h4 className="font-medium text-amber-800 mb-1">Professional Guidance Required</h4>
                <p className="text-sm text-amber-700">
                  This tool provides nutritional analysis for informational purposes only. 
                  Always consult with a qualified equine nutritionist or veterinarian before 
                  making significant changes to your horse's diet.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const statusCards = getStatusCardData();

  return (
    <div className="container py-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 mb-2">
            Dashboard
          </h1>
          <p className="text-lg text-slate-600">
            Nutrition overview for {horseProfile.name}
          </p>
        </div>
        <Link to="/results">
          <Button variant="secondary">
            View Full Analysis
          </Button>
        </Link>
      </div>

      {analysisData && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {statusCards.map((card, index) => (
              <StatusCard
                key={index}
                title={card.title}
                value={card.value}
                delta={card.delta}
                status={card.status}
                icon={card.icon}
                subtitle={card.subtitle}
              />
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-4">
                <Button
                  onClick={handleAddSalt}
                  variant="secondary"
                  leftIcon={
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  }
                >
                  Add 28g Salt
                </Button>
                <Button
                  onClick={handleAddOil}
                  variant="secondary"
                  leftIcon={
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  }
                >
                  +120ml Oil
                </Button>
                <Button
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  leftIcon={
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  }
                >
                  {isAnalyzing ? "Analyzing..." : "Re-Analyze"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </>
      )}

      {!analysisData && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="py-8 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-brand-teal border-t-transparent mx-auto mb-4"></div>
            <p className="text-slate-600">Analyzing nutrition data...</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Dashboard;
