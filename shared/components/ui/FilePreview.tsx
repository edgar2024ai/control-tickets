import React from "react";
import { Card } from "@/shared/components/ui/Card";

interface FilePreviewProps {
  data: any[][];
  headers: string[];
}

export const FilePreview: React.FC<FilePreviewProps> = ({ data, headers }) => {
  if (!data || data.length === 0) return null;

  return (
    <Card className="p-4 bg-white/5 border-white/10 overflow-x-auto backdrop-blur-xl">
      <div className="mb-4">
        <h3 className="text-sm font-bold mb-2 text-white">Data Preview</h3>
        <div className="flex gap-2">
          {headers.slice(0, 5).map((h, i) => (
            <div key={i} className="text-[10px] uppercase text-white/40 font-bold">{h}</div>
          ))}
          {headers.length > 5 && <div className="text-[10px] uppercase text-white/40">+ {headers.length - 5} more</div>}
        </div>
      </div>
      <table className="w-full text-xs text-white/70">
        <thead>
          <tr>
            {headers.slice(0, 5).map((h, i) => (
              <th key={i} className="text-left p-2 border-b border-white/10">{h}</th>
            ))}
            {headers.length > 5 && <th className="text-left p-2 border-b border-white/10">+ {headers.length - 5} more</th>}
          </tr>
        </thead>
        <tbody>
          {data.slice(0, 5).map((row, i) => (
            <tr key={i} className="border-b border-white/5">
              {headers.slice(0, 5).map((_, j) => (
                <td key={j} className="p-2">{row[j]}</td>
              ))}
              {headers.length > 5 && <td className="p-2">+ {headers.length - 5} more</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
};
