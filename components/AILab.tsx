import React, { useState } from 'react';
import { 
  FileCode, 
  Upload, 
  CheckCircle, 
  AlertCircle, 
  Loader2, 
  Cpu, 
  BrainCircuit,
  BarChart,
  FileText,
  Code,
  ListOrdered
} from 'lucide-react';

interface LabAssignment {
  id: number;
  title: string;
  category: 'Basic ML' | 'Artificial Intelligence' | 'Time Series';
  description: string;
  requirements: string[];
  status: 'Pending' | 'Analyzing' | 'Completed';
  score?: number;
  feedback?: {
    codeQuality: number;
    accuracy: number;
    efficiency: number;
    comments: string;
  };
}

const AILab: React.FC = () => {
  const [selectedLab, setSelectedLab] = useState<LabAssignment | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  
  const [assignments, setAssignments] = useState<LabAssignment[]>([
    {
      id: 1,
      title: "Predicting Housing Prices",
      category: "Basic ML",
      description: "Implement a Linear Regression model to predict housing prices based on square footage and number of bedrooms. You must use Scikit-Learn.",
      requirements: [
        "Load the provided dataset",
        "Perform 80/20 train-test split",
        "Calculate RMSE and R² score",
        "Visualize the regression line"
      ],
      status: "Pending"
    },
    {
      id: 2,
      title: "Handwritten Digit Recognition",
      category: "Artificial Intelligence",
      description: "Build a Convolutional Neural Network (CNN) using TensorFlow/Keras to classify MNIST digits with at least 98% accuracy.",
      requirements: [
        "Use Conv2D and MaxPooling2D layers",
        "Implement Dropout for regularization",
        "Plot training vs validation loss",
        "Save the model as .h5 file"
      ],
      status: "Pending"
    },
    {
      id: 3,
      title: "Stock Price Forecasting",
      category: "Time Series",
      description: "Use an LSTM (Long Short-Term Memory) network to forecast the next day's closing price of a stock using historical data.",
      requirements: [
        "Preprocess data using MinMaxScaler",
        "Create sequences for time series input",
        "Build an LSTM model with Keras",
        "Visualize predicted vs actual prices"
      ],
      status: "Pending"
    },
    {
      id: 4,
      title: "Build a PDF Chatbot",
      category: "Artificial Intelligence",
      description: "Create a simple RAG application that can answer questions from a provided PDF document using LangChain and OpenAI/Gemini.",
      requirements: [
        "Extract text from PDF",
        "Split text into chunks",
        "Create embeddings and store in vector store",
        "Implement retrieval chain"
      ],
      status: "Pending"
    },
    {
      id: 5,
      title: "Sentiment Analysis on Movie Reviews",
      category: "Basic ML",
      description: "Train a Naive Bayes classifier to categorize movie reviews as positive or negative using the IMDB dataset.",
      requirements: [
        "Text preprocessing (tokenization, stop words)",
        "Convert text to TF-IDF vectors",
        "Train MultinomialNB model",
        "Report confusion matrix and F1-score"
      ],
      status: "Pending"
    },
    {
      id: 6,
      title: "Fine-tune a Small Language Model",
      category: "Artificial Intelligence",
      description: "Fine-tune a small open-source model (like TinyLlama or GPT-2) on a specific dataset of quotes or jokes.",
      requirements: [
        "Prepare dataset in JSONL format",
        "Use Hugging Face Trainer API",
        "Implement LoRA (Low-Rank Adaptation)",
        "Generate sample outputs from tuned model"
      ],
      status: "Pending"
    },
    {
      id: 7,
      title: "AI Ethics Analyzer",
      category: "Artificial Intelligence",
      description: "Build a script that evaluates a prompt for potential bias or toxicity using a safety classifier model.",
      requirements: [
        "Input various test prompts",
        "Classify toxicity levels",
        "Flag high-risk content",
        "Generate a safety report"
      ],
      status: "Pending"
    },
    {
      id: 8,
      title: "Weather Temperature Forecasting",
      category: "Time Series",
      description: "Predict daily maximum temperatures for the next 7 days using historical weather data and ARIMA or Prophet models.",
      requirements: [
        "Analyze stationarity of the time series",
        "Decompose series into trend and seasonality",
        "Fit ARIMA or Facebook Prophet model",
        "Calculate MAPE (Mean Absolute Percentage Error)"
      ],
      status: "Pending"
    },
    {
      id: 9,
      title: "Prompt Engineering Playground",
      category: "Artificial Intelligence",
      description: "Develop a script that automatically optimizes a user's prompt using iterative refinement techniques with an LLM.",
      requirements: [
        "Create a base prompt evaluation metric",
        "Implement a loop to rewrite prompts",
        "Compare outputs of original vs optimized prompt",
        "Store history of prompt versions"
      ],
      status: "Pending"
    },
    {
      id: 10,
      title: "Customer Churn Prediction",
      category: "Basic ML",
      description: "Build a classification model (Random Forest or XGBoost) to identify customers likely to cancel their subscription.",
      requirements: [
        "Handle imbalanced dataset (SMOTE)",
        "Perform feature engineering on customer logs",
        "Train XGBoost classifier",
        "Plot Feature Importance graph"
      ],
      status: "Pending"
    },
    {
      id: 11,
      title: "Simple Vector Search Engine",
      category: "Artificial Intelligence",
      description: "Implement a semantic search engine from scratch using NumPy cosine similarity without external vector databases.",
      requirements: [
        "Generate embeddings for a list of sentences",
        "Implement cosine similarity function manually",
        "Return top-k most similar sentences for a query",
        "Benchmark speed against linear search"
      ],
      status: "Pending"
    }
  ]);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!selectedLab || !e.target.files?.length) return;
    
    // Simulate upload and analysis
    setIsUploading(true);
    
    // Update status to analyzing
    const updatedAssignments = assignments.map(a => 
      a.id === selectedLab.id ? { ...a, status: 'Analyzing' as const } : a
    );
    setAssignments(updatedAssignments);
    setSelectedLab({ ...selectedLab, status: 'Analyzing' });

    setTimeout(() => {
      setIsUploading(false);
      const score = Math.floor(Math.random() * (100 - 85) + 85); // Random score between 85 and 100
      
      const completedLab: LabAssignment = {
        ...selectedLab,
        status: 'Completed',
        score: score,
        feedback: {
          codeQuality: Math.floor(Math.random() * 10) + 90,
          accuracy: Math.floor(Math.random() * 10) + 88,
          efficiency: Math.floor(Math.random() * 10) + 85,
          comments: "Excellent implementation. Your data preprocessing steps were robust, and the model architecture chosen is appropriate for this problem complexity. Consider adding more comments for variable definitions."
        }
      };

      setAssignments(prev => prev.map(a => a.id === selectedLab.id ? completedLab : a));
      setSelectedLab(completedLab);
    }, 3000);
  };

  return (
    <div className="h-full animate-in fade-in slide-in-from-bottom-4 duration-700 flex flex-col">
      <div className="mb-8 flex-shrink-0">
        <h2 className="text-3xl font-black text-slate-800 tracking-tight">AI Lab</h2>
        <p className="text-slate-500 font-medium">Hands-on coding challenges with automated AI grading</p>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-6 overflow-hidden">
        {/* Assignment List */}
        <div className="lg:w-1/3 overflow-y-auto space-y-4 pr-2 pb-10">
          {assignments.map(lab => (
            <button
              key={lab.id}
              onClick={() => setSelectedLab(lab)}
              className={`w-full text-left p-6 rounded-3xl border transition-all duration-300 relative overflow-hidden group
                ${selectedLab?.id === lab.id 
                  ? 'bg-slate-800 text-white border-slate-800 shadow-xl scale-[1.02]' 
                  : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300 hover:shadow-md'}`}
            >
              <div className="flex justify-between items-start mb-2">
                <span className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border
                  ${selectedLab?.id === lab.id ? 'bg-white/20 text-white border-white/20' : 
                    lab.category === 'Artificial Intelligence' ? 'bg-purple-50 text-purple-600 border-purple-100' : 
                    lab.category === 'Time Series' ? 'bg-orange-50 text-orange-600 border-orange-100' : 
                    'bg-blue-50 text-blue-600 border-blue-100'}`}>
                  {lab.category}
                </span>
                {lab.status === 'Completed' && (
                  <div className="bg-green-500 text-white p-1 rounded-full">
                    <CheckCircle size={14} />
                  </div>
                )}
              </div>
              <h3 className="font-bold text-lg mb-2 leading-tight">{lab.title}</h3>
              <p className={`text-xs font-medium ${selectedLab?.id === lab.id ? 'text-slate-400' : 'text-slate-400'}`}>
                {lab.status === 'Completed' ? `Score: ${lab.score}/100` : 'Not Attempted'}
              </p>
            </button>
          ))}
        </div>

        {/* Detail View */}
        <div className="lg:w-2/3 bg-white rounded-[2.5rem] shadow-xl border border-slate-200 overflow-hidden flex flex-col relative">
          {selectedLab ? (
            selectedLab.status === 'Analyzing' || isUploading ? (
              <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
                <div className="relative mb-8">
                  <div className="w-24 h-24 rounded-full border-4 border-slate-100 border-t-[#00A0E3] animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Cpu size={32} className="text-[#00A0E3] animate-pulse" />
                  </div>
                </div>
                <h3 className="text-2xl font-black text-slate-800 mb-2">AI Analysis in Progress</h3>
                <p className="text-slate-500 max-w-sm">
                  Our AI engine is evaluating your code structure, output accuracy, and efficiency metrics.
                </p>
              </div>
            ) : selectedLab.status === 'Completed' && selectedLab.feedback ? (
              <div className="flex-1 overflow-y-auto p-8 lg:p-12 animate-in fade-in slide-in-from-right-8 duration-500">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center text-green-600 shadow-sm">
                    <CheckCircle size={32} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wide">Assignment Grade</h3>
                    <div className="text-4xl font-black text-slate-800">{selectedLab.score}<span className="text-xl text-slate-400">/100</span></div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-center">
                    <div className="text-xs font-bold text-slate-400 uppercase mb-1">Code Quality</div>
                    <div className="text-xl font-black text-slate-700">{selectedLab.feedback.codeQuality}%</div>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-center">
                    <div className="text-xs font-bold text-slate-400 uppercase mb-1">Accuracy</div>
                    <div className="text-xl font-black text-slate-700">{selectedLab.feedback.accuracy}%</div>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-center">
                    <div className="text-xs font-bold text-slate-400 uppercase mb-1">Efficiency</div>
                    <div className="text-xl font-black text-slate-700">{selectedLab.feedback.efficiency}%</div>
                  </div>
                </div>

                <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 mb-8">
                  <h4 className="font-bold text-blue-800 mb-2 flex items-center gap-2">
                    <BrainCircuit size={18} /> AI Feedback
                  </h4>
                  <p className="text-blue-700 text-sm leading-relaxed">
                    {selectedLab.feedback.comments}
                  </p>
                </div>

                <button 
                  onClick={() => setSelectedLab({...selectedLab, status: 'Pending'})}
                  className="w-full py-4 rounded-xl bg-slate-100 text-slate-600 font-bold hover:bg-slate-200 transition-colors"
                >
                  Resubmit Assignment
                </button>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto p-8 lg:p-12">
                <div className="mb-8">
                  <span className={`px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider border inline-block mb-4
                    ${selectedLab.category === 'Artificial Intelligence' ? 'bg-purple-50 text-purple-600 border-purple-100' : 
                      selectedLab.category === 'Time Series' ? 'bg-orange-50 text-orange-600 border-orange-100' : 
                      'bg-indigo-50 text-indigo-600 border-indigo-100'}`}>
                    {selectedLab.category}
                  </span>
                  <h2 className="text-3xl font-black text-slate-800 mb-4">{selectedLab.title}</h2>
                  <p className="text-slate-600 leading-relaxed text-lg">{selectedLab.description}</p>
                </div>

                <div className="mb-8">
                  <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <ListOrdered size={20} className="text-slate-400" /> Requirements
                  </h4>
                  <ul className="space-y-3">
                    {selectedLab.requirements.map((req, i) => (
                      <li key={i} className="flex items-center gap-3 text-slate-600 font-medium">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#00A0E3]"></div>
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-slate-100 pt-8">
                  <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <Upload size={20} className="text-slate-400" /> Submission
                  </h4>
                  <div className="border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50 p-8 text-center transition-all hover:border-[#00A0E3] hover:bg-blue-50/50 group relative">
                    <input 
                      type="file" 
                      accept=".pdf,.py,.ipynb" 
                      onChange={handleUpload}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    />
                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-slate-400 shadow-sm mx-auto mb-4 group-hover:text-[#00A0E3] transition-colors">
                      <FileCode size={32} />
                    </div>
                    <p className="text-slate-700 font-bold mb-1">Click to upload or drag and drop</p>
                    <p className="text-slate-400 text-sm">PDF with outputs or Python (.py, .ipynb)</p>
                  </div>
                </div>
              </div>
            )
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-slate-400">
              <Code size={48} className="mb-4 opacity-50" />
              <p className="font-bold text-lg">Select a lab assignment to begin</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AILab;