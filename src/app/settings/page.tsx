"use client";

import { Moon, Sun, Bell, Eye } from "lucide-react";

export default function SettingsPage() {
  return (
    <main aria-labelledby="settings-heading" className="max-w-4xl mx-auto animate-fade-up space-y-8">
      <div>
        <h1 id="settings-heading" className="text-3xl font-extrabold text-white font-display mb-2">Settings</h1>
        <p className="text-gray-400">Customize your study experience.</p>
      </div>

      <div className="space-y-6">
        <section aria-labelledby="appearance-heading" className="glass rounded-3xl p-6">
          <h2 id="appearance-heading" className="text-lg font-bold text-white mb-6 flex items-center gap-2"><Eye aria-hidden="true" className="h-5 w-5 text-blue-400"/> Appearance</h2>
          
          <div className="flex items-center justify-between py-4 border-b border-white/10">
            <div>
              <p className="text-white font-medium" id="theme-label">Theme</p>
              <p className="text-sm text-gray-400">Select your preferred color theme</p>
            </div>
            <div className="flex bg-black/40 p-1 rounded-xl" role="group" aria-labelledby="theme-label">
              <button aria-pressed="true" className="focus-ring px-4 py-2 rounded-lg bg-white/10 text-white font-medium flex items-center gap-2"><Moon aria-hidden="true" className="h-4 w-4"/> Dark</button>
              <button aria-pressed="false" className="focus-ring px-4 py-2 rounded-lg text-gray-400 hover:text-white transition-colors flex items-center gap-2"><Sun aria-hidden="true" className="h-4 w-4"/> Light</button>
            </div>
          </div>
          
          <div className="flex items-center justify-between py-4">
            <div>
              <p className="text-white font-medium" id="reduced-motion-label">Reduced Motion</p>
              <p className="text-sm text-gray-400">Minimize animations across the app</p>
            </div>
            <button 
              role="switch" 
              aria-checked="false" 
              aria-labelledby="reduced-motion-label"
              className="focus-ring w-12 h-6 bg-white/10 rounded-full relative transition-colors"
            >
              <span className="sr-only">Toggle Reduced Motion</span>
              <div className="absolute left-1 top-1 w-4 h-4 bg-gray-400 rounded-full transition-transform"></div>
            </button>
          </div>
        </section>

        <section aria-labelledby="notifications-heading" className="glass rounded-3xl p-6">
          <h2 id="notifications-heading" className="text-lg font-bold text-white mb-6 flex items-center gap-2"><Bell aria-hidden="true" className="h-5 w-5 text-purple-400"/> Notifications</h2>
          
          <div className="flex items-center justify-between py-4 border-b border-white/10">
            <div>
              <p className="text-white font-medium" id="daily-reminders-label">Daily Study Reminders</p>
              <p className="text-sm text-gray-400">Get notified to keep your streak alive</p>
            </div>
            <button 
              role="switch" 
              aria-checked="true" 
              aria-labelledby="daily-reminders-label"
              className="focus-ring w-12 h-6 bg-blue-500 rounded-full relative transition-colors"
            >
              <span className="sr-only">Toggle Daily Study Reminders</span>
              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full transition-transform"></div>
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
