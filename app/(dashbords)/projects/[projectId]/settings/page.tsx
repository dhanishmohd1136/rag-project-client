"use client";

import ProjectPage from "../page";

interface ProjectSettingsPageProps {
  params: Promise<{
    projectId?: string;
    projectid?: string;
  }>;
}

export default function ProjectSettingsPage({
  params,
}: ProjectSettingsPageProps) {
  return <ProjectPage key="settings" params={params} initialTab="settings" />;
}
