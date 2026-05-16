'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import Link from 'next/link';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  if (!user) return null;

  const stats = [
    { title: 'Revenue', value: '$24,500', growth: '+12%' },
    { title: 'Users', value: '8,420', growth: '+8%' },
    { title: 'Orders', value: '1,240', growth: '+18%' },
    { title: 'Conversion', value: '6.8%', growth: '+4%' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 text-white flex">
      
      {/* Sidebar */}
      <aside className="w-72 bg-white/5 backdrop-blur-xl border-r border-white/10 p-6">
        <h1 className="text-2xl font-bold text-cyan-400 mb-10">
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
              className="block w-full text-left px-4 py-3 rounded-xl hover:bg-white/10 transition"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="mt-16 p-4 bg-white/5 rounded-2xl border border-white/10">
          <p className="text-sm text-gray-300">Logged in as</p>
          <p className="font-semibold mt-1">{user.email}</p>
        </div>

        <button
          onClick={() => {
            logout();
            router.push('/login');
          }}
          className="mt-6 w-full py-3 rounded-xl bg-red-500 hover:bg-red-600 transition"
        >
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-4xl font-bold">Dashboard</h2>
            <p className="text-gray-400 mt-2">
              Welcome back, {user.email}
            </p>
          </div>

          <div className="w-12 h-12 rounded-full bg-cyan-500 flex items-center justify-center font-bold">
            {user.email[0].toUpperCase()}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6 hover:scale-105 transition"
            >
              <p className="text-gray-400">{stat.title}</p>
              <h3 className="text-3xl font-bold mt-2">{stat.value}</h3>
              <p className="text-cyan-400 mt-2">{stat.growth}</p>
            </div>
          ))}
        </div>

        {/* Main Panels */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          
          <div className="xl:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
            <h3 className="text-2xl font-semibold mb-4">
              Performance Overview
            </h3>
            <div className="h-80 flex items-center justify-center text-gray-400">
              Chart / Analytics Section
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
            <h3 className="text-2xl font-semibold mb-4">
              Activity
            </h3>

            <div className="space-y-4">
              {[
                'New user registered',
                'Payment received',
                'Project updated',
                'System backup complete',
              ].map((item, i) => (
                <div
                  key={i}
                  className="p-4 bg-white/5 rounded-xl"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}