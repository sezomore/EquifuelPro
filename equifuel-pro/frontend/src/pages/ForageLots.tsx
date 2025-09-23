import React, { useState, useEffect } from "react";
import Card, { CardHeader, CardTitle, CardContent } from "../components/ui/Card";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import { useToastContext } from "../contexts/ToastContext";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

interface ForageLot {
  id: number;
  name: string;
  source: "Lab" | "Typical" | "Label";
  dm_percent: number;
  de_mcal_per_kg: number;
  cp_percent: number;
  nsc_percent?: number;
  ca_percent: number;
  p_percent: number;
  k_percent?: number;
  na_percent?: number;
  cl_percent?: number;
  notes?: string;
  created_at: string;
}

interface LotFormData {
  name: string;
  source: "Lab" | "Typical" | "Label";
  dm_percent: number;
  de_mcal_per_kg: number;
  cp_percent: number;
  nsc_percent?: number;
  ca_percent: number;
  p_percent: number;
  k_percent?: number;
  na_percent?: number;
  cl_percent?: number;
  notes?: string;
}

const ForageLots: React.FC = () => {
  const { showSuccess, showError } = useToastContext();
  const [lots, setLots] = useState<ForageLot[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingLot, setEditingLot] = useState<ForageLot | null>(null);
  const [csvFile, setCsvFile] = useState<File | null>(null);
  const [isImporting, setIsImporting] = useState(false);
  
  const [formData, setFormData] = useState<LotFormData>({
    name: "",
    source: "Lab",
    dm_percent: 90,
    de_mcal_per_kg: 2.0,
    cp_percent: 10,
    ca_percent: 0.5,
    p_percent: 0.3,
  });

  useEffect(() => {
    fetchLots();
  }, []);

  const fetchLots = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/forage-lots`);
      if (response.ok) {
        const data = await response.json();
        setLots(data);
      } else {
        showError("Failed to fetch forage lots");
      }
    } catch (error) {
      showError("Error fetching forage lots");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const url = editingLot 
        ? `${API_URL}/api/forage-lots/${editingLot.id}`
        : `${API_URL}/api/forage-lots`;
      
      const method = editingLot ? "PUT" : "POST";
      
      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        showSuccess(editingLot ? "Lot updated successfully" : "Lot created successfully");
        setShowForm(false);
        setEditingLot(null);
        resetForm();
        fetchLots();
      } else {
        showError("Failed to save lot");
      }
    } catch (error) {
      showError("Error saving lot");
    }
  };

  const handleCsvImport = async () => {
    if (!csvFile) return;
    
    setIsImporting(true);
    const formData = new FormData();
    formData.append("file", csvFile);
    
    try {
      const response = await fetch(`${API_URL}/api/forage-lots/import-csv`, {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        const result = await response.json();
        showSuccess(`Imported ${result.imported_count} lots successfully`);
        
        if (result.errors && result.errors.length > 0) {
          console.warn("Import errors:", result.errors);
        }
        
        setCsvFile(null);
        fetchLots();
      } else {
        showError("Failed to import CSV");
      }
    } catch (error) {
      showError("Error importing CSV");
    } finally {
      setIsImporting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      source: "Lab",
      dm_percent: 90,
      de_mcal_per_kg: 2.0,
      cp_percent: 10,
      ca_percent: 0.5,
      p_percent: 0.3,
    });
  };

  const startEdit = (lot: ForageLot) => {
    setEditingLot(lot);
    setFormData({
      name: lot.name,
      source: lot.source,
      dm_percent: lot.dm_percent,
      de_mcal_per_kg: lot.de_mcal_per_kg,
      cp_percent: lot.cp_percent,
      nsc_percent: lot.nsc_percent,
      ca_percent: lot.ca_percent,
      p_percent: lot.p_percent,
      k_percent: lot.k_percent,
      na_percent: lot.na_percent,
      cl_percent: lot.cl_percent,
      notes: lot.notes,
    });
    setShowForm(true);
  };

  const getSourceBadgeVariant = (source: string): "success" | "info" | "medium" => {
    switch (source) {
      case "Lab": return "success";
      case "Typical": return "info";
      case "Label": return "medium";
      default: return "info";
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Forage Lot Analysis</h1>
        <p className="text-gray-600">
          Manage forage lots with specific nutritional analysis for precision feeding.
        </p>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-4 mb-6">
        <Button 
          onClick={() => setShowForm(true)}
          variant="primary"
        >
          + Add New Lot
        </Button>
        
        {/* CSV Import */}
        <div className="flex items-center gap-2">
          <input
            type="file"
            accept=".csv"
            onChange={(e) => setCsvFile(e.target.files?.[0] || null)}
            className="hidden"
            id="csv-upload"
          />
          <label 
            htmlFor="csv-upload"
            className="cursor-pointer bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-md border border-gray-300 text-sm font-medium text-gray-700"
          >
            Choose CSV File
          </label>
          {csvFile && (
            <>
              <span className="text-sm text-gray-600">{csvFile.name}</span>
              <Button 
                onClick={handleCsvImport}
                disabled={isImporting}
                variant="secondary"
                size="sm"
              >
                {isImporting ? "Importing..." : "Import CSV"}
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Lots List */}
      {isLoading ? (
        <div className="text-center py-8">
          <p>Loading forage lots...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lots.map((lot) => (
            <Card key={lot.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{lot.name}</CardTitle>
                  <Badge variant={getSourceBadgeVariant(lot.source)}>
                    {lot.source}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <span className="text-gray-500">DM:</span> {lot.dm_percent}%
                    </div>
                    <div>
                      <span className="text-gray-500">DE:</span> {lot.de_mcal_per_kg} Mcal/kg
                    </div>
                    <div>
                      <span className="text-gray-500">CP:</span> {lot.cp_percent}%
                    </div>
                    <div>
                      <span className="text-gray-500">Ca:</span> {lot.ca_percent}%
                    </div>
                    <div>
                      <span className="text-gray-500">P:</span> {lot.p_percent}%
                    </div>
                    {lot.nsc_percent && (
                      <div>
                        <span className="text-gray-500">NSC:</span> {lot.nsc_percent}%
                      </div>
                    )}
                  </div>
                  
                  {lot.notes && (
                    <div className="mt-3 p-2 bg-gray-50 rounded text-xs">
                      {lot.notes}
                    </div>
                  )}
                  
                  <div className="pt-3">
                    <Button 
                      onClick={() => startEdit(lot)}
                      variant="secondary"
                      size="sm"
                      className="w-full"
                    >
                      Edit
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {lots.length === 0 && !isLoading && (
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">No forage lots yet</p>
          <Button onClick={() => setShowForm(true)}>Add Your First Lot</Button>
        </div>
      )}

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-xl font-bold mb-4">
                {editingLot ? "Edit Lot" : "Add New Lot"}
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Lot Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                      placeholder="e.g., Timothy Hay - Field 3A"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Source *
                    </label>
                    <select
                      required
                      value={formData.source}
                      onChange={(e) => setFormData({...formData, source: e.target.value as "Lab" | "Typical" | "Label"})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                    >
                      <option value="Lab">Lab Analysis</option>
                      <option value="Typical">Typical Values</option>
                      <option value="Label">Label Guarantee</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Dry Matter (%) *
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      required
                      value={formData.dm_percent}
                      onChange={(e) => setFormData({...formData, dm_percent: parseFloat(e.target.value)})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      DE (Mcal/kg DM) *
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={formData.de_mcal_per_kg}
                      onChange={(e) => setFormData({...formData, de_mcal_per_kg: parseFloat(e.target.value)})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Crude Protein (%) *
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      required
                      value={formData.cp_percent}
                      onChange={(e) => setFormData({...formData, cp_percent: parseFloat(e.target.value)})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      NSC (%)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={formData.nsc_percent || ""}
                      onChange={(e) => setFormData({...formData, nsc_percent: e.target.value ? parseFloat(e.target.value) : undefined})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Calcium (%) *
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={formData.ca_percent}
                      onChange={(e) => setFormData({...formData, ca_percent: parseFloat(e.target.value)})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phosphorus (%) *
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={formData.p_percent}
                      onChange={(e) => setFormData({...formData, p_percent: parseFloat(e.target.value)})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Potassium (%)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.k_percent || ""}
                      onChange={(e) => setFormData({...formData, k_percent: e.target.value ? parseFloat(e.target.value) : undefined})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Sodium (%)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.na_percent || ""}
                      onChange={(e) => setFormData({...formData, na_percent: e.target.value ? parseFloat(e.target.value) : undefined})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Chloride (%)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.cl_percent || ""}
                      onChange={(e) => setFormData({...formData, cl_percent: e.target.value ? parseFloat(e.target.value) : undefined})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Notes
                  </label>
                  <textarea
                    rows={3}
                    value={formData.notes || ""}
                    onChange={(e) => setFormData({...formData, notes: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                    placeholder="Lab notes, sampling date, field information..."
                  />
                </div>
                
                <div className="flex justify-end gap-3 pt-4">
                  <Button 
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setEditingLot(null);
                      resetForm();
                    }}
                    variant="secondary"
                  >
                    Cancel
                  </Button>
                  <Button type="submit" variant="primary">
                    {editingLot ? "Update Lot" : "Create Lot"}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
      
      {/* CSV Format Help */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle className="text-lg">CSV Import Format</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-600 mb-3">
            CSV file should include these headers (required fields marked with *):
          </p>
          <div className="bg-gray-50 p-3 rounded font-mono text-sm">
            name*,dm*,DE*,CP*,Ca*,P*,NSC,K,Na,Cl,source
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Example: "Timothy Hay 2024,89.5,2.1,11.2,0.42,0.28,12.1,1.8,0.05,0.8,Lab"
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default ForageLots;