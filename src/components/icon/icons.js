// The icons we use, from Lucide. The name says what it means here, and not how it looks.
// If you add one, also add it to the list in ana-icon.js.
import {
  Bell,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ExternalLink,
  Eye,
  EyeOff,
  Info,
  Minus,
  Pencil,
  Plus,
  Search,
  Settings,
  Trash2,
  TriangleAlert,
  User,
  X,
} from 'lucide';

export const icons = {
  add: Plus,
  back: ChevronLeft,
  check: Check,
  close: X,
  collapse: ChevronUp,
  delete: Trash2,
  edit: Pencil,
  external: ExternalLink,
  hide: EyeOff,
  info: Info,
  less: Minus,
  next: ChevronRight,
  notifications: Bell,
  open: ChevronDown,
  search: Search,
  settings: Settings,
  show: Eye,
  user: User,
  warning: TriangleAlert,
};

// These icons change shape into each other. All other icons switch at once.
// Only add a pair that looks alike, because the shape in the middle is a mess if they do not.
// Try a pair first in the story Experiments/Morphing icons.
export const pairs = [
  ['show', 'hide'],
  ['add', 'close'],
  ['open', 'collapse'],
];
