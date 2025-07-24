import { useState, useRef } from "react";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ImageUploadProps {
  onImageUpload: (file: File, preview: string) => void;
  currentImage?: string;
  onImageRemove?: () => void;
  title: string;
  subtitle: string;
  className?: string;
}

export default function ImageUpload({ 
  onImageUpload, 
  currentImage, 
  onImageRemove, 
  title, 
  subtitle,
  className = "" 
}: ImageUploadProps) {
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files[0]);
    }
  };

  const handleFiles = (file: File) => {
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          onImageUpload(file, e.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const onButtonClick = () => {
    inputRef.current?.click();
  };

  return (
    <div className={`relative rounded-2xl overflow-hidden shadow-xl ${className}`}>
      <div className="aspect-[4/3] relative">
        {currentImage ? (
          <>
            <img 
              src={currentImage} 
              alt={title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition-opacity duration-300">
              <div className="absolute top-2 right-2 flex gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={onButtonClick}
                  className="bg-white/90 hover:bg-white text-gray-800"
                >
                  <Upload className="w-4 h-4" />
                </Button>
                {onImageRemove && (
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={onImageRemove}
                    className="bg-red-500/90 hover:bg-red-500 text-white"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>
          </>
        ) : (
          <div
            className={`w-full h-full bg-gradient-to-br from-[#f9f7f4] via-[#f5f1eb] to-[#ede6db] flex items-center justify-center border-2 border-dashed transition-all duration-300 cursor-pointer ${
              dragActive 
                ? 'border-[#7d6047] bg-[#7d6047]/5' 
                : 'border-[#7d6047]/30 hover:border-[#7d6047]/60'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={onButtonClick}
          >
            <div className="text-center p-8">
              <div className="mb-4">
                {dragActive ? (
                  <Upload className="w-16 h-16 text-[#7d6047] mx-auto animate-bounce" />
                ) : (
                  <ImageIcon className="w-16 h-16 text-[#7d6047]/60 mx-auto" />
                )}
              </div>
              <h3 className="text-lg font-semibold text-[#5c4a3d] mb-2">{title}</h3>
              <p className="text-sm text-[#5c4a3d]/70 mb-4">{subtitle}</p>
              <p className="text-xs text-[#5c4a3d]/50">
                Clique ou arraste uma imagem aqui
              </p>
            </div>
          </div>
        )}
        
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          accept="image/*"
          onChange={handleChange}
        />
      </div>
    </div>
  );
}