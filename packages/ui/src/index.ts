// Export UI utilities
export { cn } from './lib/utils';

// Export accessibility utilities
// export { useAccessibility } from './lib/accessibility';

// Export shadcn/ui components
export { Button, buttonVariants } from './components/ui/button';
export { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './components/ui/card';
export { Input, inputVariants } from './components/ui/input';
export { Label } from './components/ui/label';
export { Badge, badgeVariants } from './components/ui/badge';
export { Avatar, AvatarFallback, AvatarImage } from './components/ui/avatar';
export { Alert, AlertDescription, AlertTitle } from './components/ui/alert';
export { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from './components/ui/alert-dialog';
export { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from './components/ui/dialog';
export { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from './components/ui/dropdown-menu';
export { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from './components/form';
export { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue, SelectScrollUpButton, SelectScrollDownButton } from './components/ui/select';
export { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
export { Toast, ToastAction, ToastClose, ToastDescription, ToastProvider, ToastTitle, ToastViewport } from './components/ui/toast';
export { Toaster } from './components/ui/toaster';
export { useToast, toast } from './hooks/use-toast';
export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './components/ui/tooltip';
export { Checkbox } from './components/ui/checkbox';
export { RadioGroup, RadioGroupItem } from './components/ui/radio-group';
export { Switch } from './components/ui/switch';
export { Textarea } from './components/ui/textarea';
export { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './components/ui/table';
export { Separator } from './components/ui/separator';
export { Skeleton } from './components/ui/skeleton';
export { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from './components/ui/sheet';
export { ScrollArea, ScrollBar } from './components/ui/scroll-area';
export { Calendar } from './components/calendar';
export { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './components/ui/accordion';
export { Sidebar } from './components/sidebar';
export { Progress } from './components/ui/progress';
export { Popover, PopoverContent, PopoverTrigger } from './components/ui/popover';
export { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarShortcut, MenubarTrigger } from './components/menubar';
export { Slider } from './components/ui/slider';



// Export new shadcn/ui components
export { Breadcrumb, BreadcrumbEllipsis, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from './components/ui/breadcrumb';
export { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from './components/ui/command';
export { HoverCard, HoverCardContent, HoverCardTrigger } from './components/ui/hover-card';
export { NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, NavigationMenuViewport, navigationMenuTriggerStyle } from './components/ui/navigation-menu';
export { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from './components/ui/pagination';
export { Toggle, toggleVariants } from './components/ui/toggle';
export { ToggleGroup, ToggleGroupItem, toggleGroupVariants } from './components/ui/toggle-group';
export { ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuGroup, ContextMenuItem, ContextMenuLabel, ContextMenuPortal, ContextMenuRadioGroup, ContextMenuSeparator, ContextMenuShortcut, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger } from './components/ui/context-menu';
export { Collapsible, CollapsibleContent, CollapsibleTrigger } from './components/ui/collapsible';
export { Combobox } from './components/ui/combobox';
export { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerOverlay, DrawerPortal, DrawerTitle, DrawerTrigger } from './components/ui/drawer';
export { ResizableHandle, ResizablePanel, ResizablePanelGroup } from './components/ui/resizable';
export { Toaster as SonnerToaster } from './components/ui/sonner';
export { TypographyH1, TypographyH2, TypographyH3, TypographyH4, TypographyP, TypographyBlockquote, TypographyList, TypographyInlineCode, TypographyLead, TypographyLarge, TypographySmall, TypographyMuted } from './components/ui/typography';

// Export showcase component
export { ComponentShowcase } from './components/ui/component-showcase';
// Chart component temporarily disabled due to TypeScript errors
// export { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent, ChartStyle } from './components/chart';

// Enhanced Modern Components
// export * from './components/enhanced-button';
// export * from './components/enhanced-card';
// export * from './components/modern-layout';
// export * from './components/modern-navigation';
// export * from './components/modern-auth';
// export * from './components/animated-stats';

// Phase 1: Enhanced Design System Components
// export * from './components/advanced-data-table';
// export * from './components/multi-step-wizard';
// export * from './components/file-upload';
// export * from './components/smart-sidebar';
// export * from './components/floating-action-button';

// Phase 2: Advanced Data Visualization & Interactive Components
// export {
//   InteractiveBarChart,
//   InteractiveLineChart,
//   ChartContainer,
//   PerformanceMetrics,
//   DashboardWidget as ModernDashboardWidget,
//   QuickStats,
//   MetricCard
// } from './components/interactive-charts';
// export {
//   EnhancedFileUpload,
//   EnhancedInput,
//   RichTextEditor,
//   AdvancedSearch,
//   AutoSaveForm
// } from './components/enhanced-forms';

// Phase 3: Mobile & Responsive Components
// export {
//   BottomTabNavigation,
//   DrawerNavigation,
//   MobileNavigation,
//   MobileNavToggle
// } from './components/mobile-navigation';
// export * from './components/notification-system';
// export { ScrollReveal, StaggeredList, Parallax } from './components/scroll-animations';

// Phase 4: Responsive Hooks & Utilities
// export * from './hooks/use-responsive';

// Phase 5: Core Portal Components
// export { CommandCenter } from './components/core/command-center';
// export { InvestmentDashboard } from './components/core/investment-dashboard';
// export { ResidentDashboard } from './components/core/resident-dashboard';

// Loading Components
// export {
//   LoadingSpinner,
//   LoadingOverlay,
//   PageLoading,
//   ContentLoading,
//   LoadingButton,
//   Skeleton as LoadingSkeleton,
//   CardSkeleton,
//   TableSkeleton,
//   DashboardSkeleton
// } from './components/loading-states';

// Export design system styles
import './styles/design-system.css';
import './styles/animations.css';