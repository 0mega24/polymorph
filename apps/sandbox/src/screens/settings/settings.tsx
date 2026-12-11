import { Button, Cluster, Spinner, toast } from "@omega24/polymorph";
import { useState } from "react";
import type { ReactElement } from "react";

import { AdvancedCard } from "./advanced-card.tsx";
import { AppearanceCard } from "./appearance-card.tsx";
import { DangerZone } from "./danger-zone.tsx";
import { NotificationsCard } from "./notifications-card.tsx";
import { ProfileCard } from "./profile-card.tsx";

function SaveBar(): ReactElement {
  const [saving, setSaving] = useState(false);
  const save = (): void => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast.success("Settings saved");
    }, 900);
  };
  return (
    <Cluster justify="end" gap="sm">
      <Button variant="ghost">Discard</Button>
      <Button onClick={save} disabled={saving}>
        {saving ? <Spinner label="Saving" /> : null}
        Save changes
      </Button>
    </Cluster>
  );
}

/** One column on phones, two on laptops, three at 1440p/4K. */
export function Settings(): ReactElement {
  return (
    <div className="grid gap-6">
      <div className="grid items-start gap-6 large:grid-cols-2 wide:grid-cols-3">
        <ProfileCard />
        <NotificationsCard />
        <AppearanceCard />
        <AdvancedCard />
        <DangerZone />
      </div>
      <SaveBar />
    </div>
  );
}
