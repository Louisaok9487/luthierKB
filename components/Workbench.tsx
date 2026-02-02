import React, { useState } from 'react';
import { REPAIR_JOBS } from '../data';
import { RepairJob, ScenarioStep } from '../types';
import { Wrench, CheckCircle2, XCircle, ArrowRight, ClipboardList, RotateCcw, Filter, Music, Zap } from 'lucide-react';

const Workbench: React.FC = () => {
  const [activeJob, setActiveJob] = useState<RepairJob | null>(null);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [feedback, setFeedback] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);
  const [completedJobs, setCompletedJobs] = useState<string[]>([]);
  const [filterType, setFilterType] = useState<'All' | 'Electric' | 'Acoustic'>('All');

  const startJob = (job: RepairJob) => {
    setActiveJob(job);
    setCurrentStepIndex(0);
    setFeedback(null);
  };

  const handleOptionClick = (option: { label: string; isCorrect: boolean; feedback: string; nextStepId?: number }) => {
    if (option.isCorrect) {
      setFeedback({ msg: option.feedback, type: 'success' });
    } else {
      setFeedback({ msg: option.feedback, type: 'error' });
    }
  };

  const nextStep = () => {
    if (!activeJob) return;
    
    const currentStep = activeJob.steps[currentStepIndex];
    const wasLastStep = currentStepIndex === activeJob.steps.length - 1;

    if (wasLastStep) {
      setCompletedJobs([...completedJobs, activeJob.id]);
      setActiveJob(null);
      setFeedback(null);
    } else {
      setCurrentStepIndex(currentStepIndex + 1);
      setFeedback(null);
    }
  };

  const exitJob = () => {
    setActiveJob(null);
    setFeedback(null);
  };

  // Filter Logic
  const filteredJobs = REPAIR_JOBS.filter(job => {
    if (filterType === 'All') return true;
    return job.guitarType === filterType;
  });

  // --- JOB BOARD VIEW ---
  if (!activeJob) {
    return (
      <div className="p-6 h-full overflow-y-auto">
        <div className="max-w-5xl mx-auto">
          <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-3xl font-serif font-bold text-stone-800">Job Ticket Board</h2>
              <p className="text-stone-500">Select a diagnostic quiz to test your skills.</p>
            </div>
            
            {/* Filter Controls */}
            <div className="flex bg-white p-1 rounded-lg border border-stone-200 shadow-sm">
              <button 
                onClick={() => setFilterType('All')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition flex items-center gap-2 ${filterType === 'All' ? 'bg-stone-800 text-white' : 'text-stone-500 hover:bg-stone-100'}`}
              >
                <Filter size={16} /> All
              </button>
              <button 
                onClick={() => setFilterType('Electric')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition flex items-center gap-2 ${filterType === 'Electric' ? 'bg-amber-100 text-amber-900' : 'text-stone-500 hover:bg-stone-100'}`}
              >
                <Zap size={16} /> Electric
              </button>
              <button 
                onClick={() => setFilterType('Acoustic')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition flex items-center gap-2 ${filterType === 'Acoustic' ? 'bg-orange-100 text-orange-900' : 'text-stone-500 hover:bg-stone-100'}`}
              >
                <Music size={16} /> Acoustic
              </button>
            </div>
          </header>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map((job) => {
              const isDone = completedJobs.includes(job.id);
              return (
                <div 
                  key={job.id} 
                  className={`relative group bg-white p-6 rounded-sm shadow-md border-l-4 transition-transform hover:-translate-y-1 ${
                    isDone ? 'border-green-500 opacity-75' : 
                    job.guitarType === 'Electric' ? 'border-amber-500' : 'border-orange-700'
                  }`}
                >
                  {/* "Tape" visual */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-8 bg-yellow-100/80 rotate-1 shadow-sm"></div>
                  
                  <div className="flex justify-between items-start mb-4">
                    <span className="font-mono text-xs text-stone-400">TICKET #{job.id.split('-')[1]}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      job.difficulty === 'Apprentice' ? 'bg-green-100 text-green-800' :
                      job.difficulty === 'Journeyman' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>{job.difficulty}</span>
                  </div>
                  
                  <h3 className="font-serif text-xl font-bold text-stone-900 mb-1">{job.title}</h3>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide mb-3">
                     {job.guitarType === 'Electric' ? <Zap size={12} className="text-amber-600"/> : <Music size={12} className="text-orange-800"/>}
                     <span className={job.guitarType === 'Electric' ? 'text-amber-600' : 'text-orange-800'}>{job.guitarType} Quiz</span>
                  </div>

                  <p className="text-sm text-stone-500 mb-4 italic">Customer: {job.customerName}</p>
                  <p className="text-stone-700 text-sm line-clamp-3 mb-6 bg-stone-50 p-2 rounded border border-stone-100">
                    "{job.description}"
                  </p>

                  {isDone ? (
                    <div className="w-full py-2 bg-green-50 text-green-700 font-bold text-center rounded flex items-center justify-center gap-2">
                      <CheckCircle2 size={16} /> Job Complete
                    </div>
                  ) : (
                    <button 
                      onClick={() => startJob(job)}
                      className="w-full py-2 bg-stone-800 text-amber-50 font-bold rounded hover:bg-stone-900 transition flex items-center justify-center gap-2"
                    >
                      <Wrench size={16} /> Start Repair
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // --- ACTIVE JOB VIEW ---
  const currentStep = activeJob.steps[currentStepIndex];
  const progress = ((currentStepIndex) / activeJob.steps.length) * 100;

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="bg-stone-900 text-amber-50 p-4 flex justify-between items-center shadow-lg shrink-0">
        <div>
          <div className="flex items-center gap-3">
             <h2 className="font-serif text-xl font-bold">{activeJob.title}</h2>
             <span className={`text-xs px-2 py-1 rounded ${activeJob.guitarType === 'Electric' ? 'bg-amber-700' : 'bg-orange-800'}`}>{activeJob.guitarType}</span>
          </div>
          <div className="w-64 h-1 bg-stone-700 mt-2 rounded-full overflow-hidden">
             <div className="h-full bg-amber-500 transition-all duration-500" style={{width: `${progress}%`}}></div>
          </div>
        </div>
        <button onClick={exitJob} className="text-stone-400 hover:text-white flex items-center gap-1 text-sm">
          <RotateCcw size={16} /> Abandon Job
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 md:p-12 bg-stone-50">
        <div className="max-w-3xl mx-auto">
          
          {/* Situation Card */}
          <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-8 mb-8">
             <h3 className="text-sm font-bold text-stone-400 uppercase tracking-widest mb-4 flex items-center gap-2">
               <ClipboardList size={16} /> Step {currentStepIndex + 1} of {activeJob.steps.length}
             </h3>
             <p className="text-xl md:text-2xl font-serif text-stone-800 leading-relaxed">
               {currentStep.text}
             </p>
          </div>

          {/* Feedback Area */}
          {feedback && (
            <div className={`p-6 rounded-xl mb-8 flex items-start gap-4 animate-in fade-in slide-in-from-bottom-4 ${
              feedback.type === 'success' ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
            }`}>
               {feedback.type === 'success' ? <CheckCircle2 className="text-green-600 shrink-0" /> : <XCircle className="text-red-600 shrink-0" />}
               <div>
                 <p className={`font-bold mb-1 ${feedback.type === 'success' ? 'text-green-800' : 'text-red-800'}`}>
                   {feedback.type === 'success' ? 'Spot on!' : 'Not quite...'}
                 </p>
                 <p className="text-stone-700">{feedback.msg}</p>
                 
                 {feedback.type === 'success' && (
                   <button 
                    onClick={nextStep}
                    className="mt-4 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2 transition"
                   >
                     {currentStepIndex === activeJob.steps.length - 1 ? 'Complete Job' : 'Next Step'} <ArrowRight size={16} />
                   </button>
                 )}
               </div>
            </div>
          )}

          {/* Options Grid */}
          {!feedback?.msg || feedback.type === 'error' ? (
             <div className="grid gap-4">
               {currentStep.options.map((option, idx) => (
                 <button
                   key={idx}
                   onClick={() => handleOptionClick(option)}
                   className="text-left p-5 rounded-xl border border-stone-300 bg-white hover:border-amber-500 hover:shadow-md transition group"
                 >
                   <div className="flex items-center gap-4">
                     <span className="w-8 h-8 rounded-full bg-stone-100 text-stone-500 font-bold flex items-center justify-center group-hover:bg-amber-100 group-hover:text-amber-700">
                       {String.fromCharCode(65 + idx)}
                     </span>
                     <span className="font-medium text-lg text-stone-700 group-hover:text-stone-900">{option.label}</span>
                   </div>
                 </button>
               ))}
             </div>
          ) : null}

        </div>
      </div>
    </div>
  );
};

export default Workbench;
