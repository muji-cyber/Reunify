
import React from 'react';
import { UploadedPhoto } from '../types';

interface PhotoUploadProps {
  label: string;
  description: string;
  onPhotoSelect: (photo: UploadedPhoto | null) => void;
  currentPhoto: UploadedPhoto | null;
}

const PhotoUpload: React.FC<PhotoUploadProps> = ({ label, description, onPhotoSelect, currentPhoto }) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onPhotoSelect({
          file,
          preview: URL.createObjectURL(file),
          base64: reader.result as string,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const clearPhoto = () => {
    onPhotoSelect(null);
  };

  return (
    <div className="flex flex-col space-y-4 p-6 bg-white rounded-2xl shadow-sm border border-gray-100 transition-all hover:shadow-md">
      <div>
        <h3 className="text-lg font-semibold text-gray-800">{label}</h3>
        <p className="text-sm text-gray-500">{description}</p>
      </div>

      <div className="relative group">
        {currentPhoto ? (
          <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-gray-50 border border-gray-100">
            <img 
              src={currentPhoto.preview} 
              alt={label} 
              className="w-full h-full object-cover"
            />
            <button
              onClick={clearPhoto}
              className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        ) : (
          <label className="flex flex-col items-center justify-center aspect-square w-full border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:border-indigo-400 hover:bg-indigo-50 transition-all">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <svg className="w-10 h-10 mb-3 text-gray-400 group-hover:text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
              </svg>
              <p className="mb-2 text-sm text-gray-500 group-hover:text-indigo-600">
                <span className="font-semibold">Click to upload</span>
              </p>
              <p className="text-xs text-gray-400">PNG, JPG or JPEG</p>
            </div>
            <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
          </label>
        )}
      </div>
    </div>
  );
};

export default PhotoUpload;
