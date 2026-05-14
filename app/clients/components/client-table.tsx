"use client";

import { Pencil, Trash2, Building2, Mail, User2 } from "lucide-react";

import { Client } from "../types";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";

interface Props {
  clients: Client[];
  onDelete: (id: string) => void;
  onEdit: (client: Client) => void;
}

export function ClientTable({ clients, onDelete, onEdit }: Props) {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Client Directory</h2>

          <p className="mt-1 text-sm text-slate-500">
            Manage all your client records
          </p>
        </div>

        <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700">
          {clients.length} Clients
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-slate-100 bg-slate-50/70 hover:bg-slate-50/70">
              <TableHead className="h-14 pl-6 text-xs font-bold uppercase tracking-wider text-slate-500">
                Client
              </TableHead>

              <TableHead className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Company
              </TableHead>

              <TableHead className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Email
              </TableHead>

              <TableHead className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Status
              </TableHead>

              <TableHead className="pr-6 text-right text-xs font-bold uppercase tracking-wider text-slate-500">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {clients.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="h-72 text-center">
                  <div className="flex flex-col items-center justify-center">
                    <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-slate-100">
                      <User2 className="h-10 w-10 text-slate-400" />
                    </div>

                    <h3 className="text-lg font-semibold text-slate-900">
                      No Clients Found
                    </h3>

                    <p className="mt-2 max-w-sm text-sm text-slate-500">
                      Start by adding your first client to manage your records
                      professionally.
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              clients.map((client) => (
                <TableRow
                  key={client.id}
                  className="border-b border-slate-100 transition-all duration-200 hover:bg-slate-50/60"
                >
                  {/* Client Name */}
                  <TableCell className="pl-6">
                    <div className="flex items-center gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100">
                        <User2 className="h-5 w-5 text-slate-700" />
                      </div>

                      <div>
                        <p className="font-semibold text-slate-900">
                          {client.name}
                        </p>

                        <p className="text-sm text-slate-500">Client Profile</p>
                      </div>
                    </div>
                  </TableCell>

                  {/* Company */}
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-slate-400" />

                      <span className="font-medium text-slate-700">
                        {client.company}
                      </span>
                    </div>
                  </TableCell>

                  {/* Email */}
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-slate-400" />

                      <span className="text-slate-600">{client.email}</span>
                    </div>
                  </TableCell>

                  {/* Status */}
                  <TableCell>
                    <div
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                        client.status === "Active"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-rose-100 text-rose-700"
                      }`}
                    >
                      <div
                        className={`mr-2 h-2 w-2 rounded-full ${
                          client.status === "Active"
                            ? "bg-emerald-500"
                            : "bg-rose-500"
                        }`}
                      />

                      {client.status}
                    </div>
                  </TableCell>

                  {/* Actions */}
                  <TableCell className="pr-6 text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-10 w-10 rounded-xl border-slate-200 transition-all hover:border-slate-300 hover:bg-slate-100"
                        onClick={() => onEdit(client)}
                      >
                        <Pencil className="h-4 w-4 text-slate-700" />
                      </Button>

                      <Button
                        size="icon"
                        variant="outline"
                        className="h-10 w-10 rounded-xl border-red-200 bg-red-50 transition-all hover:bg-red-100"
                        onClick={() => onDelete(client.id)}
                      >
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
