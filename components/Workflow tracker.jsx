const WORKFLOW_STAGES = [
  { id: 'consultation', name: 'Consultation', icon: '🩺' },
  { id: 'assessment', name: 'Assessment', icon: '📋' },
  { id: 'investigation', name: 'Investigation', icon: '🔬' },
  { id: 'diagnosis', name: 'Diagnosis', icon: '🎯' },
  { id: 'treatment', name: 'Treatment', icon: '💊' },
  { id: 'progress_plan', name: 'Progress Plan', icon: '📈' },
  { id: 'long_term_plan', name: 'Long-Term Plan', icon: '🗓️' },
  { id: 'discharge', name: 'Discharge (with Outcome Measures)', icon: '✅' },
  { id: 'follow_up', name: 'Follow-Up Plan', icon: '📞' },
];

export default function WorkflowTracker({ currentStage }) {
  const currentIndex = WORKFLOW_STAGES.findIndex(s => s.id === currentStage);

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h3 className="text-xl font-bold mb-4">Treatment Progress (SOP)</h3>
      <div className="space-y-3">
        {WORKFLOW_STAGES.map((stage, idx) => (
          <div
            key={stage.id}
            className={`flex items-center gap-3 p-3 rounded-lg ${
              idx < currentIndex ? 'bg-green-50 border-l-4 border-green-500' :
              idx === currentIndex ? 'bg-blue-50 border-l-4 border-blue-500' :
              'bg-gray-50'
            }`}
          >
            <span className="text-2xl">{stage.icon}</span>
            <div className="flex-1">
              <p className="font-semibold">{stage.name}</p>
              {idx < currentIndex && <p className="text-xs text-green-600">✓ Completed</p>}
              {idx === currentIndex && <p className="text-xs text-blue-600">● In Progress</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
