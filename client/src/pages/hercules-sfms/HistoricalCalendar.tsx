import React, { useState } from 'react';
import { Calendar } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { ChartNoAxesCombined } from 'lucide-react';
import { WaterSystemLayout } from '@/components/hercules-sfms/WaterSystemLayout';
import { useQuery } from '@tanstack/react-query';
import { Skeleton } from '@/components/ui/skeleton';

interface BatchData {
  date: number;
  dayName: string;
  tonnage: number;
  products: number;
  batches: number;
}

export default function HistoricalCalendar() {
  const [startDate, setStartDate] = useState('2025-01-01');
  const [endDate, setEndDate] = useState('2025-01-31');
  const [darkMode, setDarkMode] = useState(true);

  // Fetch calendar data from API
  const { data: response, isLoading } = useQuery({
    queryKey: ['calendar-data', startDate, endDate],
    queryFn: async () => {
      const res = await fetch(`/api/plc/calendar-data?startDate=${startDate}&endDate=${endDate}`);
      if (!res.ok) throw new Error('Failed to fetch calendar data');
      return res.json();
    }
  });

  const calendarData: BatchData[] = response?.data || [
    { date: 1, dayName: 'Tuesday', tonnage: 447, products: 18, batches: 166 },
    { date: 2, dayName: 'Wednesday', tonnage: 311, products: 10, batches: 118 },
    { date: 3, dayName: 'Thursday', tonnage: 333, products: 18, batches: 129 },
    { date: 4, dayName: 'Friday', tonnage: 308, products: 14, batches: 112 },
    { date: 5, dayName: 'Saturday', tonnage: 353, products: 15, batches: 129 },
    { date: 6, dayName: 'Sunday', tonnage: 291, products: 4, batches: 99 },
    { date: 7, dayName: 'Monday', tonnage: 343, products: 13, batches: 125 },
    { date: 8, dayName: 'Tuesday', tonnage: 366, products: 16, batches: 136 },
    { date: 9, dayName: 'Wednesday', tonnage: 349, products: 17, batches: 133 },
    { date: 10, dayName: 'Thursday', tonnage: 330, products: 17, batches: 128 },
    { date: 11, dayName: 'Friday', tonnage: 316, products: 13, batches: 118 },
    { date: 12, dayName: 'Saturday', tonnage: 372, products: 12, batches: 140 },
    { date: 13, dayName: 'Sunday', tonnage: 259, products: 5, batches: 87 },
    { date: 14, dayName: 'Monday', tonnage: 279, products: 14, batches: 104 },
    { date: 15, dayName: 'Tuesday', tonnage: 233, products: 15, batches: 91 },
    { date: 16, dayName: 'Wednesday', tonnage: 328, products: 10, batches: 117 },
    { date: 17, dayName: 'Thursday', tonnage: 347, products: 10, batches: 133 },
    { date: 18, dayName: 'Friday', tonnage: 224, products: 11, batches: 85 },
    { date: 19, dayName: 'Saturday', tonnage: 329, products: 16, batches: 124 },
    { date: 20, dayName: 'Sunday', tonnage: 201, products: 3, batches: 68 },
    { date: 21, dayName: 'Monday', tonnage: 364, products: 10, batches: 133 },
    { date: 22, dayName: 'Tuesday', tonnage: 358, products: 13, batches: 131 },
    { date: 23, dayName: 'Wednesday', tonnage: 316, products: 15, batches: 116 },
    { date: 24, dayName: 'Thursday', tonnage: 213, products: 7, batches: 75 },
    { date: 25, dayName: 'Friday', tonnage: 18, products: 1, batches: 6 },
    { date: 26, dayName: 'Saturday', tonnage: 335, products: 13, batches: 124 },
    { date: 27, dayName: 'Sunday', tonnage: 111, products: 3, batches: 38 },
    { date: 28, dayName: 'Monday', tonnage: 223, products: 11, batches: 81 },
  ];

  const CalendarDay: React.FC<{ data: BatchData, month: string }> = ({ data, month }) => (
    <Card className="min-h-[140px] p-4 bg-black/40 border-purple-500/20 hover:border-purple-500/40 transition-colors cursor-pointer backdrop-blur-sm">
      <div className="space-y-2">
        <div className="text-center">
          <div className="text-sm text-gray-400">{data.dayName}</div>
          <div className="text-lg font-bold text-purple-300">{data.date} {month}</div>
        </div>
        
        <div className="space-y-1">
          <div className="flex items-center justify-center gap-1">
            <ChartNoAxesCombined className="w-4 h-4 text-green-400" />
            <span className="text-2xl font-bold text-green-400">{data.tonnage} ton</span>
          </div>
          
          <div className="flex items-center justify-center gap-1 text-sm">
            <span className="text-blue-400">📦</span>
            <span className="text-blue-400">{data.products} products</span>
          </div>
          
          <div className="text-center text-sm font-semibold text-red-400">
            {data.batches} batches
          </div>
        </div>
      </div>
    </Card>
  );

  return (
    <WaterSystemLayout 
      title="Batch Calendar"
      subtitle="Daily Production Calendar View"
    >
      <div className="container mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Calendar className="w-8 h-8 text-purple-400" />
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Batch Calendar
          </h1>
        </div>
      </div>

      {/* Controls */}
      <Card className="p-6 bg-black/40 border-purple-500/20 backdrop-blur-sm">
        <div className="flex items-end gap-6">
          <div className="flex-1 max-w-xs">
            <Label htmlFor="start-date" className="text-purple-300 mb-2 block">
              Start Date
            </Label>
            <Input
              id="start-date"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="bg-black/60 border-purple-500/30 text-purple-100 focus:border-purple-400"
            />
          </div>
          
          <div className="flex-1 max-w-xs">
            <Label htmlFor="end-date" className="text-purple-300 mb-2 block">
              End Date
            </Label>
            <Input
              id="end-date"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="bg-black/60 border-purple-500/30 text-purple-100 focus:border-purple-400"
            />
          </div>
          
          <div className="flex items-center gap-2">
            <Switch
              id="dark-mode"
              checked={darkMode}
              onCheckedChange={setDarkMode}
              className="data-[state=checked]:bg-purple-500"
            />
            <Label htmlFor="dark-mode" className="text-purple-300 cursor-pointer">
              Dark Mode
            </Label>
          </div>
        </div>
      </Card>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-3">
        {isLoading ? (
          // Loading skeletons
          Array.from({ length: 28 }).map((_, i) => (
            <Card key={i} className="min-h-[140px] p-4 bg-black/40 border-purple-500/20">
              <Skeleton className="h-6 w-20 mx-auto mb-2" />
              <Skeleton className="h-8 w-24 mx-auto mb-2" />
              <Skeleton className="h-4 w-16 mx-auto mb-1" />
              <Skeleton className="h-4 w-20 mx-auto" />
            </Card>
          ))
        ) : (
          calendarData.map((day) => (
            <CalendarDay key={`${day.date}-${day.dayName}`} data={day} month="Jan" />
          ))
        )}
      </div>

      {/* Summary Stats */}
      <Card className="p-6 bg-black/40 border-purple-500/20 backdrop-blur-sm">
        <div className="grid grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-sm text-gray-400 mb-1">Total Production</div>
            <div className="text-3xl font-bold text-green-400">
              {isLoading ? '-' : calendarData.reduce((sum, day) => sum + day.tonnage, 0).toLocaleString()} ton
            </div>
          </div>
          <div className="text-center">
            <div className="text-sm text-gray-400 mb-1">Total Products</div>
            <div className="text-3xl font-bold text-blue-400">
              {isLoading ? '-' : calendarData.reduce((sum, day) => sum + day.products, 0).toLocaleString()}
            </div>
          </div>
          <div className="text-center">
            <div className="text-sm text-gray-400 mb-1">Total Batches</div>
            <div className="text-3xl font-bold text-red-400">
              {isLoading ? '-' : calendarData.reduce((sum, day) => sum + day.batches, 0).toLocaleString()}
            </div>
          </div>
          <div className="text-center">
            <div className="text-sm text-gray-400 mb-1">Daily Average</div>
            <div className="text-3xl font-bold text-purple-400">
              {isLoading ? '-' : Math.round(calendarData.reduce((sum, day) => sum + day.tonnage, 0) / calendarData.length)} ton
            </div>
          </div>
        </div>
      </Card>
      </div>
    </WaterSystemLayout>
  );
}