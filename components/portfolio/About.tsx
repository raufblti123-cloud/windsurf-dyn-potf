'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface ProfileData {
  bio: string;
  location: string;
  email: string;
}

const About: React.FC = () => {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);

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
      console.error('Failed to fetch profile:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section id="about" className="py-20 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-700 rounded w-1/4 mb-8"></div>
            <div className="h-32 bg-gray-700 rounded"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="about" className="py-20 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="gradient-text">About Me</span>
          </h2>
          
          <div className="max-w-3xl mx-auto">
            <div className="bg-darker rounded-xl p-8 border border-gray-800">
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                {profile?.bio || 'Passionate Generative AI Specialist with expertise in building intelligent solutions that transform ideas into reality. With a strong foundation in machine learning and deep learning, I specialize in creating cutting-edge AI applications that push the boundaries of what\'s possible.'}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                    <span className="text-primary text-xl">📍</span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Location</p>
                    <p className="text-white font-medium">{profile?.location || 'Pakistan'}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                    <span className="text-primary text-xl">📧</span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Email</p>
                    <p className="text-white font-medium">{profile?.email || 'raufblti123@gmail.com'}</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 pt-8 border-t border-gray-700">
                <h3 className="text-xl font-semibold text-white mb-4">What I Do</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-gray-800 rounded-lg">
                    <div className="text-3xl mb-2">🤖</div>
                    <h4 className="font-medium text-white mb-2">AI Development</h4>
                    <p className="text-sm text-gray-400">Building intelligent AI solutions</p>
                  </div>
                  <div className="text-center p-4 bg-gray-800 rounded-lg">
                    <div className="text-3xl mb-2">🧠</div>
                    <h4 className="font-medium text-white mb-2">Machine Learning</h4>
                    <p className="text-sm text-gray-400">Advanced ML algorithms</p>
                  </div>
                  <div className="text-center p-4 bg-gray-800 rounded-lg">
                    <div className="text-3xl mb-2">🚀</div>
                    <h4 className="font-medium text-white mb-2">Deployment</h4>
                    <p className="text-sm text-gray-400">Production-ready systems</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
