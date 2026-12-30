import { createFileRoute } from "@tanstack/react-router";

import { CrudPage } from "@/components/crud-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatMoney, useRows } from "@/lib/db";

export const Route = createFileRoute("/_app/myo/")({
  head: () => ({
    meta: [
      { title: "MYO — My Business OS" },
      {
        name: "description",
        content: "MYO : nouvelles commandes, revenu mensuel et dépenses.",
      },
      { property: "og:title", content: "MYO — My Business OS" },
      {
        property: "og:description",
        content: "MYO : nouvelles commandes, revenu mensuel et dépenses.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MyoPage,
});

const CURRENCY = "DZD";

function monthKey(value?: string | null) {
  const match = /^(\d{4})-(\d{2})/.exec(String(value ?? ""));
  return match ? `${match[1]}-${match[2]}` : "";
}

function monthLabel(key: string) {
  const [year, month] = key.split("-").map(Number);
  const date = new Date(year ?? 1970, (month ?? 1) - 1, 1);
  return date.toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
}

// Revue mensuelle : revenus et dépenses regroupés par mois.
function useMonthlyReview() {
  const { data: revenues = [] } = useRows("myo_revenues", {});
  const { data: expenses = [] } = useRows("myo_expenses", {});

  const months = new Map<string, { revenue: number; expenses: number }>();
  const bucket = (key: string) => {
    if (!key) return null;
    let entry = months.get(key);
    if (!entry) {
      entry = { revenue: 0, expenses: 0 };
      months.set(key, entry);
    }
    return entry;
  };

  for (const row of revenues) {
    const entry = bucket(monthKey(row["revenue_date"] ?? row["created_at"]));
    if (entry) entry.revenue += Number(row["amount"] ?? 0);
  }
  for (const row of expenses) {
    const entry = bucket(monthKey(row["expense_date"] ?? row["created_at"]));
    if (entry) entry.expenses += Number(row["amount"] ?? 0);
  }

  const rows = [...months.entries()]
    .sort((a, b) => b[0].localeCompare(a[0]))
    .map(([key, value]) => ({ key, ...value, net: value.revenue - value.expenses }));
  const total = rows.reduce(
    (sum, row) => ({
      revenue: sum.revenue + row.revenue,
      expenses: sum.expenses + row.expenses,
    }),
    { revenue: 0, expenses: 0 },
  );

  return { rows, total };
}

function MyoStats() {
  const { data: orders = [] } = useRows("myo_orders", {});
  const { total } = useMonthlyReview();

  const stats = [
    { label: "Commandes", value: String(orders.length) },
    { label: "Revenu", value: formatMoney(total.revenue, CURRENCY) },
    { label: "Dépenses", value: formatMoney(total.expenses, CURRENCY) },
    { label: "Net", value: formatMoney(total.revenue - total.expenses, CURRENCY) },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label}>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-normal text-muted-foreground">
              {stat.label}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-semibold tabular-nums">{stat.value}</CardContent>
        </Card>
      ))}
    </div>
  );
}

function MonthlyReview() {
  const { rows } = useMonthlyReview();

  return (
    <Card data-testid="myo-monthly-review">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Revue mensuelle</CardTitle>
      </CardHeader>
      <CardContent>
        {rows.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Aucun revenu ni dépense pour le moment.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-muted-foreground">
                  <th className="py-2 pr-4 font-medium">Mois</th>
                  <th className="py-2 pr-4 font-medium">Revenu</th>
                  <th className="py-2 pr-4 font-medium">Dépenses</th>
                  <th className="py-2 font-medium">Net</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.key} className="border-b border-border/50 last:border-0">
                    <td className="py-2 pr-4 capitalize">{monthLabel(row.key)}</td>
                    <td className="py-2 pr-4 tabular-nums">{formatMoney(row.revenue, CURRENCY)}</td>
                    <td className="py-2 pr-4 tabular-nums">{formatMoney(row.expenses, CURRENCY)}</td>
                    <td className="py-2 tabular-nums font-medium">
                      {formatMoney(row.net, CURRENCY)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function MyoPage() {
  return (
    <Tabs defaultValue="commandes" className="space-y-4">
      <TabsList className="flex h-auto flex-wrap">
        <TabsTrigger value="commandes">Commandes</TabsTrigger>
        <TabsTrigger value="revenu">Revenu mensuel</TabsTrigger>
        <TabsTrigger value="depenses">Dépenses</TabsTrigger>
      </TabsList>

      <TabsContent value="commandes" className="space-y-6">
        <MyoStats />
        <CrudPage
          table="myo_orders"
          title="Commandes"
          description="Nouvelle commande : nom complet, adresse, numéro client, quoi acheter et prix."
          columns={[
            { key: "name", header: "Nom complet" },
            { key: "address", header: "Adresse" },
            { key: "phone", header: "Numéro client" },
            { key: "item", header: "Quoi acheter" },
            { key: "price", header: "Prix", render: (r) => formatMoney(r["price"], CURRENCY) },
          ]}
        />
      </TabsContent>

      <TabsContent value="revenu" className="space-y-6">
        <MonthlyReview />
        <CrudPage
          table="myo_revenues"
          title="Revenu mensuel"
          description="Ajoutez le montant gagné dans le mois. Choisissez une date dans ce mois."
          columns={[
            {
              key: "revenue_date",
              header: "Mois",
              render: (r) => {
                const key = monthKey(r["revenue_date"]);
                return key ? monthLabel(key) : "—";
              },
            },
            {
              key: "amount",
              header: "Montant",
              render: (r) => formatMoney(r["amount"], CURRENCY),
            },
          ]}
        />
      </TabsContent>

      <TabsContent value="depenses">
        <CrudPage
          table="myo_expenses"
          title="Dépenses"
          description="Nom de la dépense et prix."
          columns={[
            { key: "label", header: "Dépense" },
            {
              key: "amount",
              header: "Prix",
              render: (r) => formatMoney(r["amount"], CURRENCY),
            },
          ]}
        />
      </TabsContent>
    </Tabs>
  );
}
