import React from "react";
import { Card } from "@/shared/components/ui/Card";
import { Button } from "@/shared/components/ui/Button";
import { Input } from "@/shared/components/ui/Input";
import { TextArea } from "@/shared/components/ui/TextArea";
import { ShieldCheck, MapPin, Globe, Mail, Twitter, Instagram, Save, Loader2, User, Settings, Bell, Lock, Calendar, Ticket } from "lucide-react";
import { Organizer } from "@/shared/types/user";
import { organizerService } from "@/shared/services/organizerService";
import { useParams } from "next/navigation";

export default function ManageOrganizerPage() {
  const params = useParams();
  const orgId = params.id as string;
  const [organizer, setOrganizer] = useState<Organizer | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrganizer = async () => {
      setLoading(true);
      try {
        const data = await organizerService.getOrganizerById(orgId);
        setOrganizer(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrganizer();
  }, [orgId]);

  const handleSave = async () => {
    if (!organizer) return;
    setIsSaving(true);
    try {
      await organizerService.createOrganizer(organizer); // Using create as an update placeholder
      setMessage("Organization updated successfully.");
      setTimeout(() => setMessage(null), 3000);
    } catch (err) {
      setMessage("Failed to update organization.");
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <Loader2 className="h-10 w-10 text-apple-green animate-spin" />
    </div>
  );

  if (!organizer) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <p className="text-white/40">Organizer not found.</p>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto py-20 px-8">
      <div className="mb-12">
        <h1 className="text-6xl font-bold tracking-tighter mb-4">Organization <span className="text-apple-green">HQ</span></h1>
        <p className="text-white/60 text-xl">Manage your brand identity, public presence, and organizational performance.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Identity */}
        <div className="lg:col-span-4 space-y-8">
          <Card className="p-8 border-white/10 bg-white/5 backdrop-blur-xl">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-20 h-20 rounded-3xl bg-apple-green/20 border border-apple-green/30 flex items-center justify-center text-3xl font-bold text-apple-green">
                {organizer.organizationName.charAt(0)}
              </div>
            </div>
          </Card>

          <Card className="p-8 border-white/10 bg-white/5 backdrop-blur-xl">
            <h3 className="text-xl font-bold mb-6">Quick Stats</h3>
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-white/40">Active Events</span>
                <span className="text-xl font-bold">{organizer.totalEvents}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/40">Total Revenue</span>
                <span className="text-xl font-bold text-apple-green">${organizer.revenue.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/40">Verification</span>
                <span className="flex items-center gap-2">
                  {organizer.verified ? <ShieldCheck className="h-4 w-4 text-apple-green" /> : <AlertCircle className="h-4 w-4 text-red-500" />}
                  <span className="font-bold">{organizer.verified ? "Verified" : "Unverified"}</span>
                </span>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column: Content & Settings */}
        <div className="lg:col-span-8 space-y-8">
          <Card className="p-8 border-white/10 bg-white/5 backdrop-blur-xl">
            <h3 className="text-xl font-bold mb-6">Profile Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-white/40 text-sm">Organization Name</label>
                  <Input value={organizer.organizationName} onChange={(e) => setOrganizer({...organizer, organizationName: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-white/40 text-sm">Contact Email</label>
                  <Input value={organizer.contactEmail} onChange={(e) => setOrganizer({...organizer, contactEmail: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-white/40 text-sm">Website URL</label>
                  <Input value={organizer.website || ""} onChange={(e) => setOrganizer({...organizer, website: e.target.value})} />
                </div>
              </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-white/40 text-sm">Description</label>
                  <TextArea 
                    value={organizer.description} 
                    onChange={(e) => setOrganizer({...organizer, description: e.target.value})}
                    placeholder="Describe your organization..."
                  />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-white/40 text-sm">Social Media</span>
                  <Instagram className="h-4 w-4 text-white/40" />
                  <Twitter className="h-4 w-4 text-white/40" />
                </div>
              </div>
            </div>
          </Card>

          <div className="flex justify-between items-center p-6 bg-white/5 rounded-3xl border border-white/10">
            <div>
              <p className="text-white/40 text-sm">Changes are saved automatically on click.</p>
              <p className="text-xs text-white/30">Last updated: {new Date().toLocaleString()}</p>
            </div>
            <Button 
              onClick={handleSave}
              disabled={isSaving}
              className="bg-apple-green text-black hover:bg-apple-green/90 font-bold px-8"
            >
              {isSaving ? <Loader2 className="animate-spin mr-2" /> : <><Save className="h-4 w-4 mr-2" /> Save Changes</>}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
