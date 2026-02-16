
import React from 'react';
import { Activity } from '../types';
// Fixed: 'Walk' is not an exported member of lucide-react. Using 'Footprints' instead.
import { MapPin, Info, Car, Footprints, Train, ChevronDown, ChevronUp } from 'lucide-react';

interface TimelineItemProps {
  activity: Activity;
  isHighlighted: boolean;
  onHover: (id: string | null) => void;
  onClick: (id: string) => void;
}

const TimelineItem: React.FC<TimelineItemProps> = ({ activity, isHighlighted, onHover, onClick }) => {
  const getTransportIcon = (type: string) => {
    const t = type.toLowerCase();
    // Fixed: Replaced Walk with Footprints
    if (t.includes('walk')) return <Footprints className="w-4 h-4" />;
    if (t.includes('metro') || t.includes('train')) return <Train className="w-4 h-4" />;
    return <Car className="w-4 h-4" />;
  };

  return (
    <div 
      className={`relative pl-8 pb-8 transition-all duration-300 group cursor-pointer`}
      onMouseEnter={() => onHover(activity.id)}
      onMouseLeave={() => onHover(null)}
      onClick={() => onClick(activity.id)}
    >
      {/* Timeline line */}
      <div className="absolute left-3 top-0 bottom-0 w-px bg-slate-200 group-last:bg-transparent" />
      
      {/* Connector dot */}
      <div className={`absolute left-0 top-1 w-6 h-6 rounded-full border-2 bg-white flex items-center justify-center transition-all duration-300 ${isHighlighted ? 'border-indigo-600 scale-110' : 'border-slate-300'}`}>
        <div className={`w-2 h-2 rounded-full ${isHighlighted ? 'bg-indigo-600' : 'bg-slate-300'}`} />
      </div>

      <div className={`p-4 rounded-xl border transition-all duration-300 ${isHighlighted ? 'bg-indigo-50 border-indigo-200 shadow-md transform -translate-y-1' : 'bg-white border-slate-100 hover:border-indigo-100 shadow-sm'}`}>
        <div className="flex justify-between items-start mb-2">
          <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider">{activity.time}</span>
          <MapPin className={`w-4 h-4 ${isHighlighted ? 'text-indigo-600' : 'text-slate-400'}`} />
        </div>
        
        <h4 className="font-bold text-slate-800 mb-1">{activity.location}</h4>
        <p className="text-sm text-slate-600 line-clamp-2 mb-3">{activity.description}</p>

        {activity.tips && (
          <div className="flex items-start gap-2 bg-amber-50 p-2 rounded-lg border border-amber-100 mb-3">
            <Info className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
            <p className="text-xs text-amber-800">{activity.tips}</p>
          </div>
        )}

        {activity.transportToNext && (
          <div className="mt-4 p-3 bg-slate-50 rounded-lg flex items-center gap-3 border border-slate-100">
            <div className="bg-white p-1.5 rounded-full shadow-sm text-indigo-500">
              {getTransportIcon(activity.transportToNext.type)}
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{activity.transportToNext.type}</p>
              <p className="text-xs font-medium text-slate-700">{activity.transportToNext.duration} • {activity.transportToNext.details}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TimelineItem;
