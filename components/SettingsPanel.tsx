
import React from 'react';
import { CustomSettings } from '../types';

interface SettingsPanelProps {
  settings: CustomSettings;
  onChange: (newSettings: CustomSettings) => void;
  disabled: boolean;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ settings, onChange, disabled }) => {
  const handleChange = (key: keyof CustomSettings, value: number) => {
    onChange({ ...settings, [key]: value });
  };

  return (
    <div className={`p-6 bg-white rounded-2xl shadow-sm border border-gray-100 space-y-6 ${disabled ? 'opacity-50 pointer-events-none' : ''}`}>
      <div className="flex items-center space-x-2 mb-2">
        <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
        </svg>
        <h3 className="text-lg font-semibold text-gray-800">Fine-tune the Moment</h3>
      </div>

      <div className="space-y-4">
        {/* Hug Intensity */}
        <div className="space-y-2">
          <div className="flex justify-between">
            <label className="text-sm font-medium text-gray-700">Hug Intensity</label>
            <span className="text-xs text-gray-400">{settings.hugIntensity}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={settings.hugIntensity}
            onChange={(e) => handleChange('hugIntensity', parseInt(e.target.value))}
            className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-indigo-500"
          />
          <div className="flex justify-between text-[10px] text-gray-400">
            <span>Gentle</span>
            <span>Tight</span>
          </div>
        </div>

        {/* Lighting Softness */}
        <div className="space-y-2">
          <div className="flex justify-between">
            <label className="text-sm font-medium text-gray-700">Lighting Softness</label>
            <span className="text-xs text-gray-400">{settings.lightingSoftness}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={settings.lightingSoftness}
            onChange={(e) => handleChange('lightingSoftness', parseInt(e.target.value))}
            className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-indigo-500"
          />
          <div className="flex justify-between text-[10px] text-gray-400">
            <span>Crisp</span>
            <span>Diffuse</span>
          </div>
        </div>

        {/* Blur Level */}
        <div className="space-y-2">
          <div className="flex justify-between">
            <label className="text-sm font-medium text-gray-700">Background Softness</label>
            <span className="text-xs text-gray-400">{settings.blurLevel}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={settings.blurLevel}
            onChange={(e) => handleChange('blurLevel', parseInt(e.target.value))}
            className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-indigo-500"
          />
          <div className="flex justify-between text-[10px] text-gray-400">
            <span>Focused</span>
            <span>Dreamy</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;
