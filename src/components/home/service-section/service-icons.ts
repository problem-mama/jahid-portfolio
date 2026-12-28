import {
  BarChart3,
  Heart,
  Home,
  Moon,
  Music,
  ShoppingCart,
  Snowflake,
  Sparkles,
  Star,
  Video,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIcon } from "@/lib/content/schema";

export const serviceIcons: Record<ServiceIcon, LucideIcon> = {
  home: Home,
  moon: Moon,
  snowflake: Snowflake,
  sparkles: Sparkles,
  chart: BarChart3,
  cart: ShoppingCart,
  video: Video,
  music: Music,
  heart: Heart,
  star: Star,
};
