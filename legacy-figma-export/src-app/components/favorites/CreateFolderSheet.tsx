import { useState } from 'react';
import { X, Check } from 'lucide-react';

interface CreateFolderSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (folder: { name: string; icon: string; color: string }) => void;
}

const folderIcons = ['📁', '🍎', '🥗', '🍱', '☀️', '🌙', '💪', '❤️', '⭐', '🎯', '🏃', '🧘'];
const folderColors = [
  { name: 'Purple', value: '#5856D6' },
  { name: 'Blue', value: '#007AFF' },
  { name: 'Green', value: '#34C759' },
  { name: 'Orange', value: '#FF9500' },
  { name: 'Pink', value: '#FF2D55' },
  { name: 'Red', value: '#FF3B30' },
  { name: 'Yellow', value: '#FFD60A' },
  { name: 'Teal', value: '#32ADE6' },
];

export function CreateFolderSheet({ isOpen, onClose, onSave }: CreateFolderSheetProps) {
  const [name, setName] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('📁');
  const [selectedColor, setSelectedColor] = useState('#5856D6');

  if (!isOpen) return null;

  const handleSave = () => {
    if (name.trim()) {
      onSave({ name: name.trim(), icon: selectedIcon, color: selectedColor });
      setName('');
      setSelectedIcon('📁');
      setSelectedColor('#5856D6');
    }
  };

  return (
    <div
      className="absolute inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-end"
      onClick={onClose}
    >
      <div
        className="bg-background rounded-t-3xl w-full max-h-[80vh] flex flex-col animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-xl font-semibold">New Folder</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center active:scale-90 transition-transform"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <div className="mb-6">
            <label className="block mb-2 font-semibold text-sm">Folder Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Meal Prep Essentials"
              className="w-full px-4 py-3 bg-input-background rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-primary/20"
              autoFocus
            />
          </div>

          <div className="mb-6">
            <label className="block mb-3 font-semibold text-sm">Choose Icon</label>
            <div className="grid grid-cols-6 gap-2">
              {folderIcons.map((icon) => (
                <button
                  key={icon}
                  onClick={() => setSelectedIcon(icon)}
                  className={`aspect-square rounded-xl flex items-center justify-center text-2xl transition-all ${
                    selectedIcon === icon
                      ? 'bg-primary/20 ring-2 ring-primary scale-110'
                      : 'bg-secondary'
                  }`}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <label className="block mb-3 font-semibold text-sm">Choose Color</label>
            <div className="grid grid-cols-4 gap-3">
              {folderColors.map((color) => (
                <button
                  key={color.value}
                  onClick={() => setSelectedColor(color.value)}
                  className="relative"
                >
                  <div
                    className={`w-full aspect-square rounded-xl transition-all ${
                      selectedColor === color.value ? 'ring-2 ring-offset-2 ring-foreground scale-110' : ''
                    }`}
                    style={{ backgroundColor: color.value }}
                  >
                    {selectedColor === color.value && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Check className="w-6 h-6 text-white" strokeWidth={3} />
                      </div>
                    )}
                  </div>
                  <span className="text-xs text-muted-foreground mt-1 block">{color.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-border bg-background">
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 bg-secondary text-foreground py-4 rounded-2xl font-semibold active:scale-95 transition-transform"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={!name.trim()}
              className="flex-1 bg-primary text-primary-foreground py-4 rounded-2xl font-semibold active:scale-95 transition-transform disabled:opacity-50 disabled:active:scale-100"
            >
              Create Folder
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
