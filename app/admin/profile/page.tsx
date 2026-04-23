'use client';

import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/admin/Layout';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Save, User } from 'lucide-react';
import toast from 'react-hot-toast';

interface ProfileData {
  name: string;
  title: string;
  bio: string;
  email: string;
  location: string;
  resumeUrl: string;
  heroSection: {
    subtitle: string;
    ctaText: string;
    ctaLink: string;
  };
}

const AdminProfile: React.FC = () => {
  const [profile, setProfile] = useState<ProfileData>({
    name: '',
    title: '',
    bio: '',
    email: '',
    location: '',
    resumeUrl: '',
    heroSection: {
      subtitle: '',
      ctaText: '',
      ctaLink: '',
    },
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await fetch('/api/profile');
      const data = await response.json();
      if (data.profile) {
        setProfile(data.profile);
      }
    } catch (error) {
      toast.error('Failed to fetch profile');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const response = await fetch('/api/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile),
      });

      if (response.ok) {
        toast.success('Profile updated successfully!');
      } else {
        toast.error('Failed to update profile');
      }
    } catch (error) {
      toast.error('Network error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-700 rounded w-1/4"></div>
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-12 bg-gray-700 rounded"></div>
            ))}
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <User className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold text-white">Profile Settings</h1>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-dark rounded-xl p-6 border border-gray-800">
            <h2 className="text-xl font-semibold text-white mb-4">Basic Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                required
              />
              <Input
                label="Professional Title"
                value={profile.title}
                onChange={(e) => setProfile({ ...profile, title: e.target.value })}
                required
              />
              <Input
                label="Email"
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                required
              />
              <Input
                label="Location"
                value={profile.location}
                onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                required
              />
            </div>
            <div className="mt-4">
              <Input
                label="Resume URL"
                value={profile.resumeUrl}
                onChange={(e) => setProfile({ ...profile, resumeUrl: e.target.value })}
                placeholder="https://example.com/resume.pdf"
              />
            </div>
          </div>

          <div className="bg-dark rounded-xl p-6 border border-gray-800">
            <h2 className="text-xl font-semibold text-white mb-4">About Section</h2>
            <Textarea
              label="Bio"
              value={profile.bio}
              onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              rows={6}
              required
            />
          </div>

          <div className="bg-dark rounded-xl p-6 border border-gray-800">
            <h2 className="text-xl font-semibold text-white mb-4">Hero Section</h2>
            <div className="space-y-4">
              <Input
                label="Subtitle"
                value={profile.heroSection.subtitle}
                onChange={(e) => setProfile({
                  ...profile,
                  heroSection: { ...profile.heroSection, subtitle: e.target.value }
                })}
                required
              />
              <Input
                label="CTA Button Text"
                value={profile.heroSection.ctaText}
                onChange={(e) => setProfile({
                  ...profile,
                  heroSection: { ...profile.heroSection, ctaText: e.target.value }
                })}
                required
              />
              <Input
                label="CTA Button Link"
                value={profile.heroSection.ctaLink}
                onChange={(e) => setProfile({
                  ...profile,
                  heroSection: { ...profile.heroSection, ctaLink: e.target.value }
                })}
                required
              />
            </div>
          </div>

          <div className="flex justify-end">
            <Button type="submit" loading={saving}>
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
};

export default AdminProfile;
