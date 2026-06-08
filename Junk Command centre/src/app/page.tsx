import { CommandCentre } from "@/components/CommandCentre";
import { AppShell } from "@/components/AppShell";
import { getCommandCentrePage } from "@/lib/pages";

export default function Home() {
  return (
    <AppShell activeSlug="command-centre">
      <CommandCentre page={getCommandCentrePage()} />
    </AppShell>
  );
}
