'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Plus, Search, Calendar, User, CheckCircle2, MoreVertical, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

interface Task {
  id: string;
  title: string;
  client: string;
  dueDate: string;
  status: 'Todo' | 'In Progress' | 'Completed';
  createdAt: string;
}

const STATUS_OPTIONS = ['Todo', 'In Progress', 'Completed'] as const;

const CLIENTS = ['Acme Corp', 'Global Industries', 'Tech Startups Inc', 'Future Design Lab', 'Elite Solutions'];

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      title: 'Initial Project Setup',
      client: 'Acme Corp',
      dueDate: '2026-06-15',
      status: 'Todo',
      createdAt: '2026-05-10',
    },
    {
      id: '2',
      title: 'Design System Review',
      client: 'Future Design Lab',
      dueDate: '2026-06-20',
      status: 'Todo',
      createdAt: '2026-05-12',
    },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // New Task Form State
  const [newTask, setNewTask] = useState({
    title: '',
    client: '',
    dueDate: '',
  });

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.title || !newTask.client || !newTask.dueDate) {
      toast.error('Please fill in all fields');
      return;
    }

    const task: Task = {
      id: Math.random().toString(36).substring(2, 9),
      title: newTask.title,
      client: newTask.client,
      dueDate: newTask.dueDate,
      status: 'Todo',
      createdAt: new Date().toISOString().split('T')[0],
    };

    setTasks([task, ...tasks]);
    setNewTask({ title: '', client: '', dueDate: '' });
    setIsModalOpen(false);
    toast.success('Task created successfully');
  };

  const updateTaskStatus = (id: string, newStatus: Task['status']) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: newStatus } : t));
    toast.info(`Task status updated to ${newStatus}`);
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
    toast.success('Task deleted');
  };

  const filteredTasks = tasks.filter(task => 
    task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    task.client.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 text-white flex">
      {/* Sidebar */}
      <aside className="w-72 bg-white/5 backdrop-blur-xl border-r border-white/10 p-6 flex flex-col fixed h-full">
        <h1 className="text-2xl font-bold text-cyan-400 mb-10 tracking-tight">
          NextSaaS
        </h1>

        <nav className="space-y-4">
          {[
            { name: 'Dashboard', href: '/dashboard' },
            { name: 'Tasks', href: '/tasks' },
            { name: 'Analytics', href: '/analytics' },
            { name: 'Projects', href: '/projects' },
            { name: 'Settings', href: '/settings' },
          ].map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`block w-full text-left px-4 py-3 rounded-xl transition-all ${
                item.href === '/tasks' ? 'bg-white/10 text-cyan-400' : 'hover:bg-white/5 text-gray-400'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-white/10">
          <button
            className="w-full py-3 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-200 border border-red-500/20"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-72 p-10">
        <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
          {/* Header */}
          <div className="flex justify-between items-end">
            <div>
              <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                Task Management
              </h2>
              <p className="text-gray-400 mt-2">
                Organize and track your client deliverables in one place.
              </p>
            </div>

            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
              <DialogTrigger asChild>
                <Button className="bg-cyan-500 hover:bg-cyan-600 text-white rounded-xl px-6 py-6 h-auto shadow-lg shadow-cyan-500/20 transition-all hover:scale-105 active:scale-95">
                  <Plus className="w-5 h-5 mr-2" />
                  Create New Task
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-slate-900 border-white/10 text-white sm:max-w-[425px]">
                <form onSubmit={handleCreateTask}>
                  <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-cyan-400">Create Task</DialogTitle>
                    <DialogDescription className="text-gray-400">
                      Add a new task to your project board.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-6 py-6">
                    <div className="grid gap-2">
                      <Label htmlFor="title" className="text-gray-300">Task Title</Label>
                      <Input
                        id="title"
                        placeholder="e.g. Website Revamp"
                        className="bg-white/5 border-white/10 text-white focus:ring-cyan-500/50"
                        value={newTask.title}
                        onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="client" className="text-gray-300">Assign to Client</Label>
                      <Select 
                        value={newTask.client} 
                        onValueChange={(value) => setNewTask({ ...newTask, client: value })}
                      >
                        <SelectTrigger className="bg-white/5 border-white/10 text-white">
                          <SelectValue placeholder="Select a client" />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-900 border-white/10 text-white">
                          {CLIENTS.map((client) => (
                            <SelectItem key={client} value={client} className="focus:bg-cyan-500/20 focus:text-cyan-400">
                              {client}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="dueDate" className="text-gray-300">Due Date</Label>
                      <Input
                        id="dueDate"
                        type="date"
                        className="bg-white/5 border-white/10 text-white focus:ring-cyan-500/50 [color-scheme:dark]"
                        value={newTask.dueDate}
                        onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button 
                      type="submit" 
                      className="w-full bg-cyan-500 hover:bg-cyan-600 text-white rounded-xl py-6"
                    >
                      Confirm Creation
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {/* Controls */}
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
            <Button variant="ghost" className="text-gray-400 hover:text-white hover:bg-white/5 rounded-xl">
              <Calendar className="w-4 h-4 mr-2" />
              Filter by Date
            </Button>
          </div>

          {/* Tasks Table */}
          <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-xl">
            <Table>
              <TableHeader className="bg-white/5">
                <TableRow className="hover:bg-transparent border-white/10">
                  <TableHead className="text-gray-400 font-medium py-6 px-8">Task Name</TableHead>
                  <TableHead className="text-gray-400 font-medium">Client</TableHead>
                  <TableHead className="text-gray-400 font-medium">Due Date</TableHead>
                  <TableHead className="text-gray-400 font-medium">Status</TableHead>
                  <TableHead className="text-gray-400 font-medium text-right pr-8">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTasks.length > 0 ? (
                  filteredTasks.map((task) => (
                    <TableRow key={task.id} className="hover:bg-white/5 border-white/10 transition-colors group">
                      <TableCell className="py-6 px-8">
                        <div className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(34,211,238,0.4)]" />
                          <span className="font-semibold text-gray-100 group-hover:text-cyan-400 transition-colors">
                            {task.title}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2 text-gray-300">
                          <User className="w-4 h-4 text-gray-500" />
                          {task.client}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2 text-gray-300">
                          <Calendar className="w-4 h-4 text-gray-500" />
                          {task.dueDate}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Select 
                          value={task.status} 
                          onValueChange={(value: Task['status']) => updateTaskStatus(task.id, value)}
                        >
                          <SelectTrigger className={`w-[130px] border-none bg-transparent hover:bg-white/5 transition-colors h-8 px-2 focus:ring-0 ${
                            task.status === 'Completed' ? 'text-emerald-400' : 
                            task.status === 'In Progress' ? 'text-amber-400' : 'text-cyan-400'
                          }`}>
                            <div className="flex items-center gap-2">
                              <div className={`w-1.5 h-1.5 rounded-full ${
                                task.status === 'Completed' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]' : 
                                task.status === 'In Progress' ? 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.4)]' : 
                                'bg-cyan-500 shadow-[0_0_8px_rgba(34,211,238,0.4)]'
                              }`} />
                              <SelectValue />
                            </div>
                          </SelectTrigger>
                          <SelectContent className="bg-slate-900 border-white/10 text-white">
                            {STATUS_OPTIONS.map((status) => (
                              <SelectItem 
                                key={status} 
                                value={status} 
                                className="focus:bg-white/10 focus:text-white"
                              >
                                {status}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell className="text-right pr-8">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="text-gray-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg"
                          onClick={() => deleteTask(task.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="h-64 text-center">
                      <div className="flex flex-col items-center justify-center text-gray-500 space-y-4">
                        <CheckCircle2 className="w-12 h-12 text-white/10" />
                        <p className="text-lg">No tasks found matching your criteria</p>
                        <Button 
                          variant="link" 
                          className="text-cyan-400"
                          onClick={() => setSearchQuery('')}
                        >
                          Clear search filters
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      </main>
    </div>
  );

}
