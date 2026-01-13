import React from 'react';
import { 
  Clock, 
  HelpCircle, 
  Target, 
  Lock, 
  ArrowRight 
} from 'lucide-react';

interface Assessment {
  id: number;
  title: string;
  topic: string;
  questions: number;
  duration: string;
  passingScore: string;
  color: string;
  icon: React.ReactNode;
}

interface AssessmentsProps {
  assessments: Assessment[];
  assessmentProgress: Record<number, { status: string; score: string }>;
  averageScore: number;
  startQuiz: (id: number) => void;
}

const Assessments: React.FC<AssessmentsProps> = ({ assessments, assessmentProgress, averageScore, startQuiz }) => {

  const getAssessmentStatus = (id: number) => {
    return assessmentProgress[id] || { status: "Locked", score: null };
  };

  const getEffectiveStatus = (id: number) => {
    const saved = getAssessmentStatus(id);
    if (saved.status === "Completed") return saved;
    if (id === 1) return { status: "Unlocked", score: null };
    const prev = getAssessmentStatus(id - 1);
    if (prev.status === "Completed") return { status: "Unlocked", score: null };
    return { status: "Locked", score: null };
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 h-full overflow-y-auto pb-10">
      <div className="space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-black text-slate-800 tracking-tight">Skill Assessments</h2>
            <p className="text-slate-500 font-medium">Verify your knowledge and earn badges</p>
          </div>
          <div className="bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
            <span className="text-xs font-bold text-slate-500 uppercase">Average Score</span>
            <span className="text-xl font-black text-[#00A0E3]">{averageScore}%</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {assessments.map((assessment) => {
              const { status, score } = getEffectiveStatus(assessment.id);
              const isLocked = status === 'Locked';
              
              return (
                <div key={assessment.id} className={`bg-white rounded-[2rem] border transition-all duration-300 relative overflow-hidden flex flex-col group
                  ${isLocked ? 'border-slate-100 opacity-75' : 'border-slate-200 shadow-lg hover:-translate-y-1 hover:shadow-xl hover:border-blue-200'}`}>
                    
                    {/* Card Header */}
                    <div className={`h-32 bg-gradient-to-br ${assessment.color} p-6 relative overflow-hidden`}>
                      <div className="absolute -right-4 -top-4 text-white/20 transform rotate-12 group-hover:scale-110 transition-transform duration-500">
                          {assessment.icon}
                      </div>
                      <div className="relative z-10 text-white">
                          <span className="text-[10px] font-bold uppercase tracking-wider bg-black/20 px-2 py-1 rounded-lg backdrop-blur-sm">
                            Module {assessment.id}
                          </span>
                          <h3 className="text-xl font-black mt-3 leading-tight">{assessment.title}</h3>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="space-y-4 mb-6">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-slate-500 font-medium flex items-center gap-2"><Clock size={16} /> Duration</span>
                            <span className="font-bold text-slate-700">{assessment.duration}</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-slate-500 font-medium flex items-center gap-2"><HelpCircle size={16} /> Questions</span>
                            <span className="font-bold text-slate-700">{assessment.questions}</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-slate-500 font-medium flex items-center gap-2"><Target size={16} /> Pass Score</span>
                            <span className="font-bold text-slate-700">{assessment.passingScore}</span>
                          </div>
                      </div>

                      <div className="mt-auto">
                          {status === 'Completed' ? (
                            <div className="bg-green-50 rounded-xl p-4 border border-green-100 text-center">
                                <p className="text-xs font-bold text-green-600 uppercase mb-1">Passed</p>
                                <p className="text-3xl font-black text-green-700">{score}</p>
                                <button onClick={() => startQuiz(assessment.id)} className="text-xs font-bold text-green-600 hover:underline mt-2">Retake</button>
                            </div>
                          ) : isLocked ? (
                            <button disabled className="w-full py-3 rounded-xl bg-slate-100 text-slate-400 font-bold text-sm flex items-center justify-center gap-2 cursor-not-allowed">
                                <Lock size={16} /> Locked
                            </button>
                          ) : (
                            <button 
                              onClick={() => startQuiz(assessment.id)}
                              className="w-full py-3 rounded-xl bg-slate-900 text-white font-bold text-sm hover:bg-black hover:scale-105 transition-all shadow-lg flex items-center justify-center gap-2"
                            >
                                Start Assessment <ArrowRight size={16} />
                            </button>
                          )}
                      </div>
                    </div>
                </div>
              );
          })}
        </div>
      </div>
    </div>
  );
};

export default Assessments;