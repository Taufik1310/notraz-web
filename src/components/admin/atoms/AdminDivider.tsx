
type AdminDividerProps = {
  className?: string;
};

export default function AdminDivider({ className = "" }: AdminDividerProps) {
  return <div aria-hidden="true" className={`border-t border-black/15 ${className}`} />;
}
