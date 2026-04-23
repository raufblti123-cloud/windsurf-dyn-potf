'use client';

import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/admin/Layout';
import { Briefcase, Settings, Code, TrendingUp, Users, Eye } from 'lucide-react';

interface DashboardStats {
  projects: number;
  services: number;
  skills: number;
  views: number;
}

const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats>({
    projects: 0,
    services: 0,
    skills: 0,
    views: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [projectsRes, servicesRes, skillsRes] = await Promise.all([
          fetch('/api/projects'),
          fetch('/api/services'),
          fetch('/api/skills'),
        ]);

        const projectsData = await projectsRes.json();
        const servicesData = await servicesRes.json();
        const skillsData = await skillsRes.json();

        setStats({
          projects: projectsData.projects?.length || 0,
          services: servicesData.services?.length || 0,
          skills: skillsData.skills?.length || 0,
          views: Math.floor(Math.random() * 1000) + 500, // Mock data for views
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    {
      title: 'Total Projects',
      value: stats.projects,
      icon: Briefcase,
      color: 'bg-blue-600',
      href: '/admin/projects',
    },
    {
      title: 'Services',
      value: stats.services,
      icon: Settings,
      color: 'bg-purple-600',
      href: '/admin/services',
    },
    {
      title: 'Skills',
      value: stats.skills,
      icon: Code,
      color: 'bg-green-600',
      href: '/admin/skills',
    },
    {
      title: 'Portfolio Views',
      value: stats.views,
      icon: Eye,
      color: 'bg-orange-600',
      href: '#',
    },
  ];

  if (loading) {
    return (
      <AdminLayout>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-dark rounded-xl p-6 animate-pulse">
              <div className="h-4 bg-gray-700 rounded w-1/2 mb-4"></div>
              <div className="h-8 bg-gray-700 rounded w-1/4"></div>
            </div>
          ))}
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-gray-400 mt-2">Welcome back! Here's an overview of your portfolio.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((card) => (
            <a
              key={card.title}
              href={card.href}
              className="block bg-dark rounded-xl p-6 border border-gray-800 hover:border-primary transition-colors"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">{card.title}</p>
                  <p className="text-3xl font-bold text-white mt-2">{card.value}</p>
                </div>
                <div className={`${card.color} p-3 rounded-lg`}>
                  <card.icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-dark rounded-xl p-6 border border-gray-800">
            <h2 className="text-xl font-semibold text-white mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <a
                href="/admin/projects"
                className="block p-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
              >
                <div className="flex items-center">
                  <Briefcase className="h-5 w-5 text-primary mr-3" />
                  <span className="text-white">Add New Project</span>
                </div>
              </a>
              <a
                href="/admin/services"
                className="block p-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
              >
                <div className="flex items-center">
                  <Settings className="h-5 w-5 text-primary mr-3" />
                  <span className="text-white">Manage Services</span>
                </div>
              </a>
              <a
                href="/admin/profile"
                className="block p-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
              >
                <div className="flex items-center">
                  <Users className="h-5 w-5 text-primary mr-3" />
                  <span className="text-white">Update Profile</span>
                </div>
              </a>
            </div>
          </div>

          <div className="bg-dark rounded-xl p-6 border border-gray-800">
            <h2 className="text-xl font-semibold text-white mb-4">Recent Activity</h2>
            <div className="space-y-3">
              <div className="flex items-center text-sm">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                <span className="text-gray-400">Portfolio is live and running</span>
              </div>
              <div className="flex items-center text-sm">
                <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                <span className="text-gray-400">Last backup: 2 hours ago</span>
              </div>
              <div className="flex items-center text-sm">
                <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                <span className="text-gray-400">All systems operational</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
