import React, { useState } from "react";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { AuroraBackground } from "@/shared/components/ui/AuroraBackground";
import { motion } from "framer-motion";
import { User, Mail, Instagram, Twitter, MapPin, ShieldCheck, Save, RefreshCw } from "lucide-react";
import { Input } from "@/shared/components/ui/Input";
import { Textarea } from "@/shared/components/ui/Textarea";

export default function ProfilePage() {
  // Mock data para el perfil del organizador actual
  const [profile, setProfile] = useState({
    name: "Global Events Co",
    email: "contact@global.com",
    phone: "+360 123 4567",
    address: "123 Innovation Way, Tech City",
    bio: "Leading organizer of premium music and tech festivals in Latin America.",
    instagram: "https://www.instagram.com/controlticketscolombia",
    twitter: "@controltickets",
    logoUrl: "https://images.unsplash.com/photo-1557683316-9736e45a0b61",
    website: "https://globalevents.com"
  });

  const [isSaving, setIsSaving] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    // Simular llamada a API
    setTimeout(() => {
      setIsSaving(false);
      alert("Perfil actualizado correctamente");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <AuroraBackground />
      
      <div className="relative z-10 max-w-5xl mx-auto py-20 px-8">
        <div className="mb-10">
          <h1 className="text-4xl font-bold tracking-tighter mb-2">Profile Settings</h1>
          <p className="text-white/50">Manage your organization's public presence and contact information.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column: Preview */}
          <div className="space-y-8">
            <Card className="p-8 border-white/10 bg-white/5 backdrop-blur-xl">
              <h3 className="font-bold mb-6 text-lg">Public Preview</h3>
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-apple-green/20 to-white/10 border border-white/10 mb-4 overflow-hidden">
                  <img src={profile.logoUrl} alt="Logo" className="w-full h-full object-cover" />
                </div>
                <h4 className="text-xl font-bold">{profile.name}</h4>
                <p className="text-white/40 text-sm mb-4">{profile.bio}</p>
                <div className="flex gap-4 text-apple-green text-xs font-bold">
                  <span className="flex items-center gap-1"><Instagram className="h-3 w-3" /> {profile.instagram}</span>
                  <span className="flex items-center gap-1"><Twitter className="h-3 w-3" /> {profile.twitter}</span>
                </div>
              </div>
            </Card>

            <div className="bg-apple-green/10 border border-apple-green/20 p-6 rounded-3xl">
              <h4 className="font-bold text-apple-green mb-2 flex items-center gap-2">
                <ShieldCheck className="h-4 w-4" /> Pro Organizer
              </h4>
              <p className="text-xs text-white/60 leading-relaxed">
                Your profile is visible to all ticket buyers. Ensure your information is accurate to build trust.
              </p>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-2">
            <Card className="p-10 border-white/10 bg-white/5 backdrop-blur-xl">
              <form onSubmit={handleSave} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Organization Name</label>
                    <Input 
                      value={profile.name}
                      onChange={(e) => setProfile({...profile, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Contact Email</label>
                    <Input 
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile({...profile, email: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Biography</label>
                  <Textarea 
                    value={profile.bio}
                    onChange={(e) => setProfile({...profile, bio: e.target.value})}
                    placeholder="Tell the world about your organization..."
                    className="min-h-[120px]"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Instagram URL</label>
                    <Input 
                      value={profile.instagram}
                      onChange={(e) => setProfile({...profile, instagram: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Twitter Handle</label>
                    <Input 
                      value={profile.twitter}
                      onChange={(e) => setProfile({...profile, twitter: e.target.value})}
                    />
                  </div>
                </div>

                <div className="pt-8 border-t border-white/10 flex justify-end">
                  <Button 
                    type="submit" 
                    className="bg-apple-green text-black hover:bg-apple-green/90 px-10 h-14 rounded-2xl text-lg font-bold"
                    disabled={isSaving}
                  >
                    {isSaving ? "Updating..." : "Save Profile"}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
