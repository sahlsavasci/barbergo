type ErrorStateProps = {
  description: string;
  title?: string;
};

export function ErrorState({
  description,
  title = "Something went wrong",
}: ErrorStateProps) {
  return (
    <div className="rounded-[24px] border border-[rgba(177,69,59,0.18)] bg-[rgba(177,69,59,0.08)] p-5">
      <p className="font-semibold text-danger">{title}</p>
      <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
    </div>
  );
}
