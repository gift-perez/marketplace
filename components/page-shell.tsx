import { Logo } from "./logo";

/** The logo above a page's content, for every page without a sidebar. */
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-[1560px] px-4 pt-5 pb-16 sm:px-8">
      <header className="mb-5">
        <Logo />
      </header>
      <main>{children}</main>
    </div>
  );
}
