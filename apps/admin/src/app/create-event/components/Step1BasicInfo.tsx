import React from "react";
import { Button } from "@/shared/components/ui/Button";
import { Input } from "@/shared/components/ui/Input";
import { TextArea } from "@/shared/components/ui/TextArea";
import { MapPin, Music, Info } from "lucide-react";

interface Props {
  data: any;
  setData: (data: any) => void;
}

export default function Step1BasicInfo({ data, setData }: Props) {
  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h3 className="text-3xl font-bold">Basic Information</h3>
        <p className="text-white/50">Give your event a compelling identity.</p>
      </div>
      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-white/70 flex items-center gap-2">
            <span className="w-1 h-4 bg-apple-green rounded-full" />
            Event Title
          </label>
          <Input 
            placeholder="e.g. Aurora Music Festival 2024" 
            value={data.title}
            onChange={(e) => setData({ ...data, title: e.target.value })}
            className="bg-white/5 border-white/10 focus:border-apple-green/50"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-white/70 flex items-center gap-2">
            <span className="w-1 h-4 bg-apple-green rounded-full" />
            Description
          </label>
          <TextArea 
            placeholder="Describe what makes your event unique..." 
            value={data.description}
            onChange={(e) => setData({ ...data, description: e.target.value })}
            className="bg-white/5 border-white/10 focus:border-apple-green/50 min-h-[150px]"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-white/70 flex items-center gap-2">
            <span className="w-1 h-4 bg-apple-green rounded-full" />
            Category
          </label>
          <select 
            value={data.category}
            onChange={(e) => setData({ ...data, category: e.target.value })}
            className="w-full bg-white/5 border-white/10 focus:border-apple-green/50 p-3 rounded-xl text-white"
          >
            <option value="">Select a category</option>
            <option value="music">Music</option>
            <option value="tech">Technology</option>
            <option value="arts">Arts & Culture</option>
            <option value="sports">Sports</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>
    </div>
  );
}
