import { useState, useEffect } from 'react';

interface Props {
  exerciseId: string;
  title: string;
  fields: Array<{
    name: string;
    label: string;
    type: 'text' | 'textarea';
    placeholder?: string;
  }>;
}

export default function PracticeForm({ exerciseId, title, fields }: Props) {
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);
  const [saveTimer, setSaveTimer] = useState<NodeJS.Timeout | null>(null);

  // Load saved data on mount
  useEffect(() => {
    const savedData = localStorage.getItem(`practice-${exerciseId}`);
    if (savedData) {
      try {
        setFormData(JSON.parse(savedData));
      } catch (e) {
        console.error('Failed to load saved data:', e);
      }
    }
  }, [exerciseId]);

  const handleChange = (name: string, value: string) => {
    const newData = { ...formData, [name]: value };
    setFormData(newData);

    // Auto-save after 2 seconds of inactivity
    if (saveTimer) clearTimeout(saveTimer);
    const timer = setTimeout(() => {
      localStorage.setItem(`practice-${exerciseId}`, JSON.stringify(newData));
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }, 2000);
    setSaveTimer(timer);
  };

  const handleClear = () => {
    if (confirm('Are you sure you want to clear all answers?')) {
      setFormData({});
      localStorage.removeItem(`practice-${exerciseId}`);
    }
  };

  const handleExport = () => {
    const text = fields
      .map(field => `${field.label}:\n${formData[field.name] || '(not answered)'}\n`)
      .join('\n');

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${exerciseId}-answers.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white border border-neutral-200 rounded-lg p-6 my-6">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-semibold text-neutral-900">{title}</h3>
        <div className="flex items-center space-x-2">
          {saved && (
            <span className="text-sm text-green-600 flex items-center">
              <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Saved
            </span>
          )}
          <button
            onClick={handleExport}
            className="text-sm text-primary-600 hover:text-primary-700"
            title="Export answers"
          >
            Export
          </button>
          <button
            onClick={handleClear}
            className="text-sm text-neutral-500 hover:text-neutral-700"
            title="Clear all"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {fields.map((field) => (
          <div key={field.name}>
            <label htmlFor={field.name} className="block text-sm font-medium text-neutral-700 mb-1">
              {field.label}
            </label>
            {field.type === 'textarea' ? (
              <textarea
                id={field.name}
                name={field.name}
                value={formData[field.name] || ''}
                onChange={(e) => handleChange(field.name, e.target.value)}
                placeholder={field.placeholder}
                rows={4}
                className="w-full px-3 py-2 border border-neutral-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              />
            ) : (
              <input
                type="text"
                id={field.name}
                name={field.name}
                value={formData[field.name] || ''}
                onChange={(e) => handleChange(field.name, e.target.value)}
                placeholder={field.placeholder}
                className="w-full px-3 py-2 border border-neutral-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              />
            )}
          </div>
        ))}
      </div>

      <div className="mt-4 text-xs text-neutral-500">
        <svg className="w-4 h-4 inline mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Your answers are saved locally in your browser
      </div>
    </div>
  );
}
