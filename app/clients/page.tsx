"use client";

import { useEffect, useState } from "react";
import { Plus, TrendingUp, UserCheck, Users, UserX } from "lucide-react";

import { Client } from "./types";

import { Button } from "@/components/ui/button";
import { ClientTable } from "./components/client-table";
import { ClientForm } from "./components/client-form";

const STORAGE_KEY = "clients-data";

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [open, setOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);

  // Load from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (stored) {
      setClients(JSON.parse(stored));
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(clients));
  }, [clients]);

  const handleAddClient = (client: Client) => {
    setClients((prev) => [...prev, client]);
  };

  const handleEditClient = (updatedClient: Client) => {
    setClients((prev) =>
      prev.map((c) => (c.id === updatedClient.id ? updatedClient : c)),
    );
  };

  const handleDeleteClient = (id: string) => {
    setClients((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Premium Header */}
        <div className="rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-xl backdrop-blur">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-slate-900">
                Clients Management
              </h1>

              <p className="mt-2 text-base text-slate-500">
                Manage and organize your clients professionally
              </p>
            </div>

            <Button
              size="lg"
              className="h-12 rounded-xl bg-black px-6 text-white shadow-lg transition-all duration-300 hover:scale-[1.02] hover:bg-slate-800"
              onClick={() => {
                setSelectedClient(null);
                setOpen(true);
              }}
            >
              <Plus className="mr-2 h-5 w-5" />
              Add Client
            </Button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {/* Total Clients */}
          <div className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
            {/* Background Glow */}
            <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-slate-100 blur-3xl transition-all duration-500 group-hover:scale-125" />

            <div className="relative z-10 flex items-start justify-between">
              <div>
                <p className="text-sm font-medium tracking-wide text-slate-500">
                  Total Clients
                </p>

                <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900">
                  {clients.length}
                </h2>

                <div className="mt-4 inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                  <TrendingUp className="h-3.5 w-3.5" />
                  All registered clients
                </div>
              </div>

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-900 shadow-lg">
                <Users className="h-8 w-8 text-white" />
              </div>
            </div>
          </div>

          {/* Active Clients */}
          <div className="group relative overflow-hidden rounded-3xl border border-emerald-100 bg-gradient-to-br from-white to-emerald-50 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
            <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-emerald-200/40 blur-3xl transition-all duration-500 group-hover:scale-125" />

            <div className="relative z-10 flex items-start justify-between">
              <div>
                <p className="text-sm font-medium tracking-wide text-emerald-700">
                  Active Clients
                </p>

                <h2 className="mt-3 text-4xl font-bold tracking-tight text-emerald-700">
                  {
                    clients.filter((client) => client.status === "Active")
                      .length
                  }
                </h2>

                <div className="mt-4 inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
                  <TrendingUp className="h-3.5 w-3.5" />
                  Currently active
                </div>
              </div>

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-600 shadow-lg">
                <UserCheck className="h-8 w-8 text-white" />
              </div>
            </div>
          </div>

          {/* Inactive Clients */}
          <div className="group relative overflow-hidden rounded-3xl border border-rose-100 bg-gradient-to-br from-white to-rose-50 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
            <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-rose-200/40 blur-3xl transition-all duration-500 group-hover:scale-125" />

            <div className="relative z-10 flex items-start justify-between">
              <div>
                <p className="text-sm font-medium tracking-wide text-rose-700">
                  Inactive Clients
                </p>

                <h2 className="mt-3 text-4xl font-bold tracking-tight text-rose-700">
                  {
                    clients.filter((client) => client.status === "Inactive")
                      .length
                  }
                </h2>

                <div className="mt-4 inline-flex items-center gap-1 rounded-full bg-rose-100 px-3 py-1 text-xs font-medium text-rose-700">
                  <TrendingUp className="h-3.5 w-3.5" />
                  Need attention
                </div>
              </div>

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-600 shadow-lg">
                <UserX className="h-8 w-8 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Table Section */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">
                Client List
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                View, edit and manage all registered clients
              </p>
            </div>
          </div>

          <ClientTable
            clients={clients}
            onDelete={handleDeleteClient}
            onEdit={(client) => {
              setSelectedClient(client);
              setOpen(true);
            }}
          />
        </div>

        {/* Form Dialog */}
        <ClientForm
          open={open}
          onOpenChange={setOpen}
          client={selectedClient}
          onSubmit={(client) => {
            if (selectedClient) {
              handleEditClient(client);
            } else {
              handleAddClient(client);
            }
          }}
        />
      </div>
    </div>
  );
}
