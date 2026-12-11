import {
  Coffee,
  CupSoda,
  Gamepad2,
  GlassWater,
  Moon,
  Pizza,
  Popcorn,
  Sandwich,
  Soup,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MENU, formatPrice, type MenuIcon } from "@/lib/club";

const ICONS: Record<MenuIcon, LucideIcon> = {
  energy: Zap,
  soda: CupSoda,
  coffee: Coffee,
  water: GlassWater,
  chips: Popcorn,
  sandwich: Sandwich,
  pizza: Pizza,
  noodles: Soup,
  gamer: Gamepad2,
  duo: Users,
  night: Moon,
};

export function MenuTabs() {
  return (
    <Tabs defaultValue={MENU[0]?.id ?? ""}>
      <TabsList className="h-auto flex-wrap justify-start gap-2 bg-transparent p-0">
        {MENU.map((category) => (
          <TabsTrigger
            key={category.id}
            value={category.id}
            className="rounded-full border border-border px-5 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-muted-foreground hover:text-neon data-[state=active]:bg-neon data-[state=active]:text-neon-foreground data-[state=active]:glow-cyan"
          >
            {category.name}
          </TabsTrigger>
        ))}
      </TabsList>
      {MENU.map((category) => (
        <TabsContent key={category.id} value={category.id} className="mt-8">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {category.items.map((item) => {
              const Icon = ICONS[item.icon];
              return (
                <li
                  key={item.name}
                  className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:glow-cyan"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl border bg-background text-neon glow-purple">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold leading-tight">{item.name}</span>
                    {item.note && (
                      <span className="mt-0.5 block text-xs text-muted-foreground">{item.note}</span>
                    )}
                  </span>
                  <span className="font-display text-lg font-black text-neon">{formatPrice(item.price)}</span>
                </li>
              );
            })}
          </ul>
        </TabsContent>
      ))}
    </Tabs>
  );
}
