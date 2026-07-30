import React, { useEffect, useState } from "react";
import { userService } from "@/shared/services/userService";
import ProfileView from "@/shared/components/ProfileView";
import { Loader2 } from "lucide-react";

export default function WebsiteProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const userData = await userService.getUserById("u3");
        setUser(userData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <Loader2 className="h-10 w-10 text-apple-green animate-spin" />
    </div>
  );

  return <ProfileView user={user} />;
}
