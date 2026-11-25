import { createFileRoute } from "@tanstack/react-router";

import { CrudPage } from "@/components/crud-page";
import { EmailCampaignButton } from "@/components/email-campaign-button";
import { ExportLeadsButton } from "@/components/export-leads-button";
import { StatusBadge } from "@/components/status-badge";
import { PhoneWithWhatsApp, WhatsAppCheck, whatsappHref } from "@/components/whatsapp-link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useRows } from "@/lib/db";
import { LEAD_STATUSES } from "@/lib/entities";
import { LEAD_COUNTRIES, leadCountry } from "@/lib/leads";

export const Route = createFileRoute("/_app/leads/")({
  head: () => ({
    meta: [
      { title: "Leads — My Business OS" },
      { name: "description", content: "Prospects à contacter, budget estimé et avancement." },
      { property: "og:title", content: "Leads — My Business OS" },
      { property: "og:description", content: "Prospects à contacter, budget estimé et avancement." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LeadsPage,
});

const number = (value: unknown) => {
  const n = Number(value ?? 0);
  return Number.isFinite(n) ? n : 0;
};

function LeadStats() {
  const { data = [] } = useRows("leads", {});
  const pipeline = data.reduce((sum, row) => sum + number(row["budget"]), 0);
  const open = data.filter((row) => !["Won", "Lost"].includes(String(row["status"] ?? ""))).length;
  const won = data.filter((row) => row["status"] === "Won").length;
  const cities = new Set(
    data.map((row) => String(row["desired_city"] ?? "").trim()).filter(Boolean),
  ).size;
  // Seuls les mobiles algériens peuvent avoir WhatsApp : ils forment la liste à
  // trancher une fois, puis le compteur rappelle où en est le contrôle.
  const algerianMobiles = data.filter(
    (row) => leadCountry(row) === "Algérie" && whatsappHref(row["phone"], "Algérie"),
  );
  const whatsappChecked = algerianMobiles.filter((row) =>
    String(row["whatsapp_status"] ?? "").trim(),
  ).length;

  const stats = [
    { label: "Leads", value: String(data.length) },
    { label: "Budget estimé (DZD)", value: new Intl.NumberFormat("fr-FR").format(pipeline) },
    { label: "En cours", value: String(open) },
    { label: "Gagnés", value: String(won) },
    { label: "Villes / wilayas", value: String(cities) },
    {
      label: "WhatsApp vérifiés (Algérie)",
      value: `${whatsappChecked} / ${algerianMobiles.length}`,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {stats.map((stat) => (
        <Card key={stat.label} data-testid={`leads-stat-${stat.label.toLowerCase().replace(/[^a-z]+/g, "-")}`}>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-normal text-muted-foreground">{stat.label}</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-semibold tabular-nums">{stat.value}</CardContent>
        </Card>
      ))}
    </div>
  );
}

function LeadsPage() {
  const { data: allRows = [] } = useRows("leads", {});
  // La colonne arrive avec supabase/leads-whatsapp.sql : sans elle, on explique
  // au lieu d'afficher un sélecteur qui échouerait à l'enregistrement.
  const whatsappReady =
    allRows.length === 0 || allRows.some((row) => "whatsapp_status" in row);

  return (
    <div className="space-y-6">
      <LeadStats />
      {whatsappReady ? null : (
        <div
          data-testid="leads-whatsapp-setup"
          className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900"
        >
          La colonne « WhatsApp vérifié » s'active après avoir exécuté une seule fois{" "}
          <code className="font-mono">supabase/leads-whatsapp.sql</code> dans l'éditeur SQL
          Supabase.
        </div>
      )}
      <CrudPage
        table="leads"
        title="Leads"
        description="Prospects à contacter en Algérie : entreprise, contact, ville, budget et statut."
        statusField="status"
        statusOptions={LEAD_STATUSES}
        countryFilter={{ options: LEAD_COUNTRIES, match: (row, value) => leadCountry(row) === value }}
        selectFilters={[
          {
            label: "Statut WhatsApp",
            testid: "crud-wa-filter",
            options: [
              { value: "unchecked", label: "Non vérifié" },
              { value: "yes", label: "WhatsApp ✓" },
              { value: "no", label: "Pas de WhatsApp" },
            ],
            match: (row, value) =>
              value === "unchecked"
                ? !String(row["whatsapp_status"] ?? "").trim()
                : row["whatsapp_status"] === value,
          },
        ]}
        toolbar={
          <>
            <ExportLeadsButton fileName="leads-algerie" />
            <EmailCampaignButton defaultCountry="Algérie" />
          </>
        }
        columns={[
          { key: "name", header: "Entreprise" },
          { key: "email", header: "Email" },
          {
            key: "phone",
            header: "Téléphone / WhatsApp",
            render: (row) => (
              <PhoneWithWhatsApp value={row["phone"]} country={leadCountry(row)} />
            ),
          },
          {
            key: "whatsapp_status",
            header: "WhatsApp vérifié",
            render: (row) =>
              whatsappReady ? (
                <WhatsAppCheck row={row} />
              ) : (
                <span className="text-xs text-muted-foreground">SQL à exécuter</span>
              ),
          },
          { key: "desired_city", header: "Ville / wilaya" },
          { key: "service", header: "Service", className: "hidden md:table-cell" },
          { key: "desired_property_type", header: "Besoin", className: "hidden lg:table-cell" },
          {
            key: "budget",
            header: "Budget (DZD)",
            render: (row) => new Intl.NumberFormat("fr-FR").format(number(row["budget"])),
          },
          { key: "source", header: "Source", className: "hidden lg:table-cell" },
          { key: "status", header: "Statut", render: (row) => <StatusBadge value={row["status"]} /> },
        ]}
      />
    </div>
  );
}
