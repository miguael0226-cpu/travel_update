
import React, { useState, useEffect, useCallback } from 'react';
import { Search, Calendar, Compass, DollarSign, ArrowRight, Share2, Download, Sparkles, Map as MapIcon, ChevronDown, List, X, ExternalLink } from 'lucide-react';
import { ViewMode, Itinerary, DayPlan, HiddenGem } from './types';
import { INITIAL_TOKYO_ITINERARY, INTEREST_TAGS } from './constants';
import MapComponent from './components/MapComponent';
import TimelineItem from './components/TimelineItem';
import { generateItinerary } from './services/geminiService';

const App: React.FC = () => {
  const [view, setView] = useState<ViewMode>(ViewMode.LANDING);
  const [itinerary, setItinerary] = useState<Itinerary>(INITIAL_TOKYO_ITINERARY);
  const [isLoading, setIsLoading] = useState(false);
  const [highlightedActivityId, setHighlightedActivityId] = useState<string | null>(null);
  const [expandedDays, setExpandedDays] = useState<number[]>([1]);
  const [showHiddenGems, setShowHiddenGems] = useState(false);

  // Form states
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState(3);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [budget, setBudget] = useState("Moderate");

  const toggleInterest = (interest: string) => {
    setSelectedInterests(prev => 
      prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]
    );
  };

  const toggleDay = (day: number) => {
    setExpandedDays(prev => 
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const result = await generateItinerary({
        destination,
        days,
        interests: selectedInterests,
        budget
      });
      setItinerary(result);
      setView(ViewMode.DASHBOARD);
      setExpandedDays([1]);
    } catch (error) {
      alert("Failed to generate itinerary. Using example data instead.");
      setItinerary(INITIAL_TOKYO_ITINERARY);
      setView(ViewMode.DASHBOARD);
    } finally {
      setIsLoading(false);
    }
  };

  const hiddenGems: HiddenGem[] = [
    { name: "Shimokitazawa", description: "Vintage shops and cozy cafes in a bohemian neighborhood.", rating: 4.8, category: "Lifestyle" },
    { name: "Gotokuji Temple", description: "The famous 'Cat Temple' filled with thousands of Maneki-neko.", rating: 4.7, category: "Culture" },
    { name: "Todoroki Valley", description: "A literal jungle in the middle of Tokyo. Great for a cool escape.", rating: 4.5, category: "Nature" },
  ];

  if (view === ViewMode.LANDING) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center">
        {/* Nav */}
        <nav className="w-full max-w-7xl px-6 py-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-xl text-white">
              <Compass className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-800">WanderGenius</span>
          </div>
          <button 
            onClick={() => setView(ViewMode.DASHBOARD)}
            className="text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors"
          >
            Explore Example
          </button>
        </nav>

        {/* Hero Section */}
        <main className="w-full max-w-4xl px-6 pt-12 pb-24 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 tracking-tight mb-6">
            Your Next Adventure, <br />
            <span className="text-indigo-600">AI-Perfected.</span>
          </h1>
          <p className="text-lg text-slate-500 mb-12 max-w-2xl mx-auto">
            Design your dream journey in seconds. Personalized itineraries with real-time mapping, 
            local secrets, and seamless logistics.
          </p>

          <form onSubmit={handleGenerate} className="bg-white p-6 md:p-8 rounded-3xl shadow-2xl border border-slate-100 text-left max-w-3xl mx-auto space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Destination */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                  <Search className="w-4 h-4" /> Destination
                </label>
                <input 
                  type="text" 
                  placeholder="Where to? (e.g. Tokyo, Paris...)"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                  value={destination}
                  onChange={e => setDestination(e.target.value)}
                  required
                />
              </div>

              {/* Days */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                  <Calendar className="w-4 h-4" /> How many days?
                </label>
                <div className="flex items-center gap-4">
                  <input 
                    type="range" 
                    min="1" 
                    max="14" 
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                    value={days}
                    onChange={e => setDays(parseInt(e.target.value))}
                  />
                  <span className="text-lg font-bold text-indigo-600 min-w-[3rem]">{days} Days</span>
                </div>
              </div>
            </div>

            {/* Interests */}
            <div className="space-y-3">
              <label className="text-sm font-bold text-slate-700">What are you into?</label>
              <div className="flex flex-wrap gap-2">
                {INTEREST_TAGS.map(tag => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleInterest(tag)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      selectedInterests.includes(tag) 
                        ? 'bg-indigo-600 text-white shadow-md' 
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Budget */}
            <div className="space-y-3">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <DollarSign className="w-4 h-4" /> Budget Preference
              </label>
              <div className="flex gap-2">
                {["Budget", "Moderate", "Luxury"].map(lvl => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setBudget(lvl)}
                    className={`flex-1 py-3 rounded-xl text-sm font-bold border transition-all ${
                      budget === lvl 
                        ? 'bg-indigo-50 border-indigo-600 text-indigo-700' 
                        : 'bg-white border-slate-200 text-slate-500 hover:border-indigo-300'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <button 
              type="submit"
              disabled={isLoading || !destination}
              className={`w-full py-4 rounded-2xl flex items-center justify-center gap-2 text-white font-bold text-lg shadow-xl transition-all ${
                isLoading || !destination ? 'bg-slate-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 hover:-translate-y-1 active:scale-95'
              }`}
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Generating Your Journey...
                </>
              ) : (
                <>
                  Generate My Journey <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-slate-50">
      {/* Dashboard Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center z-50">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView(ViewMode.LANDING)}>
            <div className="bg-indigo-600 p-1.5 rounded-lg text-white">
              <Compass className="w-5 h-5" />
            </div>
            <span className="text-lg font-bold text-slate-800">WanderGenius</span>
          </div>
          
          <div className="hidden md:flex items-center gap-4 text-sm font-medium text-slate-400">
             <div className="flex items-center gap-1.5 px-3 py-1 bg-indigo-50 rounded-full text-indigo-600">
               <MapIcon className="w-3.5 h-3.5" />
               {itinerary.destination}
             </div>
             <div className="px-3 py-1 bg-slate-100 rounded-full">{itinerary.days.length} Days</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="p-2.5 rounded-xl hover:bg-slate-100 text-slate-500 transition-all border border-transparent hover:border-slate-200">
            <Share2 className="w-5 h-5" />
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 text-white rounded-xl font-bold text-sm hover:bg-slate-900 transition-all shadow-lg active:scale-95">
            <Download className="w-4 h-4" /> Save as PDF
          </button>
        </div>
      </header>

      {/* Main Content Layout */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden relative">
        
        {/* Left Side: Timeline */}
        <div className="w-full md:w-[450px] lg:w-[500px] border-r border-slate-200 bg-white flex flex-col h-full shadow-lg z-40">
          <div className="p-6 border-b border-slate-100 bg-white sticky top-0 z-10">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xl font-bold text-slate-800">Your Itinerary</h2>
              <button 
                onClick={() => setShowHiddenGems(true)}
                className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-full hover:bg-indigo-100 transition-all"
              >
                <Sparkles className="w-3.5 h-3.5" /> Hidden Gems
              </button>
            </div>
            <p className="text-xs text-slate-400 font-medium">Click on activities to locate on map</p>
          </div>

          <div className="flex-1 overflow-y-auto p-6 no-scrollbar pb-24">
            {itinerary.days.map((dayPlan) => (
              <div key={dayPlan.day} className="mb-8">
                <button 
                  onClick={() => toggleDay(dayPlan.day)}
                  className="w-full flex items-center justify-between mb-6 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-indigo-600 w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold shadow-indigo-200 shadow-lg">
                      {dayPlan.day}
                    </div>
                    <div className="text-left">
                      <h3 className="font-bold text-slate-800">Day {dayPlan.day}</h3>
                      <p className="text-xs text-slate-400">{dayPlan.date}</p>
                    </div>
                  </div>
                  <div className={`text-slate-300 group-hover:text-indigo-600 transition-all ${expandedDays.includes(dayPlan.day) ? 'rotate-180' : ''}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                {expandedDays.includes(dayPlan.day) && (
                  <div className="animate-in fade-in slide-in-from-top-4 duration-300">
                    {dayPlan.activities.map((activity) => (
                      <TimelineItem
                        key={activity.id}
                        activity={activity}
                        isHighlighted={highlightedActivityId === activity.id}
                        onHover={setHighlightedActivityId}
                        onClick={setHighlightedActivityId}
                      />
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Map */}
        <div className="flex-1 relative h-[300px] md:h-full">
          <MapComponent 
            itinerary={itinerary}
            highlightedActivityId={highlightedActivityId}
            onMarkerClick={setHighlightedActivityId}
          />
          
          {/* Quick Stats Overlay */}
          <div className="absolute top-6 left-6 right-6 flex flex-wrap gap-4 z-40 pointer-events-none">
            <div className="bg-white/90 backdrop-blur-md px-4 py-3 rounded-2xl shadow-xl border border-white/50 pointer-events-auto">
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-1">Total Distance</p>
              <p className="text-sm font-bold text-slate-800">~12.4 km</p>
            </div>
            <div className="bg-white/90 backdrop-blur-md px-4 py-3 rounded-2xl shadow-xl border border-white/50 pointer-events-auto">
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-1">Estimated Cost</p>
              <p className="text-sm font-bold text-slate-800">$420 / pp</p>
            </div>
          </div>
        </div>
      </div>

      {/* Hidden Gems Modal */}
      {showHiddenGems && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowHiddenGems(false)} />
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl relative z-10 overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-indigo-600 text-white">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                <h3 className="font-bold text-lg">Local Hidden Gems</h3>
              </div>
              <button onClick={() => setShowHiddenGems(false)} className="p-1 hover:bg-white/20 rounded-lg">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              {hiddenGems.map(gem => (
                <div key={gem.name} className="group p-4 rounded-2xl border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/50 transition-all cursor-pointer">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-slate-800 group-hover:text-indigo-600">{gem.name}</h4>
                    <span className="text-xs bg-white px-2 py-0.5 rounded-full border border-slate-200 text-slate-500 font-bold">⭐ {gem.rating}</span>
                  </div>
                  <p className="text-sm text-slate-500 mb-3">{gem.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{gem.category}</span>
                    <button className="text-indigo-600 text-xs font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                      Learn More <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-6 bg-slate-50 border-t border-slate-100 text-center">
              <p className="text-xs text-slate-400 mb-4">Want more recommendations like these?</p>
              <button className="w-full py-3 rounded-xl bg-slate-800 text-white font-bold text-sm shadow-md hover:bg-slate-900 transition-all">
                Refine AI Preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
