import React, { useState } from "react";
import Card, { CardHeader, CardTitle, CardContent } from "./ui/Card";
import Input from "./ui/Input";
import Button from "./ui/Button";
import { useStore } from "../store/useStore";

const ScheduleEditor: React.FC = () => {
  const { schedule, setSchedule } = useStore();
  const [newWorkTime, setNewWorkTime] = useState("");

  const handleMealTimeChange = (index: number, time: string) => {
    const updatedMeals = schedule.meals.map((meal, i) => 
      i === index ? { ...meal, time_24h: time } : meal
    );
    setSchedule({ ...schedule, meals: updatedMeals });
  };

  const addWorkTime = () => {
    if (newWorkTime && !schedule.work_blocks.includes(newWorkTime)) {
      setSchedule({
        ...schedule,
        work_blocks: [...schedule.work_blocks, newWorkTime]
      });
      setNewWorkTime("");
    }
  };

  const removeWorkTime = (index: number) => {
    setSchedule({
      ...schedule,
      work_blocks: schedule.work_blocks.filter((_, i) => i !== index)
    });
  };

  const ClockIcon = () => (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );

  const WorkoutIcon = () => (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  );

  return (
    <Card>
      <CardHeader icon={<ClockIcon />}>
        <CardTitle subtitle="Set meal and workout times to check for timing conflicts">
          Feeding & Exercise Schedule
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Meal Schedule */}
        <div>
          <h4 className="font-medium text-slate-900 mb-3 flex items-center">
            <ClockIcon />
            <span className="ml-2">Daily Meal Times</span>
          </h4>
          <div className="space-y-3">
            {schedule.meals.map((meal, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="w-16 text-sm font-medium text-slate-600">
                  {meal.label}:
                </div>
                <Input
                  type="time"
                  value={meal.time_24h}
                  onChange={(e) => handleMealTimeChange(index, e.target.value)}
                  className="w-32"
                />
                <span className="text-sm text-slate-500">
                  (includes grain/concentrate feeds)
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Work Schedule */}
        <div>
          <h4 className="font-medium text-slate-900 mb-3 flex items-center">
            <WorkoutIcon />
            <span className="ml-2">Exercise/Work Times</span>
          </h4>
          
          {/* Add new work time */}
          <div className="flex items-center space-x-2 mb-3">
            <Input
              type="time"
              value={newWorkTime}
              onChange={(e) => setNewWorkTime(e.target.value)}
              placeholder="Work time"
              className="w-32"
            />
            <Button 
              onClick={addWorkTime} 
              disabled={!newWorkTime}
              size="sm"
            >
              Add
            </Button>
          </div>

          {/* Work times list */}
          {schedule.work_blocks.length > 0 ? (
            <div className="space-y-2">
              {schedule.work_blocks.map((time, index) => (
                <div key={index} className="flex items-center justify-between bg-slate-50 rounded-lg p-3">
                  <div className="flex items-center space-x-2">
                    <WorkoutIcon />
                    <span className="font-medium text-slate-900">{time}</span>
                    <span className="text-sm text-slate-500">- Exercise/training</span>
                  </div>
                  <Button
                    onClick={() => removeWorkTime(index)}
                    variant="ghost"
                    size="sm"
                    className="text-red-600 hover:text-red-700"
                  >
                    Remove
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6 bg-slate-50 rounded-lg border-2 border-dashed border-slate-300">
              <WorkoutIcon />
              <p className="mt-2 text-sm text-slate-500">
                No work times scheduled. Add exercise or training times above.
              </p>
            </div>
          )}
        </div>

        {/* Info box */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex">
            <svg className="h-5 w-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <div>
              <h4 className="font-medium text-blue-800 mb-1">Safety Guidelines</h4>
              <p className="text-sm text-blue-700">
                Avoid feeding grain within 4 hours before intense exercise to reduce risk of 
                digestive upset and colic. The system will warn you about timing conflicts.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ScheduleEditor;