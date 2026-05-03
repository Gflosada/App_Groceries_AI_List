interface CategoryPillProps {
  label: string;
  icon: string;
  isActive?: boolean;
  onClick?: () => void;
}

export function CategoryPill({ label, icon, isActive = false, onClick }: CategoryPillProps) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2.5 rounded-full whitespace-nowrap transition-all active:scale-95 ${
        isActive
          ? 'bg-primary text-primary-foreground shadow-sm'
          : 'bg-secondary text-foreground'
      }`}
    >
      <span className="text-lg">{icon}</span>
      <span className="font-medium text-sm">{label}</span>
    </button>
  );
}
