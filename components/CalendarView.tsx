import React, { useMemo } from 'react';
import { ScheduledAnime, DayInfo } from '../types';

interface CalendarViewProps {
  scheduledAnime: ScheduledAnime[];
  onMonthChange: (direction: 'prev' | 'next') => void;
  currentDate: Date;
  onDeleteScheduledAnime: (id: string) => void; // Added onDeleteScheduledAnime prop
}

const CalendarView: React.FC<CalendarViewProps> = ({ scheduledAnime, onMonthChange, currentDate, onDeleteScheduledAnime }) => {
  const days = useMemo(() => {
    const getDaysInMonth = (year: number, month: number): DayInfo[] => {
      const date = new Date(year, month, 1);
      const days: DayInfo[] = [];
  
      // Add leading empty days for the start of the week (adjust for Monday start)
      const firstDayOfWeek = (date.getDay() + 6) % 7; // 0 for Monday, 6 for Sunday
      for (let i = 0; i < firstDayOfWeek; i++) {
        // Calculate date for previous month's days
        const prevMonthDay = new Date(year, month, -(firstDayOfWeek - i - 1));
        days.push({
          date: prevMonthDay,
          dayOfMonth: prevMonthDay.getDate(),
          isCurrentMonth: false,
          isToday: false,
          scheduledItems: [],
        });
      }
  
      // Add days of the current month
      while (date.getMonth() === month) {
        const dayDate = new Date(date);
        const isToday = dayDate.toDateString() === new Date().toDateString();
        const scheduledItemsForDay = scheduledAnime.filter(item => {
          // Normalize dates to check for inclusion in the range
          const itemStartDate = new Date(item.startDate);
          const itemEndDate = new Date(item.endDate);
          itemStartDate.setHours(0, 0, 0, 0);
          itemEndDate.setHours(23, 59, 59, 999);
          dayDate.setHours(0, 0, 0, 0); // Check for start of day
          
          return dayDate >= itemStartDate && dayDate <= itemEndDate;
        });
  
        days.push({
          date: dayDate,
          dayOfMonth: date.getDate(),
          isCurrentMonth: true,
          isToday: isToday,
          scheduledItems: scheduledItemsForDay,
        });
        date.setDate(date.getDate() + 1);
      }
  
      // Add trailing empty days for the end of the week
      const totalCells = 42; // Ensure 6 rows of 7 days for consistent grid
      const remainingDays = totalCells - days.length;
      if (remainingDays > 0) {
        for (let i = 1; i <= remainingDays; i++) {
          const nextMonthDay = new Date(year, month + 1, i);
          days.push({
            date: nextMonthDay,
            dayOfMonth: nextMonthDay.getDate(),
            isCurrentMonth: false,
            isToday: false,
            scheduledItems: [],
          });
        }
      }
      return days;
    };

    return getDaysInMonth(currentDate.getFullYear(), currentDate.getMonth());
  }, [currentDate, scheduledAnime]);

  const monthName = currentDate.toLocaleString('es-ES', { month: 'long', year: 'numeric' });

  return (
    <div className="bg-gray-800 rounded-lg shadow-md p-4 mt-6">
      <div className="flex justify-between items-center mb-4">
        <button
          onClick={() => onMonthChange('prev')}
          className="p-2 rounded-full bg-gray-700 hover:bg-gray-600 transition-colors"
          aria-label="Mes anterior"
        >
          <i className="fas fa-chevron-left text-white"></i>
        </button>
        <h3 className="text-xl font-bold text-indigo-400">
          {monthName.charAt(0).toUpperCase() + monthName.slice(1)}
        </h3>
        <button
          onClick={() => onMonthChange('next')}
          className="p-2 rounded-full bg-gray-700 hover:bg-gray-600 transition-colors"
          aria-label="Mes siguiente"
        >
          <i className="fas fa-chevron-right text-white"></i>
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-sm font-medium">
        {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map(day => (
          <div key={day} className="text-gray-400 py-2">
            {day}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {days.map((day, index) => (
          <div
            key={index}
            className={`
              p-2 rounded-md h-28 flex flex-col justify-start items-center relative overflow-hidden text-clip
              ${day.isCurrentMonth ? 'bg-gray-700 text-gray-100' : 'bg-gray-800 text-gray-500'}
              ${day.isToday ? 'border-2 border-indigo-500 bg-indigo-900/50' : ''}
              ${day.scheduledItems.length > 0 && day.isCurrentMonth ? 'bg-green-700/30' : ''}
              ${day.scheduledItems.length > 0 && !day.isCurrentMonth ? 'bg-green-900/10' : ''}
            `}
          >
            <span className={`text-xs font-bold ${day.isToday ? 'text-indigo-300' : ''}`}>
              {day.dayOfMonth}
            </span>
            {day.scheduledItems.length > 0 && (
              <div className="flex flex-col items-center justify-center text-xs text-green-300 mt-1 space-y-0.5 overflow-hidden w-full">
                {day.scheduledItems.map((item, i) => (
                  <div key={item.id + '-' + i} className="flex items-center w-full px-1 py-0.5 rounded-sm bg-green-600/50 text-white leading-tight max-w-full text-clip overflow-hidden">
                    {item.imageUrl && (
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-4 h-4 rounded-full object-cover mr-1 flex-shrink-0"
                      />
                    )}
                    <span className="truncate">{item.name}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
      
      {scheduledAnime.length > 0 && (
        <div className="mt-6 p-4 bg-gray-700 rounded-md">
          <h4 className="font-semibold text-indigo-300 mb-3 border-b border-gray-600 pb-2">Animes Programados:</h4>
          <ul className="space-y-3">
            {scheduledAnime.map((anime) => (
              <li key={anime.id} className="flex items-center justify-between bg-gray-600 p-2 rounded-md shadow-sm">
                <div className="flex items-center flex-grow">
                  {anime.imageUrl && (
                    <img src={anime.imageUrl} alt={anime.name} className="w-8 h-8 rounded-full object-cover mr-3" />
                  )}
                  <span className="text-gray-200 font-medium truncate">{anime.name}</span>
                  <span className="text-gray-400 text-xs ml-2 flex-shrink-0">
                    ({new Date(anime.startDate).toLocaleDateString()} - {new Date(anime.endDate).toLocaleDateString()})
                  </span>
                </div>
                <button
                  onClick={() => onDeleteScheduledAnime(anime.id)}
                  className="ml-4 p-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors text-sm"
                  aria-label={`Borrar ${anime.name}`}
                >
                  <i className="fas fa-trash"></i>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default CalendarView;