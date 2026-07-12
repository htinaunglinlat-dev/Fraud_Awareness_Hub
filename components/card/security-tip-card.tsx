import {
  type LucideIcon,
  Info,
  AlertTriangle,
  ShieldAlert,
  CheckCircle,
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type SecurityTipCardProps = {
  Icon?: LucideIcon;
  title: string;
  description: string;
  type?: "info" | "warning" | "danger" | "success";
  className?: string;
};

const typeStyles = {
  info: {
    border: "border-blue-500/55",
    bg: "bg-blue-500/20",
    iconText: "text-blue-500",
    titleText: "text-blue-500",
    defaultIcon: Info,
  },
  warning: {
    border: "border-yellow-500/55",
    bg: "bg-yellow-500/20",
    iconText: "text-yellow-500",
    titleText: "text-yellow-500",
    defaultIcon: AlertTriangle,
  },
  danger: {
    border: "border-red-500/55",
    bg: "bg-red-500/20",
    iconText: "text-red-500",
    titleText: "text-red-500",
    defaultIcon: ShieldAlert,
  },
  success: {
    border: "border-green-500/55",
    bg: "bg-green-500/20",
    iconText: "text-green-500",
    titleText: "text-green-500",
    defaultIcon: CheckCircle,
  },
};

export function SecurityTipCard({
  Icon,
  title,
  description,
  type = "info",
  className,
}: SecurityTipCardProps) {
  const styles = typeStyles[type];
  const IconComponent = Icon ?? styles.defaultIcon;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn(
        "flex items-start gap-5 rounded-xl p-4 mb-8 border-2 shadow-lg backdrop-blur-3xl backdrop-saturate-150",
        styles.border,
        styles.bg,
        className,
      )}
    >
      <IconComponent className={cn("size-10 shrink-0", styles.iconText)} />
      <div>
        <h2 className={cn("font-semibold text-2xl", styles.titleText)}>
          {title}
        </h2>
        <p className="text-slate-300 mt-1">{description}</p>
      </div>
    </motion.div>
  );
}
