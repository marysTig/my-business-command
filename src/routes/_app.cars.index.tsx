import { createFileRoute } from "@tanstack/react-router";

import { CrudPage } from "@/components/crud-page";
import { StatusBadge } from "@/components/status-badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatDate, formatMoney } from "@/lib/db";
import { CAR_BUYER_STATUSES, CAR_STATUSES } from "@/lib/entities";

export const Route = createFileRoute("/_app/cars/")({
  head: () => ({
    meta: [
      { title: "Cars — My Business OS" },
      { name: "description", content: "Cars for sale, and clients interested in buying one." },
      { property: "og:title", content: "Cars — My Business OS" },
      { property: "og:description", content: "Cars for sale, and clients interested in buying one." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CarsPage,
});

function CarsPage() {
  return (
    <Tabs defaultValue="cars" className="space-y-4">
      <TabsList className="flex h-auto flex-wrap">
        <TabsTrigger value="cars" data-testid="cars-tab">Cars</TabsTrigger>
        <TabsTrigger value="buyers" data-testid="car-buyers-tab">Car Buyers</TabsTrigger>
      </TabsList>

      <TabsContent value="cars">
        <CrudPage
          table="cars"
          title="Cars"
          description="The cars you have for sale, with their price (dinars), sadek, your price (dinars) and status."
          statusField="status"
          statusOptions={CAR_STATUSES}
          columns={[
            { key: "name", header: "Car" },
            { key: "description", header: "Description" },
            { key: "price", header: "Price", render: (r) => formatMoney(r["price"]) },
            { key: "sadek", header: "Sadek" },
            { key: "my_price", header: "My price", render: (r) => formatMoney(r["my_price"]) },
            { key: "status", header: "Status", render: (r) => <StatusBadge value={r["status"]} /> },
          ]}
        />
      </TabsContent>

      <TabsContent value="buyers">
        <CrudPage
          table="car_buyers"
          title="Car Buyers"
          description="Clients interested in buying a car, with their contact details and visit date."
          statusField="status"
          statusOptions={CAR_BUYER_STATUSES}
          columns={[
            { key: "name", header: "Client" },
            { key: "phone", header: "Phone" },
            { key: "address", header: "Address" },
            { key: "car_interest", header: "Car" },
            { key: "visit_date", header: "Date de visite", render: (r) => formatDate(r["visit_date"]) },
            { key: "status", header: "Status", render: (r) => <StatusBadge value={r["status"]} /> },
          ]}
        />
      </TabsContent>
    </Tabs>
  );
}
