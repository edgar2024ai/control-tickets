import { Organizer } from "@/shared/types";

export interface OrganizerCardProps {
  organizer: Organizer;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}
