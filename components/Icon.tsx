import {
  FlaskConical, Leaf, Factory, Lightbulb, Users, Wheat, Beef, Fish, Cog,
  Sprout, Store, Building2, Heart, TrendingUp, Globe, Briefcase,
} from 'lucide-react';
import type { IconKey } from '@/lib/content';

const map = {
  flask: FlaskConical, leaf: Leaf, factory: Factory, lightbulb: Lightbulb, users: Users,
  wheat: Wheat, beef: Beef, fish: Fish, cog: Cog, sprout: Sprout, store: Store,
  building: Building2, heart: Heart, trending: TrendingUp, globe: Globe, briefcase: Briefcase,
} as const;

export function Icon({ name, size = 22 }: { name: IconKey; size?: number }) {
  const C = map[name];
  return <C size={size} strokeWidth={1.75} aria-hidden="true" />;
}
