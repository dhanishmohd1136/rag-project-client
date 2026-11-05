"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

import { ProjectsGrid } from "@/components/projects/ProjectsGrid";
import { CreateProjectModal } from "@/components/projects/CreateProjectModal";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { Project } from "@/lib/types";
import { apiClient } from "@/lib/api";

import toast from "react-hot-toast";

export default function ProjectsPage() {
  // Data state
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // UI State
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // Modal State
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [isCreating, setIsCreating] = useState(false);

  const { getToken, userId } = useAuth();
  const router = useRouter();

  // Business Logic
  const loadProjects = async () => {
    if (!userId) return;
    try {
      setLoading(true);
      setError(null);
      const token = await getToken();
      const result = await apiClient.get("/api/projects", token);
      setProjects(result.data || []);
    } catch (err: any) {
      console.error("Error loading projects:", err);
      setError("Failed to load projects");
      toast.error("Failed to load projects");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, [userId]);

  const createProject = async (name: string, description: string) => {
    if (!userId) return;
    try {
      setIsCreating(true);
      const token = await getToken();
      const result = await apiClient.post(
        "/api/projects",
        { name, description },
        token
      );
      const newProject = result.data;
      setProjects((prev) => [newProject, ...prev]);
      setShowCreateModal(false);
      toast.success("Project created successfully!");
    } catch (err: any) {
      console.error("Failed to create project:", err);
      toast.error("Failed to create project");
    } finally {
      setIsCreating(false);
    }
  };

  const handleProjectClick = async (projectId: string) => {
    router.push(`/projects/${projectId}`);
  };

  const handleOpenModal = () => {
    setShowCreateModal(true);
  };

  const handleDeleteProject = async (projectId: string) => {
    if (!userId) return;
    try {
      const token = await getToken();
      await apiClient.delete(`/api/projects/${projectId}`, token);
      setProjects((prev) => prev.filter((p) => p.id !== projectId));
      toast.success("Project deleted successfully!");
    } catch (err: any) {
      console.error("Failed to delete project:", err);
      toast.error("Failed to delete project");
    }
  };

  return (
    <div>
      <ProjectsGrid
        projects={projects}
        loading={loading}
        error={error}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onProjectClick={handleProjectClick}
        onDeleteProject={handleDeleteProject}
        onCreateProject={handleOpenModal}
      />
      <CreateProjectModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreateProject={createProject}
        isLoading={isCreating}
      />
    </div>
  );
}
