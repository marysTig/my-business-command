import {
  Briefcase,
  Car,
  CheckSquare,
  Globe,
  Gem,
  Library,
  Package,
  Plus,
  Shirt,
  ShoppingBag,
  Target,
  Users,
} from "lucide-react";
import { useState } from "react";

import { EntityFormDialog } from "@/components/entity-form";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const items = [
  { table: "tasks", label: "Add Task", icon: CheckSquare },
  { table: "client_websites", label: "Add Client Website", icon: Globe },
  { table: "saas_projects", label: "Add SaaS Project", icon: Briefcase },
  { table: "cars", label: "Add Car", icon: Car },
  { table: "car_buyers", label: "Add Car Buyer", icon: Car },
  { table: "velora_orders", label: "Add Velora Order", icon: Gem },
  { table: "digital_products", label: "Add Digital Product", icon: Package },
  { table: "customers", label: "Add Customer", icon: Users },
  { table: "leads", label: "Add Lead", icon: Target },
  { table: "blackchaine_products", label: "Add Blackchaine Product", icon: Shirt },
  { table: "blackchaine_orders", label: "Add Blackchaine Order", icon: Shirt },
  { table: "blackchaine_clients", label: "Add Blackchaine Client", icon: Shirt },
  { table: "myo_orders", label: "Add MYO Order", icon: ShoppingBag },
  { table: "myo_expenses", label: "Add MYO Expense", icon: ShoppingBag },
  { table: "resources", label: "Add Resource", icon: Library },
] as const;

export function QuickAdd() {
  const [table, setTable] = useState<string | null>(null);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button size="sm" className="gap-1.5">
            <Plus className="size-4" />
            Add
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          {items.map((item) => (
            <DropdownMenuItem key={item.table} onSelect={() => setTable(item.table)}>
              <item.icon className="mr-2 size-4 text-muted-foreground" />
              {item.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {table ? (
        <EntityFormDialog
          table={table}
          open={Boolean(table)}
          onOpenChange={(open) => {
            if (!open) setTable(null);
          }}
          title={items.find((i) => i.table === table)?.label ?? "New entry"}
        />
      ) : null}
    </>
  );
}
