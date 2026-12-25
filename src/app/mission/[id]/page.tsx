import React from "react";
import { MissionWorkspace } from "@/components/missions/mission-workspace";

export function generateStaticParams() {
  return [{ id: "1" }, { id: "2" }, { id: "3" }, { id: "4" }, { id: "5" }];
}

export default async function MissionFocusPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <MissionWorkspace missionId={id} />;
}
