import React from 'react';
import { 
  Layers, 
  Clock, 
  BarChart, 
  Cpu, 
  BrainCircuit, 
  ListOrdered, 
  Rocket 
} from 'lucide-react';

// Technical Definitions for the Interactive Architecture view
const techDefinitions: Record<string, string> = {
  "LLM": "Large Language Model: A deep learning algorithm that can recognize, summarize, translate, predict, and generate content.",
  "Gemini 1.5 Flash": "Google's lightweight, fast, and cost-efficient multimodal AI model.",
  "Gemini Pro": "Google's mid-sized multimodal model optimized for scaling across a wide range of tasks.",
  "REST API": "Representational State Transfer: A standard architectural style for communication between computer systems on the web.",
  "API": "Application Programming Interface: A set of rules allowing different software applications to communicate.",
  "Google Cloud": "A suite of cloud computing services offered by Google.",
  "Vertex AI": "Google Cloud's fully managed machine learning platform for building, deploying, and scaling models.",
  "RAG": "Retrieval-Augmented Generation: A technique optimizing LLM output by referencing an authoritative knowledge base.",
  "Embeddings": "Numerical representations of text, images, or audio that capture semantic meaning.",
  "Vector Database": "A specialized database designed to store and query high-dimensional vector embeddings.",
  "Pinecone": "A managed vector database infrastructure for building high-performance vector search applications.",
  "Agentic Workflow": "A system where AI agents autonomously plan, execute tools, and iterate to achieve goals.",
  "ReAct": "Reasoning + Acting: A prompting strategy enabling LLMs to generate reasoning traces and task-specific actions.",
  "Function Calling": "A capability allowing LLMs to interact with external code, databases, and APIs.",
  "Cosine similarity": "A mathematical metric used to measure how similar two vectors (and their underlying data) are."
};

const InteractiveArchitecture = ({ text }: { text: string }) => {
  const sortedKeys = Object.keys(techDefinitions).sort((a, b) => b.length - a.length);
  let parts: (string | React.ReactNode)[] = [text];
  sortedKeys.forEach(key => {
    const newParts: (string | React.ReactNode)[] = [];
    parts.forEach(part => {
      if (typeof part === 'string') {
        const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(`(${escapedKey})`, 'g');
        const split = part.split(regex);
        for (let i = 0; i < split.length; i++) {
           if (split[i] === key) {
             newParts.push(
               <span key={`${key}-${newParts.length}`} className="relative group inline-block cursor-help font-bold text-[#00A0E3] border-b-2 border-dotted border-[#00A0E3]/40 hover:border-[#00A0E3] transition-colors mx-0.5">
                  {split[i]}
                  <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-72 p-4 bg-slate-800 text-white text-xs font-normal rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 shadow-2xl z-50 pointer-events-none text-center leading-relaxed transform group-hover:-translate-y-1">
                     <span className="block font-bold mb-1 text-[#00A0E3] text-sm">{key}</span>
                     {techDefinitions[key]}
                     <span className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-slate-800"></span>
                  </span>
               </span>
             );
           } else if (split[i]) {
             newParts.push(split[i]);
           }
        }
      } else {
        newParts.push(part);
      }
    });
    parts = newParts;
  });
  return <p className="text-slate-600 leading-relaxed text-sm md:text-base">{parts}</p>;
};

interface Project {
  id: number;
  title: string;
  type: string;
  difficulty: string;
  estimatedTime: string;
  techStack: string[];
  desc: string;
  color: string;
  lightColor: string;
  architecture: string;
  steps: string[];
}

interface ProjectsProps {
  projects: Project[];
  selectedProject: Project | null;
  setSelectedProject: (project: Project) => void;
}

const Projects: React.FC<ProjectsProps> = ({ projects, selectedProject, setSelectedProject }) => {
  
  const handleLaunchEnvironment = () => {
    window.open('https://colab.research.google.com/', '_blank');
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 h-full">
      <div className="h-full flex flex-col">
        <div className="flex justify-between items-end mb-8 flex-shrink-0">
          <div>
            <h2 className="text-3xl font-black text-slate-800 tracking-tight">Capstone Projects</h2>
            <p className="text-slate-500 font-medium">Build real-world AI applications</p>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto pr-2 space-y-6 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Project List */}
              <div className="lg:col-span-4 space-y-4">
                {projects.map((project) => (
                    <button 
                      key={project.id}
                      onClick={() => setSelectedProject(project)}
                      className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 relative overflow-hidden group
                        ${selectedProject?.id === project.id 
                          ? 'bg-slate-800 text-white border-slate-800 shadow-xl scale-[1.02]' 
                          : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300 hover:shadow-md'}`}
                    >
                      <div className={`absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity`}>
                          <Layers size={60} />
                      </div>
                      <div className="relative z-10">
                          <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md mb-2 inline-block
                            ${selectedProject?.id === project.id ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}`}>
                            {project.type}
                          </span>
                          <h3 className="font-bold text-lg mb-1">{project.title}</h3>
                          <div className="flex items-center gap-3 text-xs font-medium opacity-80">
                            <span className="flex items-center gap-1"><Clock size={12} /> {project.estimatedTime}</span>
                            <span className="flex items-center gap-1"><BarChart size={12} /> {project.difficulty}</span>
                          </div>
                      </div>
                    </button>
                ))}
              </div>

              {/* Project Detail View */}
              <div className="lg:col-span-8">
                {selectedProject ? (
                    <div className="bg-white rounded-[2rem] border border-slate-200 shadow-xl overflow-hidden animate-in fade-in slide-in-from-right-4 duration-500">
                      <div className={`h-32 bg-gradient-to-r ${selectedProject.color} relative p-8`}>
                          <div className="absolute right-8 top-8 text-white/20">
                            <Layers size={80} />
                          </div>
                          <div className="relative z-10 text-white">
                            <h2 className="text-3xl font-black">{selectedProject.title}</h2>
                            <p className="font-medium opacity-90">{selectedProject.desc}</p>
                          </div>
                      </div>
                      
                      <div className="p-8 space-y-8">
                          {/* Tech Stack */}
                          <div>
                            <h4 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                                <Cpu size={18} className="text-blue-500" /> Tech Stack
                            </h4>
                            <div className="flex flex-wrap gap-2">
                                {selectedProject.techStack.map((tech, i) => (
                                  <span key={i} className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-100 text-slate-600 text-xs font-bold font-mono">
                                      {tech}
                                  </span>
                                ))}
                            </div>
                          </div>

                          {/* Architecture */}
                          <div>
                            <h4 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                                <BrainCircuit size={18} className="text-purple-500" /> Architecture
                            </h4>
                            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                                <InteractiveArchitecture text={selectedProject.architecture} />
                            </div>
                          </div>

                          {/* Implementation Steps */}
                          <div>
                            <h4 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                                <ListOrdered size={18} className="text-green-500" /> Implementation Roadmap
                            </h4>
                            <div className="space-y-3">
                                {selectedProject.steps.map((step, i) => (
                                  <div key={i} className="flex gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                                      <div className="w-6 h-6 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                                        {i + 1}
                                      </div>
                                      <p className="text-sm text-slate-600 leading-relaxed font-medium">{step}</p>
                                  </div>
                                ))}
                            </div>
                          </div>
                          
                          <div className="pt-4 border-t border-slate-100 flex justify-end">
                            <button 
                              onClick={handleLaunchEnvironment}
                              className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold text-sm hover:scale-105 transition-transform flex items-center gap-2 shadow-lg"
                            >
                                <Rocket size={16} /> Launch Environment
                            </button>
                          </div>
                      </div>
                    </div>
                ) : (
                    <div className="h-full flex items-center justify-center bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-200 p-8 text-center text-slate-400">
                      <div>
                          <Layers size={48} className="mx-auto mb-4 opacity-50" />
                          <p className="font-bold">Select a project to view details</p>
                      </div>
                    </div>
                )}
              </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;