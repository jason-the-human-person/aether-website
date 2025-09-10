"use client"

import * as React from "react"
import dynamic from "next/dynamic"

// Dynamic imports to avoid SSR issues
const Toaster = dynamic(() => import("@aethernest/ui").then(mod => ({ default: mod.Toaster })), {
  ssr: false
})

const SonnerToaster = dynamic(() => import("@aethernest/ui").then(mod => ({ default: mod.SonnerToaster })), {
  ssr: false
})
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle,
  Button,
  Badge,
  Avatar,
  AvatarFallback,
  AvatarImage,
  Alert,
  AlertDescription,
  AlertTitle,
  Checkbox,
  RadioGroup,
  RadioGroupItem,
  Switch,
  Textarea,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
  TypographyH1,
  TypographyH2,
  TypographyH3,
  TypographyP,
  TypographyMuted,
  Separator,
  Skeleton,
  Progress,
  Slider,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Input,
  Label,
  useToast,
  // Toaster,
  // SonnerToaster
} from "@aethernest/ui"
import { 
  Building2, 
  Users, 
  DollarSign, 
  TrendingUp, 
  Settings, 
  Bell, 
  Search, 
  Filter,
  Plus,
  MoreHorizontal,
  Download,
  Upload,
  Edit,
  Trash2,
  Eye,
  Calendar as CalendarIcon,
  BarChart3,
  PieChart,
  LineChart,
  Activity,
  Home,
  ChevronRight,
  CheckCircle,
  AlertCircle,
  Clock,
  Star,
  Heart,
  MessageSquare,
  Share2,
  Copy,
  ExternalLink,
  LogOut
} from "lucide-react"

export default function DashboardExample() {
  const [sliderValue, setSliderValue] = React.useState([50])
  const [progressValue, setProgressValue] = React.useState(75)
  const { toast } = useToast()

  const handleToast = () => {
    toast({
      title: "Success!",
      description: "Your action was completed successfully.",
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <Toaster />
      <SonnerToaster />
      
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <div className="mr-4 flex">
            <Building2 className="mr-2 h-6 w-6" />
            <span className="font-bold">AetherNest Property Management</span>
          </div>
          <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
            <div className="w-full flex-1 md:w-auto md:flex-none">
              <Command className="relative">
                <CommandInput placeholder="Search properties, tenants, owners..." />
                <CommandList>
                  <CommandEmpty>No results found.</CommandEmpty>
                  <CommandGroup heading="Suggestions">
                    <CommandItem>Search Properties</CommandItem>
                    <CommandItem>Search Tenants</CommandItem>
                    <CommandItem>Search Owners</CommandItem>
                  </CommandGroup>
                </CommandList>
              </Command>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="icon">
                <Bell className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto p-6">
        {/* Breadcrumb */}
        <Breadcrumb className="mb-6">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbPage>Components Demo</BreadcrumbPage>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Page Header */}
        <div className="mb-8">
          <TypographyH1>shadcn/ui Components Demo</TypographyH1>
          <TypographyP className="text-muted-foreground">
            A comprehensive demonstration of shadcn/ui components integrated into the AetherNest design system.
          </TypographyP>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Properties</CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,234</div>
              <TypographyP className="text-xs text-muted-foreground">
                +20.1% from last month
              </TypographyP>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Tenants</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3,456</div>
              <TypographyP className="text-xs text-muted-foreground">
                +5.2% from last month
              </TypographyP>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$45,231.89</div>
              <TypographyP className="text-xs text-muted-foreground">
                +12.5% from last month
              </TypographyP>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Occupancy Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">94.2%</div>
              <TypographyP className="text-xs text-muted-foreground">
                +2.1% from last month
              </TypographyP>
            </CardContent>
          </Card>
        </div>

        {/* Interactive Components Demo */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Interactive Components Demo</CardTitle>
              <CardDescription>
                Showcase of various shadcn/ui components in action
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="forms" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="forms">Forms</TabsTrigger>
                  <TabsTrigger value="data">Data Display</TabsTrigger>
                  <TabsTrigger value="navigation">Navigation</TabsTrigger>
                  <TabsTrigger value="overlays">Overlays</TabsTrigger>
                </TabsList>
                
                <TabsContent value="forms" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <TypographyH3>Form Controls</TypographyH3>
                      <div className="space-y-2">
                        <Label htmlFor="demo-input">Input Field</Label>
                        <Input id="demo-input" placeholder="Enter some text" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="demo-textarea">Textarea</Label>
                        <Textarea id="demo-textarea" placeholder="Enter a message" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="demo-select">Select</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Choose an option" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="option1">Option 1</SelectItem>
                            <SelectItem value="option2">Option 2</SelectItem>
                            <SelectItem value="option3">Option 3</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <TypographyH3>Interactive Controls</TypographyH3>
                      <div className="space-y-4">
                        <div className="flex items-center space-x-2">
                          <Checkbox id="demo-checkbox" />
                          <Label htmlFor="demo-checkbox">Checkbox option</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Switch id="demo-switch" />
                          <Label htmlFor="demo-switch">Toggle switch</Label>
                        </div>
                        <div className="space-y-2">
                          <Label>Slider: {sliderValue[0]}%</Label>
                          <Slider
                            value={sliderValue}
                            onValueChange={setSliderValue}
                            max={100}
                            step={1}
                            className="w-full"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Progress: {progressValue}%</Label>
                          <Progress value={progressValue} className="w-full" />
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="data" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <TypographyH3>Data Display</TypographyH3>
                      <div className="flex flex-wrap gap-2">
                        <Badge>Default</Badge>
                        <Badge variant="secondary">Secondary</Badge>
                        <Badge variant="destructive">Destructive</Badge>
                        <Badge variant="outline">Outline</Badge>
                      </div>
                      <div className="flex items-center space-x-4">
                        <Avatar>
                          <AvatarImage src="https://github.com/shadcn.png" alt="User" />
                          <AvatarFallback>CN</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium">John Doe</p>
                          <p className="text-xs text-muted-foreground">Property Manager</p>
                        </div>
                      </div>
                      <Alert>
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>Heads up!</AlertTitle>
                        <AlertDescription>
                          This is an alert message with important information.
                        </AlertDescription>
                      </Alert>
                    </div>
                    
                    <div className="space-y-4">
                      <TypographyH3>Loading States</TypographyH3>
                      <div className="space-y-2">
                        <Skeleton className="h-4 w-[250px]" />
                        <Skeleton className="h-4 w-[200px]" />
                        <Skeleton className="h-4 w-[150px]" />
                      </div>
                      <div className="flex items-center space-x-4">
                        <Skeleton className="h-12 w-12 rounded-full" />
                        <div className="space-y-2">
                          <Skeleton className="h-4 w-[200px]" />
                          <Skeleton className="h-4 w-[160px]" />
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="navigation" className="space-y-4">
                  <div className="space-y-4">
                    <TypographyH3>Navigation Components</TypographyH3>
                    <Breadcrumb>
                      <BreadcrumbList>
                        <BreadcrumbItem>
                          <BreadcrumbLink href="/">Home</BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem>
                          <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator />
                        <BreadcrumbPage>Components</BreadcrumbPage>
                      </BreadcrumbList>
                    </Breadcrumb>
                    
                    <div className="space-y-2">
                      <Label>Toggle Group</Label>
                      <ToggleGroup type="multiple">
                        <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
                        <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
                        <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
                      </ToggleGroup>
                    </div>
                    
                    <Pagination>
                      <PaginationContent>
                        <PaginationItem>
                          <PaginationPrevious href="#" />
                        </PaginationItem>
                        <PaginationItem>
                          <PaginationLink href="#">1</PaginationLink>
                        </PaginationItem>
                        <PaginationItem>
                          <PaginationLink href="#" isActive>2</PaginationLink>
                        </PaginationItem>
                        <PaginationItem>
                          <PaginationLink href="#">3</PaginationLink>
                        </PaginationItem>
                        <PaginationItem>
                          <PaginationNext href="#" />
                        </PaginationItem>
                      </PaginationContent>
                    </Pagination>
                  </div>
                </TabsContent>
                
                <TabsContent value="overlays" className="space-y-4">
                  <div className="space-y-4">
                    <TypographyH3>Overlay Components</TypographyH3>
                    <div className="flex flex-wrap gap-4">
                      <Button onClick={handleToast}>Show Toast</Button>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
