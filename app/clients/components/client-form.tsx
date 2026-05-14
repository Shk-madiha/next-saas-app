"use client";

import { useEffect, useState } from "react";
import { nanoid } from "nanoid";

import { Building2, Mail, Sparkles, User2 } from "lucide-react";

import { Client } from "../types";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (client: Client) => void;
  client?: Client | null;
}

export function ClientForm({ open, onOpenChange, onSubmit, client }: Props) {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    status: "Active",
  });

  // Fill form when editing
  useEffect(() => {
    if (client) {
      setForm({
        name: client.name,
        company: client.company,
        email: client.email,
        status: client.status,
      });
    } else {
      setForm({
        name: "",
        company: "",
        email: "",
        status: "Active",
      });
    }
  }, [client, open]);

  const handleSubmit = () => {
    // Prevent empty fields
    if (!form.name.trim() || !form.company.trim() || !form.email.trim()) {
      return;
    }

    onSubmit({
      id: client?.id ?? nanoid(),
      name: form.name.trim(),
      company: form.company.trim(),
      email: form.email.trim(),
      status: form.status,
    });

    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-0 shadow-2xl sm:max-w-xl">
        {/* Premium Top Banner */}
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-8 py-8 text-white">
          <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-white/10 blur-3xl" />

          <DialogHeader className="relative z-10">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 backdrop-blur">
              <Sparkles className="h-7 w-7" />
            </div>

            <DialogTitle className="text-3xl font-bold tracking-tight">
              {client ? "Edit Client" : "Add New Client"}
            </DialogTitle>

            <DialogDescription className="mt-2 text-sm text-slate-300">
              {client
                ? "Update your client information professionally."
                : "Create and manage your client records easily."}
            </DialogDescription>
          </DialogHeader>
        </div>

        {/* Form Area */}
        <div className="space-y-6 p-8">
          {/* Name */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">
              Full Name
            </label>

            <div className="relative">
              <User2 className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

              <Input
                placeholder="Enter client name"
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value,
                  })
                }
                className="h-12 rounded-xl border-slate-200 pl-12 text-base shadow-sm transition-all focus:border-black focus:ring-2 focus:ring-black/10"
              />
            </div>
          </div>

          {/* Company */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">
              Company
            </label>

            <div className="relative">
              <Building2 className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

              <Input
                placeholder="Enter company name"
                value={form.company}
                onChange={(e) =>
                  setForm({
                    ...form,
                    company: e.target.value,
                  })
                }
                className="h-12 rounded-xl border-slate-200 pl-12 text-base shadow-sm transition-all focus:border-black focus:ring-2 focus:ring-black/10"
              />
            </div>
          </div>

          {/* Email */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">
              Email Address
            </label>

            <div className="relative">
              <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

              <Input
                placeholder="Enter email address"
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm({
                    ...form,
                    email: e.target.value,
                  })
                }
                className="h-12 rounded-xl border-slate-200 pl-12 text-base shadow-sm transition-all focus:border-black focus:ring-2 focus:ring-black/10"
              />
            </div>
          </div>

          {/* Status */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">
              Status
            </label>

            <Select
              value={form.status}
              onValueChange={(value) =>
                setForm({
                  ...form,
                  status: value,
                })
              }
            >
              <SelectTrigger className="h-12 rounded-xl border-slate-200 text-base shadow-sm focus:ring-2 focus:ring-black/10">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>

              <SelectContent className="rounded-xl border-slate-200">
                <SelectItem value="Active">Active</SelectItem>

                <SelectItem value="Inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              className="h-12 flex-1 rounded-xl border-slate-200"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              className="h-12 flex-1 rounded-xl bg-black text-white shadow-lg transition-all duration-300 hover:scale-[1.02] hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
              onClick={handleSubmit}
              disabled={
                !form.name.trim() || !form.company.trim() || !form.email.trim()
              }
            >
              {client ? "Update Client" : "Save Client"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
