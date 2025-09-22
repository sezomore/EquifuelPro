import React from "react";
import { Link } from "react-router-dom";
import Card, { CardHeader, CardTitle, CardContent } from "../components/ui/Card";
import Button from "../components/ui/Button";

const Dashboard: React.FC = () => {
  const stats = [
    { label: "Horses", value: "12", icon: "🐎", color: "info" },
    { label: "Active Diets", value: "8", icon: "🥕", color: "success" },
    { label: "Analyses This Month", value: "24", icon: "📊", color: "warning" },
  ];

  const DietIcon = () => (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  );

  const ChartIcon = () => (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  );

  const BookIcon = () => (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  );

  const SparkleIcon = () => (
    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );

  return (
    <div className="container py-8 space-y-8">
      {/* Hero Section */}
      <div className="text-center bg-gradient-to-r from-brand-50 to-brand-100 rounded-2xl p-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            Welcome to EquiFuel Pro
          </h1>
          <p className="text-xl text-slate-600 mb-8">
            Professional equine sports nutrition management platform for trainers, 
            veterinarians, and horse owners.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/diet">
              <Button size="lg" leftIcon={<SparkleIcon />}>
                Start New Analysis
              </Button>
            </Link>
            <Link to="/results">
              <Button variant="secondary" size="lg">
                View Recent Results
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="text-center" hover>
            <CardContent className="py-6">
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-3xl font-bold text-slate-900 mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-slate-600">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Feature Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Diet Builder Card */}
        <Card hover className="group">
          <CardHeader icon={<DietIcon />}>
            <CardTitle subtitle="Create comprehensive feeding plans">
              Diet Builder
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-600 mb-6">
              Build custom nutrition plans with our extensive database of forages, 
              feeds, and supplements. Get real-time nutritional analysis as you plan.
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-sm text-slate-500">
                <div className="w-2 h-2 bg-brand-teal rounded-full mr-3"></div>
                Horse profile & requirements
              </div>
              <div className="flex items-center text-sm text-slate-500">
                <div className="w-2 h-2 bg-brand-teal rounded-full mr-3"></div>
                Forage, feed & supplement selection
              </div>
              <div className="flex items-center text-sm text-slate-500">
                <div className="w-2 h-2 bg-brand-teal rounded-full mr-3"></div>
                Live nutritional calculations
              </div>
            </div>
            <Link to="/diet">
              <Button className="w-full group-hover:bg-brand-600">
                Build Diet Plan
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Analysis Results Card */}
        <Card hover className="group">
          <CardHeader icon={<ChartIcon />}>
            <CardTitle subtitle="Detailed nutrition analysis & insights">
              Analysis Results
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-600 mb-6">
              View comprehensive nutritional analysis with professional recommendations 
              and safety guidelines for optimal horse performance.
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-sm text-slate-500">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                Nutritional adequacy assessment
              </div>
              <div className="flex items-center text-sm text-slate-500">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                Safety & limit recommendations
              </div>
              <div className="flex items-center text-sm text-slate-500">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                Professional insights
              </div>
            </div>
            <Link to="/results">
              <Button variant="secondary" className="w-full group-hover:bg-slate-100">
                View Analysis Results
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Feed Library Card */}
        <Card hover className="group">
          <CardHeader icon={<BookIcon />}>
            <CardTitle subtitle="Comprehensive nutrition database">
              Feed Library
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-600 mb-6">
              Browse our extensive database of forages, feeds, and supplements 
              with detailed nutritional profiles and feeding guidelines.
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-sm text-slate-500">
                <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                500+ forages & concentrates
              </div>
              <div className="flex items-center text-sm text-slate-500">
                <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                Detailed nutritional data
              </div>
              <div className="flex items-center text-sm text-slate-500">
                <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                Feeding recommendations
              </div>
            </div>
            <Link to="/library">
              <Button variant="ghost" className="w-full group-hover:bg-slate-100">
                Browse Library
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Getting Started Section */}
      <Card className="bg-gradient-to-r from-slate-50 to-brand-50 border-brand-200">
        <CardHeader>
          <CardTitle as="h2" className="text-center">
            New to EquiFuel Pro?
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-slate-600 mb-6">
              Get started with professional equine nutrition analysis in three simple steps:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-brand-teal text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-3">
                  1
                </div>
                <h4 className="font-medium text-slate-900 mb-1">Create Profile</h4>
                <p className="text-sm text-slate-600">Enter your horse's details and activity level</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-brand-teal text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-3">
                  2
                </div>
                <h4 className="font-medium text-slate-900 mb-1">Build Diet</h4>
                <p className="text-sm text-slate-600">Select feeds and supplements from our database</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-brand-teal text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-3">
                  3
                </div>
                <h4 className="font-medium text-slate-900 mb-1">Get Analysis</h4>
                <p className="text-sm text-slate-600">Receive detailed nutritional insights</p>
              </div>
            </div>
            <Link to="/diet">
              <Button size="lg" className="px-8">
                Get Started
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Professional Disclaimer */}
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
};

export default Dashboard;