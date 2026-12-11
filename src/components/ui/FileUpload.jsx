import { useRef, useState } from 'react';
import { Upload, X, Image } from 'lucide-react';

export default function FileUpload({ label, onFileSelect, accept = 'image/*', preview = true }) {
  const [dragging, setDragging] = useState(false);
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const inputRef = useRef();

  const handleFile = (f) => {
    if (!f) return;
    setFile(f);
    onFileSelect?.(f);
    if (preview && f.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = e => setPreviewUrl(e.target.result);
      reader.readAsDataURL(f);
    }
  };

  const clear = (e) => {
    e.stopPropagation();
    setFile(null);
    setPreviewUrl(null);
    onFileSelect?.(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-sm font-medium text-[#172033]">{label}</label>}
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={e => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={e => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files[0]); }}
        className={`relative border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-colors ${dragging ? 'border-[#3730A3] bg-[#EEF2FF]' : 'border-[#E2E8F0] hover:border-[#3730A3] hover:bg-[#F8FAFC]'}`}
      >
        <input ref={inputRef} type="file" accept={accept} className="hidden" onChange={e => handleFile(e.target.files[0])} />
        {previewUrl ? (
          <div className="relative">
            <img src={previewUrl} alt="Preview" className="max-h-40 mx-auto rounded-lg object-cover" />
            <button onClick={clear} className="absolute top-1 right-1 p-1 bg-white rounded-full shadow text-[#DC2626] hover:bg-[#FEE2E2]">
              <X size={14} />
            </button>
          </div>
        ) : file ? (
          <div className="flex items-center justify-center gap-2">
            <Image size={20} className="text-[#3730A3]" />
            <span className="text-sm text-[#172033] font-medium">{file.name}</span>
            <button onClick={clear} className="p-1 text-[#DC2626] hover:bg-[#FEE2E2] rounded"><X size={14} /></button>
          </div>
        ) : (
          <>
            <Upload size={24} className="mx-auto text-[#64748B] mb-2" />
            <p className="text-sm font-medium text-[#172033]">Drop file here or click to upload</p>
            <p className="text-xs text-[#64748B] mt-1">PNG, JPG, GIF up to 10MB</p>
          </>
        )}
      </div>
    </div>
  );
}
