import React from "react";
import Card, { CardHeader, CardTitle, CardContent } from "./ui/Card";
import Badge from "./ui/Badge";

interface TimingCardProps {
  schedule: {
    meals: Array<{ time_24h: string; label: string }>;
    work_blocks: string[];
  };
}

const TimingCard: React.FC<TimingCardProps> = ({ schedule }) => {
  const parseTime = (timeStr: string): number => {
    if (!timeStr) return 0;
    const [hours, minutes] = timeStr.split(':').map(Number);
    return hours * 60 + minutes;
  };

  const formatTime = (timeStr: string): string => {
    if (!timeStr) return 'N/A';
    const [hours, minutes] = timeStr.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const getTimingWarnings = () => {
    const warnings: Array<{ meal: string; mealTime: string; workTime: string; delta: number }> = [];
    
    schedule.meals.forEach(meal => {
      if (!meal.time_24h) return;
      
      const mealMinutes = parseTime(meal.time_24h);
      
      schedule.work_blocks.forEach(workTime => {
        if (!workTime) return;
        
        const workMinutes = parseTime(workTime);
        
        let deltaMinutes = workMinutes - mealMinutes;
        if (deltaMinutes < 0) {
          deltaMinutes += 24 * 60;
        }
        
        const deltaHours = deltaMinutes / 60;
        
        if (deltaHours > 0 && deltaHours < 4) {
          warnings.push({
            meal: meal.label,
            mealTime: meal.time_24h,
            workTime: workTime,
            delta: deltaHours,
          });
        }
      });
    });
    
    return warnings;
  };

  const getNextWorkTime = () => {
    if (schedule.work_blocks.length === 0) return null;
    
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    
    const sortedWorkTimes = [...schedule.work_blocks]
      .map(time => ({ time, minutes: parseTime(time) }))
      .sort((a, b) => a.minutes - b.minutes);
    
    const nextWork = sortedWorkTimes.find(w => w.minutes > currentMinutes);
    return nextWork ? nextWork.time : sortedWorkTimes[0]?.time;
  };

  const warnings = getTimingWarnings();
  const nextWork = getNextWorkTime();

  if (schedule.meals.length === 0 || schedule.work_blocks.length === 0) {
    return null;
  }

  const ClockIcon = () => (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );

  return (
    <Card className={warnings.length > 0 ? "border-yellow-300 bg-yellow-50" : "border-green-300 bg-green-50"}>
      <CardHeader>
        <div className="flex items-center space-x-2">
          <ClockIcon />
          <CardTitle>Feeding & Exercise Timing</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        {warnings.length > 0 ? (
          <div className="space-y-4">
            <div className="flex items-start">
              <svg className="h-5 w-5 text-yellow-500 mt-0.5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <div>
                <h4 className="font-medium text-yellow-800 mb-1">
                  Timing Warning: Grain Meal Too Close to Exercise
                </h4>
                <p className="text-sm text-yellow-700 mb-3">
                  Feeding grain/concentrate less than 4 hours before exercise increases risk of digestive upset and colic.
                </p>
              </div>
            </div>

            <div className="space-y-2">
              {warnings.map((warning, index) => (
                <div key={index} className="bg-white border border-yellow-200 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <Badge variant="warning" className="text-xs">
                        {warning.delta.toFixed(1)}h gap
                      </Badge>
                      <span className="text-sm font-medium text-slate-900">
                        {warning.meal}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center text-xs text-slate-600 space-x-4">
                    <div className="flex items-center">
                      <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Meal: {formatTime(warning.mealTime)}
                    </div>
                    <div className="flex items-center">
                      <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      Work: {formatTime(warning.workTime)}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p className="text-xs text-blue-700">
                <span className="font-medium">Recommendation:</span> Adjust meal times or reduce grain intake before exercise. 
                Consider moving grain to later meals or switching to forage-only before work.
              </p>
            </div>
          </div>
        ) : (
          <div className="flex items-start">
            <svg className="h-5 w-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <div>
              <h4 className="font-medium text-green-800 mb-1">
                Safe Feeding Schedule
              </h4>
              <p className="text-sm text-green-700">
                All grain meals are scheduled at least 4 hours before exercise. This reduces risk of digestive issues.
              </p>
              {nextWork && (
                <p className="text-xs text-green-600 mt-2">
                  Next work time: {formatTime(nextWork)}
                </p>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default TimingCard;
