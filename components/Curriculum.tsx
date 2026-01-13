import React from 'react';
import { 
  Check, 
  Clock, 
  ListOrdered, 
  PlayCircle, 
  FileText, 
  Layers, 
  FileQuestion, 
  Play 
} from 'lucide-react';

interface Topic {
  title: string;
  type: string;
  duration: string;
  completed: boolean;
  videoId?: string;
}

interface Week {
  id: number;
  title: string;
  duration: string;
  icon: React.ReactNode;
  progress: number;
  topics: Topic[];
  status: string;
}

interface CurriculumProps {
  weeks: Week[];
  setActiveVideo: (videoId: string) => void;
}

const Curriculum: React.FC<CurriculumProps> = ({ weeks, setActiveVideo }) => {
  return (
    <div className="pb-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-black text-slate-800 tracking-tight">Curriculum</h2>
            <p className="text-slate-500 font-medium">Your roadmap to AI mastery</p>
          </div>
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-500">
              {weeks.filter(w => w.status === 'Completed').length}/{weeks.length} Modules
            </span>
          </div>
        </div>
        
        <div className="space-y-6">
          {weeks.map((week, index) => (
            <div key={week.id} className={`group bg-white rounded-3xl border transition-all duration-300 relative overflow-hidden ${week.status === 'Locked' ? 'border-slate-100 opacity-80 grayscale-[0.5]' : 'border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-200'}`}>
                {/* Week Header */}
                <div className="p-6 md:p-8 flex flex-col md:flex-row gap-6">
                  {/* Icon/Progress */}
                  <div className="relative">
                      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-lg ${week.status === 'Locked' ? 'bg-slate-200' : 'bg-gradient-to-br from-[#00A0E3] to-[#0060A9]'}`}>
                        {week.icon}
                      </div>
                      {week.status === 'Completed' && (
                        <div className="absolute -bottom-2 -right-2 bg-green-500 text-white p-1 rounded-full border-4 border-white">
                          <Check size={12} strokeWidth={4} />
                        </div>
                      )}
                  </div>
                  
                  <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                            <span className="text-xs font-bold text-[#00A0E3] uppercase tracking-wider mb-1 block">Module {index + 1}</span>
                            <h3 className="text-xl md:text-2xl font-bold text-slate-800">{week.title}</h3>
                        </div>
                        <span className={`px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wide border ${week.status === 'Locked' ? 'bg-slate-100 text-slate-400 border-slate-200' : week.status === 'Completed' ? 'bg-green-50 text-green-600 border-green-200' : 'bg-blue-50 text-[#0060A9] border-blue-100'}`}>
                            {week.status}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-4 text-sm text-slate-500 font-medium mb-6">
                        <span className="flex items-center gap-1.5"><Clock size={16} /> {week.duration}</span>
                        <span className="flex items-center gap-1.5"><ListOrdered size={16} /> {week.topics.length} Lessons</span>
                      </div>

                      {/* Topics List */}
                      <div className="space-y-3">
                        {week.topics.map((topic, i) => {
                            const isVideo = topic.type === 'video' && topic.videoId;
                            
                            return (
                            <div 
                                key={i} 
                                onClick={() => isVideo && setActiveVideo(topic.videoId!)}
                                className={`flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-all duration-200 border border-transparent hover:border-slate-100 group/topic select-none ${isVideo ? 'cursor-pointer active:scale-[0.99] active:bg-slate-100' : 'cursor-default'}`}
                            >
                              <div className="flex items-center gap-4">
                                  <div className={`p-2.5 rounded-xl transition-all duration-300 ${
                                      topic.completed ? 'bg-green-100 text-green-600' : 
                                      isVideo ? 'bg-blue-50 text-[#00A0E3] group-hover/topic:bg-[#00A0E3] group-hover/topic:text-white shadow-sm' :
                                      'bg-slate-100 text-slate-400'
                                  }`}>
                                    {topic.type === 'video' ? <PlayCircle size={20} /> : topic.type === 'reading' ? <FileText size={20} /> : topic.type === 'project' ? <Layers size={20} /> : <FileQuestion size={20} />}
                                  </div>
                                  <div>
                                    <p className={`text-sm font-bold transition-colors ${
                                        topic.completed ? 'text-slate-400 line-through decoration-slate-300' : 
                                        isVideo ? 'text-slate-700 group-hover/topic:text-[#00A0E3]' : 'text-slate-700'
                                    }`}>
                                        {topic.title}
                                    </p>
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide flex items-center gap-1 mt-0.5">
                                        {topic.type} • {topic.duration}
                                    </span>
                                  </div>
                              </div>
                              {isVideo && (
                                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-slate-300 bg-slate-50 group-hover/topic:text-[#00A0E3] group-hover/topic:bg-white group-hover/topic:shadow-md transition-all">
                                    <Play size={14} fill="currentColor" className="ml-0.5" />
                                  </div>
                              )}
                            </div>
                        )})}
                      </div>
                  </div>
                </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Curriculum;