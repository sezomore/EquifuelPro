import React, { useState, useEffect } from "react";
import Card, {
  CardHeader,
  CardTitle,
  CardContent,
} from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import Table, {
  TableHeader,
  TableBody,
  TableRow,
  TableHeaderCell,
  TableCell,
} from "../components/ui/Table";
import { useToastContext } from "../contexts/ToastContext";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

interface LibraryItem {
  id: number;
  name: string;
  category?: string;
  manufacturer?: string;
  dry_matter_percent?: number;
  de_mcal_per_kg?: number;
  crude_protein_percent?: number;
  serving_size_g?: number;
  created_at?: string;
}

type LibraryType = "forages" | "feeds" | "supplements";

const Library: React.FC = () => {
  const { showError, showSuccess } = useToastContext();
  const [activeTab, setActiveTab] = useState<LibraryType>("forages");
  const [items, setItems] = useState<LibraryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [newItem, setNewItem] = useState<Partial<LibraryItem>>({});
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchItems();
  }, [activeTab]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchItems();
    }, 300); // Debounce search

    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const url = searchTerm
        ? `${API_URL}/api/library/${activeTab}?search=${encodeURIComponent(searchTerm)}`
        : `${API_URL}/api/library/${activeTab}`;

      const response = await fetch(url);
      if (response.ok) {
        const data = await response.json();
        setItems(data.items || []);
      } else {
        console.error("Error fetching items:", response.status);
      }
    } catch (error) {
      console.error("Error fetching items:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddItem = async () => {
    if (!newItem.name) {
      setError("Name is required");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/library/${activeTab}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newItem),
      });

      if (response.ok) {
        setNewItem({});
        setShowAddForm(false);
        setError(null);
        showSuccess(
          `${getTabLabel(activeTab).slice(0, -1)} added successfully`,
        );
        fetchItems(); // Refresh list
      } else {
        const errorData = await response.json();
        const errorMsg = errorData.detail || "Failed to add item";
        setError(errorMsg);
        showError(errorMsg, "Add Item Failed");
      }
    } catch (error) {
      const errorMsg = "Unable to connect to server";
      setError(errorMsg);
      showError(errorMsg, "Connection Error");
    }
  };

  const resetForm = () => {
    setNewItem({});
    setShowAddForm(false);
    setError(null);
  };

  const getTabLabel = (type: LibraryType) => {
    switch (type) {
      case "forages":
        return "Forages";
      case "feeds":
        return "Feeds";
      case "supplements":
        return "Supplements";
    }
  };

  const renderTableHeaders = () => {
    switch (activeTab) {
      case "forages":
        return (
          <TableRow>
            <TableHeaderCell>Name</TableHeaderCell>
            <TableHeaderCell>Category</TableHeaderCell>
            <TableHeaderCell>DM%</TableHeaderCell>
            <TableHeaderCell>DE (Mcal/kg)</TableHeaderCell>
            <TableHeaderCell>CP%</TableHeaderCell>
          </TableRow>
        );
      case "feeds":
        return (
          <TableRow>
            <TableHeaderCell>Name</TableHeaderCell>
            <TableHeaderCell>Manufacturer</TableHeaderCell>
            <TableHeaderCell>Category</TableHeaderCell>
            <TableHeaderCell>DM%</TableHeaderCell>
            <TableHeaderCell>DE (Mcal/kg)</TableHeaderCell>
          </TableRow>
        );
      case "supplements":
        return (
          <TableRow>
            <TableHeaderCell>Name</TableHeaderCell>
            <TableHeaderCell>Category</TableHeaderCell>
            <TableHeaderCell>Serving Size (g)</TableHeaderCell>
            <TableHeaderCell>Added</TableHeaderCell>
          </TableRow>
        );
    }
  };

  const renderTableRow = (item: LibraryItem) => {
    switch (activeTab) {
      case "forages":
        return (
          <TableRow key={item.id}>
            <TableCell className="font-medium">{item.name}</TableCell>
            <TableCell>{item.category || "-"}</TableCell>
            <TableCell>
              {item.dry_matter_percent ? `${item.dry_matter_percent}%` : "-"}
            </TableCell>
            <TableCell>
              {item.de_mcal_per_kg ? item.de_mcal_per_kg.toFixed(1) : "-"}
            </TableCell>
            <TableCell>
              {item.crude_protein_percent
                ? `${item.crude_protein_percent}%`
                : "-"}
            </TableCell>
          </TableRow>
        );
      case "feeds":
        return (
          <TableRow key={item.id}>
            <TableCell className="font-medium">{item.name}</TableCell>
            <TableCell>{item.manufacturer || "-"}</TableCell>
            <TableCell>{item.category || "-"}</TableCell>
            <TableCell>
              {item.dry_matter_percent ? `${item.dry_matter_percent}%` : "-"}
            </TableCell>
            <TableCell>
              {item.de_mcal_per_kg ? item.de_mcal_per_kg.toFixed(1) : "-"}
            </TableCell>
          </TableRow>
        );
      case "supplements":
        return (
          <TableRow key={item.id}>
            <TableCell className="font-medium">{item.name}</TableCell>
            <TableCell>{item.category || "-"}</TableCell>
            <TableCell>
              {item.serving_size_g ? `${item.serving_size_g}g` : "-"}
            </TableCell>
            <TableCell>
              {item.created_at
                ? new Date(item.created_at).toLocaleDateString()
                : "-"}
            </TableCell>
          </TableRow>
        );
    }
  };

  const renderAddForm = () => {
    switch (activeTab) {
      case "forages":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Name *"
              value={newItem.name || ""}
              onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
              placeholder="e.g., Timothy Hay"
            />
            <Input
              label="Category"
              value={newItem.category || ""}
              onChange={(e) =>
                setNewItem({ ...newItem, category: e.target.value })
              }
              placeholder="e.g., hay, pasture"
            />
            <Input
              label="Dry Matter %"
              type="number"
              step="0.1"
              value={newItem.dry_matter_percent || ""}
              onChange={(e) =>
                setNewItem({
                  ...newItem,
                  dry_matter_percent: parseFloat(e.target.value) || undefined,
                })
              }
            />
            <Input
              label="DE (Mcal/kg)"
              type="number"
              step="0.1"
              value={newItem.de_mcal_per_kg || ""}
              onChange={(e) =>
                setNewItem({
                  ...newItem,
                  de_mcal_per_kg: parseFloat(e.target.value) || undefined,
                })
              }
            />
            <Input
              label="Crude Protein %"
              type="number"
              step="0.1"
              value={newItem.crude_protein_percent || ""}
              onChange={(e) =>
                setNewItem({
                  ...newItem,
                  crude_protein_percent:
                    parseFloat(e.target.value) || undefined,
                })
              }
            />
          </div>
        );
      case "feeds":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Name *"
              value={newItem.name || ""}
              onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
              placeholder="e.g., Performance Mix"
            />
            <Input
              label="Manufacturer"
              value={newItem.manufacturer || ""}
              onChange={(e) =>
                setNewItem({ ...newItem, manufacturer: e.target.value })
              }
              placeholder="e.g., Purina"
            />
            <Input
              label="Category"
              value={newItem.category || ""}
              onChange={(e) =>
                setNewItem({ ...newItem, category: e.target.value })
              }
              placeholder="e.g., pellet, sweet feed"
            />
            <Input
              label="Dry Matter %"
              type="number"
              step="0.1"
              value={newItem.dry_matter_percent || ""}
              onChange={(e) =>
                setNewItem({
                  ...newItem,
                  dry_matter_percent: parseFloat(e.target.value) || undefined,
                })
              }
            />
            <Input
              label="DE (Mcal/kg)"
              type="number"
              step="0.1"
              value={newItem.de_mcal_per_kg || ""}
              onChange={(e) =>
                setNewItem({
                  ...newItem,
                  de_mcal_per_kg: parseFloat(e.target.value) || undefined,
                })
              }
            />
          </div>
        );
      case "supplements":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Name *"
              value={newItem.name || ""}
              onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
              placeholder="e.g., Electrolyte Mix"
            />
            <Input
              label="Category"
              value={newItem.category || ""}
              onChange={(e) =>
                setNewItem({ ...newItem, category: e.target.value })
              }
              placeholder="e.g., electrolyte, vitamin"
            />
            <Input
              label="Serving Size (g)"
              type="number"
              step="1"
              value={newItem.serving_size_g || ""}
              onChange={(e) =>
                setNewItem({
                  ...newItem,
                  serving_size_g: parseInt(e.target.value) || undefined,
                })
              }
            />
          </div>
        );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Feed Library</h1>
        <p className="mt-2 text-lg text-gray-600">
          Browse and manage forages, feeds, and supplements
        </p>
      </div>

      {/* Tabs */}
      <div className="mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {(["forages", "feeds", "supplements"] as LibraryType[]).map(
              (type) => (
                <button
                  key={type}
                  onClick={() => {
                    setActiveTab(type);
                    setSearchTerm("");
                    setShowAddForm(false);
                    setError(null);
                  }}
                  className={`
                  py-2 px-1 border-b-2 font-medium text-sm
                  ${
                    activeTab === type
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }
                `}
                >
                  {getTabLabel(type)}
                </button>
              ),
            )}
          </nav>
        </div>
      </div>

      <div className="space-y-6">
        {/* Search and Add Controls */}
        <Card>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-4 items-end">
              <div className="flex-1">
                <Input
                  label="Search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder={`Search ${activeTab}...`}
                />
              </div>
              <Button
                onClick={() => setShowAddForm(!showAddForm)}
                variant={showAddForm ? "secondary" : "primary"}
              >
                {showAddForm
                  ? "Cancel"
                  : `Add Custom ${getTabLabel(activeTab).slice(0, -1)}`}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Add Form */}
        {showAddForm && (
          <Card>
            <CardHeader>
              <CardTitle>
                Add Custom {getTabLabel(activeTab).slice(0, -1)}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {error && (
                <div className="mb-4 bg-red-50 border border-red-200 rounded-md p-4">
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              )}

              {renderAddForm()}

              <div className="mt-6 flex justify-end space-x-4">
                <Button variant="outline" onClick={resetForm}>
                  Cancel
                </Button>
                <Button onClick={handleAddItem}>
                  Add {getTabLabel(activeTab).slice(0, -1)}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Items Table */}
        <Card>
          <CardHeader>
            <CardTitle>
              {getTabLabel(activeTab)} ({items.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-6 w-6 border-2 border-blue-600 border-t-transparent mr-3"></div>
                <span className="text-gray-600">Loading...</span>
              </div>
            ) : items.length > 0 ? (
              <Table>
                <TableHeader>{renderTableHeaders()}</TableHeader>
                <TableBody>{items.map(renderTableRow)}</TableBody>
              </Table>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-500">
                  {searchTerm
                    ? `No ${activeTab} found for "${searchTerm}"`
                    : `No ${activeTab} available`}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Library;
