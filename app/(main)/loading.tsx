export default function MainLoading() {
  return (
    <div className="space-y-6">
      <div className="h-64 animate-pulse rounded-[36px] bg-white/70" />
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="h-60 animate-pulse rounded-[28px] bg-white/70" />
        <div className="h-60 animate-pulse rounded-[28px] bg-white/70" />
      </div>
    </div>
  );
}
