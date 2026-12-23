import { Panel } from "./Panel";

export function Stat({ name, value, children }: { name: string; value: string; children?: React.ReactNode }) {
  return (
    <Panel>
      <p className="text-muted">{name}</p>
      <p className="mt-1 text-2xl font-bold break-words">{value}</p>
      {children && <div className="mt-2 text-sm text-muted">{children}</div>}
    </Panel>
  );
}
