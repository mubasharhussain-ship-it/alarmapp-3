import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { AlarmCard } from '@/components/AlarmCard';
import { AlarmForm } from '@/components/AlarmForm';
import { AlarmRingingOverlay } from '@/components/AlarmRingingOverlay';
import { useAlarms } from '@/hooks/use-alarms';
import { useTheme } from '@/hooks/use-theme';
import { Alarm, InsertAlarm } from '@shared/schema';
import { Link } from 'wouter';

// Mock socialFeatures and emergencyFeatures for demonstration
const socialFeatures = {
  shareAlarm: async (alarm: any) => {
    console.log('Sharing alarm:', alarm);
    // Simulate a potential error
    // throw new Error("Sharing not implemented yet");
  }
};

const emergencyFeatures = {
  activateEmergencyAlarm: async () => {
    console.log('Activating emergency alarm');
    // Simulate a potential error
    // throw new Error("Emergency activation failed");
  }
};


export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const {
    alarms,
    ringingAlarm,
    isLoading,
    createAlarm,
    updateAlarm,
    deleteAlarm,
    toggleAlarm,
    snoozeAlarm,
    dismissAlarm,
  } = useAlarms();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingAlarm, setEditingAlarm] = useState<Alarm | undefined>();
  const [currentTime, setCurrentTime] = useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleSaveAlarm = (alarmData: InsertAlarm) => {
    if (editingAlarm) {
      updateAlarm(editingAlarm.id, alarmData);
    } else {
      createAlarm(alarmData);
    }
    setIsFormOpen(false);
    setEditingAlarm(undefined);
  };

  const handleEditAlarm = (alarm: Alarm) => {
    setEditingAlarm(alarm);
    setIsFormOpen(true);
  };

  const handleCancelForm = () => {
    setIsFormOpen(false);
    setEditingAlarm(undefined);
  };

  const formatCurrentTime = () => {
    return currentTime.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  const formatCurrentDate = () => {
    return currentTime.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric'
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-center">
          <span className="material-icons text-4xl text-muted-foreground animate-spin">refresh</span>
          <p className="mt-2 text-muted-foreground">Loading alarms...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-blue-900 dark:to-indigo-900 text-foreground">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-border/50 px-4 py-3 sticky top-0 z-10 shadow-sm">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <span className="material-icons text-white text-lg sm:text-xl">alarm</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent" data-testid="app-title">
              <span className="hidden sm:inline">Smart Alarms</span>
              <span className="sm:hidden">Alarms</span>
            </h1>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="p-2.5 sm:p-3 h-auto rounded-xl hover:bg-white/50 dark:hover:bg-gray-800/50 transition-all duration-200 min-w-[44px] min-h-[44px]"
            onClick={toggleTheme}
            data-testid="theme-toggle"
          >
            <span className="material-icons text-lg">
              {theme === 'light' ? 'dark_mode' : 'light_mode'}
            </span>
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-24 max-w-7xl mx-auto px-4">
        {/* Current Time Display */}
        <div className="mt-4 sm:mt-8 mb-6 sm:mb-8">
          <Card className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl border-0 shadow-xl p-6 sm:p-8 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-purple-600/10 dark:from-blue-600/20 dark:to-purple-800/20"></div>
            <div className="relative z-10">
              <div
                className="text-4xl sm:text-6xl md:text-7xl font-light bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2"
                data-testid="current-time"
              >
                {formatCurrentTime()}
              </div>
              <div
                className="text-base sm:text-lg text-muted-foreground/80 font-medium"
                data-testid="current-date"
              >
                {formatCurrentDate()}
              </div>
            </div>
          </Card>
        </div>

        {/* Quick Features */}
        <div className="mb-8 sm:mb-12">
          <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4 sm:mb-6 px-2">Features</h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
          <Link href="/quick-alarms">
            <Card className="group relative bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm p-4 sm:p-6 hover:shadow-2xl active:scale-95 transition-all duration-200 cursor-pointer border-0 overflow-hidden min-h-[120px] sm:min-h-[140px]">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-600/5 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10 text-center h-full flex flex-col justify-center">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
                  <span className="material-icons text-white text-lg sm:text-xl">timer</span>
                </div>
                <h3 className="font-semibold text-foreground mb-1 sm:mb-2 text-sm sm:text-lg leading-tight">Quick Alarms</h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed hidden sm:block">Set nap timers & presets</p>
              </div>
            </Card>
          </Link>

          <Link href="/sleep-cycle">
            <Card className="group relative bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm p-4 sm:p-6 hover:shadow-2xl active:scale-95 transition-all duration-200 cursor-pointer border-0 overflow-hidden min-h-[120px] sm:min-h-[140px]">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-600/5 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10 text-center h-full flex flex-col justify-center">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
                  <span className="material-icons text-white text-lg sm:text-xl">bedtime</span>
                </div>
                <h3 className="font-semibold text-foreground mb-1 sm:mb-2 text-sm sm:text-lg leading-tight">Sleep Cycle</h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed hidden sm:block">Optimize your sleep timing</p>
              </div>
            </Card>
          </Link>

          <Link href="/statistics">
            <Card className="group relative bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm p-4 sm:p-6 hover:shadow-2xl active:scale-95 transition-all duration-200 cursor-pointer border-0 overflow-hidden min-h-[120px] sm:min-h-[140px]">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-600/5 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10 text-center h-full flex flex-col justify-center">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
                  <span className="material-icons text-white text-lg sm:text-xl">analytics</span>
                </div>
                <h3 className="font-semibold text-foreground mb-1 sm:mb-2 text-sm sm:text-lg leading-tight">Statistics</h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed hidden sm:block">Track your sleep patterns</p>
              </div>
            </Card>
          </Link>

          <Link href="/world-clock">
            <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer border-2 hover:border-primary">
              <div className="text-center">
                <span className="material-icons text-3xl text-primary mb-2">public</span>
                <h3 className="font-medium text-foreground mb-1">World Clock</h3>
                <p className="text-sm text-muted-foreground">Track time across timezones</p>
              </div>
            </Card>
          </Link>

          <Link href="/sound-recorder">
            <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer border-2 hover:border-primary">
              <div className="text-center">
                <span className="material-icons text-3xl text-primary mb-2">mic</span>
                <h3 className="font-medium text-foreground mb-1">Custom Sounds</h3>
                <p className="text-sm text-muted-foreground">Record personal alarm tones</p>
              </div>
            </Card>
          </Link>

          <Link href="/stopwatch">
            <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer border-2 hover:border-primary">
              <div className="text-center">
                <span className="material-icons text-3xl text-primary mb-2">timer</span>
                <h3 className="font-medium text-foreground mb-1">Stopwatch</h3>
                <p className="text-sm text-muted-foreground">Time events & activities</p>
              </div>
            </Card>
          </Link>

          <Link href="/ai-sleep-coach">
            <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer border-2 hover:border-primary">
              <div className="text-center">
                <span className="material-icons text-3xl text-primary mb-2">psychology</span>
                <h3 className="font-medium text-foreground mb-1">AI Sleep Coach</h3>
                <p className="text-sm text-muted-foreground">Personalized sleep optimization</p>
              </div>
            </Card>
          </Link>

          <Link href="/focus-productivity">
            <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer border-2 hover:border-primary">
              <div className="text-center">
                <span className="material-icons text-3xl text-primary mb-2">fitness_center</span>
                <h3 className="font-medium text-foreground mb-1">Focus & Productivity</h3>
                <p className="text-sm text-muted-foreground">Pomodoro & deep work timers</p>
              </div>
            </Card>
          </Link>

          <Link href="/family-alarms">
            <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer border-2 hover:border-primary">
              <div className="text-center">
                <span className="material-icons text-3xl text-primary mb-2">family_restroom</span>
                <h3 className="font-medium text-foreground mb-1">Family Alarms</h3>
                <p className="text-sm text-muted-foreground">Share & sync with family</p>
              </div>
            </Card>
          </Link>

          <Link href="/health-medical">
            <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer border-2 hover:border-primary">
              <div className="text-center">
                <span className="material-icons text-3xl text-primary mb-2">medical_services</span>
                <h3 className="font-medium text-foreground mb-1">Health & Medical</h3>
                <p className="text-sm text-muted-foreground">Medication & wellness reminders</p>
              </div>
            </Card>
          </Link>

          <Link href="/biometric-security">
            <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer border-2 hover:border-primary">
              <div className="text-center">
                <span className="material-icons text-3xl text-primary mb-2">fingerprint</span>
                <h3 className="font-medium text-foreground mb-1">Biometric Security</h3>
                <p className="text-sm text-muted-foreground">Secure important alarms</p>
              </div>
            </Card>
          </Link>

          {/* Share Alarm */}
          <Button
            variant="outline"
            className="h-20 flex-col relative group hover:bg-primary/5 transition-colors"
            onClick={() => {
              try {
                socialFeatures.shareAlarm({ id: '1', time: '07:00', label: 'Morning Alarm', enabled: true });
              } catch (error) {
                console.log('Share feature not available');
              }
            }}
            data-testid="share-alarms-button"
          >
            <span className="material-icons mb-1 text-primary">share</span>
            <span className="text-sm font-medium">Share Alarms</span>
            <span className="text-xs text-muted-foreground">Social features</span>
          </Button>

          {/* Emergency Alarm */}
          <Button
            variant="outline"
            className="h-20 flex-col relative group hover:bg-destructive/5 transition-colors border-destructive/20"
            onClick={() => {
              try {
                emergencyFeatures.activateEmergencyAlarm();
              } catch (error) {
                alert('Emergency feature activated');
              }
            }}
            data-testid="emergency-button"
          >
            <span className="material-icons mb-1 text-destructive">warning</span>
            <span className="text-sm font-medium">Emergency</span>
            <span className="text-xs text-muted-foreground">Critical alerts</span>
          </Button>

          {/* Backup & Restore */}
          <Button
            variant="outline"
            className="h-20 flex-col relative group hover:bg-primary/5 transition-colors"
            onClick={() => {
              const confirmAction = confirm('Choose:\nOK = Backup Data\nCancel = Restore Data');

              if (confirmAction) {
                // Backup
                const data = {
                  alarms: JSON.parse(localStorage.getItem('alarms') || '[]'),
                  settings: JSON.parse(localStorage.getItem('app-settings') || '{}'),
                  timestamp: new Date().toISOString()
                };

                const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `alarm-backup-${new Date().toISOString().split('T')[0]}.json`;
                a.click();
                URL.revokeObjectURL(url);
                alert('Backup downloaded successfully!');
              } else {
                // Restore
                const input = document.createElement('input');
                input.type = 'file';
                input.accept = '.json';
                input.onchange = (e) => {
                  const file = (e.target as HTMLInputElement).files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = (e) => {
                      try {
                        const data = JSON.parse(e.target?.result as string);
                        localStorage.setItem('alarms', JSON.stringify(data.alarms || []));
                        localStorage.setItem('app-settings', JSON.stringify(data.settings || {}));
                        alert('Data restored successfully! Please refresh the page.');
                        window.location.reload();
                      } catch (error) {
                        alert('Invalid backup file!');
                      }
                    };
                    reader.readAsText(file);
                  }
                };
                input.click();
              }
            }}
            data-testid="backup-restore-button"
          >
            <span className="material-icons mb-1 text-primary">backup</span>
            <span className="text-sm font-medium">Backup & Restore</span>
            <span className="text-xs text-muted-foreground">Save/load your data</span>
          </Button>

          {/* Dark Mode Toggle */}
          <Button
            variant="outline"
            className="h-20 flex-col relative group hover:bg-primary/5 transition-colors"
            onClick={() => {
              const currentTheme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
              const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

              document.documentElement.classList.remove('dark', 'light');
              document.documentElement.classList.add(newTheme);

              localStorage.setItem('theme', newTheme);

              // Update the icon based on current theme
              const icon = document.querySelector('[data-testid="dark-mode-toggle"] .material-icons');
              if (icon) {
                icon.textContent = newTheme === 'dark' ? 'light_mode' : 'dark_mode';
              }

              alert(`Switched to ${newTheme} mode!`);
            }}
            data-testid="dark-mode-toggle"
          >
            <span className="material-icons mb-1 text-primary">
              {typeof window !== 'undefined' && document.documentElement.classList.contains('dark') ? 'light_mode' : 'dark_mode'}
            </span>
            <span className="text-sm font-medium">Dark Mode</span>
            <span className="text-xs text-muted-foreground">Toggle theme</span>
          </Button>

          {/* System Info */}
          <Button
            variant="outline"
            className="h-20 flex-col relative group hover:bg-primary/5 transition-colors"
            onClick={() => {
              const info = [
                `🌐 Browser: ${navigator.userAgent.split(' ').pop()}`,
                `💾 Storage Used: ${(JSON.stringify(localStorage).length / 1024).toFixed(1)} KB`,
                `⏰ Timezone: ${Intl.DateTimeFormat().resolvedOptions().timeZone}`,
                `📱 Platform: ${navigator.platform}`,
                `🔊 Audio: ${typeof Audio !== 'undefined' ? 'Supported' : 'Not Supported'}`,
                `📍 Location: ${navigator.geolocation ? 'Available' : 'Not Available'}`,
                `🔔 Notifications: ${Notification.permission || 'Not Supported'}`,
                `🎯 Online: ${navigator.onLine ? 'Yes' : 'No'}`,
                `⚡ Service Worker: ${navigator.serviceWorker ? 'Supported' : 'Not Supported'}`
              ].join('\n');

              alert(`System Information:\n\n${info}`);
            }}
            data-testid="system-info-button"
          >
            <span className="material-icons mb-1 text-primary">info</span>
            <span className="text-sm font-medium">System Info</span>
            <span className="text-xs text-muted-foreground">Device details</span>
          </Button>

          {/* Test Alarm */}
          <Button
            variant="outline"
            className="h-20 flex-col relative group hover:bg-primary/5 transition-colors"
            onClick={() => {
              // Create audio context and generate a beep sound
              const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();

              const playBeep = (frequency: number, duration: number, delay: number = 0) => {
                setTimeout(() => {
                  const oscillator = audioContext.createOscillator();
                  const gainNode = audioContext.createGain();

                  oscillator.connect(gainNode);
                  gainNode.connect(audioContext.destination);

                  oscillator.frequency.value = frequency;
                  oscillator.type = 'sine';

                  gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
                  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);

                  oscillator.start(audioContext.currentTime);
                  oscillator.stop(audioContext.currentTime + duration);
                }, delay);
              };

              // Play a test alarm sequence
              alert('Playing test alarm sound...');
              playBeep(800, 0.2, 0);
              playBeep(600, 0.2, 300);
              playBeep(800, 0.2, 600);
              playBeep(600, 0.2, 900);
              playBeep(800, 0.5, 1200);

              // Show notification if permission is granted
              if (Notification.permission === 'granted') {
                setTimeout(() => {
                  new Notification('Test Alarm', {
                    body: 'This is how your alarm notifications will appear',
                    icon: '/manifest.json'
                  });
                }, 1000);
              } else if (Notification.permission !== 'denied') {
                Notification.requestPermission().then(permission => {
                  if (permission === 'granted') {
                    setTimeout(() => {
                      new Notification('Test Alarm', {
                        body: 'This is how your alarm notifications will appear',
                        icon: '/manifest.json'
                      });
                    }, 1000);
                  }
                });
              }
            }}
            data-testid="test-alarm-button"
          >
            <span className="material-icons mb-1 text-primary">play_arrow</span>
            <span className="text-sm font-medium">Test Alarm</span>
            <span className="text-xs text-muted-foreground">Preview sounds</span>
          </Button>
          </div>
        </div>

        {/* Alarms List */}
        <div className="mt-8 sm:mt-12">
          <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4 sm:mb-6 px-2" data-testid="alarms-section-title">
            Your Alarms
          </h2>

          {alarms.length > 0 ? (
            <div data-testid="alarms-list">
              {alarms.map((alarm) => (
                <AlarmCard
                  key={alarm.id}
                  alarm={alarm}
                  onToggle={toggleAlarm}
                  onEdit={handleEditAlarm}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 sm:py-16" data-testid="empty-state">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <span className="material-icons text-3xl sm:text-4xl text-blue-600 dark:text-blue-400">alarm_off</span>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2 sm:mb-3">No alarms set</h3>
              <p className="text-sm sm:text-base text-muted-foreground mb-6 sm:mb-8 max-w-xs sm:max-w-sm mx-auto leading-relaxed px-4">Tap the + button to create your first alarm and never oversleep again</p>
            </div>
          )}
        </div>
      </main>

      {/* Floating Action Button */}
      <Button
        className="fixed bottom-6 right-4 sm:bottom-8 sm:right-8 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl z-20 bg-gradient-to-br from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 active:scale-95 shadow-2xl hover:shadow-blue-500/25 transition-all duration-200 border-0 min-w-[56px] min-h-[56px]"
        onClick={() => setIsFormOpen(true)}
        data-testid="add-alarm-fab"
      >
        <span className="material-icons text-xl sm:text-2xl text-white">add</span>
      </Button>

      {/* Alarm Form Modal */}
      <AlarmForm
        alarm={editingAlarm}
        onSave={handleSaveAlarm}
        onCancel={handleCancelForm}
        isOpen={isFormOpen}
      />

      {/* Alarm Ringing Overlay */}
      <AlarmRingingOverlay
        alarmEvent={ringingAlarm}
        onSnooze={snoozeAlarm}
        onDismiss={dismissAlarm}
      />
    </div>
  );
}