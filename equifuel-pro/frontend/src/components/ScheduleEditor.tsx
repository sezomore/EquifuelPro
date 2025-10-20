import React, { useState } from "react";
import Card, { CardHeader, CardTitle, CardContent } from "./ui/Card";
import Input from "./ui/Input";
import Button from "./ui/Button";
import Badge from "./ui/Badge";
import { useStore } from "../store/useStore";

const ScheduleEditor: React.FC = () => {
  const { schedule, setSchedule } = useStore();
  const [newWorkTime, setNewWorkTime] = useState("");
  const [timeError, setTimeError] = useState("");

  const validateHHMM = (time: string): boolean => {
    const hhmmRegex = /^([0-1][0-9]|2[0-3]):[0-5][0-9]$/;
    return hhmmRegex.test(time);
  };

  const handleMealTimeChange = (index: number, time: string) => {
    if (time && !validateHHMM(time)) {
      setTimeError(`Invalid time format for ${schedule.meals[index].label}`);
      return;
    }
    setTimeError("");
    
    const updatedMeals = schedule.meals.map((meal, i) => 
      i === index ? { ...meal, time_24h: time } : meal
    );
    setSchedule({ ...schedule, meals: updatedMeals });
  };

  const handleMealLabelChange = (index: number, label: string) => {
    const updatedMeals = schedule.meals.map((meal, i) => 
      i === index ? { ...meal, label } : meal
    );
    setSchedule({ ...schedule, meals: updatedMeals });
  };

  const addWorkTime = () => {
    if (!newWorkTime) {
      setTimeError("Please enter a work time");
      return;
    }

    if (!validateHHMM(newWorkTime)) {
      setTimeError("Invalid time format. Use HH:MM (e.g., 09:30)");
      return;
    }

    if (schedule.work_blocks.includes(newWorkTime)) {
      setTimeError("This work time is already added");
      return;
    }

    setTimeError("");
    setSchedule({
      ...schedule,
      work_blocks: [...schedule.work_blocks, newWorkTime].sort()
    });
    setNewWorkTime("");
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
      <CardHeader>
        <div className="flex items-center space-x-2">
          <ClockIcon />
          <CardTitle>Feeding & Exercise Schedule</CardTitle>
        </div>
        <p className="text-sm text-slate-600 mt-1">Set meal and workout times to check for timing conflicts</p>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Timeline Card View - Meal Schedule */}
        <div>
          <h4 className="font-medium text-slate-900 mb-4 flex items-center">
            <ClockIcon />
            <span className="ml-2">Daily Meal Times</span>
            <Badge variant="info" className="ml-3 text-xs">Timeline View</Badge>
          </h4>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {schedule.meals.map((meal, index) => (
              <Card key={index} className="bg-gradient-to-br from-brand-50 to-slate-50 border-brand-200">
                <CardContent className="py-4">
                  <div className="flex items-center justify-between mb-3">
                    <Input
                      value={meal.label}
                      onChange={(e) => handleMealLabelChange(index, e.target.value)}
                      className="font-medium text-sm border-none bg-transparent px-0 focus:ring-0"
                      placeholder="Meal name"
                    />
                    <ClockIcon />
                  </div>
                  <Input
                    type="time"
                    value={meal.time_24h}
                    onChange={(e) => handleMealTimeChange(index, e.target.value)}
                    className="text-2xl font-bold text-center w-full"
                  />
                  <p className="text-xs text-slate-500 mt-2 text-center">
                    Includes grain/concentrate feeds
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Work Blocks List */}
        <div>
          <h4 className="font-medium text-slate-900 mb-4 flex items-center">
            <WorkoutIcon />
            <span className="ml-2">Exercise/Work Times</span>
          </h4>
          
          {/* Add new work time with validation */}
          <div className="mb-4">
            <div className="flex items-center space-x-2">
              <div className="flex-1">
                <Input
                  type="time"
                  value={newWorkTime}
                  onChange={(e) => {
                    setNewWorkTime(e.target.value);
                    setTimeError("");
                  }}
                  placeholder="HH:MM"
                  className="w-full"
                />
              </div>
              <Button 
                onClick={addWorkTime} 
                disabled={!newWorkTime}
                icon={
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                }
              >
                Add Work Time
              </Button>
            </div>
            {timeError && (
              <p className="mt-2 text-sm text-red-600 flex items-center">
                <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                {timeError}
              </p>
            )}
          </div>

          {/* Work times list */}
          {schedule.work_blocks.length > 0 ? (
            <div className="space-y-2">
              {schedule.work_blocks.map((time, index) => (
                <Card key={index} className="bg-slate-50 border-slate-200">
                  <CardContent className="py-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-brand-teal text-white rounded-lg flex items-center justify-center">
                          <WorkoutIcon />
                        </div>
                        <div>
                          <div className="font-bold text-lg text-slate-900">{time}</div>
                          <div className="text-xs text-slate-500">Exercise/training session</div>
                        </div>
                      </div>
                      <Button
                        onClick={() => removeWorkTime(index)}
                        variant="ghost"
                        size="sm"
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="border-2 border-dashed border-slate-300 bg-slate-50">
              <CardContent className="py-8 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-slate-200 rounded-full flex items-center justify-center">
                  <WorkoutIcon />
                </div>
                <p className="text-sm text-slate-600 font-medium mb-1">No work times scheduled</p>
                <p className="text-xs text-slate-500">
                  Add exercise or training times to check for feeding conflicts
                </p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Info box */}
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="py-4">
            <div className="flex">
              <svg className="h-5 w-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              <div>
                <h4 className="font-medium text-blue-800 mb-1">Safety Guidelines</h4>
                <p className="text-sm text-blue-700">
                  Avoid feeding grain within 4 hours before intense exercise to reduce risk of 
                  digestive upset and colic. The analysis will warn you about timing conflicts.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </CardContent>
    </Card>
  );
};

export default ScheduleEditor;
