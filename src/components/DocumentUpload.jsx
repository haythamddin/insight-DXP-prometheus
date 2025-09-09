import React, { useState, useCallback } from 'react';
import { Upload, FileText, CheckCircle, AlertCircle } from 'lucide-react';

const DocumentUpload = ({ onComplete }) => {
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [hasCompleted, setHasCompleted] = useState(false);

  const requiredDocuments = [
    { name: 'Trade License', uploaded: false, required: true },
    { name: 'Bank Statement (Last 6 months)', uploaded: false, required: true },
    { name: 'Memorandum of Association', uploaded: false, required: true },
    { name: 'Director Emirates ID', uploaded: false, required: true }
  ];

  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files);
    setIsUploading(true);
    
    // Simulate upload process
    setTimeout(() => {
      setUploadedFiles(files);
      setIsUploading(false);
    }, 2000);
  };

  const handleContinue = useCallback(() => {
    if (hasCompleted) return; // Prevent double execution
    setHasCompleted(true);
    
    // Simulate successful upload
    const mockUploadedData = {
      files: [
        { name: 'trade_license.pdf', type: 'Trade License', size: '2.4 MB' },
        { name: 'bank_statement.pdf', type: 'Bank Statement', size: '1.8 MB' },
        { name: 'memorandum.pdf', type: 'Memorandum of Association', size: '3.2 MB' },
        { name: 'emirates_id.pdf', type: 'Emirates ID', size: '0.8 MB' }
      ],
      uploadTime: new Date().toISOString()
    };
    
    onComplete(mockUploadedData);
  }, [onComplete, hasCompleted]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Document Upload</h2>
        <p className="text-gray-600">
          Upload required documents for comprehensive KYB processing and compliance validation
        </p>
      </div>

      {/* Upload Area */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Upload Documents</h3>
          <p className="text-gray-600 mb-4">Drag and drop files or click to browse</p>
          
          <input
            type="file"
            multiple
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={handleFileUpload}
            className="hidden"
            id="file-upload"
          />
          <label
            htmlFor="file-upload"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer inline-block"
          >
            Choose Files
          </label>
        </div>

        {isUploading && (
          <div className="mt-4 text-center">
            <div className="animate-spin w-6 h-6 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-2"></div>
            <p className="text-gray-600">Uploading documents...</p>
          </div>
        )}

        {uploadedFiles.length > 0 && !isUploading && (
          <div className="mt-6">
            <h4 className="font-medium text-gray-900 mb-3">Uploaded Files:</h4>
            <div className="space-y-2">
              {uploadedFiles.map((file, index) => (
                <div key={index} className="flex items-center p-3 bg-green-50 border border-green-200 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                  <FileText className="w-5 h-5 text-gray-600 mr-3" />
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">{file.name}</div>
                    <div className="text-sm text-gray-600">{(file.size / (1024 * 1024)).toFixed(1)} MB</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Required Documents Checklist */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Required Documents:</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {requiredDocuments.map((doc, index) => (
            <div key={index} className={`flex items-center p-3 rounded-lg border ${
              uploadedFiles.length > 0 ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'
            }`}>
              {uploadedFiles.length > 0 ? (
                <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
              ) : (
                <AlertCircle className="w-5 h-5 text-gray-400 mr-3" />
              )}
              <span className={`font-medium ${
                uploadedFiles.length > 0 ? 'text-green-800' : 'text-gray-700'
              }`}>
                {doc.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Continue Button */}
      <div className="flex justify-end">
        <button
          onClick={handleContinue}
          disabled={hasCompleted}
          className={`px-6 py-2 rounded-lg font-medium transition-colors ${
            !hasCompleted
              ? 'bg-blue-600 text-white hover:bg-blue-700'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          Continue to Data Extraction
        </button>
      </div>
    </div>
  );
};

export default DocumentUpload;

