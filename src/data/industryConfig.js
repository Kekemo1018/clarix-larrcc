export const industryConfig = {
  "Produce Farm": {
    kpis: [
      { id: "revenue", label: "Harvest Revenue", description: "vs last season", prefix: "$", suffix: "" },
      { id: "expenses", label: "Input Costs", description: "vs last season", prefix: "$", suffix: "" },
      { id: "netProfit", label: "Crop Margin", description: "vs last season", prefix: "$", suffix: "" },
      { id: "clients", label: "Active Crops", description: "this season", prefix: "", suffix: "" }
    ],
    chartLabels: {
      revenue: "Crop Income",
      expenses: "Input Costs",
      barTitle: "Costs by Category",
      lineTitle: "Crop Income vs Input Costs"
    },
    terminology: { clients: "Buyers", entry: "Harvest", period: "Season" },
    morningNumber: { label: "This Week's Harvest Value", sublabel: "vs same week last season" }
  },
  "Hair Salon": {
    kpis: [
      { id: "revenue", label: "Chair Revenue", description: "vs last month", prefix: "$", suffix: "" },
      { id: "expenses", label: "Product & Supply Cost", description: "vs last month", prefix: "$", suffix: "" },
      { id: "netProfit", label: "Net Per Stylist", description: "vs last month", prefix: "$", suffix: "" },
      { id: "clients", label: "Appointments", description: "this month", prefix: "", suffix: "" }
    ],
    chartLabels: {
      revenue: "Service Income",
      expenses: "Supply Costs",
      barTitle: "Costs by Category",
      lineTitle: "Service Income vs Supply Costs"
    },
    terminology: { clients: "Clients", entry: "Appointment", period: "Month" },
    morningNumber: { label: "Today's Chair Revenue", sublabel: "vs same day last week" }
  },
  "Construction": {
    kpis: [
      { id: "revenue", label: "Project Billings", description: "vs last month", prefix: "$", suffix: "" },
      { id: "expenses", label: "Materials Cost", description: "vs last month", prefix: "$", suffix: "" },
      { id: "netProfit", label: "Labor Cost", description: "vs last month", prefix: "$", suffix: "" },
      { id: "clients", label: "Active Projects", description: "in progress", prefix: "", suffix: "" }
    ],
    chartLabels: {
      revenue: "Project Billings",
      expenses: "Field Costs",
      barTitle: "Cost Breakdown",
      lineTitle: "Project Billings vs Field Costs"
    },
    terminology: { clients: "Contracts", entry: "Job", period: "Month" },
    morningNumber: { label: "Quoted vs Actual Margin", sublabel: "across all active projects" }
  },
  "default": {
    kpis: [
      { id: "revenue", label: "Total Revenue", description: "vs last month", prefix: "$", suffix: "" },
      { id: "expenses", label: "Total Expenses", description: "vs last month", prefix: "$", suffix: "" },
      { id: "netProfit", label: "Net Profit", description: "vs last month", prefix: "$", suffix: "" },
      { id: "clients", label: "Clients Served", description: "vs last month", prefix: "", suffix: "" }
    ],
    chartLabels: {
      revenue: "Revenue",
      expenses: "Expenses",
      barTitle: "Expenses by Category",
      lineTitle: "Revenue vs Expenses"
    },
    terminology: { clients: "Clients", entry: "Entry", period: "Month" },
    morningNumber: { label: "Revenue This Month", sublabel: "vs last month" }
  }
};
