import React from 'react';
import { Alarm } from '@shared/schema';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface AlarmCardProps {
  alarm: Alarm;
  onToggle: (id: string, enabled: boolean) => void;
  onEdit: (alarm: Alarm) => void;
}

export function AlarmCard({ alarm, onToggle, onEdit }: AlarmCardProps) {
  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':').map(Number);
    const period = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
    return {
      time: `${displayHours}:${minutes.toString().padStart(2, '0')}`,
      period
    };
  };

  const formatRepeatDays = () => {
    if (alarm.repeatDays.length === 0) return 'One-time';
    if (alarm.repeatDays.length === 7) return 'Daily';
    
    const dayNames = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    const weekdays = [1, 2, 3, 4, 5];
    const weekends = [0, 6];
    
    if (alarm.repeatDays.every(day => weekdays.includes(day)) && alarm.repeatDays.length === 5) {
      return 'M T W T F';
    }
    
    if (alarm.repeatDays.every(day => weekends.includes(day)) && alarm.repeatDays.length === 2) {
      return 'S S';
    }
    
    return alarm.repeatDays
      .sort()
      .map(day => dayNames[day])
      .join(' ');
  };

  const { time, period } = formatTime(alarm.time);

  return (
    <Card 
      className={`group relative bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm p-4 sm:p-6 mb-3 sm:mb-4 shadow-lg hover:shadow-xl active:scale-[0.98] transition-all duration-200 border-0 rounded-2xl overflow-hidden ${
        alarm.enabled ? 'opacity-100' : 'opacity-70'
      }`}
      data-testid={`alarm-card-${alarm.id}`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${
        alarm.enabled 
          ? 'from-blue-500/10 to-purple-600/10 dark:from-blue-600/20 dark:to-purple-800/20' 
          : 'from-gray-400/5 to-gray-600/5'
      } transition-all duration-300`}></div>
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-baseline gap-2 mb-2">
              <div className={`text-3xl sm:text-4xl font-light ${
                alarm.enabled 
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent' 
                  : 'text-muted-foreground'
              }`} data-testid={`alarm-time-${alarm.id}`}>
                {time}
              </div>
              <span className="text-base sm:text-lg text-muted-foreground font-medium" data-testid={`alarm-period-${alarm.id}`}>
                {period}
              </span>
            </div>
            <div className="text-sm sm:text-base font-medium text-foreground mb-3 truncate pr-2" data-testid={`alarm-label-${alarm.id}`}>
              {alarm.label || 'Alarm'}
            </div>
            <div className="flex flex-wrap gap-2">
              <span 
                className={`text-xs sm:text-sm px-3 py-1.5 rounded-full font-medium ${
                  alarm.enabled 
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md' 
                    : 'bg-gray-200 dark:bg-gray-700 text-muted-foreground'
                }`}
                data-testid={`alarm-repeat-${alarm.id}`}
              >
                {formatRepeatDays()}
              </span>
            </div>
          </div>
          <div className="flex flex-col items-center gap-2 ml-4">
            <input
              type="checkbox"
              className={`w-14 h-8 sm:w-16 sm:h-9 rounded-full appearance-none cursor-pointer transition-all duration-300 ${
                alarm.enabled 
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg' 
                  : 'bg-gray-300 dark:bg-gray-600'
              } relative before:content-[''] before:absolute before:top-1 before:left-1 before:w-6 before:h-6 sm:before:w-7 sm:before:h-7 before:bg-white before:rounded-full before:transition-transform before:duration-300 ${
                alarm.enabled ? 'before:translate-x-6 sm:before:translate-x-7' : 'before:translate-x-0'
              } min-w-[56px] min-h-[36px]`}
              checked={alarm.enabled}
              onChange={(e) => onToggle(alarm.id, e.target.checked)}
              data-testid={`alarm-toggle-${alarm.id}`}
            />
          </div>
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-border/50">
          <div className="flex items-center gap-3 sm:gap-6 text-xs sm:text-sm text-muted-foreground overflow-hidden">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-6 h-6 sm:w-8 sm:h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="material-icons text-xs sm:text-sm text-blue-600 dark:text-blue-400">volume_up</span>
              </div>
              <span data-testid={`alarm-tone-${alarm.id}`} className="font-medium truncate">{alarm.tone.replace('-', ' ')}</span>
            </div>
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-6 h-6 sm:w-8 sm:h-8 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="material-icons text-xs sm:text-sm text-purple-600 dark:text-purple-400">vibration</span>
              </div>
              <span data-testid={`alarm-vibration-${alarm.id}`} className="font-medium">
                {alarm.vibration ? 'On' : 'Off'}
              </span>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="p-2.5 sm:p-3 h-auto rounded-xl hover:bg-white/50 dark:hover:bg-gray-700/50 active:scale-95 transition-all duration-200 min-w-[44px] min-h-[44px] flex-shrink-0"
            onClick={() => onEdit(alarm)}
            data-testid={`alarm-edit-${alarm.id}`}
          >
            <span className="material-icons text-base sm:text-lg text-blue-600 dark:text-blue-400">edit</span>
          </Button>
        </div>
      </div>
    </Card>
  );
}
