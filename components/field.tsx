import { cn } from "@/lib/utils";

/**
 * A field with its label inside the box, as in the mockup. The label moves up
 * once there is text, so inputs need `placeholder=" "` for CSS to tell.
 * A select always shows a value, so its label stays up.
 */
export function Field({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label
      className={cn(
        "group relative block",
        "[&>:is(input,textarea,select)]:field [&>:is(input,textarea,select)]:w-full [&>:is(input,select)]:h-16 [&>:is(input,textarea)]:px-4 [&>:is(input,textarea,select)]:pt-6 [&>select]:px-3 [&>textarea]:block [&>textarea]:resize-y [&>textarea]:pt-8",
        className,
      )}
    >
      {children}
      <span className="pointer-events-none absolute top-2 left-4 text-sm text-muted-foreground transition-[top,font-size] group-has-[:is(input,textarea):placeholder-shown:not(:focus)]:top-[18px] group-has-[:is(input,textarea):placeholder-shown:not(:focus)]:text-lg">
        {label}
      </span>
    </label>
  );
}
