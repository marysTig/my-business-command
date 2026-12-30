export type FieldType =
  | "text"
  | "textarea"
  | "number"
  | "date"
  | "select"
  | "url"
  | "password"
  | "tags"
  | "progress"
  | "relation";

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  options?: readonly string[];
  relation?: string;
  required?: boolean;
  placeholder?: string;
  group?: string;
};

export const TASK_STATUSES = [
  "Backlog",
  "To Do",
  "In Progress",
  "Waiting",
  "Scheduled",
  "Done",
  "Blocked",
] as const;

export const TASK_BOARD_STATUSES = ["To Do", "In Progress", "Waiting", "Done"] as const;

export const TASK_PRIORITIES = ["Low", "Medium", "High", "Urgent"] as const;

export const WEBSITE_STATUSES = [
  "Lead",
  "Planned",
  "In Progress",
  "Waiting for Client",
  "Testing",
  "Completed",
  "Blocked",
] as const;

export const SAAS_STATUSES = [
  "Idea",
  "Planned",
  "In Development",
  "Waiting",
  "Ready",
  "Scheduled",
  "Completed",
  "Paused",
] as const;

export const PROPERTY_TYPES = [
  "Apartment",
  "Villa",
  "House",
  "Land",
  "Commercial",
  "Other",
] as const;

export const PROPERTY_STATUSES = [
  "Dataset",
  "Draft",
  "Published",
  "Reserved",
  "Sold",
  "Archived",
] as const;

export const CAR_BUYER_STATUSES = [
  "New",
  "Contacted",
  "Visit Planned",
  "Visited",
  "Negotiation",
  "Sold",
  "Lost",
] as const;

// Leads — prospection (par défaut en Algérie : wilayas, +213, DZD).
export const LEAD_SERVICES = [
  "Site web",
  "Boutique en ligne",
  "SEO",
  "Publicité",
  "Identité visuelle",
  "Application mobile",
  "Autre",
] as const;

export const LEAD_STATUSES = [
  "New",
  "Contacted",
  "Qualified",
  "Proposal",
  "Won",
  "Lost",
] as const;

export const VELORA_ORDER_STATUSES = [
  "New",
  "Confirmed",
  "In Financing",
  "Ready",
  "Delivered",
  "Cancelled",
] as const;

export const VELORA_FINANCING_STATUSES = [
  "None",
  "Applying",
  "Approved",
  "Declined",
  "Paid",
] as const;

export const VELORA_CURRENCIES = ["DZD", "EUR", "USD"] as const;

export const PRODUCT_TYPES = [
  "File",
  "Subscription",
  "Course",
  "Template",
  "Software",
  "Other",
] as const;

export const PRODUCT_STATUSES = ["Draft", "Active", "Archived"] as const;

export const PAYMENT_STATUSES = ["Pending", "Paid", "Failed", "Refunded"] as const;

export const ACCESS_STATUSES = ["Active", "Expired", "Revoked"] as const;

export const RESOURCE_CATEGORIES = [
  "UI inspiration",
  "Website",
  "Documentation",
  "Tool",
  "Tutorial",
  "Image resource",
  "Icon resource",
  "AI tool",
  "Marketing resource",
  "Other",
] as const;

export const CURRENCIES = ["USD", "EUR", "DZD", "GBP"] as const;

export const linkFields: Field[] = [
  { name: "client_website_id", label: "Client website", type: "relation", relation: "client_websites", group: "Links" },
  { name: "saas_project_id", label: "SaaS project", type: "relation", relation: "saas_projects", group: "Links" },
  { name: "digital_product_id", label: "Digital product", type: "relation", relation: "digital_products", group: "Links" },
];

export const taskFields: Field[] = [
  { name: "title", label: "Title", type: "text", required: true },
  { name: "description", label: "Description", type: "textarea" },
  { name: "status", label: "Status", type: "select", options: TASK_STATUSES },
  { name: "priority", label: "Priority", type: "select", options: TASK_PRIORITIES },
  { name: "due_date", label: "Due date", type: "date" },
  { name: "category", label: "Category", type: "text" },
  ...linkFields,
  { name: "notes", label: "Notes", type: "textarea" },
];

export const websiteFields: Field[] = [
  { name: "project_name", label: "Project name", type: "text", required: true },
  { name: "client_name", label: "Client name", type: "text", required: true },
  { name: "client_phone", label: "Client phone", type: "text" },
  { name: "client_email", label: "Client email", type: "text" },
  { name: "description", label: "Description", type: "textarea" },
  { name: "status", label: "Status", type: "select", options: WEBSITE_STATUSES },
  { name: "progress_percentage", label: "Progress", type: "progress" },
  { name: "start_date", label: "Start date", type: "date" },
  { name: "deadline", label: "Deadline", type: "date" },
  { name: "project_amount", label: "Project amount (somme projet)", type: "number" },
  { name: "amount_paid", label: "Amount paid (tranche versée)", type: "number" },
  { name: "website_url", label: "Website URL", type: "url" },
  { name: "github_url", label: "GitHub link", type: "url" },
  { name: "domain", label: "Domain", type: "text" },
  { name: "vercel_project", label: "Vercel project URL", type: "url" },
  { name: "supabase_project", label: "Backend project URL", type: "url" },
  { name: "client_password", label: "Client password", type: "password" },
  { name: "notes", label: "Notes", type: "textarea" },
];

export const saasFields: Field[] = [
  { name: "project_name", label: "Project name", type: "text", required: true },
  { name: "description", label: "Description", type: "textarea" },
  { name: "status", label: "Status", type: "select", options: SAAS_STATUSES },
  { name: "progress_percentage", label: "Progress", type: "progress" },
  { name: "start_date", label: "Start date", type: "date" },
  { name: "target_date", label: "Target date", type: "date" },
  { name: "repository_url", label: "Repository URL", type: "url" },
  { name: "production_url", label: "Production URL", type: "url" },
  { name: "vercel_url", label: "Vercel URL", type: "url" },
  { name: "contact_email", label: "Email", type: "text" },
  { name: "access_password", label: "Password", type: "password" },
  { name: "notes", label: "Notes", type: "textarea" },
];

export const carBuyerFields: Field[] = [
  { name: "name", label: "Name", type: "text", required: true },
  { name: "phone", label: "Phone number", type: "text" },
  { name: "address", label: "Address", type: "text" },
  { name: "visit_date", label: "Date de visite", type: "date" },
  { name: "car_interest", label: "Car they're interested in", type: "text" },
  { name: "status", label: "Status", type: "select", options: CAR_BUYER_STATUSES },
  { name: "notes", label: "Notes", type: "textarea" },
];

export const CAR_STATUSES = ["Not sold", "Sold"] as const;

// Cars for sale — « Car Buyers » → onglet « Cars ».
export const carFields: Field[] = [
  { name: "name", label: "Car name", type: "text", required: true, placeholder: "Clio 4, Golf 7…" },
  { name: "description", label: "Description", type: "textarea" },
  { name: "price", label: "Price (dinars)", type: "number" },
  { name: "sadek", label: "Sadek", type: "text" },
  { name: "my_price", label: "My price (dinars)", type: "number" },
  { name: "status", label: "Status", type: "select", options: CAR_STATUSES },
];

export const veloraClientFields: Field[] = [
  { name: "name", label: "Client name", type: "text", required: true },
  { name: "phone", label: "Phone number", type: "text" },
  { name: "email", label: "Email", type: "text" },
  { name: "address", label: "Address", type: "text" },
  { name: "city", label: "City", type: "text" },
  { name: "notes", label: "Notes", type: "textarea" },
];

export const veloraOrderFields: Field[] = [
  { name: "client_name", label: "Client", type: "text", required: true },
  { name: "item", label: "Item / car sold", type: "text", required: true },
  { name: "status", label: "Status", type: "select", options: VELORA_ORDER_STATUSES },
  { name: "order_date", label: "Order date", type: "date" },
  { name: "sold_at", label: "Date sold", type: "date" },
  { name: "sale_price", label: "Sale price (prix de vente)", type: "number" },
  { name: "expenses", label: "Expenses (dépenses)", type: "number" },
  { name: "currency", label: "Currency", type: "select", options: VELORA_CURRENCIES },
  { name: "deposit", label: "Deposit paid (apport)", type: "number" },
  { name: "financed_amount", label: "Financed amount", type: "number" },
  { name: "monthly_payment", label: "Monthly payment", type: "number" },
  { name: "term_months", label: "Term (months)", type: "number" },
  {
    name: "financing_status",
    label: "Financing status",
    type: "select",
    options: VELORA_FINANCING_STATUSES,
  },
  { name: "financing_org", label: "Bank / organism", type: "text" },
  { name: "notes", label: "Notes", type: "textarea" },
];

// Formulaire d'une nouvelle commande : client, article, montant de la vente, note.
export const veloraOrderCreateFields: Field[] = [
  { name: "client_name", label: "Client", type: "text", required: true },
  { name: "item", label: "Article", type: "text", required: true },
  { name: "sale_price", label: "Montant de la vente", type: "number" },
  { name: "notes", label: "Note", type: "textarea" },
];

export const veloraDistributionFields: Field[] = [
  { name: "name", label: "Nom", type: "text", required: true },
  { name: "quantity", label: "Quantité", type: "number" },
];

export const veloraDonationFields: Field[] = [
  { name: "name", label: "Nom", type: "text", required: true },
  { name: "quantity", label: "Nombre d'articles donnés", type: "number" },
];

export const veloraSettingFields: Field[] = [
  { name: "key", label: "Clé", type: "text", required: true },
  { name: "value", label: "Valeur", type: "number" },
];

export const veloraExpenseFields: Field[] = [
  { name: "label", label: "Dépense", type: "text", required: true },
  { name: "amount", label: "Montant", type: "number" },
  { name: "currency", label: "Devise", type: "select", options: VELORA_CURRENCIES },
  { name: "expense_date", label: "Date", type: "date" },
  { name: "category", label: "Catégorie", type: "text" },
  { name: "notes", label: "Notes", type: "textarea" },
];

// Blackchaine — clothing brand.
export const BLACKCHAINE_CATEGORIES = [
  "T-shirt",
  "Hoodie",
  "Sweat",
  "Pantalon",
  "Veste",
  "Casquette",
  "Accessoire",
  "Autre",
] as const;

export const BLACKCHAINE_PRODUCT_STATUSES = ["Draft", "Active", "Archived"] as const;

export const BLACKCHAINE_ORDER_STATUSES = [
  "New",
  "Confirmed",
  "Shipped",
  "Delivered",
  "Cancelled",
] as const;

export const BLACKCHAINE_CHANNELS = ["Instagram", "WhatsApp", "Boutique", "Site web", "Autre"] as const;

export const blackchaineProductFields: Field[] = [
  { name: "name", label: "Modèle", type: "text", required: true },
  { name: "category", label: "Catégorie", type: "select", options: BLACKCHAINE_CATEGORIES },
  { name: "sizes", label: "Tailles disponibles", type: "text", placeholder: "S, M, L, XL" },
  { name: "price", label: "Prix de vente", type: "number" },
  { name: "cost", label: "Coût de production", type: "number" },
  { name: "currency", label: "Devise", type: "select", options: VELORA_CURRENCIES },
  { name: "stock", label: "Stock", type: "number" },
  { name: "status", label: "Statut", type: "select", options: BLACKCHAINE_PRODUCT_STATUSES },
  { name: "image_url", label: "Photo (URL)", type: "url" },
  { name: "notes", label: "Notes", type: "textarea" },
];

export const blackchaineClientFields: Field[] = [
  { name: "name", label: "Client", type: "text", required: true },
  { name: "phone", label: "Téléphone", type: "text" },
  { name: "email", label: "Email", type: "text" },
  { name: "city", label: "Ville", type: "text" },
  { name: "address", label: "Adresse", type: "text" },
  { name: "size", label: "Taille habituelle", type: "text" },
  { name: "notes", label: "Notes", type: "textarea" },
];

export const blackchaineOrderFields: Field[] = [
  {
    name: "client_id",
    label: "Client",
    type: "relation",
    relation: "blackchaine_clients",
  },
  { name: "product_id", label: "Modèle", type: "relation", relation: "blackchaine_products" },
  { name: "item", label: "Article commandé", type: "text", required: true },
  { name: "size", label: "Taille", type: "text" },
  { name: "quantity", label: "Quantité", type: "number" },
  { name: "unit_price", label: "Prix unitaire", type: "number" },
  { name: "amount_paid", label: "Montant payé", type: "number" },
  { name: "currency", label: "Devise", type: "select", options: VELORA_CURRENCIES },
  { name: "status", label: "Statut", type: "select", options: BLACKCHAINE_ORDER_STATUSES },
  { name: "payment_status", label: "Paiement", type: "select", options: PAYMENT_STATUSES },
  { name: "channel", label: "Canal", type: "select", options: BLACKCHAINE_CHANNELS },
  { name: "order_date", label: "Date commande", type: "date" },
  { name: "delivery_date", label: "Date livraison", type: "date" },
  { name: "notes", label: "Notes", type: "textarea" },
];

// MYO — section séparée : commandes, revenu mensuel et dépenses.
export const myoOrderFields: Field[] = [
  { name: "name", label: "Nom complet", type: "text", required: true },
  { name: "address", label: "Adresse", type: "text" },
  { name: "phone", label: "Numéro client", type: "text" },
  { name: "item", label: "Quoi acheter", type: "text", required: true },
  { name: "price", label: "Prix (DZD)", type: "number" },
];

export const myoExpenseFields: Field[] = [
  { name: "label", label: "Nom de la dépense", type: "text", required: true },
  { name: "amount", label: "Prix (DZD)", type: "number", required: true },
];

export const myoRevenueFields: Field[] = [
  { name: "revenue_date", label: "Mois (une date du mois)", type: "date", required: true },
  { name: "amount", label: "Montant (DZD)", type: "number", required: true },
];

export const blackchaineExpenseFields: Field[] = [
  { name: "label", label: "Dépense", type: "text", required: true },
  { name: "amount", label: "Montant", type: "number" },
  { name: "currency", label: "Devise", type: "select", options: VELORA_CURRENCIES },
  { name: "expense_date", label: "Date", type: "date" },
  { name: "category", label: "Catégorie", type: "text" },
  { name: "supplier", label: "Fournisseur", type: "text" },
  { name: "notes", label: "Notes", type: "textarea" },
];

export const leadFields: Field[] = [
  { name: "name", label: "Entreprise", type: "text", required: true },
  { name: "email", label: "Email", type: "text" },
  { name: "phone", label: "Téléphone", type: "text", placeholder: "+213 …" },
  { name: "desired_city", label: "Ville / wilaya", type: "text", placeholder: "Alger, Oran, Constantine…" },
  { name: "service", label: "Service", type: "select", options: LEAD_SERVICES },
  { name: "desired_property_type", label: "Besoin", type: "text", placeholder: "Site web, refonte, boutique…" },
  { name: "budget", label: "Budget estimé (DZD)", type: "number" },
  { name: "source", label: "Source", type: "text", placeholder: "Google Maps, Facebook, annuaire…" },
  { name: "status", label: "Statut", type: "select", options: LEAD_STATUSES },
  { name: "notes", label: "Notes", type: "textarea" },
];

export const EXPENSE_CATEGORIES = [
  "Alimentation",
  "Transport",
  "Logement",
  "Factures",
  "Santé",
  "Famille",
  "Restaurant",
  "Loisirs",
  "Shopping",
  "Éducation",
  "Autre",
] as const;

export const personalExpenseFields: Field[] = [
  { name: "label", label: "Dépense", type: "text", required: true },
  { name: "amount", label: "Montant", type: "number", required: true },
  { name: "currency", label: "Devise", type: "select", options: VELORA_CURRENCIES },
  { name: "category", label: "Catégorie", type: "select", options: EXPENSE_CATEGORIES },
  { name: "expense_date", label: "Date", type: "date" },
  { name: "notes", label: "Notes", type: "textarea" },
];

export const productFields: Field[] = [
  { name: "product_name", label: "Product name", type: "text", required: true },
  { name: "description", label: "Description", type: "textarea" },
  { name: "product_type", label: "Type", type: "select", options: PRODUCT_TYPES },
  { name: "status", label: "Status", type: "select", options: PRODUCT_STATUSES },
  { name: "price", label: "Price", type: "number" },
  { name: "currency", label: "Currency", type: "select", options: CURRENCIES },
  { name: "google_drive_url", label: "Google Drive URL", type: "url" },
  { name: "landing_page_url", label: "Landing page URL", type: "url" },
  { name: "notes", label: "Notes", type: "textarea" },
];

export const customerFields: Field[] = [
  { name: "name", label: "Name", type: "text", required: true },
  { name: "email", label: "Email", type: "text" },
  { name: "phone", label: "Phone", type: "text" },
  { name: "product_id", label: "Product", type: "relation", relation: "digital_products" },
  { name: "product_type", label: "Product type", type: "select", options: PRODUCT_TYPES },
  { name: "purchase_date", label: "Purchase date", type: "date" },
  { name: "amount", label: "Amount", type: "number" },
  { name: "payment_status", label: "Payment status", type: "select", options: PAYMENT_STATUSES },
  { name: "access_status", label: "Access status", type: "select", options: ACCESS_STATUSES },
  { name: "expiration_date", label: "Expiration date", type: "date" },
  { name: "notes", label: "Notes", type: "textarea" },
];

export const saleFields: Field[] = [
  { name: "customer_id", label: "Customer", type: "relation", relation: "customers" },
  { name: "product_id", label: "Product", type: "relation", relation: "digital_products" },
  { name: "amount", label: "Amount", type: "number" },
  { name: "currency", label: "Currency", type: "select", options: CURRENCIES },
  { name: "payment_status", label: "Payment status", type: "select", options: PAYMENT_STATUSES },
  { name: "purchase_date", label: "Purchase date", type: "date" },
  { name: "notes", label: "Notes", type: "textarea" },
];

export const resourceFields: Field[] = [
  { name: "name", label: "Name", type: "text", required: true },
  { name: "url", label: "URL", type: "url" },
  { name: "category", label: "Category", type: "select", options: RESOURCE_CATEGORIES },
  { name: "description", label: "Description", type: "textarea" },
  { name: "tags", label: "Tags (comma separated)", type: "tags" },
  { name: "file_name", label: "File name", type: "text" },
  { name: "file_type", label: "File type", type: "text" },
  { name: "file_size", label: "File size (bytes)", type: "number" },
  ...linkFields,
  { name: "notes", label: "Notes", type: "textarea" },
];

/** Column used as the human label of a row, per table. */
export const labelColumn: Record<string, string> = {
  tasks: "title",
  client_websites: "project_name",
  saas_projects: "project_name",
  car_buyers: "name",
  cars: "name",
  velora_clients: "name",
  velora_distributions: "name",
  velora_donations: "name",
  velora_settings: "key",
  velora_orders: "item",
  velora_expenses: "label",
  blackchaine_products: "name",
  blackchaine_clients: "name",
  blackchaine_orders: "item",
  myo_orders: "name",
  myo_expenses: "label",
  myo_revenues: "revenue_date",
  blackchaine_expenses: "label",
  personal_expenses: "label",
  digital_products: "product_name",
  customers: "name",
  resources: "name",
  leads: "name",
};

export const searchColumns: Record<string, string[]> = {
  tasks: ["title", "description", "category", "notes"],
  client_websites: ["project_name", "client_name", "client_email", "domain", "description"],
  saas_projects: ["project_name", "description", "notes"],
  car_buyers: ["name", "phone", "address", "car_interest", "notes"],
  cars: ["name", "description", "sadek", "status"],
  velora_clients: ["name", "phone", "email", "address", "city", "notes"],
  velora_distributions: ["name"],
  velora_donations: ["name"],
  velora_settings: ["key"],
  velora_expenses: ["label", "category", "notes"],
  personal_expenses: ["label", "category", "notes"],
  velora_orders: ["client_name", "item", "financing_org", "notes", "status", "financing_status"],
  blackchaine_products: ["name", "category", "sizes", "notes"],
  blackchaine_clients: ["name", "phone", "email", "city", "address", "notes"],
  blackchaine_orders: ["item", "size", "channel", "status", "payment_status", "notes"],
  myo_orders: ["name", "address", "phone", "item"],
  myo_expenses: ["label"],
  blackchaine_expenses: ["label", "category", "supplier", "notes"],
  digital_products: ["product_name", "description", "notes"],
  customers: ["name", "email", "phone", "notes"],
  resources: ["name", "url", "category", "description", "notes"],
  leads: ["name", "email", "phone", "desired_city", "desired_property_type", "source", "notes"],
};

export const entityRoutes: Record<string, string> = {
  tasks: "/tasks",
  client_websites: "/websites",
  saas_projects: "/saas",
  car_buyers: "/cars",
  cars: "/cars",
  velora_clients: "/velora",
  velora_distributions: "/velora",
  velora_donations: "/velora",
  velora_settings: "/velora",
  velora_orders: "/velora",
  velora_expenses: "/velora",
  blackchaine_products: "/blackchaine",
  blackchaine_clients: "/blackchaine",
  blackchaine_orders: "/blackchaine",
  myo_orders: "/myo",
  myo_expenses: "/myo",
  myo_revenues: "/myo",
  blackchaine_expenses: "/blackchaine",
  personal_expenses: "/expenses",
  digital_products: "/products",
  customers: "/customers",
  resources: "/resources",
  leads: "/leads",
};

export const entityLabels: Record<string, string> = {
  tasks: "Tasks",
  client_websites: "Client Websites",
  saas_projects: "SaaS Projects",
  car_buyers: "Car Buyers",
  cars: "Cars",
  velora_clients: "Velora Clients",
  velora_distributions: "Velora Distributions",
  velora_donations: "Velora Dons",
  velora_settings: "Velora Settings",
  velora_orders: "Velora Orders",
  blackchaine_products: "Blackchaine Products",
  blackchaine_clients: "Blackchaine Clients",
  blackchaine_orders: "Blackchaine Orders",
  myo_orders: "MYO Commandes",
  myo_expenses: "MYO Dépenses",
  myo_revenues: "MYO Revenu mensuel",
  blackchaine_expenses: "Blackchaine Dépenses",
  personal_expenses: "Dépenses",
  digital_products: "Digital Products",
  customers: "Customers",
  resources: "Resources",
  leads: "Leads",
};

export const entityFields: Record<string, Field[]> = {
  tasks: taskFields,
  client_websites: websiteFields,
  saas_projects: saasFields,
  car_buyers: carBuyerFields,
  cars: carFields,
  velora_clients: veloraClientFields,
  velora_distributions: veloraDistributionFields,
  velora_donations: veloraDonationFields,
  velora_settings: veloraSettingFields,
  velora_orders: veloraOrderFields,
  velora_expenses: veloraExpenseFields,
  blackchaine_products: blackchaineProductFields,
  blackchaine_clients: blackchaineClientFields,
  blackchaine_orders: blackchaineOrderFields,
  myo_orders: myoOrderFields,
  myo_expenses: myoExpenseFields,
  myo_revenues: myoRevenueFields,
  blackchaine_expenses: blackchaineExpenseFields,
  personal_expenses: personalExpenseFields,
  digital_products: productFields,
  customers: customerFields,
  resources: resourceFields,
  sales: saleFields,
  leads: leadFields,
};
