import { FileUp, Image as ImageIcon, X } from 'lucide-react';
import { useCallback, useState } from 'react';
import { motion } from 'framer-motion';

interface ImageUploaderProps {
  value?: string;
  onChange: (url: string) => void;
  bucket: string;
  label?: string;
  aspectRatio?: 'square' | 'video' | 'portrait';
}

export function ImageUploader({
  value,
  onChange,
  label,
  aspectRatio = 'video',
}: ImageUploaderProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const aspectRatioStyles = {
    square: 'aspect-square',
    video: 'aspect-video',
    portrait: 'aspect-[3/4]',
  };

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    async (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);

      const file = e.dataTransfer.files[0];
      if (file && file.type.startsWith('image/')) {
        await uploadImage(file);
      }
    },
    []
  );

  const handleFileChange = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        await uploadImage(file);
      }
    },
    []
  );

  const uploadImage = async (file: File) => {
    setIsUploading(true);

    try {
      // For now, create a local preview URL
      // In production, this would upload to Supabase Storage
      const url = URL.createObjectURL(file);
      onChange(url);
    } catch (error) {
      console.error('Error uploading image:', error);
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemove = () => {
    onChange('');
  };

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-white mb-2">
          {label}
        </label>
      )}

      {value ? (
        <div className={`relative ${aspectRatioStyles[aspectRatio]} bg-surface rounded-lg overflow-hidden border border-border`}>
          <img
            src={value}
            alt="Uploaded"
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={handleRemove}
            className="absolute top-2 right-2 p-1.5 bg-background/80 hover:bg-background rounded-full text-white transition-colors"
            aria-label="Remove image"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <motion.div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          animate={{
            borderColor: isDragging ? 'var(--color-accent)' : 'var(--color-border)',
          }}
          className={`
            ${aspectRatioStyles[aspectRatio]}
            flex flex-col items-center justify-center
            bg-surface border-2 border-dashed
            rounded-lg cursor-pointer
            transition-colors duration-200
            hover:border-muted
          `}
        >
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            disabled={isUploading}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          
          {isUploading ? (
            <div className="flex flex-col items-center gap-2">
              <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
              <p className="text-sm text-muted">Uploading...</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3 p-6 text-center">
              <div className="p-3 bg-surface-hover rounded-full">
                {isDragging ? (
                  <FileUp className="w-6 h-6 text-accent" />
                ) : (
                  <ImageIcon className="w-6 h-6 text-muted" />
                )}
              </div>
              <div>
                <p className="text-sm text-white font-medium">
                  Drop image here or click to upload
                </p>
                <p className="text-xs text-muted mt-1">
                  PNG, JPG, WebP up to 5MB
                </p>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}
