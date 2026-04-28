import {
  Bell,
  CalendarClock,
  CircleDollarSign,
  TrendingUp,
  Wallet,
} from "lucide-react";

import { Sidebar } from "@/components/sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { StudentReceivablesTable } from "@/components/dashboard/student-receivables-table";
import { mockStudents } from "@/lib/mock-data";

export default function Home() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />

      <div className="flex flex-1 flex-col">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 px-8 backdrop-blur">
          <div className="flex flex-col leading-tight">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Dashboard
            </p>
            <h1 className="text-lg font-semibold tracking-tight">
              Accountant Window
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative hidden md:block">
              <Input
                placeholder="Quick search…"
                className="h-9 w-72 bg-muted/40 pl-3"
              />
            </div>
            <Button variant="outline" size="icon" aria-label="Notifications">
              <Bell className="h-4 w-4" />
            </Button>
            <Button size="sm" className="gap-2">
              <CircleDollarSign className="h-4 w-4" />
              Record Payment
            </Button>
          </div>
        </header>

        <main className="flex-1 space-y-6 p-8">
          <section className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">
                Receivables Overview
              </h2>
              <p className="text-sm text-muted-foreground">
                Academic Year 2025–2026 · As of today
              </p>
            </div>
          </section>

          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <KpiCard
              label="Total Expected"
              value="$3,482,500"
              helper="Across 218 contracts"
              icon={Wallet}
              tone="default"
              delta={{ value: "+4.2%", direction: "up", positive: true }}
            />
            <KpiCard
              label="Collected YTD"
              value="$2,617,840"
              helper="75.2% of expected"
              icon={TrendingUp}
              tone="success"
              delta={{ value: "+12.8%", direction: "up", positive: true }}
            />
            <KpiCard
              label="Due This Month"
              value="$284,200"
              helper="Across 47 invoices"
              icon={CalendarClock}
              tone="warning"
              delta={{ value: "-3.1%", direction: "down", positive: false }}
            />
            <KpiCard
              label="Total Overdue"
              value="$192,750"
              helper="22 accounts at risk"
              icon={CircleDollarSign}
              tone="destructive"
              delta={{ value: "+1.6%", direction: "up", positive: false }}
            />
          </section>

          <section>
            <StudentReceivablesTable students={mockStudents} />
          </section>
        </main>
      </div>
    </div>
  );
}
