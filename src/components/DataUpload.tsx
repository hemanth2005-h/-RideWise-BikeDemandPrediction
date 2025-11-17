import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Upload, FileText, X, Check } from "lucide-react";
import { toast } from "sonner";

/**
 * DataUpload Component
 * 
 * Handles CSV file uploads with:
 * - Drag and drop functionality
 * - File validation
 * - Upload progress indication
 * - File preview and removal
 * 
 * @param {Function} onFileUpload - Callback when file is successfully uploaded
 */
interface DataUploadProps {
  onFileUpload: (file: File) => void;
}

const DataUpload = ({ onFileUpload }: DataUploadProps) => {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  /**
   * Handle file drop or selection
   * Validates file type and size before processing
   */
  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    
    if (!file) {
      toast.error("Please select a valid CSV file");
      return;
    }

    // Validate file type
    if (!file.name.endsWith('.csv')) {
      toast.error("Only CSV files are supported");
      return;
    }

    // Validate file size (max 50MB)
    if (file.size > 50 * 1024 * 1024) {
      toast.error("File size must be less than 50MB");
      return;
    }

    setIsProcessing(true);
    setUploadedFile(file);

    // Simulate processing delay
    setTimeout(() => {
      setIsProcessing(false);
      onFileUpload(file);
      toast.success("File uploaded successfully!");
    }, 1000);
  }, [onFileUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv'],
    },
    maxFiles: 1,
  });

  /**
   * Remove uploaded file
   */
  const handleRemoveFile = () => {
    setUploadedFile(null);
    toast.info("File removed");
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">
            <span className="gradient-text">Upload Your Dataset</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Support for CSV files up to 50MB. We'll analyze your data and provide comprehensive insights.
          </p>
        </div>

        <Card className="glass-card p-8">
          {!uploadedFile ? (
            <div
              {...getRootProps()}
              className={`
                border-2 border-dashed rounded-xl p-12 
                transition-all duration-300 cursor-pointer
                ${isDragActive 
                  ? 'border-primary bg-primary/10' 
                  : 'border-border hover:border-primary/50 hover:bg-card/50'
                }
              `}
            >
              <input {...getInputProps()} />
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="p-4 rounded-full bg-primary/20">
                  <Upload className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    {isDragActive ? "Drop your file here" : "Drag & drop your CSV file"}
                  </h3>
                  <p className="text-muted-foreground">
                    or click to browse
                  </p>
                </div>
                <Button variant="outline" size="lg" type="button">
                  Browse Files
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* File info display */}
              <div className="flex items-center justify-between p-4 rounded-lg bg-card/50 border border-border">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/20">
                    <FileText className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{uploadedFile.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {(uploadedFile.size / 1024).toFixed(2)} KB
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {isProcessing ? (
                    <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <div className="p-1 rounded-full bg-accent/20">
                      <Check className="w-4 h-4 text-accent" />
                    </div>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleRemoveFile}
                    disabled={isProcessing}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex gap-4">
                <Button 
                  variant="hero" 
                  size="lg" 
                  className="flex-1"
                  disabled={isProcessing}
                >
                  Analyze Data
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={handleRemoveFile}
                  disabled={isProcessing}
                >
                  Upload Different File
                </Button>
              </div>
            </div>
          )}
        </Card>
      </div>
    </section>
  );
};

export default DataUpload;
