
export interface UploadedPhoto {
  file: File;
  preview: string;
  base64: string;
}

export interface CustomSettings {
  hugIntensity: number;
  lightingSoftness: number;
  blurLevel: number;
}

export interface ReunifyState {
  isGenerating: boolean;
  resultUrl: string | null;
  error: string | null;
}
