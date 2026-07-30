import React from "react";
import { Button } from "@/shared/components/ui/Button";
import { Input } from "@/shared/components/ui/Input";
import { MapPin, Calendar as CalendarIcon } from "lucide-react";

interface Props {
  data: any;
  setData: (data: any) => void;
}

export default function Step2DatesLocation({ data, setData }: Props) {
  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h3 className="text-3xl font-bold">Logistics</h3>
        <p className="text-white/50">Where and when will the magic happen?</p>
      </div>
      <div className="space-y-8">
        <div className="space-y-4">
          <label className="text-sm font-medium text-white/70 flex items-center gap-2">
            <span className="w-1 h-4 bg-apple-green rounded-full" />
            Event Dates
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] uppercase text-white/40">Start Date & Time</label>
              <Input 
                type="datetime-local" 
                value={data.startDate}
                onChange={(e) => setData({ ...data, startDate: e.target.value })}
                className="bg-white/5 border-white/10 focus:border-apple-green/50"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase text-white/40">End Date & Time</label>
              <Input 
                type="datetime-local" 
                value={data.endDate}
                onChange={(e) => setData({ ...data, endDate: e.target.value })}
                className="bg-white/5 border-white/10 focus:border-apple-green/50"
              />
            </div>
          </div>
        </div>
        <div className="space-y-4">
          <label className="text-sm font-medium text-white/70 flex items-center gap-2">
            <span className="w-1 h-4 bg-apple-green rounded-full" />
            Venue Location
          </label>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-white/40" />
              <Input 
                placeholder="Venue Name (e.g. Arena Stadium)" 
                value={data.location.name}
                onChange={(e) => setData({ ...data, location: { ...data.location, name: e.target.value }})}
                className="bg-white/5 border-white/10 focus:border-apple-green/50"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase text-white/40">Address</label>
              <Input 
                placeholder="Street, Number, Zip Code" 
                value={data.location.address}
                onChange={(e) => setData({ ...data, location: { ...data.location, address: e.target.value }})}
                className="bg-white/5 border-white/10 focus:border-apple-green/50"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] uppercase text-white/40">City</label>
                <Input 
                  placeholder="City" 
                  value={data.location.city}
                  onChange={(e) => setData({ ...data, location: { ...data.location, city: e.target.value }})}
                  className="bg-white/5 border-white/10 focus:border-apple-green/50"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase text-white/40">Country</label>
                <Input 
                  placeholder="Country" 
                  value={data.location.country}
                  onChange={(e) => setData({ ...data, location: { ...data.location, country: e.target.value }})}
                  className="bg-white/5 border-white/10 focus:border-apple-green/50"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
