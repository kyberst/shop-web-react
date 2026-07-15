import { useRef } from 'react';
import { ImageUploaderProps } from './image-uploader.types';

export const useImageUploader = ({ onChange }: ImageUploaderProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleRemove = () => {
    onChange('');
  };

  return {
    fileInputRef,
    handleFileChange,
    handleClick,
    handleRemove
  };
};
