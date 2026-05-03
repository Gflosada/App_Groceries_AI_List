import { ChevronLeft, Users, UserPlus, Settings } from 'lucide-react';

interface SharedFolderViewProps {
  folderName: string;
  folderIcon: string;
  folderColor: string;
  onBack: () => void;
}

const sharedMembers = [
  { id: '1', name: 'Sarah Johnson', email: 'sarah@email.com', avatar: '👩', role: 'Owner' },
  { id: '2', name: 'Mike Chen', email: 'mike@email.com', avatar: '👨', role: 'Editor' },
  { id: '3', name: 'Emma Davis', email: 'emma@email.com', avatar: '👩', role: 'Viewer' },
];

export function SharedFolderView({ folderName, folderIcon, folderColor, onBack }: SharedFolderViewProps) {
  return (
    <div className="flex flex-col h-full bg-background">
      <div className="sticky top-0 bg-background z-10 pt-safe pb-4 px-4 border-b border-border">
        <div className="flex items-center justify-between mb-1 mt-2">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center active:scale-90 transition-transform">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-xl font-semibold">Shared Access</h1>
              <p className="text-xs text-muted-foreground">{folderName}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 pb-20">
        <div className="bg-gradient-to-br from-chart-2/10 to-chart-2/5 rounded-2xl p-4 mb-4 border border-chart-2/20">
          <div className="flex items-start gap-3">
            <div className="text-2xl">👥</div>
            <div>
              <h3 className="font-semibold mb-1">Collaborative Shopping</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Share this folder with family or roommates. Everyone can add items and see updates in real-time.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold">Shared With ({sharedMembers.length})</h2>
          <button className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 active:scale-95 transition-transform">
            <UserPlus className="w-4 h-4" />
            Invite
          </button>
        </div>

        <div className="space-y-2">
          {sharedMembers.map((member) => (
            <div
              key={member.id}
              className="bg-card rounded-2xl p-4 border border-border flex items-center gap-3"
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center text-2xl flex-shrink-0">
                {member.avatar}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.email}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-xs px-3 py-1.5 rounded-full font-medium ${
                  member.role === 'Owner'
                    ? 'bg-primary/20 text-primary'
                    : member.role === 'Editor'
                    ? 'bg-chart-2/20 text-chart-2'
                    : 'bg-secondary text-foreground'
                }`}>
                  {member.role}
                </span>
                {member.role !== 'Owner' && (
                  <button className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center active:scale-90 transition-transform">
                    <Settings className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 bg-card rounded-2xl p-4 border border-border">
          <h3 className="font-semibold mb-3">Share Link</h3>
          <div className="flex gap-2">
            <input
              type="text"
              value="https://app.grocery.com/shared/abc123"
              readOnly
              className="flex-1 px-4 py-2.5 bg-input-background rounded-xl border-0 text-sm"
            />
            <button className="bg-primary text-primary-foreground px-4 py-2.5 rounded-xl font-medium active:scale-95 transition-transform">
              Copy
            </button>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            Anyone with this link can view and edit this folder
          </p>
        </div>

        <div className="mt-6 bg-card rounded-2xl p-4 border border-destructive/20">
          <h3 className="font-semibold mb-2 text-destructive">Danger Zone</h3>
          <button className="w-full bg-destructive/10 text-destructive py-3 rounded-xl font-medium active:scale-95 transition-transform">
            Stop Sharing
          </button>
        </div>
      </div>
    </div>
  );
}
