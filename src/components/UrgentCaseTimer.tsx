/**
 * UrgentCaseTimer — Live countdown timers for urgent political prisoner
 * cases. Shows days detained, age, and key dates with visual urgency
 * indicators.
 *
 * @module UrgentCaseTimer
 */
import { useState, useEffect, useMemo } from 'react';
import { Clock, MapPin, Cake, Calendar } from 'lucide-react';
import { calculateAge } from '../utils/dateUtils';
import { logger } from '../utils/logger';
import { useClock } from '../utils/ssr';

const formatDetentionDate = (dateStr: string) => {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
};

const UrgentCaseTimer = ({ compact = false }) => {
  const { now } = useClock();
  const [timers, setTimers] = useState<Record<string, { years: number; days: number; hours: number; minutes: number; seconds: number; totalDays: number }>>({});

  const urgentCases = useMemo(() => [
    {
      id: 'jimmy-lai',
      name: 'Jimmy Lai',
      chinese: '黎智英',
      status: 'SENTENCED - 20 YEARS',
      statusColor: 'red',
      detentionDate: '2020-12-31', // on bail 23-31 December 2020; held continuously since
      birthDate: 'December 8, 1947',
      location: 'Stanley Prison, Hong Kong',
      description: 'Media tycoon and founder of Apple Daily. Convicted Dec 15, 2025. Sentenced to 20 years on Feb 9, 2026.',
      image: 'user',
      actionUrl: '/prisoners'
    },
    {
      id: 'ilham-tohti',
      name: 'Ilham Tohti',
      chinese: '伊力哈木·土赫提',
      status: 'LIFE SENTENCE',
      statusColor: 'red',
      detentionDate: '2014-01-15',
      birthDate: 'October 25, 1969',
      location: 'Urumqi Prison, Xinjiang',
      description: 'Uyghur economist and professor. Sentenced to life for "separatism". Sakharov Prize winner.',
      image: 'user',
      actionUrl: '/prisoners'
    },
    {
      id: 'chow-hang-tung',
      name: 'Chow Hang-tung',
      chinese: '邹幸彤',
      status: 'IMPRISONED',
      statusColor: 'red',
      detentionDate: '2021-09-08', // bailed on 2021-08-05; held continuously since this arrest
      birthDate: '1985',
      location: 'Hong Kong',
      description: 'Human rights lawyer and Tiananmen vigil organizer. Sentenced to 7 years 3 months on Sep 11, 2026.',
      image: 'user',
      actionUrl: '/prisoners'
    },
    {
      id: 'gedhun-choekyi-nyima',
      name: 'Gedhun Choekyi Nyima',
      chinese: '根敦确吉尼玛',
      status: 'DISAPPEARED',
      statusColor: 'gray',
      detentionDate: '1995-05-17',
      birthDate: 'April 25, 1989',
      location: 'Unknown, China',
      description: 'Recognized as 11th Panchen Lama by Dalai Lama at age 6. Disappeared 3 days later. One of the world\'s longest-held prisoners of conscience.',
      image: 'user',
      actionUrl: '/prisoners'
    }
  ], []);

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date();
      const newTimers: Record<string, { years: number; days: number; hours: number; minutes: number; seconds: number; totalDays: number }> = {};
      
      urgentCases.forEach(prisoner => {
        const detentionDate = new Date(prisoner.detentionDate);
        const diff = now.getTime() - detentionDate.getTime();
        
        const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365));
        const days = Math.floor((diff % (1000 * 60 * 60 * 24 * 365)) / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        newTimers[prisoner.id] = { years, days, hours, minutes, seconds, totalDays: Math.floor(diff / (1000 * 60 * 60 * 24)) };
      });
      
      setTimers(newTimers);
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [urgentCases]);

  if (compact) {
    // Compact version for dashboard
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-white flex items-center gap-2">
            <Clock className="w-4 h-4 text-red-500" /> Time in Detention
          </h3>
          <a href="/prisoners" className="text-xs text-red-400 hover:text-red-300">View all →</a>
        </div>
        
        {urgentCases.slice(0, 3).map(prisoner => {
          const timer = timers[prisoner.id];
          return (
            <div key={prisoner.id} className="bg-[#0a0e14]/50 p-3 border border-[#1c2a35]">
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <div className="min-w-0">
                  <span className="font-medium text-white">{prisoner.name}</span>
                  <span className="text-slate-400 text-sm ml-2">{prisoner.chinese}</span>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded whitespace-nowrap flex-shrink-0 ${
                  prisoner.statusColor === 'red' ? 'bg-red-600' : 'bg-[#1c2a35]'
                }`}>
                  {prisoner.status}
                </span>
              </div>
              {/* The counter needs JavaScript. Until it runs, say when it started. */}
              {timer ? (
                <div className="mt-2 font-mono text-lg" role="timer" aria-label={`${prisoner.name} detained ${timer.years} years, ${timer.days} days`}>
                  <span className="text-red-400">{timer.years}</span>
                  <span className="text-slate-500 text-sm">y </span>
                  <span className="text-red-400">{timer.days}</span>
                  <span className="text-slate-500 text-sm">d </span>
                  <span className="text-red-400">{timer.hours}</span>
                  <span className="text-slate-500 text-sm">h </span>
                  <span className="text-red-400">{timer.minutes}</span>
                  <span className="text-slate-500 text-sm">m </span>
                  <span className="text-red-400">{timer.seconds}</span>
                  <span className="text-slate-500 text-sm">s</span>
                </div>
              ) : (
                <p className="mt-2 text-sm text-slate-300">
                  Detained since {formatDetentionDate(prisoner.detentionDate)}
                </p>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  // Full version
  return (
    <div className="space-y-8">
      <div className="bg-[#0a0e14] border border-[#1c2a35] border-l-2 border-l-red-500 p-6">
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2"><Clock className="w-6 h-6" /> Time in Detention</h2>
        <p className="text-slate-300">
          Live counters showing how long political prisoners have been detained. Every second counts.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {urgentCases.map(prisoner => {
          const timer = timers[prisoner.id];
          if (!timer) return null;

          return (
            <div key={prisoner.id} className="bg-[#111820] border border-[#1c2a35] p-6 hover:border-red-500/50 transition-colors">
              {/* Header */}
              <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
                <div className="min-w-0">
                  <h3 className="text-xl font-bold text-white">{prisoner.name}</h3>
                  <p className="text-red-400">{prisoner.chinese}</p>
                </div>
                <span className={`flex-shrink-0 px-3 py-1 rounded text-xs font-bold whitespace-nowrap ${
                  prisoner.statusColor === 'red' ? 'bg-red-600 text-white' : 'bg-[#1c2a35] text-white'
                }`}>
                  {prisoner.status}
                </span>
              </div>

              {/* Timer */}
              <div className="bg-[#0a0e14] p-4 mb-4" role="timer" aria-label={`${prisoner.name} detained ${timer.years} years, ${timer.days} days, ${timer.hours} hours`}>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 text-center">
                  <div>
                    <div className="text-2xl sm:text-3xl font-mono font-bold text-red-400">{timer.years}</div>
                    <div className="text-xs text-slate-400">YEARS</div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-mono font-bold text-red-400">{timer.days}</div>
                    <div className="text-xs text-slate-400">DAYS</div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-mono font-bold text-red-400">{timer.hours}</div>
                    <div className="text-xs text-slate-400">HOURS</div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-mono font-bold text-red-400">{timer.minutes}</div>
                    <div className="text-xs text-slate-400">MINS</div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-mono font-bold text-red-400">{timer.seconds}</div>
                    <div className="text-xs text-slate-400">SECS</div>
                  </div>
                </div>
                <div className="text-center mt-2 text-sm text-slate-400">
                  Total: <span className="text-white font-semibold">{timer.totalDays.toLocaleString()}</span> days
                </div>
              </div>

              {/* Details */}
              <div className="space-y-2 text-sm">
                <p className="text-slate-300">{prisoner.description}</p>
                <div className="flex items-center gap-2 text-slate-400">
                  <MapPin className="w-4 h-4" />
                  <span>{prisoner.location}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <Calendar className="w-4 h-4" />
                  <span>Detained since: {formatDetentionDate(prisoner.detentionDate)}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <Cake className="w-4 h-4" />
                  <span>Age: {calculateAge(prisoner.birthDate, undefined, now)}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-4 flex items-center gap-3">
                <a
                  href={prisoner.actionUrl}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded text-sm font-medium transition-colors"
                >
                  Take Action
                </a>
                <button
                  onClick={async () => {
                    const text = `${prisoner.name} (${prisoner.chinese}) has been detained for ${timer.years} years, ${timer.days} days. Learn more about political prisoners detained by the CCP.`;
                    try {
                      await navigator.clipboard.writeText(text);
                    } catch (err) {
                      logger.warn('clipboard', 'Failed to copy:', err);
                    }
                  }}
                  className="bg-[#111820] hover:bg-[#1c2a35] text-white px-4 py-2 rounded text-sm transition-colors"
                >
                  Copy to Share
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default UrgentCaseTimer;
