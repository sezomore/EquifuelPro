import React, { useState, useEffect } from "react";
import { useStore } from "../store/useStore";
import Table, {
  TableHeader,
  TableBody,
  TableRow,
  TableHeaderCell,
  TableCell,
} from "./ui/Table";
import Input from "./ui/Input";
import Select from "./ui/Select";
import Button from "./ui/Button";
import Badge from "./ui/Badge";
import Card, { CardHeader, CardTitle, CardContent } from "./ui/Card";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

// Types for library items
interface LibraryForage {
  id: number;
  name: string;
  category: string;
  dry_matter_percent: number;
  de_mcal_per_kg: number;
}

interface ForageLot {
  id: number;
  name: string;
  source: "Lab" | "Typical" | "Label";
  dm_percent: number;
  de_mcal_per_kg: number;
  cp_percent: number;
  ca_percent: number;
  p_percent: number;
}

interface LibraryFeed {
  id: number;
  name: string;
  manufacturer?: string;
  category: string;
  dry_matter_percent: number;
  de_mcal_per_kg: number;
}

interface LibrarySupplement {
  id: number;
  name: string;
  category: string;
  doping_flag_bool?: boolean;
  doping_notes?: string;
  serving_size_g?: number;
}

// Forage Table Component
const ForageTable: React.FC = () => {
  const { dietInput, horseProfile, addForage, updateForage, removeForage } =
    useStore();

  const [forages, setForages] = useState<LibraryForage[]>([]);
  const [forageLots, setForageLots] = useState<ForageLot[]>([]);
  const [selectedForageId, setSelectedForageId] = useState("");
  const [selectedLotId, setSelectedLotId] = useState("");
  const [amount, setAmount] = useState("");

  useEffect(() => {
    const fetchForages = async () => {
      try {
        const response = await fetch(`${API_URL}/api/library/forages`);
        if (response.ok) {
          const data = await response.json();
          setForages(data.items || []);
        }
      } catch (error) {
        console.error("Error fetching forages:", error);
      }
    };
    
    const fetchForageLots = async () => {
      try {
        const response = await fetch(`${API_URL}/api/forage-lots`);
        if (response.ok) {
          const data = await response.json();
          setForageLots(data || []);
        }
      } catch (error) {
        console.error("Error fetching forage lots:", error);
      }
    };
    
    fetchForages();
    fetchForageLots();
  }, []);

  const calculateBWPercent = (amountKg: number): string => {
    if (horseProfile.weight_kg <= 0) return "0.0";
    return ((amountKg / horseProfile.weight_kg) * 100).toFixed(1);
  };

  const handleAddForage = () => {
    if (!selectedForageId || !amount) return;

    const forage = forages.find((f) => f.id === parseInt(selectedForageId));
    if (!forage) return;

    // Create analysis_json if a lot is selected
    const analysis_json = selectedLotId ? { lot_id: parseInt(selectedLotId) } : {};

    addForage({
      forage_id: forage.id,
      amount_kg_per_day: parseFloat(amount),
      name: forage.name,
      analysis_json,
    });

    setSelectedForageId("");
    setSelectedLotId("");
    setAmount("");
  };

  const handleUpdateAmount = (index: number, newAmount: string) => {
    const amountNum = parseFloat(newAmount) || 0;
    updateForage(index, { amount_kg_per_day: amountNum });
  };

  const handleBWPercentChange = (index: number, percent: string) => {
    const percentNum = parseFloat(percent) || 0;
    const amountKg = (percentNum / 100) * horseProfile.weight_kg;
    updateForage(index, { amount_kg_per_day: amountKg });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Forages</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Add new forage */}
        <div className="mb-4 grid grid-cols-1 md:grid-cols-5 gap-4">
          <Select
            label="Forage"
            value={selectedForageId}
            onChange={(e) => setSelectedForageId(e.target.value)}
            options={[
              { value: "", label: "Select forage..." },
              ...forages.map((f) => ({
                value: f.id.toString(),
                label: f.name,
              })),
            ]}
          />
          <Select
            label="Lot Analysis (Optional)"
            value={selectedLotId}
            onChange={(e) => setSelectedLotId(e.target.value)}
            options={[
              { value: "", label: "Use typical values" },
              ...forageLots.map((lot) => ({
                value: lot.id.toString(),
                label: `${lot.name} (${lot.source})`,
              })),
            ]}
          />
          <Input
            label="Amount (kg/day)"
            type="number"
            step="0.1"
            min="0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.0"
          />
          <div className="flex items-end">
            <Button
              onClick={handleAddForage}
              disabled={!selectedForageId || !amount}
              className="w-full"
            >
              Add Forage
            </Button>
          </div>
        </div>

        {/* Current forages table */}
        {dietInput.forages.length > 0 && (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHeaderCell>Forage</TableHeaderCell>
                <TableHeaderCell>kg/day</TableHeaderCell>
                <TableHeaderCell>% BW</TableHeaderCell>
                <TableHeaderCell>Actions</TableHeaderCell>
              </TableRow>
            </TableHeader>
            <TableBody>
              {dietInput.forages.map((forage, index) => (
                <TableRow key={index}>
                  <TableCell>
                    {forage.name || `Forage ID ${forage.forage_id}`}
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      step="0.1"
                      min="0"
                      value={forage.amount_kg_per_day}
                      onChange={(e) =>
                        handleUpdateAmount(index, e.target.value)
                      }
                      className="w-20"
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      step="0.1"
                      min="0"
                      value={calculateBWPercent(forage.amount_kg_per_day)}
                      onChange={(e) =>
                        handleBWPercentChange(index, e.target.value)
                      }
                      className="w-20"
                    />
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => removeForage(index)}
                    >
                      Remove
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
};

// Feed Table Component
const FeedTable: React.FC = () => {
  const { dietInput, addFeed, updateFeed, removeFeed } = useStore();

  const [feeds, setFeeds] = useState<LibraryFeed[]>([]);
  const [selectedFeedId, setSelectedFeedId] = useState("");
  const [amount, setAmount] = useState("");

  useEffect(() => {
    const fetchFeeds = async () => {
      try {
        const response = await fetch(`${API_URL}/api/library/feeds`);
        if (response.ok) {
          const data = await response.json();
          setFeeds(data.items || []);
        }
      } catch (error) {
        console.error("Error fetching feeds:", error);
      }
    };
    fetchFeeds();
  }, []);

  const handleAddFeed = () => {
    if (!selectedFeedId || !amount) return;

    const feed = feeds.find((f) => f.id === parseInt(selectedFeedId));
    if (!feed) return;

    addFeed({
      feed_id: feed.id,
      amount_kg_per_day: parseFloat(amount),
      name: feed.name,
    });

    setSelectedFeedId("");
    setAmount("");
  };

  const handleUpdateAmount = (index: number, newAmount: string) => {
    const amountNum = parseFloat(newAmount) || 0;
    updateFeed(index, { amount_kg_per_day: amountNum });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Feeds</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Add new feed */}
        <div className="mb-4 grid grid-cols-1 md:grid-cols-4 gap-4">
          <Select
            label="Feed"
            value={selectedFeedId}
            onChange={(e) => setSelectedFeedId(e.target.value)}
            options={[
              { value: "", label: "Select feed..." },
              ...feeds.map((f) => ({ value: f.id.toString(), label: f.name })),
            ]}
          />
          <Input
            label="Amount (kg/day)"
            type="number"
            step="0.1"
            min="0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.0"
          />
          <div className="flex items-end">
            <Button
              onClick={handleAddFeed}
              disabled={!selectedFeedId || !amount}
              className="w-full"
            >
              Add Feed
            </Button>
          </div>
        </div>

        {/* Current feeds table */}
        {dietInput.feeds.length > 0 && (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHeaderCell>Feed</TableHeaderCell>
                <TableHeaderCell>kg/day</TableHeaderCell>
                <TableHeaderCell>Actions</TableHeaderCell>
              </TableRow>
            </TableHeader>
            <TableBody>
              {dietInput.feeds.map((feed, index) => (
                <TableRow key={index}>
                  <TableCell>
                    {feed.name || `Feed ID ${feed.feed_id}`}
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      step="0.1"
                      min="0"
                      value={feed.amount_kg_per_day}
                      onChange={(e) =>
                        handleUpdateAmount(index, e.target.value)
                      }
                      className="w-20"
                    />
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => removeFeed(index)}
                    >
                      Remove
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
};

// Supplement Table Component
const SupplementTable: React.FC = () => {
  const { dietInput, addSupplement, updateSupplement, removeSupplement } =
    useStore();

  const [supplements, setSupplements] = useState<LibrarySupplement[]>([]);
  const [selectedSupplementId, setSelectedSupplementId] = useState("");
  const [amount, setAmount] = useState("");
  const [unit, setUnit] = useState<"servings" | "g" | "ml">("servings");

  useEffect(() => {
    const fetchSupplements = async () => {
      try {
        const response = await fetch(`${API_URL}/api/library/supplements`);
        if (response.ok) {
          const data = await response.json();
          setSupplements(data.items || []);
        }
      } catch (error) {
        console.error("Error fetching supplements:", error);
      }
    };
    fetchSupplements();
  }, []);

  const handleAddSupplement = () => {
    if (!selectedSupplementId || !amount) return;

    const supplement = supplements.find(
      (s) => s.id === parseInt(selectedSupplementId),
    );
    if (!supplement) return;

    // Ensure supplement_id is sent for proper flagging detection
    addSupplement({
      supplement_id: supplement.id,
      amount_per_day: parseFloat(amount),
      unit: unit,
      name: supplement.name,
    });

    setSelectedSupplementId("");
    setAmount("");
    setUnit("servings");
  };

  const handleUpdateAmount = (index: number, newAmount: string) => {
    const amountNum = parseFloat(newAmount) || 0;
    updateSupplement(index, { amount_per_day: amountNum });
  };

  const handleUpdateUnit = (
    index: number,
    newUnit: "servings" | "g" | "ml",
  ) => {
    updateSupplement(index, { unit: newUnit });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Supplements</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Add new supplement */}
        <div className="mb-4 grid grid-cols-1 md:grid-cols-5 gap-4">
          <Select
            label="Supplement"
            value={selectedSupplementId}
            onChange={(e) => setSelectedSupplementId(e.target.value)}
            options={[
              { value: "", label: "Select supplement..." },
              ...supplements.map((s) => ({
                value: s.id.toString(),
                label: s.doping_flag_bool ? `${s.name} ⚠️ Competition Risk` : s.name,
              })),
            ]}
          />
          <Input
            label="Amount"
            type="number"
            step="0.1"
            min="0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.0"
          />
          <Select
            label="Unit"
            value={unit}
            onChange={(e) => setUnit(e.target.value as "servings" | "g" | "ml")}
            options={[
              { value: "servings", label: "servings" },
              { value: "g", label: "grams (g)" },
              { value: "ml", label: "milliliters (ml)" },
            ]}
          />
          <div className="flex items-end">
            <Button
              onClick={handleAddSupplement}
              disabled={!selectedSupplementId || !amount}
              className="w-full"
            >
              Add Supplement
            </Button>
          </div>
        </div>

        {/* Current supplements table */}
        {dietInput.supplements.length > 0 && (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHeaderCell>Supplement</TableHeaderCell>
                <TableHeaderCell>Amount</TableHeaderCell>
                <TableHeaderCell>Unit</TableHeaderCell>
                <TableHeaderCell>Actions</TableHeaderCell>
              </TableRow>
            </TableHeader>
            <TableBody>
              {dietInput.supplements.map((supplement, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <div className="flex items-center">
                      <span>
                        {supplement.name ||
                          `Supplement ID ${supplement.supplement_id}`}
                      </span>
                      {(() => {
                        const libSupplement = supplements.find(
                          (s) => s.id === supplement.supplement_id
                        );
                        return libSupplement?.doping_flag_bool ? (
                          <Badge variant="warning" className="ml-2 text-xs">
                            Competition Risk
                          </Badge>
                        ) : null;
                      })()}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      step="0.1"
                      min="0"
                      value={supplement.amount_per_day}
                      onChange={(e) =>
                        handleUpdateAmount(index, e.target.value)
                      }
                      className="w-20"
                    />
                  </TableCell>
                  <TableCell>
                    <Select
                      value={supplement.unit}
                      onChange={(e) =>
                        handleUpdateUnit(
                          index,
                          e.target.value as "servings" | "g" | "ml",
                        )
                      }
                      options={[
                        { value: "servings", label: "servings" },
                        { value: "g", label: "g" },
                        { value: "ml", label: "ml" },
                      ]}
                      className="w-24"
                    />
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => removeSupplement(index)}
                    >
                      Remove
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
};

// Main export
export { ForageTable, FeedTable, SupplementTable };
