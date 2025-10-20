import React, { useState } from "react";
import Card, { CardHeader, CardTitle, CardContent } from "../components/ui/Card";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";
import Tabs, { TabsList, TabsTrigger, TabsContent } from "../components/ui/Tabs";
import Tooltip from "../components/ui/Tooltip";
import Dialog, { DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "../components/ui/Dialog";
import Skeleton from "../components/ui/Skeleton";
import AnimatedCard from "../components/ui/AnimatedCard";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from "recharts";
import { Zap } from "lucide-react";

const sampleChartData = [
  { name: "Meal 1", value: 0.15 },
  { name: "Meal 2", value: 0.18 },
  { name: "Meal 3", value: 0.12 },
  { name: "Meal 4", value: 0.16 },
];

const StyleGuide: React.FC = () => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedTab, setSelectedTab] = useState("typography");

  // Redirect in production
  if (import.meta.env.PROD) {
    return (
      <div className="container py-8">
        <Card>
          <CardContent className="py-16 text-center">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Style Guide Not Available
            </h2>
            <p className="text-slate-600">
              The style guide is only available in development mode.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container py-8 space-y-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">
          EquiFuel Pro Style Guide
        </h1>
        <p className="text-xl text-slate-600">
          Component showcase and design system documentation
        </p>
        <Badge variant="warning" className="mt-4">
          Development Only
        </Badge>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
          <TabsTrigger value="typography">Typography</TabsTrigger>
          <TabsTrigger value="components">Components</TabsTrigger>
          <TabsTrigger value="colors">Colors</TabsTrigger>
          <TabsTrigger value="interactive">Interactive</TabsTrigger>
        </TabsList>

        {/* Typography Tab */}
        <TabsContent value="typography" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Typography Scale</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h1 className="mb-2">Heading 1 - Source Serif Pro</h1>
                <p className="text-sm text-muted-foreground">font-size: 2.25rem (36px)</p>
              </div>
              <div>
                <h2 className="mb-2">Heading 2 - Source Serif Pro</h2>
                <p className="text-sm text-muted-foreground">font-size: 1.875rem (30px)</p>
              </div>
              <div>
                <h3 className="mb-2">Heading 3 - Source Serif Pro</h3>
                <p className="text-sm text-muted-foreground">font-size: 1.5rem (24px)</p>
              </div>
              <div>
                <p className="text-lg mb-2">Body Large - Inter</p>
                <p className="text-sm text-muted-foreground">font-size: 1.125rem (18px)</p>
              </div>
              <div>
                <p className="mb-2">Body Regular - Inter</p>
                <p className="text-sm text-muted-foreground">font-size: 1rem (16px)</p>
              </div>
              <div>
                <p className="text-sm mb-2">Body Small - Inter</p>
                <p className="text-sm text-muted-foreground">font-size: 0.875rem (14px)</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Components Tab */}
        <TabsContent value="components" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Buttons</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-4">Variants</h3>
                <div className="flex flex-wrap gap-3">
                  <Button variant="primary">Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="destructive">Destructive</Button>
                  <Button variant="primary" disabled>Disabled</Button>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-4">Sizes</h3>
                <div className="flex flex-wrap items-center gap-3">
                  <Button size="sm">Small (32px)</Button>
                  <Button size="md">Medium (40px)</Button>
                  <Button size="lg">Large (48px)</Button>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  ✓ All buttons meet 40px minimum touch target for mobile (md and lg sizes)
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4">With Icons</h3>
                <div className="flex flex-wrap gap-3">
                  <Button icon={<Zap className="h-4 w-4" />}>With Icon</Button>
                  <Button loading>Loading...</Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Badges</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                <Badge variant="default">Default</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="success">Success</Badge>
                <Badge variant="warning">Warning</Badge>
                <Badge variant="destructive">Destructive</Badge>
                <Badge variant="info">Info</Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Form Inputs</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 max-w-md">
              <Input
                label="Text Input"
                placeholder="Enter text..."
                helperText="This is helper text"
              />
              <Input
                label="With Error"
                placeholder="Invalid input"
                error="This field is required"
              />
              <Select
                label="Select Dropdown"
                options={[
                  { value: "option1", label: "Option 1" },
                  { value: "option2", label: "Option 2" },
                  { value: "option3", label: "Option 3" },
                ]}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Loading Skeletons</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-20 w-full rounded-lg" />
            </CardContent>
          </Card>
        </TabsContent>

        {/* Colors Tab */}
        <TabsContent value="colors" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Brand Colors</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <div className="h-20 rounded-lg bg-primary" />
                  <p className="font-medium text-sm">Primary (Brand Teal)</p>
                  <p className="text-xs text-muted-foreground">hsl(174 100% 33%)</p>
                </div>
                <div className="space-y-2">
                  <div className="h-20 rounded-lg bg-secondary" />
                  <p className="font-medium text-sm">Secondary</p>
                  <p className="text-xs text-muted-foreground">hsl(210 40% 96%)</p>
                </div>
                <div className="space-y-2">
                  <div className="h-20 rounded-lg bg-destructive" />
                  <p className="font-medium text-sm">Destructive (Error)</p>
                  <p className="text-xs text-muted-foreground">hsl(0 84.2% 60.2%)</p>
                </div>
                <div className="space-y-2">
                  <div className="h-20 rounded-lg bg-green-500" />
                  <p className="font-medium text-sm">Success</p>
                  <p className="text-xs text-muted-foreground">green-500</p>
                </div>
                <div className="space-y-2">
                  <div className="h-20 rounded-lg bg-yellow-500" />
                  <p className="font-medium text-sm">Warning</p>
                  <p className="text-xs text-muted-foreground">yellow-500</p>
                </div>
                <div className="space-y-2">
                  <div className="h-20 rounded-lg bg-blue-500" />
                  <p className="font-medium text-sm">Info</p>
                  <p className="text-xs text-muted-foreground">blue-500</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Semantic Colors</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="h-16 rounded-lg bg-background border border-border flex items-center justify-center">
                    <p className="text-foreground">Background</p>
                  </div>
                  <p className="text-xs text-muted-foreground">Base background color</p>
                </div>
                <div className="space-y-2">
                  <div className="h-16 rounded-lg bg-card border border-border flex items-center justify-center">
                    <p className="text-card-foreground">Card</p>
                  </div>
                  <p className="text-xs text-muted-foreground">Card background</p>
                </div>
                <div className="space-y-2">
                  <div className="h-16 rounded-lg bg-muted border border-border flex items-center justify-center">
                    <p className="text-muted-foreground">Muted</p>
                  </div>
                  <p className="text-xs text-muted-foreground">Muted background with muted text</p>
                </div>
                <div className="space-y-2">
                  <div className="h-16 rounded-lg bg-accent border border-border flex items-center justify-center">
                    <p className="text-accent-foreground">Accent</p>
                  </div>
                  <p className="text-xs text-muted-foreground">Accent background</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900 text-white">
            <CardHeader>
              <CardTitle className="text-white">Dark Mode Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-300 mb-4">
                Toggle dark mode using the button in the navigation bar to see the full theme.
              </p>
              <div className="flex gap-2">
                <Badge variant="default">Default</Badge>
                <Badge variant="success">Success</Badge>
                <Badge variant="warning">Warning</Badge>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Interactive Tab */}
        <TabsContent value="interactive" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Tooltips</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-4">
                <Tooltip content="This is a helpful tooltip">
                  <Button variant="secondary">Hover for Tooltip</Button>
                </Tooltip>
                <Tooltip content="Tooltips help explain complex features">
                  <span className="inline-flex items-center gap-1 text-sm text-muted-foreground cursor-help">
                    What's this? 
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                    </svg>
                  </span>
                </Tooltip>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Dialogs (Modals)</CardTitle>
            </CardHeader>
            <CardContent>
              <Button onClick={() => setDialogOpen(true)}>Open Dialog</Button>
              
              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Example Dialog</DialogTitle>
                    <DialogDescription>
                      This is an example dialog with focus trap. Try pressing Tab to cycle through buttons, or ESC to close.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="py-4">
                    <p className="text-sm text-muted-foreground">
                      Dialog content goes here. The dialog automatically traps focus and prevents interaction with the background.
                    </p>
                  </div>
                  <DialogFooter>
                    <Button variant="ghost" onClick={() => setDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={() => setDialogOpen(false)}>
                      Confirm
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Motion & Animations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground mb-4">
                AnimatedCard components fade in and slide up on mount. Respects prefers-reduced-motion.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <AnimatedCard delay={0}>
                  <div className="p-4">
                    <h4 className="font-semibold mb-2">Animated Card 1</h4>
                    <p className="text-sm text-muted-foreground">
                      Animates on mount with 0ms delay
                    </p>
                  </div>
                </AnimatedCard>
                <AnimatedCard delay={100}>
                  <div className="p-4">
                    <h4 className="font-semibold mb-2">Animated Card 2</h4>
                    <p className="text-sm text-muted-foreground">
                      Animates on mount with 100ms delay
                    </p>
                  </div>
                </AnimatedCard>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Charts (Recharts)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sampleChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <RechartsTooltip 
                      contentStyle={{ 
                        backgroundColor: "hsl(var(--card))", 
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px"
                      }} 
                    />
                    <Bar dataKey="value" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                Example starch load per meal chart using Recharts library
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Card className="bg-brand-50 border-brand-200">
        <CardContent className="py-6">
          <h3 className="text-lg font-semibold text-brand-900 mb-2">
            Accessibility Features
          </h3>
          <ul className="space-y-2 text-sm text-brand-800">
            <li className="flex items-start">
              <svg className="h-5 w-5 text-brand-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Focus-visible rings on all interactive elements (Tab to see)
            </li>
            <li className="flex items-start">
              <svg className="h-5 w-5 text-brand-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              ARIA labels and semantic HTML throughout
            </li>
            <li className="flex items-start">
              <svg className="h-5 w-5 text-brand-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Respects prefers-reduced-motion for animations
            </li>
            <li className="flex items-start">
              <svg className="h-5 w-5 text-brand-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Touch targets ≥40px for mobile usability
            </li>
            <li className="flex items-start">
              <svg className="h-5 w-5 text-brand-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              WCAG AA contrast compliance in both light and dark modes
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};

export default StyleGuide;
