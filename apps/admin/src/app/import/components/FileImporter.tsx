import { FilePreview } from "@/shared/components/ui/FilePreview";
import { Card } from "@/shared/components/ui/Card";
import { Button } from "@/shared/components/ui/Button";
import { Upload, FileSpreadsheet, Download, CheckCircle, AlertCircle, Loader2, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import * as XLSX from "xlsx";

export const FileImporter = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [previewData, setPreviewData] = useState<any[][]>([]);
  const [headers, setHeaders] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "preview" | "validating" | "importing" | "success" | "error">("idle");
  const [errors, setErrors] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);

  const handleFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    setFiles(selectedFiles);
    setStatus("preview");

    // Simulate reading the first file for preview
    if (selectedFiles.length > 0) {
      const file = selectedFiles[0];
      const reader = new FileReader();
      reader.onload = (evt) => {
        const bstr = evt.target?.result as ArrayBuffer;
        const wb = XLSX.read(bstr, { type: "binary" });
        const ws = wb.Sheets[wb.SheetNames[0]];
        const data = XLSX.utils.sheet_to_json(ws, { header: 1 });
        
        setHeaders(data[0] || []);
        setPreviewData(data.slice(1, 6));
      };
      reader.readAsBinaryString(file);
    }
  };

  const handleImport = async () => {
    setStatus("validating");
    
    // Simulate validation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    if (errors.length > 0) {
      setStatus("error");
      return;
    }

    setStatus("importing");
    for (let i = 0; i <= 100; i += 10) {
      setProgress(i);
      await new Promise(resolve => setTimeout(resolve, 300));
    }

    setStatus("success");
  };

  const clearFiles = () => {
    setFiles([]);
    setPreviewData([]);
    setHeaders([]);
    setStatus("idle");
    setErrors([]);
    setProgress(0);
  };

  return (
    <div className="space-y-8">
      <Card className="p-12 border-white/10 bg-white/5 backdrop-blur-xl border-dashed border-2">
        <div className="flex flex-col items-center justify-center h-full py-10">
          <div className="w-16 h-16 bg-apple-green/10 rounded-full flex items-center justify-center mb-6">
            <Upload className="h-8 w-8 text-apple-green" />
          </div>
          <h3 className="text-2xl font-bold mb-2">Import Tickets</h3>
          <p className="text-white/40 text-center mb-8">Drag and drop CSV or Excel files to bulk upload your tickets.</p>
          
          {!files.length ? (
            <input 
              type="file" 
              onChange={handleFilesChange}
              className="hidden" 
              id="file-upload"
              accept=".csv, .xlsx, .xls"
            />
            <label htmlFor="file-upload" className="cursor-pointer">
              <Button className="bg-apple-green text-black hover:bg-apple-green/90 font-bold px-8 rounded-full">
                Select Files
              </Button>
            </label>
          ) : (
            <div className="w-full space-y-4">
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                <p className="text-sm font-medium truncate max-w-[70%]">{files[0].name}</p>
                <Button variant="ghost" size="sm" onClick={clearFiles}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
              
              {status === "preview" && (
                <div className="space-y-4">
                  <FilePreview data={previewData} headers={headers} />
                  <div className="flex items-center gap-4">
                    <Button 
                      onClick={handleImport}
                      className="bg-apple-green text-black hover:bg-apple-green/90 font-bold px-8 rounded-full"
                    >
                      {status === "validating" ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : "Start Import"}
                    </Button>
                  </div>
                </div>
              )}

              {status === "validating" && <p className="text-sm text-white/60">Validating file structure...</p>}
              {status === "importing" && (
                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-apple-green"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                  />
                  <p className="text-xs text-white/40 mt-2">{progress}%</p>
                </div>
              )}
              {status === "success" && (
                <div className="flex flex-col items-center gap-4 py-4">
                  <CheckCircle className="h-12 w-12 text-apple-green" />
                  <p className="text-lg font-bold text-apple-green">Import Successful!</p>
                  <Button onClick={clearFiles} className="bg-white text-black hover:bg-gray-200 px-8 rounded-full">
                    Done
                  </Button>
                </div>
              )}
              {status === "error" && (
                <div className="flex items-center gap-4 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500">
                  <AlertCircle className="h-5 w-5" />
                  <p className="text-sm">{errors.length > 0 ? errors[0] : "Invalid file structure"}</p>
                  <Button variant="ghost" onClick={clearFiles}>Clear</Button>
                </div>
              )}
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};
