import { Card } from "@/components/ui/card";
import {
  MessageCircle,
  Clock,
  Users,
  TrendingUp,
  Icon,
  PiIcon,
} from "lucide-react";

const iconMap = {
  MessageCircle,
  Clock,
  Users,
  TrendingUp,
};

interface StatsCardProps {
  title: string;
  value: number;
  icon: keyof typeof iconMap;
  trend: string;
}

export function StatsCard({ title, value, icon, trend }: StatsCardProps) {
  const Icon = iconMap[icon];

  return (
    <Card className="p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-3xl font-bold text-foreground mt-2">{value}</p>
          <p className="text-sm text-muted-foreground mt-2">{trend}</p>
        </div>
        <PiIcon className="w-8 h-8 text-primary opacity-60" />
      </div>
    </Card>
  );
}
