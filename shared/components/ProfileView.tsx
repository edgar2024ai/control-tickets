import React from "react";
import { Card } from "./Card";
import { Button } from "./Button";
import { User, Organizer } from "@/shared/types/user";
import { ShieldCheck, MapPin, Globe, Mail, Twitter, Instagram, ExternalLink } from "lucide-react";
import { Link } from "next/link";

export default function ProfileView({ user, organizer }: { user: User; organizer?: Organizer }) {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-4xl mx-auto pt-20 pb-20 px-4">
        <div className="mb-12 flex items-end gap-8">
          <div className="w-24 h-24 rounded-3xl bg-apple-green/20 border border-apple-green/30 flex items-center justify-center text-4xl font-bold text-apple-green">
            {user.name.charAt(0)}
          </div>
          <div className="flex-1">
            <h1 className="text-5xl font-bold tracking-tighter">{user.name}</h1>
            <div className="flex gap-4 mt-2 text-white/60">
              <p className="flex items-center gap-2"><Mail className="h-4 w-4" /> {user.email}</p>
              <p className="flex items-center gap-2"><Globe className="h-4 w-4" /> {user.role}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            <Card className="p-8 border-white/10 bg-white/5 backdrop-blur-xl">
              <h3 className="text-xl font-bold mb-6">Profile Details</h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-white/40 text-sm">Display Name</label>
                  <input type="text" disabled value={user.name} className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-white/40 text-sm">Email Address</label>
                  <input type="email" disabled value={user.email} className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-white/40 text-sm">Role</label>
                  <div className="flex items-center gap-2">
                    <span className="bg-apple-green/20 text-apple-green px-3 py-1 rounded-full text-sm">{user.role}</span>
                  </div>
                </div>
              </div>
            </Card>

            {organizer && (
              <div className="space-y-8">
                <Card className="p-8 border-white/10 bg-white/5 backdrop-blur-xl">
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <ShieldCheck className="text-apple-green" /> Organization Details
                  </h3>
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <span className="text-white/60">Organization Name</span>
                      <span className="font-bold">{organizer.organizationName}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/60">Status</span>
                      <span className="text-apple-green font-bold">Verified</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/60">Contact Email</span>
                      <span className="font-bold">{organizer.contactEmail}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/60">Socials</span>
                      <div className="flex gap-4">
                        {organizer.socials?.instagram && <Instagram className="h-4 w-4 text-apple-green cursor-pointer" />}
                        {organizer.socials?.twitter && <Twitter className="h-4 w-4 text-apple-green cursor-pointer" />}
                      </div>
                    </div>
                  </div>
                </Card>

                <div className="space-y-4">
                  <h3 className="text-2xl font-bold">Your Events</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {organizer.events.map((eventId) => (
                      <div key={eventId} className="p-4 bg-white/5 border border-white/10 rounded-2xl flex justify-between items-center">
                        <div>
                          <p className="font-bold text-white">Event #{eventId}</p>
                          <p className="text-xs text-white/40">ID: {eventId}</p>
                        </div>
                        <Link href={`/admin/events/${eventId}`} className="text-apple-green hover:text-apple-green/80">
                          <ExternalLink className="h-4 w-4" />
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-8">
            <Card className="p-8 border-white/10 bg-white/5 backdrop-blur-xl">
              <h3 className="text-xl font-bold mb-6">Account Settings</h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-white/60">Email Notifications</span>
                  <div className="w-10 h-5 bg-apple-green rounded-full relative">
                    <div className="absolute right-1 top-1 w-3 h-3 bg-black rounded-full" />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/60">Theme</span>
                  <span className="text-apple-green">{user.preferences?.theme || "System"}</span>
                </div>
              </div>
              <Button className="w-full mt-8 bg-apple-green text-black hover:bg-apple-green/90">Save Changes</Button>
            </Card>
            
            {organizer && (
              <Card className="p-8 border-white/10 bg-white/5 backdrop-blur-xl">
                <h3 className="text-xl font-bold mb-6">Quick Actions</h3>
                <div className="flex flex-col gap-4">
                  <Button className="w-full bg-white/5 border border-white/10 text-white hover:bg-white/10">
                    View Analytics
                  </Button>
                  <Button className="w-full bg-white/5 border border-white/10 text-white hover:bg-white/10">
                    Manage Tickets
                  </Button>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
