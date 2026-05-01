import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { X, ExternalLink } from "lucide-react";

interface Project {
  title: string;
  image: string;
  label: string;
  url: string;
}

interface ProjectModalProps {
  isOpen: boolean;
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal = ({ isOpen, project, onClose }: ProjectModalProps) => {
  if (!project) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] p-0 overflow-hidden bg-white border-0 rounded-lg shadow-2xl">
        <DialogHeader className="flex flex-row items-center justify-between p-4 sm:p-6 bg-white border-b border-gray-200">
          <div className="flex-1">
            <DialogTitle className="text-xl sm:text-2xl text-gray-900">
              {project.title}
            </DialogTitle>
            <p className="text-sm text-gray-500 mt-1">{project.label}</p>
          </div>
          <div className="flex items-center gap-2 ml-4">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title="Open in new tab"
            >
              <ExternalLink size={20} className="text-gray-600" />
            </a>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Close"
            >
              <X size={20} className="text-gray-600" />
            </button>
          </div>
        </DialogHeader>

        <div className="w-full h-[calc(90vh-120px)] bg-gray-50 relative overflow-hidden">
          <iframe
            src={project.url}
            title={project.title}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          />
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-transparent to-white/5" />
        </div>
      </DialogContent>
    </Dialog>
  );
};
