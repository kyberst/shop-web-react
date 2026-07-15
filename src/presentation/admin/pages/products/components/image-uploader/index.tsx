import React from 'react';
import { ImageUploaderProps } from './image-uploader.types';
import { useImageUploader } from './image-uploader.hook';
import { ImageUploaderView } from './image-uploader.view';

export const ImageUploader: React.FC<ImageUploaderProps> = (props) => {
  const hookProps = useImageUploader(props);
  return <ImageUploaderView {...props} {...hookProps} />;
};

export default ImageUploader;
