import React from "react";
import { Button } from "@/shared/components/ui/Button";
import { MapPin, Calendar as CalendarIcon, Info, Upload } from "lucide-react";

interface Props {
  data: any;
  setData: (data: any) => void;
}

export default function Step4MediaPreview({ data, setData }: Props) {
  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h3 className="text-3xl font-bold">Media & Final Preview</h3>
        <p className="text-white/50">Upload your high-resolution assets and review your event's public appearance.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className="space-y-4">
            <label className="text-sm font-medium text-white/70 flex items-center gap-2">
              <span className="w-1 h-4 bg-apple-green rounded-full" />
              Hero Image (1920x1080)
            </label>
            <div className="aspect-video bg-white/5 border border-white/10 rounded-2xl flex flex-col items-center justify-center relative group border-dashed hover:border-apple-green/50 transition-all">
              {data.heroImage ? (
                <img src={data.heroImage} alt="Hero" className="w-full h-full object-cover rounded-2xl" />
              ) : (
                <>
                  <Upload className="h-8 w-8 text-white/20 mb-2" />
                  <p className="text-xs text-white/40">Click or drag to upload hero image</p>
                </>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-sm font-medium text-white/70 flex items-center gap-2">
              <span className="w-1 h-4 bg-apple-green rounded-full" />
              Event Cover (Social Media)
            </label>
            <div className="aspect-video bg-white/5 border border-white/10 rounded-2xl flex flex-col items-center justify-center border-dashed hover:border-apple-green/50 transition-all">
              {data.coverImage ? (
                <img src={data.coverImage} alt="Cover" className="w-full h-full object-cover rounded-2xl" />
              ) : (
                <>
                  <Upload className="h-8 w-8 text-white/20 mb-2" />
                  <p className="text-xs text-white/40">Click or drag to upload cover image</p>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Mock Preview of the Website Card */}
        <div className="space-y-6">
          <div className="bg-neutral-900 border border-white/10 rounded-[2rem] overflow-hidden shadow-2xl">
            <div className="aspect-video bg-neutral-800 relative">
              {data.heroImage ? (
                <img src={data.heroImage} className="w-full h-full object-cover" alt="Preview" />
              ) : (
                <div className="flex items-center justify-center h-full bg-neutral-800">
                  <p className="text-white/20">Hero Image Preview</p>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
            </div>
            <div className="p-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="px-2 py-1 bg-apple-green/20 text-apple-green text-[10px] font-bold rounded-full">{data.category}</span>
              </div>
              <h3 className="text-3xl font-bold mb-4">{data.title}</h3>
              <div className="flex items-center gap-4 text-white/60 mb-6">
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4" />
                  {data.location.name}, {data.location.city}
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CalendarIcon className="h-4 w-4" />
                  {new Date(data.startDate).toLocaleDateString()}
                </div>
              </div>
              <div className="flex items-center justify-between pt-6 border-t border-white/5">
                <div className="flex gap-4">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-white/40 uppercase">Tickets</span>
                    <span className="font-bold">{data.ticketTypes.length} types</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-white/40 uppercase">Status</span>
                    <span className="text-apple-green font-bold">Verified</span>
                  </div>
                </div>
                <Button className="bg-apple-green text-black hover:bg-apple-green/90 px-8 h-12 rounded-full font-bold">
                  Get Tickets
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
