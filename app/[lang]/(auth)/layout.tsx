/** The pages before the dashboard: no menu, one task in the middle of the screen. */
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <div className="flex min-h-dvh flex-col">{children}</div>;
}
