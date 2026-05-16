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
    <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-xl">
  {/* Table */}
  <div className="overflow-x-auto">
    <Table>
      <TableHeader className="bg-white/5">
        <TableRow className="hover:bg-transparent border-white/10">
          <TableHead className="text-gray-400 font-medium py-6 pl-8">
            Client
          </TableHead>

          <TableHead className="text-gray-400 font-medium">
            Company
          </TableHead>

          <TableHead className="text-gray-400 font-medium">
            Email
          </TableHead>

          <TableHead className="text-gray-400 font-medium">
            Status
          </TableHead>

          <TableHead className="text-gray-400 font-medium text-right pr-8">
            Actions
          </TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {clients.length === 0 ? (
          <TableRow>
            <TableCell colSpan={5} className="h-72 text-center">
              <div className="flex flex-col items-center justify-center text-gray-500 space-y-4">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/5 border border-white/10">
                  <User2 className="h-10 w-10 text-white/20" />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-200">
                    No Clients Found
                  </h3>

                  <p className="mt-2 max-w-sm text-sm text-gray-500">
                    Start by adding your first client to manage your records
                    professionally.
                  </p>
                </div>
              </div>
            </TableCell>
          </TableRow>
        ) : (
          clients.map((client) => (
            <TableRow
              key={client.id}
              className="hover:bg-white/5 border-white/10 transition-colors group"
            >
              {/* Client */}
              <TableCell className="py-6 pl-8">
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/5 border border-white/10 group-hover:border-cyan-400/30 transition-all">
                    <User2 className="h-5 w-5 text-cyan-400" />
                  </div>

                  <div>
                    <p className="font-semibold text-gray-100 group-hover:text-cyan-400 transition-colors">
                      {client.name}
                    </p>

                    <p className="text-sm text-gray-500">
                      Client Profile
                    </p>
                  </div>
                </div>
              </TableCell>

              {/* Company */}
              <TableCell>
                <div className="flex items-center gap-2 text-gray-300">
                  <Building2 className="h-4 w-4 text-gray-500" />

                  <span>{client.company}</span>
                </div>
              </TableCell>

              {/* Email */}
              <TableCell>
                <div className="flex items-center gap-2 text-gray-300">
                  <Mail className="h-4 w-4 text-gray-500" />

                  <span>{client.email}</span>
                </div>
              </TableCell>

              {/* Status */}
              <TableCell>
                <div
                  className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold border ${
                    client.status === "Active"
                      ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                      : "bg-rose-500/10 text-rose-400 border-rose-500/20"
                  }`}
                >
                  <div
                    className={`mr-2 h-2 w-2 rounded-full shadow-md ${
                      client.status === "Active"
                        ? "bg-emerald-500 shadow-emerald-500/50"
                        : "bg-rose-500 shadow-rose-500/50"
                    }`}
                  />

                  {client.status}
                </div>
              </TableCell>

              {/* Actions */}
              <TableCell className="text-right pr-8">
                <div className="flex justify-end gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-gray-500 hover:text-cyan-400 hover:bg-cyan-400/10 rounded-lg transition-all"
                    onClick={() => onEdit(client)}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-gray-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
                    onClick={() => onDelete(client.id)}
                  >
                    <Trash2 className="h-4 w-4" />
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
