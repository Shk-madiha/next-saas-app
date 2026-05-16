"use client";

import { useEffect, useState } from "react";
import {
  Calendar,
  Plus,
  Search,
  TrendingUp,
  UserCheck,
  Users,
  UserX,
} from "lucide-react";
import Link from "next/link";

import { Client } from "./types";

import { Button } from "@/components/ui/button";
import { ClientTable } from "./components/client-table";
import { ClientForm } from "./components/client-form";
import { Input } from "@/components/ui/input";

const STORAGE_KEY = "clients-data";

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [open, setOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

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
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 text-white flex">
      <aside className="w-72 bg-slate-900 border-r border-white/10 p-6 flex flex-col fixed h-full shadow-2xl">
        <h1 className="text-3xl font-bold text-cyan-400 mb-10 tracking-tight">
          NextSaaS
        </h1>

        <nav className="space-y-3">
          {[
            { name: "Dashboard", href: "/dashboard" },
            { name: "Tasks", href: "/tasks" },
            { name: "Clients", href: "/clients" },
            { name: "Projects", href: "/projects" },
            { name: "Settings", href: "/settings" },
          ].map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`block w-full px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                item.href === "/tasks"
                  ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                  : "text-gray-300 hover:bg-white/5 hover:text-white"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-white/10">
          <button className="w-full py-3 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition-all duration-200 border border-red-500/20 font-medium">
            Logout
          </button>
        </div>
      </aside>
      <main className="flex-1 ml-72 p-10">
        <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                Clients Management
              </h2>
              <p className="text-gray-400 mt-2">
                Organize and track your client deliverables in one place.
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
          <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-4 rounded-2xl backdrop-blur-xl">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search tasks or clients..."
                className="pl-10 bg-transparent border-none text-white focus-visible:ring-0 placeholder:text-gray-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="h-8 w-[1px] bg-white/10 mx-2" />
            <Button
              variant="ghost"
              className="text-gray-400 hover:text-white hover:bg-white/5 rounded-xl"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Filter by Date
            </Button>
          </div>

          <div>
            <ClientTable
              clients={clients}
              onDelete={handleDeleteClient}
              onEdit={(client) => {
                setSelectedClient(client);
                setOpen(true);
              }}
            />
          </div>
        </div>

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
      </main>
    </div>
  );
}
