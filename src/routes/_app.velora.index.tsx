import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { CrudPage } from "@/components/crud-page";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatDate, formatMoney, useRows, useSaveRow } from "@/lib/db";
import { VELORA_ORDER_STATUSES, veloraOrderCreateFields } from "@/lib/entities";

export const Route = createFileRoute("/_app/velora/")({
  head: () => ({
    meta: [
      { title: "Velora — My Business OS" },
      { name: "description", content: "Velora clients, orders, prices, expenses and financing." },
      { property: "og:title", content: "Velora — My Business OS" },
      {
        property: "og:description",
        content: "Velora clients, orders, prices, expenses and financing.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VeloraPage,
});

function VeloraStats() {
  const { data = [] } = useRows("velora_orders", {});
  const sum = (key: string) => data.reduce((total, row) => total + Number(row[key] ?? 0), 0);

  const sales = sum("sale_price");
  const expenses = sum("expenses");
  const currency = data[0]?.["currency"] ?? "DZD";

  const stats = [
    { label: "Orders", value: String(data.length) },
    { label: "Sales", value: formatMoney(sales, currency) },
    { label: "Expenses", value: formatMoney(expenses, currency) },
    { label: "Profit", value: formatMoney(sales - expenses, currency) },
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

const GROS_KEY = "gros_price";

function useGrosPrice() {
  const { data = [] } = useRows("velora_settings", {});
  const row = data.find((r) => r["key"] === GROS_KEY);
  const raw = row?.["value"];
  const value = raw === null || raw === undefined ? null : Number(raw);
  return { row, value };
}

function GrosSection() {
  const { row, value } = useGrosPrice();
  const save = useSaveRow("velora_settings");
  const [price, setPrice] = useState("");

  useEffect(() => {
    if (value !== null) setPrice(String(value));
  }, [value]);

  const valid = price !== "" && Number.isFinite(Number(price));
  const dirty = value === null ? price !== "" : Number(price) !== value;

  function submit() {
    if (!valid) return;
    save.mutate({
      ...(row ? { id: row["id"] } : {}),
      key: GROS_KEY,
      value: Number(price),
    });
  }

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Gros</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-wrap items-end gap-3">
        <div className="space-y-1.5">
          <Label htmlFor="gros_price">Prix une seule montre gros (DZD)</Label>
          <Input
            id="gros_price"
            data-testid="gros-price"
            type="number"
            min={0}
            step="any"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-52"
          />
        </div>
        <Button
          size="sm"
          data-testid="gros-save"
          onClick={submit}
          disabled={!valid || !dirty || save.isPending}
        >
          {save.isPending ? "Enregistrement…" : "Enregistrer"}
        </Button>
        <p className="text-sm text-muted-foreground" data-testid="gros-current">
          Prix actuel : {value !== null ? formatMoney(value, "DZD") : "—"}
        </p>
      </CardContent>
    </Card>
  );
}

const STOCK_KEY = "stock_qty";

function useStock() {
  const { data: settings = [] } = useRows("velora_settings", {});
  const { data: distributions = [] } = useRows("velora_distributions", {});
  const { data: orders = [] } = useRows("velora_orders", {});
  const row = settings.find((r) => r["key"] === STOCK_KEY);
  const raw = row?.["value"];
  const initial = raw === null || raw === undefined ? null : Number(raw);
  const distributed = distributions.reduce((total, r) => total + Number(r["quantity"] ?? 0), 0);
  const sold = orders.length;
  const remaining = initial === null ? null : initial - distributed - sold;
  return { row, initial, distributed, sold, remaining };
}

function StockSection() {
  const { row, initial, distributed, sold, remaining } = useStock();
  const save = useSaveRow("velora_settings");
  const [quantity, setQuantity] = useState("");

  useEffect(() => {
    if (initial !== null) setQuantity(String(initial));
  }, [initial]);

  const valid = quantity !== "" && Number.isFinite(Number(quantity));
  const dirty = initial === null ? quantity !== "" : Number(quantity) !== initial;

  function submit() {
    if (!valid) return;
    save.mutate({
      ...(row ? { id: row["id"] } : {}),
      key: STOCK_KEY,
      value: Number(quantity),
    });
  }

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Stock d'articles</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-wrap items-end gap-3">
        <div className="space-y-1.5">
          <Label htmlFor="stock_qty">Quantité d'articles</Label>
          <Input
            id="stock_qty"
            data-testid="stock-qty"
            type="number"
            min={0}
            step={1}
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="w-40"
          />
        </div>
        <Button
          size="sm"
          data-testid="stock-save"
          onClick={submit}
          disabled={!valid || !dirty || save.isPending}
        >
          {save.isPending ? "Enregistrement…" : "Enregistrer"}
        </Button>
        <p className="text-sm text-muted-foreground" data-testid="stock-current">
          Stock restant : {remaining !== null ? `${remaining} article${remaining === 1 ? "" : "s"}` : "—"}
          {" "}(initial {initial ?? "—"} − distribué {distributed} − commandes {sold})
        </p>
      </CardContent>
    </Card>
  );
}

function DistribueTab() {
  const { data = [] } = useRows("velora_distributions", {});
  const { value: gros } = useGrosPrice();
  const num = (row: Record<string, any>, key: string) => Number(row[key] ?? 0);
  const profit = (row: Record<string, any>): number | null =>
    gros === null ? null : num(row, "price") - num(row, "quantity") * gros;
  const totalMontant = data.reduce((total, row) => total + num(row, "price"), 0);
  const totalBenefice = data.reduce((total, row) => total + (profit(row) ?? 0), 0);

  return (
    <div className="space-y-6">
      <StockSection />
      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-normal text-muted-foreground">
              Montant total
            </CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-semibold tabular-nums" data-testid="distribue-total-montant">
            {formatMoney(totalMontant, "DZD")}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-normal text-muted-foreground">
              Bénéfice total
            </CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-semibold tabular-nums" data-testid="distribue-total-benefice">
            {gros === null ? "—" : formatMoney(totalBenefice, "DZD")}
          </CardContent>
        </Card>
      </div>
      <CrudPage
        table="velora_distributions"
        title="Distribué"
        description="Articles distribués : nom, quantité, prix et bénéfice."
        columns={[
          { key: "name", header: "Nom" },
          { key: "quantity", header: "Quantité" },
          { key: "price", header: "Prix", render: (r: any) => formatMoney(r["price"], "DZD") },
          {
            key: "profit",
            header: "Bénéfice",
            render: (r: any) => {
              const p = profit(r);
              return p === null ? "—" : formatMoney(p, "DZD");
            },
          },
        ]}
      />
    </div>
  );
}

function VeloraPage() {
  const clients = useRows("velora_clients", {});
  const clientName = (id?: string) =>
    (clients.data ?? []).find((row) => row["id"] === id)?.["name"] ?? "—";
  const money = (key: string) => (row: Record<string, any>) => formatMoney(row[key], row["currency"]);
  const item = { key: "item", header: "Article" };
  const client = { key: "client_id", header: "Client", render: (row: Record<string, any>) => clientName(row["client_id"]) };
  const orderPage = (title: string, description: string, columns: any[], status = false, newFields?: any[]) => (
    <CrudPage
      table="velora_orders"
      title={title}
      description={description}
      detailPath="/velora/$id"
      newFields={newFields}
      {...(status ? { statusField: "status", statusOptions: VELORA_ORDER_STATUSES } : {})}
      columns={columns}
    />
  );

  return (
    <Tabs defaultValue="commandes" className="space-y-4">
      <TabsList className="flex h-auto flex-wrap">
        <TabsTrigger value="clients">Clients</TabsTrigger>
        <TabsTrigger value="commandes">Commandes</TabsTrigger>
        <TabsTrigger value="financement">Gestion financement</TabsTrigger>
        <TabsTrigger value="vendu">Vendu avec prix</TabsTrigger>
        <TabsTrigger value="depenses">Dépenses</TabsTrigger>
        <TabsTrigger value="distribue">Distribué</TabsTrigger>
      </TabsList>

      <TabsContent value="clients">
        <CrudPage
          table="velora_clients"
          title="Clients"
          description="Tous les clients Velora et leurs coordonnées."
          columns={[
            { key: "name", header: "Client" },
            { key: "phone", header: "Téléphone" },
            { key: "city", header: "Ville" },
            { key: "address", header: "Adresse" },
            { key: "email", header: "Email" },
          ]}
        />
      </TabsContent>

      <TabsContent value="commandes" className="space-y-6">
        <StockSection />
        <VeloraStats />
        {orderPage("Commandes", "Toutes les commandes et leur statut.", [
          item, client,
          { key: "order_date", header: "Date commande", render: (r: any) => formatDate(r["order_date"]) },
          { key: "status", header: "Statut", render: (r: any) => <StatusBadge value={r["status"]} /> },
        ], true, veloraOrderCreateFields)}
      </TabsContent>

      <TabsContent value="financement">
        {orderPage("Gestion financement", "Apport, montant financé, mensualités et banque.", [
          item, client,
          { key: "deposit", header: "Apport", render: money("deposit") },
          { key: "financed_amount", header: "Financé", render: money("financed_amount") },
          { key: "monthly_payment", header: "Mensualité", render: money("monthly_payment") },
          { key: "term_months", header: "Durée (mois)" },
          { key: "financing_org", header: "Banque" },
          { key: "financing_status", header: "Statut", render: (r: any) => <StatusBadge value={r["financing_status"]} /> },
        ])}
      </TabsContent>

      <TabsContent value="vendu">
        {orderPage("Vendu avec prix", "Ce qui a été vendu, quand et à quel prix.", [
          item, client,
          { key: "sold_at", header: "Date de vente", render: (r: any) => formatDate(r["sold_at"]) },
          { key: "sale_price", header: "Prix de vente", render: money("sale_price") },
          { key: "profit", header: "Bénéfice", render: (r: any) => formatMoney(Number(r["sale_price"] ?? 0) - Number(r["expenses"] ?? 0), r["currency"]) },
        ])}
      </TabsContent>

      <TabsContent value="depenses" className="space-y-6">
        <GrosSection />
        <CrudPage
          table="velora_expenses"
          title="Dépenses"
          description="Toutes les dépenses de Velora."
          columns={[
            { key: "label", header: "Dépense" },
            { key: "category", header: "Catégorie" },
            { key: "expense_date", header: "Date", render: (r) => formatDate(r["expense_date"]) },
            { key: "amount", header: "Montant", render: money("amount") },
            { key: "notes", header: "Notes" },
          ]}
        />
      </TabsContent>

      <TabsContent value="distribue">
        <DistribueTab />
      </TabsContent>
    </Tabs>
  );
}
