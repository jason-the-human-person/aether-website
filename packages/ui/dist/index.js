"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
var __objRest = (source, exclude) => {
  var target = {};
  for (var prop in source)
    if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0)
      target[prop] = source[prop];
  if (source != null && __getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(source)) {
      if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop))
        target[prop] = source[prop];
    }
  return target;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  Accordion: () => Accordion,
  AccordionContent: () => AccordionContent,
  AccordionItem: () => AccordionItem,
  AccordionTrigger: () => AccordionTrigger,
  AdvancedDataTable: () => AdvancedDataTable,
  AdvancedSearch: () => AdvancedSearch,
  Alert: () => Alert,
  AlertDescription: () => AlertDescription,
  AlertDialog: () => AlertDialog,
  AlertDialogAction: () => AlertDialogAction,
  AlertDialogCancel: () => AlertDialogCancel,
  AlertDialogContent: () => AlertDialogContent,
  AlertDialogDescription: () => AlertDialogDescription,
  AlertDialogFooter: () => AlertDialogFooter,
  AlertDialogHeader: () => AlertDialogHeader,
  AlertDialogTitle: () => AlertDialogTitle,
  AlertDialogTrigger: () => AlertDialogTrigger,
  AlertTitle: () => AlertTitle,
  AnimatedStat: () => AnimatedStat,
  AutoSaveForm: () => AutoSaveForm,
  Avatar: () => Avatar,
  AvatarFallback: () => AvatarFallback,
  AvatarImage: () => AvatarImage,
  Badge: () => Badge,
  BottomTabNavigation: () => BottomTabNavigation,
  Breadcrumb: () => Breadcrumb,
  BreadcrumbEllipsis: () => BreadcrumbEllipsis,
  BreadcrumbItem: () => BreadcrumbItem,
  BreadcrumbLink: () => BreadcrumbLink,
  BreadcrumbList: () => BreadcrumbList,
  BreadcrumbPage: () => BreadcrumbPage,
  BreadcrumbSeparator: () => BreadcrumbSeparator,
  Button: () => Button,
  Calendar: () => Calendar,
  Card: () => Card,
  CardContent: () => CardContent,
  CardDescription: () => CardDescription,
  CardFooter: () => CardFooter,
  CardHeader: () => CardHeader,
  CardSkeleton: () => CardSkeleton,
  CardTitle: () => CardTitle,
  ChartContainer: () => ChartContainer,
  Checkbox: () => Checkbox,
  Collapsible: () => Collapsible,
  CollapsibleContent: () => CollapsibleContent2,
  CollapsibleTrigger: () => CollapsibleTrigger2,
  Combobox: () => Combobox,
  Command: () => Command,
  CommandCenter: () => CommandCenter,
  CommandDialog: () => CommandDialog,
  CommandEmpty: () => CommandEmpty,
  CommandGroup: () => CommandGroup,
  CommandInput: () => CommandInput,
  CommandItem: () => CommandItem,
  CommandList: () => CommandList,
  CommandSeparator: () => CommandSeparator,
  CommandShortcut: () => CommandShortcut,
  ComponentShowcase: () => ComponentShowcase,
  ContentLoading: () => ContentLoading,
  ContextMenu: () => ContextMenu,
  ContextMenuCheckboxItem: () => ContextMenuCheckboxItem,
  ContextMenuContent: () => ContextMenuContent,
  ContextMenuGroup: () => ContextMenuGroup,
  ContextMenuItem: () => ContextMenuItem,
  ContextMenuLabel: () => ContextMenuLabel,
  ContextMenuPortal: () => ContextMenuPortal,
  ContextMenuRadioGroup: () => ContextMenuRadioGroup,
  ContextMenuSeparator: () => ContextMenuSeparator,
  ContextMenuShortcut: () => ContextMenuShortcut,
  ContextMenuSub: () => ContextMenuSub,
  ContextMenuSubContent: () => ContextMenuSubContent,
  ContextMenuSubTrigger: () => ContextMenuSubTrigger,
  ContextMenuTrigger: () => ContextMenuTrigger,
  ContextualFAB: () => ContextualFAB,
  DashboardSkeleton: () => DashboardSkeleton,
  Dialog: () => Dialog,
  DialogContent: () => DialogContent,
  DialogDescription: () => DialogDescription,
  DialogFooter: () => DialogFooter,
  DialogHeader: () => DialogHeader,
  DialogTitle: () => DialogTitle,
  DialogTrigger: () => DialogTrigger,
  Drawer: () => Drawer,
  DrawerClose: () => DrawerClose,
  DrawerContent: () => DrawerContent,
  DrawerDescription: () => DrawerDescription,
  DrawerFooter: () => DrawerFooter,
  DrawerHeader: () => DrawerHeader,
  DrawerNavigation: () => DrawerNavigation,
  DrawerOverlay: () => DrawerOverlay,
  DrawerPortal: () => DrawerPortal,
  DrawerTitle: () => DrawerTitle,
  DrawerTrigger: () => DrawerTrigger,
  DropdownMenu: () => DropdownMenu,
  DropdownMenuContent: () => DropdownMenuContent,
  DropdownMenuItem: () => DropdownMenuItem,
  DropdownMenuLabel: () => DropdownMenuLabel,
  DropdownMenuSeparator: () => DropdownMenuSeparator,
  DropdownMenuTrigger: () => DropdownMenuTrigger,
  EnhancedButton: () => EnhancedButton,
  EnhancedCard: () => EnhancedCard,
  EnhancedCardContent: () => EnhancedCardContent,
  EnhancedCardDescription: () => EnhancedCardDescription,
  EnhancedCardFooter: () => EnhancedCardFooter,
  EnhancedCardHeader: () => EnhancedCardHeader,
  EnhancedCardTitle: () => EnhancedCardTitle,
  EnhancedFileUpload: () => EnhancedFileUpload,
  EnhancedInput: () => EnhancedInput,
  FileUpload: () => FileUpload,
  FloatingActionButton: () => FloatingActionButton,
  Form: () => Form,
  FormControl: () => FormControl,
  FormDescription: () => FormDescription,
  FormField: () => FormField,
  FormItem: () => FormItem,
  FormLabel: () => FormLabel,
  FormMessage: () => FormMessage,
  HoverCard: () => HoverCard,
  HoverCardContent: () => HoverCardContent,
  HoverCardTrigger: () => HoverCardTrigger,
  Input: () => Input,
  InteractiveBarChart: () => InteractiveBarChart,
  InteractiveLineChart: () => InteractiveLineChart,
  InvestmentDashboard: () => InvestmentDashboard,
  Label: () => Label,
  LoadingButton: () => LoadingButton,
  LoadingOverlay: () => LoadingOverlay,
  LoadingSkeleton: () => Skeleton2,
  LoadingSpinner: () => LoadingSpinner,
  Menubar: () => Menubar,
  MenubarContent: () => MenubarContent,
  MenubarItem: () => MenubarItem,
  MenubarMenu: () => MenubarMenu,
  MenubarSeparator: () => MenubarSeparator,
  MenubarShortcut: () => MenubarShortcut,
  MenubarTrigger: () => MenubarTrigger,
  MetricCard: () => MetricCard,
  MobileNavToggle: () => MobileNavToggle,
  MobileNavigation: () => MobileNavigation,
  MobileSidebarToggle: () => MobileSidebarToggle,
  ModernAuthForm: () => ModernAuthForm,
  ModernDashboardWidget: () => DashboardWidget,
  ModernLayout: () => ModernLayout,
  ModernNavigation: () => ModernNavigation,
  MultiStepWizard: () => MultiStepWizard,
  NavigationMenu: () => NavigationMenu,
  NavigationMenuContent: () => NavigationMenuContent,
  NavigationMenuIndicator: () => NavigationMenuIndicator,
  NavigationMenuItem: () => NavigationMenuItem,
  NavigationMenuLink: () => NavigationMenuLink,
  NavigationMenuList: () => NavigationMenuList,
  NavigationMenuTrigger: () => NavigationMenuTrigger,
  NavigationMenuViewport: () => NavigationMenuViewport,
  NotificationBell: () => NotificationBell,
  NotificationCenter: () => NotificationCenter,
  NotificationItem: () => NotificationItem,
  NotificationPanel: () => NotificationPanel,
  NotificationProvider: () => NotificationProvider,
  PageLoading: () => PageLoading,
  Pagination: () => Pagination,
  PaginationContent: () => PaginationContent,
  PaginationEllipsis: () => PaginationEllipsis,
  PaginationItem: () => PaginationItem,
  PaginationLink: () => PaginationLink,
  PaginationNext: () => PaginationNext,
  PaginationPrevious: () => PaginationPrevious,
  Parallax: () => Parallax,
  PerformanceMetrics: () => PerformanceMetrics,
  Popover: () => Popover,
  PopoverContent: () => PopoverContent,
  PopoverTrigger: () => PopoverTrigger,
  Progress: () => Progress,
  QuickActionFAB: () => QuickActionFAB,
  QuickStats: () => QuickStats,
  RadioGroup: () => RadioGroup2,
  RadioGroupItem: () => RadioGroupItem,
  ResidentDashboard: () => ResidentDashboard,
  ResizableHandle: () => ResizableHandle,
  ResizablePanel: () => ResizablePanel,
  ResizablePanelGroup: () => ResizablePanelGroup,
  ResponsiveSidebar: () => ResponsiveSidebar,
  RichTextEditor: () => RichTextEditor,
  ScrollArea: () => ScrollArea,
  ScrollBar: () => ScrollBar,
  ScrollReveal: () => ScrollReveal,
  Select: () => Select,
  SelectContent: () => SelectContent,
  SelectGroup: () => SelectGroup,
  SelectItem: () => SelectItem,
  SelectLabel: () => SelectLabel,
  SelectScrollDownButton: () => SelectScrollDownButton,
  SelectScrollUpButton: () => SelectScrollUpButton,
  SelectSeparator: () => SelectSeparator,
  SelectTrigger: () => SelectTrigger,
  SelectValue: () => SelectValue,
  Separator: () => Separator3,
  Sheet: () => Sheet,
  SheetContent: () => SheetContent,
  SheetDescription: () => SheetDescription,
  SheetFooter: () => SheetFooter,
  SheetHeader: () => SheetHeader,
  SheetTitle: () => SheetTitle,
  SheetTrigger: () => SheetTrigger,
  Sidebar: () => Sidebar,
  Skeleton: () => Skeleton,
  Slider: () => Slider,
  SmartSidebar: () => SmartSidebar,
  SonnerToaster: () => Toaster2,
  StaggeredList: () => StaggeredList,
  StatsGrid: () => StatsGrid,
  Switch: () => Switch,
  Table: () => Table,
  TableBody: () => TableBody,
  TableCell: () => TableCell,
  TableHead: () => TableHead,
  TableHeader: () => TableHeader,
  TableRow: () => TableRow,
  TableSkeleton: () => TableSkeleton,
  Tabs: () => Tabs,
  TabsContent: () => TabsContent,
  TabsList: () => TabsList,
  TabsTrigger: () => TabsTrigger,
  Textarea: () => Textarea,
  Toast: () => Toast,
  ToastAction: () => ToastAction,
  ToastClose: () => ToastClose,
  ToastDescription: () => ToastDescription,
  ToastNotification: () => ToastNotification,
  ToastProvider: () => ToastProvider,
  ToastTitle: () => ToastTitle,
  ToastViewport: () => ToastViewport,
  Toaster: () => Toaster,
  Toggle: () => Toggle,
  ToggleGroup: () => ToggleGroup,
  ToggleGroupItem: () => ToggleGroupItem,
  Tooltip: () => Tooltip,
  TooltipContent: () => TooltipContent,
  TooltipProvider: () => TooltipProvider,
  TooltipTrigger: () => TooltipTrigger,
  TypographyBlockquote: () => TypographyBlockquote,
  TypographyH1: () => TypographyH1,
  TypographyH2: () => TypographyH2,
  TypographyH3: () => TypographyH3,
  TypographyH4: () => TypographyH4,
  TypographyInlineCode: () => TypographyInlineCode,
  TypographyLarge: () => TypographyLarge,
  TypographyLead: () => TypographyLead,
  TypographyList: () => TypographyList,
  TypographyMuted: () => TypographyMuted,
  TypographyP: () => TypographyP,
  TypographySmall: () => TypographySmall,
  badgeVariants: () => badgeVariants,
  buttonVariants: () => buttonVariants,
  cardVariants: () => cardVariants,
  cn: () => cn,
  inputVariants: () => inputVariants,
  navigationMenuTriggerStyle: () => navigationMenuTriggerStyle,
  toast: () => toast,
  toggleGroupVariants: () => toggleGroupVariants,
  toggleVariants: () => toggleVariants,
  useAccessibility: () => useAccessibility,
  useMediaQuery: () => useMediaQuery,
  useNotifications: () => useNotifications,
  useOrientation: () => useOrientation,
  useReducedMotion: () => useReducedMotion,
  useResponsive: () => useResponsive,
  useSafeArea: () => useSafeArea,
  useToast: () => useToast,
  useTouchDevice: () => useTouchDevice
});
module.exports = __toCommonJS(index_exports);

// src/lib/utils.ts
var import_clsx = require("clsx");
var import_tailwind_merge = require("tailwind-merge");
function cn(...inputs) {
  return (0, import_tailwind_merge.twMerge)((0, import_clsx.clsx)(inputs));
}

// src/lib/accessibility.tsx
var import_react = require("react");
function useAccessibility() {
  const [isReducedMotion, setIsReducedMotion] = (0, import_react.useState)(false);
  const [isHighContrast, setIsHighContrast] = (0, import_react.useState)(false);
  (0, import_react.useEffect)(() => {
    if (typeof window === "undefined") return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setIsReducedMotion(mediaQuery.matches);
    const handleReducedMotionChange = (e) => {
      setIsReducedMotion(e.matches);
    };
    mediaQuery.addEventListener("change", handleReducedMotionChange);
    const highContrastQuery = window.matchMedia("(prefers-contrast: high)");
    setIsHighContrast(highContrastQuery.matches);
    const handleHighContrastChange = (e) => {
      setIsHighContrast(e.matches);
    };
    highContrastQuery.addEventListener("change", handleHighContrastChange);
    return () => {
      mediaQuery.removeEventListener("change", handleReducedMotionChange);
      highContrastQuery.removeEventListener("change", handleHighContrastChange);
    };
  }, []);
  return {
    isReducedMotion,
    isHighContrast
  };
}

// src/components/ui/button.tsx
var React = __toESM(require("react"));
var import_react_slot = require("@radix-ui/react-slot");
var import_class_variance_authority = require("class-variance-authority");
var buttonVariants = (0, import_class_variance_authority.cva)(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:scale-[0.98]",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm hover:shadow-md",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-sm hover:shadow-md",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground shadow-sm hover:shadow-md",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 shadow-sm hover:shadow-md",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        success: "bg-green-600 text-white hover:bg-green-700 shadow-sm hover:shadow-md",
        warning: "bg-yellow-600 text-white hover:bg-yellow-700 shadow-sm hover:shadow-md",
        info: "bg-blue-600 text-white hover:bg-blue-700 shadow-sm hover:shadow-md"
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3 text-xs",
        lg: "h-11 rounded-md px-8 text-base",
        icon: "h-10 w-10",
        xs: "h-8 rounded px-2 text-xs",
        xl: "h-12 rounded-lg px-10 text-lg"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
var Button = React.forwardRef(
  (_a88, ref) => {
    var _b = _a88, { className, variant, size, asChild = false } = _b, props = __objRest(_b, ["className", "variant", "size", "asChild"]);
    const Comp = asChild ? import_react_slot.Slot : "button";
    return /* @__PURE__ */ React.createElement(
      Comp,
      __spreadValues({
        className: cn(buttonVariants({ variant, size, className })),
        ref
      }, props)
    );
  }
);
Button.displayName = "Button";

// src/components/ui/card.tsx
var React2 = __toESM(require("react"));
var Card = React2.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React2.createElement(
    "div",
    __spreadValues({
      ref,
      className: cn(
        "rounded-lg border bg-card text-card-foreground shadow-sm hover:shadow-md transition-shadow duration-200",
        className
      )
    }, props)
  );
});
Card.displayName = "Card";
var CardHeader = React2.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React2.createElement(
    "div",
    __spreadValues({
      ref,
      className: cn("flex flex-col space-y-1.5 p-6", className)
    }, props)
  );
});
CardHeader.displayName = "CardHeader";
var CardTitle = React2.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React2.createElement(
    "h3",
    __spreadValues({
      ref,
      className: cn(
        "text-2xl font-semibold leading-none tracking-tight",
        className
      )
    }, props)
  );
});
CardTitle.displayName = "CardTitle";
var CardDescription = React2.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React2.createElement(
    "p",
    __spreadValues({
      ref,
      className: cn("text-sm text-muted-foreground", className)
    }, props)
  );
});
CardDescription.displayName = "CardDescription";
var CardContent = React2.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React2.createElement("div", __spreadValues({ ref, className: cn("p-6 pt-0", className) }, props));
});
CardContent.displayName = "CardContent";
var CardFooter = React2.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React2.createElement(
    "div",
    __spreadValues({
      ref,
      className: cn("flex items-center p-6 pt-0", className)
    }, props)
  );
});
CardFooter.displayName = "CardFooter";

// src/components/ui/input.tsx
var React3 = __toESM(require("react"));
var import_class_variance_authority2 = require("class-variance-authority");
var inputVariants = (0, import_class_variance_authority2.cva)(
  "flex w-full rounded-md border bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-colors duration-200",
  {
    variants: {
      variant: {
        default: "border-input hover:border-input/80 focus-visible:border-ring",
        error: "border-destructive focus-visible:border-destructive",
        success: "border-green-500 focus-visible:border-green-500",
        warning: "border-yellow-500 focus-visible:border-yellow-500"
      },
      size: {
        default: "h-10",
        sm: "h-9 px-2 text-xs",
        lg: "h-11 px-4 text-base"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
var Input = React3.forwardRef(
  (_a88, ref) => {
    var _b = _a88, { className, type, variant, size } = _b, props = __objRest(_b, ["className", "type", "variant", "size"]);
    return /* @__PURE__ */ React3.createElement(
      "input",
      __spreadValues({
        type,
        className: cn(inputVariants({ variant, size, className })),
        ref
      }, props)
    );
  }
);
Input.displayName = "Input";

// src/components/ui/label.tsx
var React4 = __toESM(require("react"));
var LabelPrimitive = __toESM(require("@radix-ui/react-label"));
var import_class_variance_authority3 = require("class-variance-authority");
var labelVariants = (0, import_class_variance_authority3.cva)(
  "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
);
var Label = React4.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React4.createElement(
    LabelPrimitive.Root,
    __spreadValues({
      ref,
      className: cn(labelVariants(), className)
    }, props)
  );
});
var _a;
Label.displayName = ((_a = LabelPrimitive.Root) == null ? void 0 : _a.displayName) || "Label";

// src/components/ui/badge.tsx
var React5 = __toESM(require("react"));
var import_class_variance_authority4 = require("class-variance-authority");
var badgeVariants = (0, import_class_variance_authority4.cva)(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive: "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "text-foreground"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
function Badge(_a88) {
  var _b = _a88, { className, variant } = _b, props = __objRest(_b, ["className", "variant"]);
  return /* @__PURE__ */ React5.createElement("div", __spreadValues({ className: cn(badgeVariants({ variant }), className) }, props));
}

// src/components/ui/avatar.tsx
var React6 = __toESM(require("react"));
var AvatarPrimitive = __toESM(require("@radix-ui/react-avatar"));
var Avatar = React6.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React6.createElement(
    AvatarPrimitive.Root,
    __spreadValues({
      ref,
      className: cn(
        "relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full",
        className
      )
    }, props)
  );
});
var _a2;
Avatar.displayName = ((_a2 = AvatarPrimitive.Root) == null ? void 0 : _a2.displayName) || "Avatar";
var AvatarImage = React6.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React6.createElement(
    AvatarPrimitive.Image,
    __spreadValues({
      ref,
      className: cn("aspect-square h-full w-full", className)
    }, props)
  );
});
var _a3;
AvatarImage.displayName = ((_a3 = AvatarPrimitive.Image) == null ? void 0 : _a3.displayName) || "AvatarImage";
var AvatarFallback = React6.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React6.createElement(
    AvatarPrimitive.Fallback,
    __spreadValues({
      ref,
      className: cn(
        "flex h-full w-full items-center justify-center rounded-full bg-muted",
        className
      )
    }, props)
  );
});
var _a4;
AvatarFallback.displayName = ((_a4 = AvatarPrimitive.Fallback) == null ? void 0 : _a4.displayName) || "AvatarFallback";

// src/components/ui/alert.tsx
var React7 = __toESM(require("react"));
var import_class_variance_authority5 = require("class-variance-authority");
var alertVariants = (0, import_class_variance_authority5.cva)(
  "relative w-full rounded-lg border p-4 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground",
  {
    variants: {
      variant: {
        default: "bg-background text-foreground",
        destructive: "border-destructive/50 text-destructive dark:border-destructive [&>svg]:text-destructive"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
var Alert = React7.forwardRef((_a88, ref) => {
  var _b = _a88, { className, variant } = _b, props = __objRest(_b, ["className", "variant"]);
  return /* @__PURE__ */ React7.createElement(
    "div",
    __spreadValues({
      ref,
      role: "alert",
      className: cn(alertVariants({ variant }), className)
    }, props)
  );
});
Alert.displayName = "Alert";
var AlertTitle = React7.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React7.createElement(
    "h5",
    __spreadValues({
      ref,
      className: cn("mb-1 font-medium leading-none tracking-tight", className)
    }, props)
  );
});
AlertTitle.displayName = "AlertTitle";
var AlertDescription = React7.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React7.createElement(
    "div",
    __spreadValues({
      ref,
      className: cn("text-sm [&_p]:leading-relaxed", className)
    }, props)
  );
});
AlertDescription.displayName = "AlertDescription";

// src/components/ui/alert-dialog.tsx
var React8 = __toESM(require("react"));
var AlertDialogPrimitive = __toESM(require("@radix-ui/react-alert-dialog"));
var AlertDialog = AlertDialogPrimitive.Root;
var AlertDialogTrigger = AlertDialogPrimitive.Trigger;
var AlertDialogPortal = AlertDialogPrimitive.Portal;
var AlertDialogOverlay = React8.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React8.createElement(
    AlertDialogPrimitive.Overlay,
    __spreadProps(__spreadValues({
      className: cn(
        "fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
        className
      )
    }, props), {
      ref
    })
  );
});
var _a5;
AlertDialogOverlay.displayName = ((_a5 = AlertDialogPrimitive.Overlay) == null ? void 0 : _a5.displayName) || "AlertDialogOverlay";
var AlertDialogContent = React8.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React8.createElement(AlertDialogPortal, null, /* @__PURE__ */ React8.createElement(AlertDialogOverlay, null), /* @__PURE__ */ React8.createElement(
    AlertDialogPrimitive.Content,
    __spreadValues({
      ref,
      className: cn(
        "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg",
        className
      )
    }, props)
  ));
});
var _a6;
AlertDialogContent.displayName = ((_a6 = AlertDialogPrimitive.Content) == null ? void 0 : _a6.displayName) || "AlertDialogContent";
var AlertDialogHeader = (_a88) => {
  var _b = _a88, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ React8.createElement(
    "div",
    __spreadValues({
      className: cn(
        "flex flex-col space-y-2 text-center sm:text-left",
        className
      )
    }, props)
  );
};
AlertDialogHeader.displayName = "AlertDialogHeader";
var AlertDialogFooter = (_a88) => {
  var _b = _a88, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ React8.createElement(
    "div",
    __spreadValues({
      className: cn(
        "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
        className
      )
    }, props)
  );
};
AlertDialogFooter.displayName = "AlertDialogFooter";
var AlertDialogTitle = React8.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React8.createElement(
    AlertDialogPrimitive.Title,
    __spreadValues({
      ref,
      className: cn("text-lg font-semibold", className)
    }, props)
  );
});
var _a7;
AlertDialogTitle.displayName = ((_a7 = AlertDialogPrimitive.Title) == null ? void 0 : _a7.displayName) || "AlertDialogTitle";
var AlertDialogDescription = React8.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React8.createElement(
    AlertDialogPrimitive.Description,
    __spreadValues({
      ref,
      className: cn("text-sm text-muted-foreground", className)
    }, props)
  );
});
AlertDialogDescription.displayName = AlertDialogPrimitive.Description.displayName;
var AlertDialogAction = React8.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React8.createElement(
    AlertDialogPrimitive.Action,
    __spreadValues({
      ref,
      className: cn(buttonVariants(), className)
    }, props)
  );
});
var _a8;
AlertDialogAction.displayName = ((_a8 = AlertDialogPrimitive.Action) == null ? void 0 : _a8.displayName) || "AlertDialogAction";
var AlertDialogCancel = React8.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React8.createElement(
    AlertDialogPrimitive.Cancel,
    __spreadValues({
      ref,
      className: cn(
        buttonVariants({ variant: "outline" }),
        "mt-2 sm:mt-0",
        className
      )
    }, props)
  );
});
var _a9;
AlertDialogCancel.displayName = ((_a9 = AlertDialogPrimitive.Cancel) == null ? void 0 : _a9.displayName) || "AlertDialogCancel";

// src/components/ui/dialog.tsx
var React9 = __toESM(require("react"));
var DialogPrimitive = __toESM(require("@radix-ui/react-dialog"));
var import_lucide_react = require("lucide-react");
var Dialog = DialogPrimitive.Root;
var DialogTrigger = DialogPrimitive.Trigger;
var DialogPortal = DialogPrimitive.Portal;
var DialogOverlay = React9.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React9.createElement(
    DialogPrimitive.Overlay,
    __spreadValues({
      ref,
      className: cn(
        "fixed inset-0 z-50 bg-background/80 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
        className
      )
    }, props)
  );
});
var _a10;
DialogOverlay.displayName = ((_a10 = DialogPrimitive.Overlay) == null ? void 0 : _a10.displayName) || "DialogOverlay";
var DialogContent = React9.forwardRef((_a88, ref) => {
  var _b = _a88, { className, children } = _b, props = __objRest(_b, ["className", "children"]);
  return /* @__PURE__ */ React9.createElement(DialogPortal, null, /* @__PURE__ */ React9.createElement(DialogOverlay, null), /* @__PURE__ */ React9.createElement(
    DialogPrimitive.Content,
    __spreadValues({
      ref,
      className: cn(
        "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg",
        className
      )
    }, props),
    children,
    /* @__PURE__ */ React9.createElement(DialogPrimitive.Close, { className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground" }, /* @__PURE__ */ React9.createElement(import_lucide_react.X, { className: "h-4 w-4" }), /* @__PURE__ */ React9.createElement("span", { className: "sr-only" }, "Close"))
  ));
});
var _a11;
DialogContent.displayName = ((_a11 = DialogPrimitive.Content) == null ? void 0 : _a11.displayName) || "DialogContent";
var DialogHeader = (_a88) => {
  var _b = _a88, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ React9.createElement(
    "div",
    __spreadValues({
      className: cn(
        "flex flex-col space-y-1.5 text-center sm:text-left",
        className
      )
    }, props)
  );
};
DialogHeader.displayName = "DialogHeader";
var DialogFooter = (_a88) => {
  var _b = _a88, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ React9.createElement(
    "div",
    __spreadValues({
      className: cn(
        "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
        className
      )
    }, props)
  );
};
DialogFooter.displayName = "DialogFooter";
var DialogTitle = React9.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React9.createElement(
    DialogPrimitive.Title,
    __spreadValues({
      ref,
      className: cn(
        "text-lg font-semibold leading-none tracking-tight",
        className
      )
    }, props)
  );
});
var _a12;
DialogTitle.displayName = ((_a12 = DialogPrimitive.Title) == null ? void 0 : _a12.displayName) || "DialogTitle";
var DialogDescription = React9.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React9.createElement(
    DialogPrimitive.Description,
    __spreadValues({
      ref,
      className: cn("text-sm text-muted-foreground", className)
    }, props)
  );
});
var _a13;
DialogDescription.displayName = ((_a13 = DialogPrimitive.Description) == null ? void 0 : _a13.displayName) || "DialogDescription";

// src/components/ui/dropdown-menu.tsx
var React10 = __toESM(require("react"));
var DropdownMenuPrimitive = __toESM(require("@radix-ui/react-dropdown-menu"));
var import_lucide_react2 = require("lucide-react");
var DropdownMenu = DropdownMenuPrimitive.Root;
var DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;
var DropdownMenuSubTrigger = React10.forwardRef((_a88, ref) => {
  var _b = _a88, { className, inset, children } = _b, props = __objRest(_b, ["className", "inset", "children"]);
  return /* @__PURE__ */ React10.createElement(
    DropdownMenuPrimitive.SubTrigger,
    __spreadValues({
      ref,
      className: cn(
        "flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent",
        inset && "pl-8",
        className
      )
    }, props),
    children,
    /* @__PURE__ */ React10.createElement(import_lucide_react2.ChevronRight, { className: "ml-auto h-4 w-4" })
  );
});
DropdownMenuSubTrigger.displayName = DropdownMenuPrimitive.SubTrigger.displayName;
var DropdownMenuSubContent = React10.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React10.createElement(
    DropdownMenuPrimitive.SubContent,
    __spreadValues({
      ref,
      className: cn(
        "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        className
      )
    }, props)
  );
});
DropdownMenuSubContent.displayName = DropdownMenuPrimitive.SubContent.displayName;
var DropdownMenuContent = React10.forwardRef((_a88, ref) => {
  var _b = _a88, { className, sideOffset = 4 } = _b, props = __objRest(_b, ["className", "sideOffset"]);
  return /* @__PURE__ */ React10.createElement(DropdownMenuPrimitive.Portal, null, /* @__PURE__ */ React10.createElement(
    DropdownMenuPrimitive.Content,
    __spreadValues({
      ref,
      sideOffset,
      className: cn(
        "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        className
      )
    }, props)
  ));
});
var _a14;
DropdownMenuContent.displayName = ((_a14 = DropdownMenuPrimitive.Content) == null ? void 0 : _a14.displayName) || "DropdownMenuContent";
var DropdownMenuItem = React10.forwardRef((_a88, ref) => {
  var _b = _a88, { className, inset } = _b, props = __objRest(_b, ["className", "inset"]);
  return /* @__PURE__ */ React10.createElement(
    DropdownMenuPrimitive.Item,
    __spreadValues({
      ref,
      className: cn(
        "relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        inset && "pl-8",
        className
      )
    }, props)
  );
});
var _a15;
DropdownMenuItem.displayName = ((_a15 = DropdownMenuPrimitive.Item) == null ? void 0 : _a15.displayName) || "DropdownMenuItem";
var DropdownMenuCheckboxItem = React10.forwardRef((_a88, ref) => {
  var _b = _a88, { className, children, checked } = _b, props = __objRest(_b, ["className", "children", "checked"]);
  return /* @__PURE__ */ React10.createElement(
    DropdownMenuPrimitive.CheckboxItem,
    __spreadValues({
      ref,
      className: cn(
        "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className
      ),
      checked
    }, props),
    /* @__PURE__ */ React10.createElement("span", { className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center" }, /* @__PURE__ */ React10.createElement(DropdownMenuPrimitive.ItemIndicator, null, /* @__PURE__ */ React10.createElement(import_lucide_react2.Check, { className: "h-4 w-4" }))),
    children
  );
});
DropdownMenuCheckboxItem.displayName = DropdownMenuPrimitive.CheckboxItem.displayName;
var DropdownMenuRadioItem = React10.forwardRef((_a88, ref) => {
  var _b = _a88, { className, children } = _b, props = __objRest(_b, ["className", "children"]);
  return /* @__PURE__ */ React10.createElement(
    DropdownMenuPrimitive.RadioItem,
    __spreadValues({
      ref,
      className: cn(
        "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className
      )
    }, props),
    /* @__PURE__ */ React10.createElement("span", { className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center" }, /* @__PURE__ */ React10.createElement(DropdownMenuPrimitive.ItemIndicator, null, /* @__PURE__ */ React10.createElement(import_lucide_react2.Circle, { className: "h-2 w-2 fill-current" }))),
    children
  );
});
var _a16;
DropdownMenuRadioItem.displayName = ((_a16 = DropdownMenuPrimitive.RadioItem) == null ? void 0 : _a16.displayName) || "DropdownMenuRadioItem";
var DropdownMenuLabel = React10.forwardRef((_a88, ref) => {
  var _b = _a88, { className, inset } = _b, props = __objRest(_b, ["className", "inset"]);
  return /* @__PURE__ */ React10.createElement(
    DropdownMenuPrimitive.Label,
    __spreadValues({
      ref,
      className: cn(
        "px-2 py-1.5 text-sm font-semibold",
        inset && "pl-8",
        className
      )
    }, props)
  );
});
var _a17;
DropdownMenuLabel.displayName = ((_a17 = DropdownMenuPrimitive.Label) == null ? void 0 : _a17.displayName) || "DropdownMenuLabel";
var DropdownMenuSeparator = React10.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React10.createElement(
    DropdownMenuPrimitive.Separator,
    __spreadValues({
      ref,
      className: cn("-mx-1 my-1 h-px bg-muted", className)
    }, props)
  );
});
var _a18;
DropdownMenuSeparator.displayName = ((_a18 = DropdownMenuPrimitive.Separator) == null ? void 0 : _a18.displayName) || "DropdownMenuSeparator";
var DropdownMenuShortcut = (_a88) => {
  var _b = _a88, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ React10.createElement(
    "span",
    __spreadValues({
      className: cn("ml-auto text-xs tracking-widest opacity-60", className)
    }, props)
  );
};
DropdownMenuShortcut.displayName = "DropdownMenuShortcut";

// src/components/form.tsx
var React11 = __toESM(require("react"));
var import_react_slot2 = require("@radix-ui/react-slot");
var import_react_hook_form = require("react-hook-form");
var Form = import_react_hook_form.FormProvider;
var FormFieldContext = React11.createContext(
  {}
);
var FormField = (_a88) => {
  var props = __objRest(_a88, []);
  return /* @__PURE__ */ React11.createElement(FormFieldContext.Provider, { value: { name: props.name } }, /* @__PURE__ */ React11.createElement(import_react_hook_form.Controller, __spreadValues({}, props)));
};
var useFormField = () => {
  const fieldContext = React11.useContext(FormFieldContext);
  const itemContext = React11.useContext(FormItemContext);
  const { getFieldState, formState } = (0, import_react_hook_form.useFormContext)();
  const fieldState = getFieldState(fieldContext.name, formState);
  if (!fieldContext) {
    throw new Error("useFormField should be used within <FormField>");
  }
  const { id } = itemContext;
  return __spreadValues({
    id,
    name: fieldContext.name,
    formItemId: `${id}-form-item`,
    formDescriptionId: `${id}-form-item-description`,
    formMessageId: `${id}-form-item-message`
  }, fieldState);
};
var FormItemContext = React11.createContext(
  {}
);
var FormItem = React11.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  const id = React11.useId();
  return /* @__PURE__ */ React11.createElement(FormItemContext.Provider, { value: { id } }, /* @__PURE__ */ React11.createElement("div", __spreadValues({ ref, className: cn("space-y-2", className) }, props)));
});
FormItem.displayName = "FormItem";
var FormLabel = React11.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  const { error, formItemId } = useFormField();
  return /* @__PURE__ */ React11.createElement(
    Label,
    __spreadValues({
      ref,
      className: cn(error && "text-destructive", className),
      htmlFor: formItemId
    }, props)
  );
});
FormLabel.displayName = "FormLabel";
var FormControl = React11.forwardRef((_a88, ref) => {
  var props = __objRest(_a88, []);
  const { error, formItemId, formDescriptionId, formMessageId } = useFormField();
  return /* @__PURE__ */ React11.createElement(
    import_react_slot2.Slot,
    __spreadValues({
      ref,
      id: formItemId,
      "aria-describedby": !error ? `${formDescriptionId}` : `${formDescriptionId} ${formMessageId}`,
      "aria-invalid": !!error
    }, props)
  );
});
FormControl.displayName = "FormControl";
var FormDescription = React11.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  const { formDescriptionId } = useFormField();
  return /* @__PURE__ */ React11.createElement(
    "p",
    __spreadValues({
      ref,
      id: formDescriptionId,
      className: cn("text-sm text-muted-foreground", className)
    }, props)
  );
});
FormDescription.displayName = "FormDescription";
var FormMessage = React11.forwardRef((_a88, ref) => {
  var _b = _a88, { className, children } = _b, props = __objRest(_b, ["className", "children"]);
  var _a89;
  const { error, formMessageId } = useFormField();
  const body = error ? String((_a89 = error == null ? void 0 : error.message) != null ? _a89 : "") : children;
  if (!body) {
    return null;
  }
  return /* @__PURE__ */ React11.createElement(
    "p",
    __spreadValues({
      ref,
      id: formMessageId,
      className: cn("text-sm font-medium text-destructive", className)
    }, props),
    body
  );
});
FormMessage.displayName = "FormMessage";

// src/components/ui/select.tsx
var React12 = __toESM(require("react"));
var SelectPrimitive = __toESM(require("@radix-ui/react-select"));
var import_lucide_react3 = require("lucide-react");
var Select = SelectPrimitive.Root;
var SelectGroup = SelectPrimitive.Group;
var SelectValue = SelectPrimitive.Value;
var SelectTrigger = React12.forwardRef((_a88, ref) => {
  var _b = _a88, { className, children } = _b, props = __objRest(_b, ["className", "children"]);
  return /* @__PURE__ */ React12.createElement(
    SelectPrimitive.Trigger,
    __spreadValues({
      ref,
      className: cn(
        "flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1",
        className
      )
    }, props),
    children,
    /* @__PURE__ */ React12.createElement(SelectPrimitive.Icon, { asChild: true }, /* @__PURE__ */ React12.createElement(import_lucide_react3.ChevronDown, { className: "h-4 w-4 opacity-50" }))
  );
});
var _a19;
SelectTrigger.displayName = ((_a19 = SelectPrimitive.Trigger) == null ? void 0 : _a19.displayName) || "SelectTrigger";
var SelectScrollUpButton = React12.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React12.createElement(
    SelectPrimitive.ScrollUpButton,
    __spreadValues({
      ref,
      className: cn(
        "flex cursor-default items-center justify-center py-1",
        className
      )
    }, props),
    /* @__PURE__ */ React12.createElement(import_lucide_react3.ChevronUp, { className: "h-4 w-4" })
  );
});
var _a20;
SelectScrollUpButton.displayName = ((_a20 = SelectPrimitive.ScrollUpButton) == null ? void 0 : _a20.displayName) || "SelectScrollUpButton";
var SelectScrollDownButton = React12.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React12.createElement(
    SelectPrimitive.ScrollDownButton,
    __spreadValues({
      ref,
      className: cn(
        "flex cursor-default items-center justify-center py-1",
        className
      )
    }, props),
    /* @__PURE__ */ React12.createElement(import_lucide_react3.ChevronDown, { className: "h-4 w-4" })
  );
});
var _a21;
SelectScrollDownButton.displayName = ((_a21 = SelectPrimitive.ScrollDownButton) == null ? void 0 : _a21.displayName) || "SelectScrollDownButton";
var SelectContent = React12.forwardRef((_a88, ref) => {
  var _b = _a88, { className, children, position = "popper" } = _b, props = __objRest(_b, ["className", "children", "position"]);
  return /* @__PURE__ */ React12.createElement(SelectPrimitive.Portal, null, /* @__PURE__ */ React12.createElement(
    SelectPrimitive.Content,
    __spreadValues({
      ref,
      className: cn(
        "relative z-50 max-h-96 min-w-[8rem] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
        className
      ),
      position
    }, props),
    /* @__PURE__ */ React12.createElement(SelectScrollUpButton, null),
    /* @__PURE__ */ React12.createElement(
      SelectPrimitive.Viewport,
      {
        className: cn(
          "p-1",
          position === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"
        )
      },
      children
    ),
    /* @__PURE__ */ React12.createElement(SelectScrollDownButton, null)
  ));
});
var _a22;
SelectContent.displayName = ((_a22 = SelectPrimitive.Content) == null ? void 0 : _a22.displayName) || "SelectContent";
var SelectLabel = React12.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React12.createElement(
    SelectPrimitive.Label,
    __spreadValues({
      ref,
      className: cn("py-1.5 pl-8 pr-2 text-sm font-semibold", className)
    }, props)
  );
});
var _a23;
SelectLabel.displayName = ((_a23 = SelectPrimitive.Label) == null ? void 0 : _a23.displayName) || "SelectLabel";
var SelectItem = React12.forwardRef((_a88, ref) => {
  var _b = _a88, { className, children } = _b, props = __objRest(_b, ["className", "children"]);
  return /* @__PURE__ */ React12.createElement(
    SelectPrimitive.Item,
    __spreadValues({
      ref,
      className: cn(
        "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className
      )
    }, props),
    /* @__PURE__ */ React12.createElement("span", { className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center" }, /* @__PURE__ */ React12.createElement(SelectPrimitive.ItemIndicator, null, /* @__PURE__ */ React12.createElement(import_lucide_react3.Check, { className: "h-4 w-4" }))),
    /* @__PURE__ */ React12.createElement(SelectPrimitive.ItemText, null, children)
  );
});
var _a24;
SelectItem.displayName = ((_a24 = SelectPrimitive.Item) == null ? void 0 : _a24.displayName) || "SelectItem";
var SelectSeparator = React12.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React12.createElement(
    SelectPrimitive.Separator,
    __spreadValues({
      ref,
      className: cn("-mx-1 my-1 h-px bg-muted", className)
    }, props)
  );
});
var _a25;
SelectSeparator.displayName = ((_a25 = SelectPrimitive.Separator) == null ? void 0 : _a25.displayName) || "SelectSeparator";

// src/components/ui/tabs.tsx
var React13 = __toESM(require("react"));
var TabsPrimitive = __toESM(require("@radix-ui/react-tabs"));
var Tabs = TabsPrimitive.Root;
var TabsList = React13.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React13.createElement(
    TabsPrimitive.List,
    __spreadValues({
      ref,
      className: cn(
        "inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground",
        className
      )
    }, props)
  );
});
var _a26;
TabsList.displayName = ((_a26 = TabsPrimitive.List) == null ? void 0 : _a26.displayName) || "TabsList";
var TabsTrigger = React13.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React13.createElement(
    TabsPrimitive.Trigger,
    __spreadValues({
      ref,
      className: cn(
        "inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm",
        className
      )
    }, props)
  );
});
var _a27;
TabsTrigger.displayName = ((_a27 = TabsPrimitive.Trigger) == null ? void 0 : _a27.displayName) || "TabsTrigger";
var TabsContent = React13.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React13.createElement(
    TabsPrimitive.Content,
    __spreadValues({
      ref,
      className: cn(
        "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        className
      )
    }, props)
  );
});
var _a28;
TabsContent.displayName = ((_a28 = TabsPrimitive.Content) == null ? void 0 : _a28.displayName) || "TabsContent";

// src/components/ui/toast.tsx
var React14 = __toESM(require("react"));
var ToastPrimitives = __toESM(require("@radix-ui/react-toast"));
var import_class_variance_authority6 = require("class-variance-authority");
var import_lucide_react4 = require("lucide-react");
var ToastProvider = ToastPrimitives.Provider;
var ToastViewport = React14.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React14.createElement(
    ToastPrimitives.Viewport,
    __spreadValues({
      ref,
      className: cn(
        "fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]",
        className
      )
    }, props)
  );
});
var _a29;
ToastViewport.displayName = ((_a29 = ToastPrimitives.Viewport) == null ? void 0 : _a29.displayName) || "ToastViewport";
var toastVariants = (0, import_class_variance_authority6.cva)(
  "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full",
  {
    variants: {
      variant: {
        default: "border bg-background text-foreground",
        destructive: "destructive border-destructive bg-destructive text-destructive-foreground"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
var Toast = React14.forwardRef((_a88, ref) => {
  var _b = _a88, { className, variant } = _b, props = __objRest(_b, ["className", "variant"]);
  return /* @__PURE__ */ React14.createElement(
    ToastPrimitives.Root,
    __spreadValues({
      ref,
      className: cn(toastVariants({ variant }), className)
    }, props)
  );
});
var _a30;
Toast.displayName = ((_a30 = ToastPrimitives.Root) == null ? void 0 : _a30.displayName) || "Toast";
var ToastAction = React14.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React14.createElement(
    ToastPrimitives.Action,
    __spreadValues({
      ref,
      className: cn(
        "inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive",
        className
      )
    }, props)
  );
});
var _a31;
ToastAction.displayName = ((_a31 = ToastPrimitives.Action) == null ? void 0 : _a31.displayName) || "ToastAction";
var ToastClose = React14.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React14.createElement(
    ToastPrimitives.Close,
    __spreadValues({
      ref,
      className: cn(
        "absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600",
        className
      ),
      "toast-close": ""
    }, props),
    /* @__PURE__ */ React14.createElement(import_lucide_react4.X, { className: "h-4 w-4" })
  );
});
var _a32;
ToastClose.displayName = ((_a32 = ToastPrimitives.Close) == null ? void 0 : _a32.displayName) || "ToastClose";
var ToastTitle = React14.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React14.createElement(
    ToastPrimitives.Title,
    __spreadValues({
      ref,
      className: cn("text-sm font-semibold", className)
    }, props)
  );
});
var _a33;
ToastTitle.displayName = ((_a33 = ToastPrimitives.Title) == null ? void 0 : _a33.displayName) || "ToastTitle";
var ToastDescription = React14.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React14.createElement(
    ToastPrimitives.Description,
    __spreadValues({
      ref,
      className: cn("text-sm opacity-90", className)
    }, props)
  );
});
var _a34;
ToastDescription.displayName = ((_a34 = ToastPrimitives.Description) == null ? void 0 : _a34.displayName) || "ToastDescription";

// src/components/ui/toaster.tsx
var React16 = __toESM(require("react"));

// src/hooks/use-toast.ts
var React15 = __toESM(require("react"));
var TOAST_LIMIT = 1;
var TOAST_REMOVE_DELAY = 1e6;
var count = 0;
function genId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER;
  return count.toString();
}
var toastTimeouts = /* @__PURE__ */ new Map();
var addToRemoveQueue = (toastId) => {
  if (toastTimeouts.has(toastId)) {
    return;
  }
  const timeout = setTimeout(() => {
    toastTimeouts.delete(toastId);
    dispatch({
      type: "REMOVE_TOAST",
      toastId
    });
  }, TOAST_REMOVE_DELAY);
  toastTimeouts.set(toastId, timeout);
};
var reducer = (state, action) => {
  switch (action.type) {
    case "ADD_TOAST":
      return __spreadProps(__spreadValues({}, state), {
        toasts: [action.toast, ...state.toasts].slice(0, TOAST_LIMIT)
      });
    case "UPDATE_TOAST":
      return __spreadProps(__spreadValues({}, state), {
        toasts: state.toasts.map(
          (t) => t.id === action.toast.id ? __spreadValues(__spreadValues({}, t), action.toast) : t
        )
      });
    case "DISMISS_TOAST": {
      const { toastId } = action;
      if (toastId) {
        addToRemoveQueue(toastId);
      } else {
        state.toasts.forEach((toast2) => {
          addToRemoveQueue(toast2.id);
        });
      }
      return __spreadProps(__spreadValues({}, state), {
        toasts: state.toasts.map(
          (t) => t.id === toastId || toastId === void 0 ? __spreadProps(__spreadValues({}, t), {
            open: false
          }) : t
        )
      });
    }
    case "REMOVE_TOAST":
      if (action.toastId === void 0) {
        return __spreadProps(__spreadValues({}, state), {
          toasts: []
        });
      }
      return __spreadProps(__spreadValues({}, state), {
        toasts: state.toasts.filter((t) => t.id !== action.toastId)
      });
  }
};
var listeners = [];
var memoryState = { toasts: [] };
function dispatch(action) {
  memoryState = reducer(memoryState, action);
  listeners.forEach((listener) => {
    listener(memoryState);
  });
}
function toast(_a88) {
  var props = __objRest(_a88, []);
  const id = genId();
  const update = (props2) => dispatch({
    type: "UPDATE_TOAST",
    toast: __spreadProps(__spreadValues({}, props2), { id })
  });
  const dismiss = () => dispatch({ type: "DISMISS_TOAST", toastId: id });
  dispatch({
    type: "ADD_TOAST",
    toast: __spreadProps(__spreadValues({}, props), {
      id,
      open: true,
      onOpenChange: (open) => {
        if (!open) dismiss();
      }
    })
  });
  return {
    id,
    dismiss,
    update
  };
}
function useToast() {
  const [state, setState] = React15.useState(memoryState);
  React15.useEffect(() => {
    listeners.push(setState);
    return () => {
      const index = listeners.indexOf(setState);
      if (index > -1) {
        listeners.splice(index, 1);
      }
    };
  }, [state]);
  return __spreadProps(__spreadValues({}, state), {
    toast,
    dismiss: (toastId) => dispatch({ type: "DISMISS_TOAST", toastId })
  });
}

// src/components/ui/toaster.tsx
function Toaster() {
  const { toasts } = useToast();
  return /* @__PURE__ */ React16.createElement(ToastProvider, null, toasts.map(function(_a88) {
    var _b = _a88, { id, title, description, action } = _b, props = __objRest(_b, ["id", "title", "description", "action"]);
    return /* @__PURE__ */ React16.createElement(Toast, __spreadValues({ key: id }, props), /* @__PURE__ */ React16.createElement("div", { className: "grid gap-1" }, title && /* @__PURE__ */ React16.createElement(ToastTitle, null, title), description && /* @__PURE__ */ React16.createElement(ToastDescription, null, description)), action, /* @__PURE__ */ React16.createElement(ToastClose, null));
  }), /* @__PURE__ */ React16.createElement(ToastViewport, null));
}

// src/components/ui/tooltip.tsx
var React17 = __toESM(require("react"));
var TooltipPrimitive = __toESM(require("@radix-ui/react-tooltip"));
var TooltipProvider = TooltipPrimitive.Provider;
var Tooltip = TooltipPrimitive.Root;
var TooltipTrigger = TooltipPrimitive.Trigger;
var TooltipContent = React17.forwardRef((_a88, ref) => {
  var _b = _a88, { className, sideOffset = 4 } = _b, props = __objRest(_b, ["className", "sideOffset"]);
  return /* @__PURE__ */ React17.createElement(
    TooltipPrimitive.Content,
    __spreadValues({
      ref,
      sideOffset,
      className: cn(
        "z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        className
      )
    }, props)
  );
});
var _a35;
TooltipContent.displayName = ((_a35 = TooltipPrimitive.Content) == null ? void 0 : _a35.displayName) || "TooltipContent";

// src/components/ui/checkbox.tsx
var React18 = __toESM(require("react"));
var CheckboxPrimitive = __toESM(require("@radix-ui/react-checkbox"));
var import_lucide_react5 = require("lucide-react");
var Checkbox = React18.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React18.createElement(
    CheckboxPrimitive.Root,
    __spreadValues({
      ref,
      className: cn(
        "peer h-4 w-4 shrink-0 rounded-sm border border-primary ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground",
        className
      )
    }, props),
    /* @__PURE__ */ React18.createElement(
      CheckboxPrimitive.Indicator,
      {
        className: cn("flex items-center justify-center text-current")
      },
      /* @__PURE__ */ React18.createElement(import_lucide_react5.Check, { className: "h-4 w-4" })
    )
  );
});
var _a36;
Checkbox.displayName = ((_a36 = CheckboxPrimitive.Root) == null ? void 0 : _a36.displayName) || "Checkbox";

// src/components/ui/radio-group.tsx
var React19 = __toESM(require("react"));
var RadioGroupPrimitive = __toESM(require("@radix-ui/react-radio-group"));
var import_lucide_react6 = require("lucide-react");
var RadioGroup2 = React19.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React19.createElement(
    RadioGroupPrimitive.Root,
    __spreadProps(__spreadValues({
      className: cn("grid gap-2", className)
    }, props), {
      ref
    })
  );
});
var _a37;
RadioGroup2.displayName = ((_a37 = RadioGroupPrimitive.Root) == null ? void 0 : _a37.displayName) || "RadioGroup";
var RadioGroupItem = React19.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React19.createElement(
    RadioGroupPrimitive.Item,
    __spreadValues({
      ref,
      className: cn(
        "aspect-square h-4 w-4 rounded-full border border-primary text-primary ring-offset-background focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )
    }, props),
    /* @__PURE__ */ React19.createElement(RadioGroupPrimitive.Indicator, { className: "flex items-center justify-center" }, /* @__PURE__ */ React19.createElement(import_lucide_react6.Circle, { className: "h-2.5 w-2.5 fill-current text-current" }))
  );
});
var _a38;
RadioGroupItem.displayName = ((_a38 = RadioGroupPrimitive.Item) == null ? void 0 : _a38.displayName) || "RadioGroupItem";

// src/components/ui/switch.tsx
var React20 = __toESM(require("react"));
var SwitchPrimitives = __toESM(require("@radix-ui/react-switch"));
var Switch = React20.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React20.createElement(
    SwitchPrimitives.Root,
    __spreadProps(__spreadValues({
      className: cn(
        "peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
        className
      )
    }, props), {
      ref
    }),
    /* @__PURE__ */ React20.createElement(
      SwitchPrimitives.Thumb,
      {
        className: cn(
          "pointer-events-none block h-5 w-5 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0"
        )
      }
    )
  );
});
var _a39;
Switch.displayName = ((_a39 = SwitchPrimitives.Root) == null ? void 0 : _a39.displayName) || "Switch";

// src/components/ui/textarea.tsx
var React21 = __toESM(require("react"));
var Textarea = React21.forwardRef(
  (_a88, ref) => {
    var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
    return /* @__PURE__ */ React21.createElement(
      "textarea",
      __spreadValues({
        className: cn(
          "flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
          className
        ),
        ref
      }, props)
    );
  }
);
Textarea.displayName = "Textarea";

// src/components/ui/table.tsx
var React22 = __toESM(require("react"));
var Table = React22.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React22.createElement("div", { className: "relative w-full overflow-auto" }, /* @__PURE__ */ React22.createElement(
    "table",
    __spreadValues({
      ref,
      className: cn("w-full caption-bottom text-sm", className)
    }, props)
  ));
});
Table.displayName = "Table";
var TableHeader = React22.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React22.createElement("thead", __spreadValues({ ref, className: cn("[&_tr]:border-b", className) }, props));
});
TableHeader.displayName = "TableHeader";
var TableBody = React22.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React22.createElement(
    "tbody",
    __spreadValues({
      ref,
      className: cn("[&_tr:last-child]:border-0", className)
    }, props)
  );
});
TableBody.displayName = "TableBody";
var TableFooter = React22.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React22.createElement(
    "tfoot",
    __spreadValues({
      ref,
      className: cn(
        "border-t bg-muted/50 font-medium [&>tr]:last:border-b-0",
        className
      )
    }, props)
  );
});
TableFooter.displayName = "TableFooter";
var TableRow = React22.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React22.createElement(
    "tr",
    __spreadValues({
      ref,
      className: cn(
        "border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted",
        className
      )
    }, props)
  );
});
TableRow.displayName = "TableRow";
var TableHead = React22.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React22.createElement(
    "th",
    __spreadValues({
      ref,
      className: cn(
        "h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0",
        className
      )
    }, props)
  );
});
TableHead.displayName = "TableHead";
var TableCell = React22.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React22.createElement(
    "td",
    __spreadValues({
      ref,
      className: cn("p-4 align-middle [&:has([role=checkbox])]:pr-0", className)
    }, props)
  );
});
TableCell.displayName = "TableCell";
var TableCaption = React22.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React22.createElement(
    "caption",
    __spreadValues({
      ref,
      className: cn("mt-4 text-sm text-muted-foreground", className)
    }, props)
  );
});
TableCaption.displayName = "TableCaption";

// src/components/ui/separator.tsx
var React23 = __toESM(require("react"));
var SeparatorPrimitive = __toESM(require("@radix-ui/react-separator"));
var Separator3 = React23.forwardRef(
  (_a88, ref) => {
    var _b = _a88, { className, orientation = "horizontal", decorative = true } = _b, props = __objRest(_b, ["className", "orientation", "decorative"]);
    return /* @__PURE__ */ React23.createElement(
      SeparatorPrimitive.Root,
      __spreadValues({
        ref,
        decorative,
        orientation,
        className: cn(
          "shrink-0 bg-border",
          orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]",
          className
        )
      }, props)
    );
  }
);
var _a40;
Separator3.displayName = ((_a40 = SeparatorPrimitive.Root) == null ? void 0 : _a40.displayName) || "Separator";

// src/components/ui/skeleton.tsx
var React24 = __toESM(require("react"));
function Skeleton(_a88) {
  var _b = _a88, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ React24.createElement(
    "div",
    __spreadValues({
      className: cn("animate-pulse rounded-md bg-muted", className)
    }, props)
  );
}

// src/components/ui/sheet.tsx
var React25 = __toESM(require("react"));
var SheetPrimitive = __toESM(require("@radix-ui/react-dialog"));
var import_class_variance_authority7 = require("class-variance-authority");
var import_lucide_react7 = require("lucide-react");
var Sheet = SheetPrimitive.Root;
var SheetTrigger = SheetPrimitive.Trigger;
var SheetPortal = SheetPrimitive.Portal;
var SheetOverlay = React25.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React25.createElement(
    SheetPrimitive.Overlay,
    __spreadProps(__spreadValues({
      className: cn(
        "fixed inset-0 z-50 bg-background/80 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
        className
      )
    }, props), {
      ref
    })
  );
});
var _a41;
SheetOverlay.displayName = ((_a41 = SheetPrimitive.Overlay) == null ? void 0 : _a41.displayName) || "SheetOverlay";
var sheetVariants = (0, import_class_variance_authority7.cva)(
  "fixed z-50 gap-4 bg-background p-6 shadow-lg transition ease-in-out data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:duration-300 data-[state=open]:duration-500",
  {
    variants: {
      side: {
        top: "inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
        bottom: "inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
        left: "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
        right: "inset-y-0 right-0 h-full w-3/4  border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm"
      }
    },
    defaultVariants: {
      side: "right"
    }
  }
);
var SheetContent = React25.forwardRef((_a88, ref) => {
  var _b = _a88, { side = "right", className, children } = _b, props = __objRest(_b, ["side", "className", "children"]);
  return /* @__PURE__ */ React25.createElement(SheetPortal, null, /* @__PURE__ */ React25.createElement(SheetOverlay, null), /* @__PURE__ */ React25.createElement(
    SheetPrimitive.Content,
    __spreadValues({
      ref,
      className: cn(sheetVariants({ side }), className)
    }, props),
    children,
    /* @__PURE__ */ React25.createElement(SheetPrimitive.Close, { className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary" }, /* @__PURE__ */ React25.createElement(import_lucide_react7.X, { className: "h-4 w-4" }), /* @__PURE__ */ React25.createElement("span", { className: "sr-only" }, "Close"))
  ));
});
var _a42;
SheetContent.displayName = ((_a42 = SheetPrimitive.Content) == null ? void 0 : _a42.displayName) || "SheetContent";
var SheetHeader = (_a88) => {
  var _b = _a88, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ React25.createElement(
    "div",
    __spreadValues({
      className: cn(
        "flex flex-col space-y-2 text-center sm:text-left",
        className
      )
    }, props)
  );
};
SheetHeader.displayName = "SheetHeader";
var SheetFooter = (_a88) => {
  var _b = _a88, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ React25.createElement(
    "div",
    __spreadValues({
      className: cn(
        "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
        className
      )
    }, props)
  );
};
SheetFooter.displayName = "SheetFooter";
var SheetTitle = React25.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React25.createElement(
    SheetPrimitive.Title,
    __spreadValues({
      ref,
      className: cn("text-lg font-semibold text-foreground", className)
    }, props)
  );
});
var _a43;
SheetTitle.displayName = ((_a43 = SheetPrimitive.Title) == null ? void 0 : _a43.displayName) || "SheetTitle";
var SheetDescription = React25.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React25.createElement(
    SheetPrimitive.Description,
    __spreadValues({
      ref,
      className: cn("text-sm text-muted-foreground", className)
    }, props)
  );
});
var _a44;
SheetDescription.displayName = ((_a44 = SheetPrimitive.Description) == null ? void 0 : _a44.displayName) || "SheetDescription";

// src/components/ui/scroll-area.tsx
var React26 = __toESM(require("react"));
var ScrollAreaPrimitive = __toESM(require("@radix-ui/react-scroll-area"));
var ScrollArea = React26.forwardRef((_a88, ref) => {
  var _b = _a88, { className, children } = _b, props = __objRest(_b, ["className", "children"]);
  return /* @__PURE__ */ React26.createElement(
    ScrollAreaPrimitive.Root,
    __spreadValues({
      ref,
      className: cn("relative overflow-hidden", className)
    }, props),
    /* @__PURE__ */ React26.createElement(ScrollAreaPrimitive.Viewport, { className: "h-full w-full rounded-[inherit]" }, children),
    /* @__PURE__ */ React26.createElement(ScrollBar, null),
    /* @__PURE__ */ React26.createElement(ScrollAreaPrimitive.Corner, null)
  );
});
var _a45;
ScrollArea.displayName = ((_a45 = ScrollAreaPrimitive.Root) == null ? void 0 : _a45.displayName) || "ScrollArea";
var ScrollBar = React26.forwardRef((_a88, ref) => {
  var _b = _a88, { className, orientation = "vertical" } = _b, props = __objRest(_b, ["className", "orientation"]);
  return /* @__PURE__ */ React26.createElement(
    ScrollAreaPrimitive.ScrollAreaScrollbar,
    __spreadValues({
      ref,
      orientation,
      className: cn(
        "flex touch-none select-none transition-colors",
        orientation === "vertical" && "h-full w-2.5 border-l border-l-transparent p-[1px]",
        orientation === "horizontal" && "h-2.5 flex-col border-t border-t-transparent p-[1px]",
        className
      )
    }, props),
    /* @__PURE__ */ React26.createElement(ScrollAreaPrimitive.ScrollAreaThumb, { className: "relative flex-1 rounded-full bg-border" })
  );
});
var _a46;
ScrollBar.displayName = ((_a46 = ScrollAreaPrimitive.ScrollAreaScrollbar) == null ? void 0 : _a46.displayName) || "ScrollBar";

// src/components/calendar.tsx
var React27 = __toESM(require("react"));
var import_lucide_react8 = require("lucide-react");
var import_react_day_picker = require("react-day-picker");
function Calendar(_a88) {
  var _b = _a88, {
    className,
    classNames,
    showOutsideDays = true
  } = _b, props = __objRest(_b, [
    "className",
    "classNames",
    "showOutsideDays"
  ]);
  return /* @__PURE__ */ React27.createElement(
    import_react_day_picker.DayPicker,
    __spreadValues({
      showOutsideDays,
      className: cn("p-3", className),
      classNames: __spreadValues({
        months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
        month: "space-y-4",
        caption: "flex justify-center pt-1 relative items-center",
        caption_label: "text-sm font-medium",
        nav: "space-x-1 flex items-center",
        nav_button: cn(
          buttonVariants({ variant: "outline" }),
          "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100"
        ),
        nav_button_previous: "absolute left-1",
        nav_button_next: "absolute right-1",
        table: "w-full border-collapse space-y-1",
        head_row: "flex",
        head_cell: "text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]",
        row: "flex w-full mt-2",
        cell: "h-9 w-9 text-center text-sm p-0 relative [&:has([aria-selected].day-range-end)]:rounded-r-md [&:has([aria-selected].day-outside)]:bg-accent/50 [&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
        day: cn(
          buttonVariants({ variant: "ghost" }),
          "h-9 w-9 p-0 font-normal aria-selected:opacity-100"
        ),
        day_range_end: "day-range-end",
        day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
        day_today: "bg-accent text-accent-foreground",
        day_outside: "day-outside text-muted-foreground aria-selected:bg-accent/50 aria-selected:text-muted-foreground",
        day_disabled: "text-muted-foreground opacity-50",
        day_range_middle: "aria-selected:bg-accent aria-selected:text-accent-foreground",
        day_hidden: "invisible"
      }, classNames),
      components: {
        Chevron: (_a89) => {
          var _b2 = _a89, { orientation } = _b2, props2 = __objRest(_b2, ["orientation"]);
          const Icon2 = orientation === "left" ? import_lucide_react8.ChevronLeft : import_lucide_react8.ChevronRight;
          return /* @__PURE__ */ React27.createElement(Icon2, __spreadValues({ className: "h-4 w-4" }, props2));
        }
      }
    }, props)
  );
}
Calendar.displayName = "Calendar";

// src/components/ui/accordion.tsx
var React28 = __toESM(require("react"));
var AccordionPrimitive = __toESM(require("@radix-ui/react-accordion"));
var import_lucide_react9 = require("lucide-react");
var Accordion = AccordionPrimitive.Root;
var AccordionItem = React28.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React28.createElement(
    AccordionPrimitive.Item,
    __spreadValues({
      ref,
      className: cn("border-b", className),
      value: ""
    }, props)
  );
});
AccordionItem.displayName = "AccordionItem";
var AccordionTrigger = React28.forwardRef((_a88, ref) => {
  var _b = _a88, { className, children } = _b, props = __objRest(_b, ["className", "children"]);
  return /* @__PURE__ */ React28.createElement(AccordionPrimitive.Header, { className: "flex" }, /* @__PURE__ */ React28.createElement(
    AccordionPrimitive.Trigger,
    __spreadValues({
      ref,
      className: cn(
        "flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180",
        className
      )
    }, props),
    children,
    /* @__PURE__ */ React28.createElement(import_lucide_react9.ChevronDown, { className: "h-4 w-4 shrink-0 transition-transform duration-200" })
  ));
});
var _a47;
AccordionTrigger.displayName = ((_a47 = AccordionPrimitive.Trigger) == null ? void 0 : _a47.displayName) || "AccordionTrigger";
var AccordionContent = React28.forwardRef((_a88, ref) => {
  var _b = _a88, { className, children } = _b, props = __objRest(_b, ["className", "children"]);
  return /* @__PURE__ */ React28.createElement(
    AccordionPrimitive.Content,
    __spreadValues({
      ref,
      className: "overflow-hidden text-sm transition-all data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
    }, props),
    /* @__PURE__ */ React28.createElement("div", { className: cn("pb-4 pt-0", className) }, children)
  );
});
var _a48;
AccordionContent.displayName = ((_a48 = AccordionPrimitive.Content) == null ? void 0 : _a48.displayName) || "AccordionContent";

// src/components/sidebar.tsx
var React30 = __toESM(require("react"));
var import_react_slot3 = require("@radix-ui/react-slot");
var import_class_variance_authority8 = require("class-variance-authority");
var import_lucide_react10 = require("lucide-react");

// src/hooks/use-mobile.tsx
var React29 = __toESM(require("react"));
var MOBILE_BREAKPOINT = 768;
function useIsMobile() {
  const [isMobile, setIsMobile] = React29.useState(void 0);
  React29.useEffect(() => {
    if (typeof window === "undefined") return;
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };
    mql.addEventListener("change", onChange);
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    return () => mql.removeEventListener("change", onChange);
  }, []);
  return !!isMobile;
}

// src/components/sidebar.tsx
var SIDEBAR_COOKIE_NAME = "sidebar_state";
var SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;
var SIDEBAR_WIDTH = "16rem";
var SIDEBAR_WIDTH_MOBILE = "18rem";
var SIDEBAR_WIDTH_ICON = "3rem";
var SIDEBAR_KEYBOARD_SHORTCUT = "b";
var SidebarContext = React30.createContext(null);
function useSidebar() {
  const context = React30.useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.");
  }
  return context;
}
var SidebarProvider = React30.forwardRef(
  (_a88, ref) => {
    var _b = _a88, {
      defaultOpen = true,
      open: openProp,
      onOpenChange: setOpenProp,
      className,
      style,
      children
    } = _b, props = __objRest(_b, [
      "defaultOpen",
      "open",
      "onOpenChange",
      "className",
      "style",
      "children"
    ]);
    const isMobile = useIsMobile();
    const [openMobile, setOpenMobile] = React30.useState(false);
    const [_open, _setOpen] = React30.useState(defaultOpen);
    const open = openProp != null ? openProp : _open;
    const setOpen = React30.useCallback(
      (value) => {
        const openState = typeof value === "function" ? value(open) : value;
        if (setOpenProp) {
          setOpenProp(openState);
        } else {
          _setOpen(openState);
        }
        document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`;
      },
      [setOpenProp, open]
    );
    const toggleSidebar = React30.useCallback(() => {
      return isMobile ? setOpenMobile((open2) => !open2) : setOpen((open2) => !open2);
    }, [isMobile, setOpen, setOpenMobile]);
    React30.useEffect(() => {
      if (typeof window === "undefined") return;
      const handleKeyDown = (event) => {
        if (event.key === SIDEBAR_KEYBOARD_SHORTCUT && (event.metaKey || event.ctrlKey)) {
          event.preventDefault();
          toggleSidebar();
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }, [toggleSidebar]);
    const state = open ? "expanded" : "collapsed";
    const contextValue = React30.useMemo(
      () => ({
        state,
        open,
        setOpen,
        isMobile,
        openMobile,
        setOpenMobile,
        toggleSidebar
      }),
      [state, open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar]
    );
    return /* @__PURE__ */ React30.createElement(SidebarContext.Provider, { value: contextValue }, /* @__PURE__ */ React30.createElement(TooltipProvider, { delayDuration: 0 }, /* @__PURE__ */ React30.createElement(
      "div",
      __spreadValues({
        style: __spreadValues({
          "--sidebar-width": SIDEBAR_WIDTH,
          "--sidebar-width-icon": SIDEBAR_WIDTH_ICON
        }, style),
        className: cn(
          "group/sidebar-wrapper flex min-h-svh w-full has-[[data-variant=inset]]:bg-background",
          className
        ),
        ref
      }, props),
      children
    )));
  }
);
SidebarProvider.displayName = "SidebarProvider";
var Sidebar = React30.forwardRef(
  (_a88, ref) => {
    var _b = _a88, {
      side = "left",
      variant = "sidebar",
      collapsible = "offcanvas",
      className,
      children
    } = _b, props = __objRest(_b, [
      "side",
      "variant",
      "collapsible",
      "className",
      "children"
    ]);
    const { isMobile, state, openMobile, setOpenMobile } = useSidebar();
    if (isMobile === void 0) {
      return /* @__PURE__ */ React30.createElement(
        "div",
        {
          className: cn(
            "group peer hidden md:block text-foreground"
          )
        },
        /* @__PURE__ */ React30.createElement(
          "div",
          {
            className: cn(
              "relative h-svh w-[--sidebar-width] bg-transparent"
            )
          }
        )
      );
    }
    if (collapsible === "none") {
      return /* @__PURE__ */ React30.createElement(
        "div",
        __spreadValues({
          className: cn(
            "flex h-full w-[--sidebar-width] flex-col bg-background text-foreground",
            className
          ),
          ref
        }, props),
        children
      );
    }
    if (isMobile) {
      return /* @__PURE__ */ React30.createElement(Sheet, __spreadValues({ open: openMobile, onOpenChange: setOpenMobile }, props), /* @__PURE__ */ React30.createElement(
        SheetContent,
        {
          "data-sidebar": "sidebar",
          "data-mobile": "true",
          className: "w-[--sidebar-width] bg-background p-0 text-foreground [&>button]:hidden",
          style: {
            "--sidebar-width": SIDEBAR_WIDTH_MOBILE
          },
          side
        },
        /* @__PURE__ */ React30.createElement(SheetTitle, { className: "sr-only" }, "Admin Menu"),
        /* @__PURE__ */ React30.createElement(SheetDescription, { className: "sr-only" }, "Navigate the admin panel using the links below."),
        /* @__PURE__ */ React30.createElement("div", { className: "flex h-full w-full flex-col" }, children)
      ));
    }
    return /* @__PURE__ */ React30.createElement(
      "div",
      {
        ref,
        className: "group peer hidden md:block text-foreground",
        "data-state": state,
        "data-collapsible": state === "collapsed" ? collapsible : "",
        "data-variant": variant,
        "data-side": side
      },
      /* @__PURE__ */ React30.createElement(
        "div",
        {
          className: cn(
            "duration-200 relative h-svh w-[--sidebar-width] bg-transparent transition-[width] ease-linear",
            "group-data-[collapsible=offcanvas]:w-0",
            "group-data-[side=right]:rotate-180",
            variant === "floating" || variant === "inset" ? "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)_+_theme(spacing.4))]" : "group-data-[collapsible=icon]:w-[--sidebar-width-icon]"
          )
        }
      ),
      /* @__PURE__ */ React30.createElement(
        "div",
        __spreadValues({
          className: cn(
            "duration-200 fixed inset-y-0 z-10 hidden h-svh w-[--sidebar-width] transition-[left,right,width] ease-linear md:flex",
            side === "left" ? "left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]" : "right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]",
            // Adjust the padding for floating and inset variants.
            variant === "floating" || variant === "inset" ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)_+_theme(spacing.4)_+2px)]" : "group-data-[collapsible=icon]:w-[--sidebar-width-icon] group-data-[side=left]:border-r group-data-[side=right]:border-l",
            className
          )
        }, props),
        /* @__PURE__ */ React30.createElement(
          "div",
          {
            "data-sidebar": "sidebar",
            className: "flex h-full w-full flex-col bg-background group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:border group-data-[variant=floating]:border-border group-data-[variant=floating]:shadow"
          },
          children
        )
      )
    );
  }
);
Sidebar.displayName = "Sidebar";
var SidebarTrigger = React30.forwardRef((_a88, ref) => {
  var _b = _a88, { className, onClick, children } = _b, props = __objRest(_b, ["className", "onClick", "children"]);
  const { toggleSidebar } = useSidebar();
  return /* @__PURE__ */ React30.createElement(
    Button,
    __spreadValues({
      ref,
      "data-sidebar": "trigger",
      variant: "ghost",
      size: "icon",
      className: cn("h-7 w-7", className),
      onClick: (event) => {
        onClick == null ? void 0 : onClick(event);
        toggleSidebar();
      }
    }, props),
    children != null ? children : /* @__PURE__ */ React30.createElement(import_lucide_react10.PanelLeft, null),
    /* @__PURE__ */ React30.createElement("span", { className: "sr-only" }, "Toggle Sidebar")
  );
});
SidebarTrigger.displayName = "SidebarTrigger";
var SidebarRail = React30.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  const { toggleSidebar } = useSidebar();
  return /* @__PURE__ */ React30.createElement(
    "button",
    __spreadValues({
      ref,
      "data-sidebar": "rail",
      "aria-label": "Toggle Sidebar",
      tabIndex: -1,
      onClick: toggleSidebar,
      title: "Toggle Sidebar",
      className: cn(
        "absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 transition-all ease-linear after:absolute after:inset-y-0 after:left-1/2 after:w-[2px] hover:after:bg-border group-data-[side=left]:-right-4 group-data-[side=right]:left-0 sm:flex",
        "[[data-side=left]_&]:cursor-w-resize [[data-side=right]_&]:cursor-e-resize",
        "[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize",
        "group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full group-data-[collapsible=offcanvas]:hover:bg-background",
        "[[data-side=left][data-collapsible=offcanvas]_&]:-right-2",
        "[[data-side=right][data-collapsible=offcanvas]_&]:-left-2",
        className
      )
    }, props)
  );
});
SidebarRail.displayName = "SidebarRail";
var SidebarInset = React30.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React30.createElement(
    "main",
    __spreadValues({
      ref,
      className: cn(
        "relative flex min-h-svh flex-1 flex-col bg-background",
        "peer-data-[variant=inset]:min-h-[calc(100svh-theme(spacing.4))] md:peer-data-[variant=inset]:m-2 md:peer-data-[state=collapsed]:peer-data-[variant=inset]:ml-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow",
        className
      )
    }, props)
  );
});
SidebarInset.displayName = "SidebarInset";
var SidebarInput = React30.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React30.createElement(
    Input,
    __spreadValues({
      ref,
      "data-sidebar": "input",
      className: cn(
        "h-8 w-full bg-background shadow-none focus-visible:ring-2 focus-visible:ring-ring",
        className
      )
    }, props)
  );
});
SidebarInput.displayName = "SidebarInput";
var SidebarHeader = React30.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React30.createElement(
    "div",
    __spreadValues({
      ref,
      "data-sidebar": "header",
      className: cn("flex flex-col gap-2 p-2", className)
    }, props)
  );
});
SidebarHeader.displayName = "SidebarHeader";
var SidebarFooter = React30.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React30.createElement(
    "div",
    __spreadValues({
      ref,
      "data-sidebar": "footer",
      className: cn("flex flex-col gap-2 p-2", className)
    }, props)
  );
});
SidebarFooter.displayName = "SidebarFooter";
var SidebarSeparator = React30.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React30.createElement(
    Separator3,
    __spreadValues({
      ref,
      "data-sidebar": "separator",
      className: cn("mx-2 w-auto bg-border", className)
    }, props)
  );
});
SidebarSeparator.displayName = "SidebarSeparator";
var SidebarContent = React30.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React30.createElement(
    "div",
    __spreadValues({
      ref,
      "data-sidebar": "content",
      className: cn(
        "flex min-h-0 flex-1 flex-col gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden",
        className
      )
    }, props)
  );
});
SidebarContent.displayName = "SidebarContent";
var SidebarGroup = React30.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React30.createElement(
    "div",
    __spreadValues({
      ref,
      "data-sidebar": "group",
      className: cn("relative flex w-full min-w-0 flex-col p-2", className)
    }, props)
  );
});
SidebarGroup.displayName = "SidebarGroup";
var SidebarGroupLabel = React30.forwardRef((_a88, ref) => {
  var _b = _a88, { className, asChild = false } = _b, props = __objRest(_b, ["className", "asChild"]);
  const Comp = asChild ? import_react_slot3.Slot : "div";
  return /* @__PURE__ */ React30.createElement(
    Comp,
    __spreadValues({
      ref,
      "data-sidebar": "group-label",
      className: cn(
        "duration-200 flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium text-foreground/70 outline-none ring-ring focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
        "group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0",
        className
      )
    }, props)
  );
});
SidebarGroupLabel.displayName = "SidebarGroupLabel";
var SidebarGroupAction = React30.forwardRef((_a88, ref) => {
  var _b = _a88, { className, asChild = false } = _b, props = __objRest(_b, ["className", "asChild"]);
  const Comp = asChild ? import_react_slot3.Slot : "button";
  return /* @__PURE__ */ React30.createElement(
    Comp,
    __spreadValues({
      ref,
      "data-sidebar": "group-action",
      className: cn(
        "absolute right-3 top-3.5 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-foreground outline-none ring-ring transition-transform hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
        // Increases the hit area of the button on mobile.
        "after:absolute after:-inset-2 after:md:hidden",
        "group-data-[collapsible=icon]:hidden",
        className
      )
    }, props)
  );
});
SidebarGroupAction.displayName = "SidebarGroupAction";
var SidebarGroupContent = React30.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React30.createElement(
    "div",
    __spreadValues({
      ref,
      "data-sidebar": "group-content",
      className: cn("w-full text-sm", className)
    }, props)
  );
});
SidebarGroupContent.displayName = "SidebarGroupContent";
var SidebarMenu = React30.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React30.createElement(
    "ul",
    __spreadValues({
      ref,
      "data-sidebar": "menu",
      className: cn("flex w-full min-w-0 flex-col gap-1", className)
    }, props)
  );
});
SidebarMenu.displayName = "SidebarMenu";
var SidebarMenuItem = React30.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React30.createElement(
    "li",
    __spreadValues({
      ref,
      "data-sidebar": "menu-item",
      className: cn("group/menu-item relative", className)
    }, props)
  );
});
SidebarMenuItem.displayName = "SidebarMenuItem";
var sidebarMenuButtonVariants = (0, import_class_variance_authority8.cva)(
  "peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm outline-none ring-ring transition-[width,height,padding] hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 active:bg-accent active:text-accent-foreground disabled:pointer-events-none disabled:opacity-50 group-has-[[data-sidebar=menu-action]]/menu-item:pr-8 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-accent data-[active=true]:font-medium data-[active=true]:text-accent-foreground data-[state=open]:hover:bg-accent data-[state=open]:hover:text-accent-foreground group-data-[collapsible=icon]:!size-8 group-data-[collapsible=icon]:!p-2 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "hover:bg-accent hover:text-accent-foreground",
        outline: "bg-background shadow-[0_0_0_1px_hsl(var(--border))] hover:bg-accent hover:text-accent-foreground hover:shadow-[0_0_0_1px_hsl(var(--accent))]"
      },
      size: {
        default: "h-8 text-sm",
        sm: "h-7 text-xs",
        lg: "h-12 text-sm group-data-[collapsible=icon]:!p-0"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
var SidebarMenuButton = React30.forwardRef(
  (_a88, ref) => {
    var _b = _a88, {
      asChild = false,
      isActive = false,
      variant = "default",
      size = "default",
      tooltip,
      className
    } = _b, props = __objRest(_b, [
      "asChild",
      "isActive",
      "variant",
      "size",
      "tooltip",
      "className"
    ]);
    const Comp = asChild ? import_react_slot3.Slot : "button";
    const { isMobile, state } = useSidebar();
    const button = /* @__PURE__ */ React30.createElement(
      Comp,
      __spreadValues({
        ref,
        "data-sidebar": "menu-button",
        "data-size": size,
        "data-active": isActive,
        className: cn(sidebarMenuButtonVariants({ variant, size, className }))
      }, props)
    );
    if (!tooltip) {
      return button;
    }
    if (typeof tooltip === "string") {
      tooltip = {
        children: tooltip
      };
    }
    return /* @__PURE__ */ React30.createElement(Tooltip, null, /* @__PURE__ */ React30.createElement(TooltipTrigger, { asChild: true }, button), /* @__PURE__ */ React30.createElement(
      TooltipContent,
      __spreadValues({
        side: "right",
        align: "center",
        hidden: state !== "collapsed" || !!isMobile
      }, tooltip)
    ));
  }
);
SidebarMenuButton.displayName = "SidebarMenuButton";
var SidebarMenuAction = React30.forwardRef((_a88, ref) => {
  var _b = _a88, { className, asChild = false, showOnHover = false } = _b, props = __objRest(_b, ["className", "asChild", "showOnHover"]);
  const Comp = asChild ? import_react_slot3.Slot : "button";
  return /* @__PURE__ */ React30.createElement(
    Comp,
    __spreadValues({
      ref,
      "data-sidebar": "menu-action",
      className: cn(
        "absolute right-1 top-1.5 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-foreground outline-none ring-ring transition-transform hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 peer-hover/menu-button:text-accent-foreground [&>svg]:size-4 [&>svg]:shrink-0",
        // Increases the hit area of the button on mobile.
        "after:absolute after:-inset-2 after:md:hidden",
        "peer-data-[size=sm]/menu-button:top-1",
        "peer-data-[size=default]/menu-button:top-1.5",
        "peer-data-[size=lg]/menu-button:top-2.5",
        "group-data-[collapsible=icon]:hidden",
        showOnHover && "group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 data-[state=open]:opacity-100 peer-data-[active=true]/menu-button:text-accent-foreground md:opacity-0",
        className
      )
    }, props)
  );
});
SidebarMenuAction.displayName = "SidebarMenuAction";
var SidebarMenuBadge = React30.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React30.createElement(
    "div",
    __spreadValues({
      ref,
      "data-sidebar": "menu-badge",
      className: cn(
        "absolute right-1 flex h-5 min-w-5 items-center justify-center rounded-md px-1 text-xs font-medium tabular-nums text-foreground select-none pointer-events-none",
        "peer-hover/menu-button:text-accent-foreground peer-data-[active=true]/menu-button:text-accent-foreground",
        "peer-data-[size=sm]/menu-button:top-1",
        "peer-data-[size=default]/menu-button:top-1.5",
        "peer-data-[size=lg]/menu-button:top-2.5",
        "group-data-[collapsible=icon]:hidden",
        className
      )
    }, props)
  );
});
SidebarMenuBadge.displayName = "SidebarMenuBadge";
var SidebarMenuSkeleton = React30.forwardRef((_a88, ref) => {
  var _b = _a88, { className, showIcon = false } = _b, props = __objRest(_b, ["className", "showIcon"]);
  const width = React30.useMemo(() => {
    return `${Math.floor(Math.random() * 40) + 50}%`;
  }, []);
  return /* @__PURE__ */ React30.createElement(
    "div",
    __spreadValues({
      ref,
      "data-sidebar": "menu-skeleton",
      className: cn("rounded-md h-8 flex gap-2 px-2 items-center", className)
    }, props),
    showIcon && /* @__PURE__ */ React30.createElement(
      Skeleton,
      {
        className: "size-4 rounded-md",
        "data-sidebar": "menu-skeleton-icon"
      }
    ),
    /* @__PURE__ */ React30.createElement(
      Skeleton,
      {
        className: "h-4 flex-1 max-w-[--skeleton-width]",
        "data-sidebar": "menu-skeleton-text",
        style: {
          "--skeleton-width": width
        }
      }
    )
  );
});
SidebarMenuSkeleton.displayName = "SidebarMenuSkeleton";
var SidebarMenuSub = React30.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React30.createElement(
    "ul",
    __spreadValues({
      ref,
      "data-sidebar": "menu-sub",
      className: cn(
        "mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l border-border px-2.5 py-0.5",
        "group-data-[collapsible=icon]:hidden",
        className
      )
    }, props)
  );
});
SidebarMenuSub.displayName = "SidebarMenuSub";
var SidebarMenuSubItem = React30.forwardRef((_a88, ref) => {
  var props = __objRest(_a88, []);
  return /* @__PURE__ */ React30.createElement("li", __spreadValues({ ref }, props));
});
SidebarMenuSubItem.displayName = "SidebarMenuSubItem";
var SidebarMenuSubButton = React30.forwardRef((_a88, ref) => {
  var _b = _a88, { asChild = false, size = "md", isActive, className } = _b, props = __objRest(_b, ["asChild", "size", "isActive", "className"]);
  const Comp = asChild ? import_react_slot3.Slot : "a";
  return /* @__PURE__ */ React30.createElement(
    Comp,
    __spreadValues({
      ref,
      "data-sidebar": "menu-sub-button",
      "data-size": size,
      "data-active": isActive,
      className: cn(
        "flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-md px-2 text-foreground outline-none ring-ring hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 active:bg-accent active:text-accent-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-accent-foreground",
        "data-[active=true]:bg-accent data-[active=true]:text-accent-foreground",
        size === "sm" && "text-xs",
        size === "md" && "text-sm",
        "group-data-[collapsible=icon]:hidden",
        className
      )
    }, props)
  );
});
SidebarMenuSubButton.displayName = "SidebarMenuSubButton";

// src/components/ui/progress.tsx
var React31 = __toESM(require("react"));
var ProgressPrimitive = __toESM(require("@radix-ui/react-progress"));
var Progress = React31.forwardRef((_a88, ref) => {
  var _b = _a88, { className, value } = _b, props = __objRest(_b, ["className", "value"]);
  return /* @__PURE__ */ React31.createElement(
    ProgressPrimitive.Root,
    __spreadValues({
      ref,
      className: cn(
        "relative h-4 w-full overflow-hidden rounded-full bg-secondary",
        className
      )
    }, props),
    /* @__PURE__ */ React31.createElement(
      ProgressPrimitive.Indicator,
      {
        className: "h-full w-full flex-1 bg-primary transition-all",
        style: { transform: `translateX(-${100 - (value || 0)}%)` }
      }
    )
  );
});
var _a49;
Progress.displayName = ((_a49 = ProgressPrimitive.Root) == null ? void 0 : _a49.displayName) || "Progress";

// src/components/ui/popover.tsx
var React32 = __toESM(require("react"));
var PopoverPrimitive = __toESM(require("@radix-ui/react-popover"));
var Popover = PopoverPrimitive.Root;
var PopoverTrigger = PopoverPrimitive.Trigger;
var PopoverContent = React32.forwardRef((_a88, ref) => {
  var _b = _a88, { className, align = "center", sideOffset = 4 } = _b, props = __objRest(_b, ["className", "align", "sideOffset"]);
  return /* @__PURE__ */ React32.createElement(PopoverPrimitive.Portal, null, /* @__PURE__ */ React32.createElement(
    PopoverPrimitive.Content,
    __spreadValues({
      ref,
      align,
      sideOffset,
      className: cn(
        "z-50 w-72 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        className
      )
    }, props)
  ));
});
var _a50;
PopoverContent.displayName = ((_a50 = PopoverPrimitive.Content) == null ? void 0 : _a50.displayName) || "PopoverContent";

// src/components/menubar.tsx
var React33 = __toESM(require("react"));
var MenubarPrimitive = __toESM(require("@radix-ui/react-menubar"));
var import_lucide_react11 = require("lucide-react");
function MenubarMenu(_a88) {
  var props = __objRest(_a88, []);
  return /* @__PURE__ */ React33.createElement(MenubarPrimitive.Menu, __spreadProps(__spreadValues({}, props), { as: true, any: true }));
}
var Menubar = React33.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React33.createElement(
    MenubarPrimitive.Root,
    __spreadValues({
      ref,
      className: cn(
        "flex h-10 items-center space-x-1 rounded-md border bg-background p-1",
        className
      )
    }, props)
  );
});
var _a51;
Menubar.displayName = ((_a51 = MenubarPrimitive.Root) == null ? void 0 : _a51.displayName) || "Menubar";
var MenubarTrigger = React33.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React33.createElement(
    MenubarPrimitive.Trigger,
    __spreadValues({
      ref,
      className: cn(
        "flex cursor-default select-none items-center rounded-sm px-3 py-1.5 text-sm font-medium outline-none focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground",
        className
      )
    }, props)
  );
});
var _a52;
MenubarTrigger.displayName = ((_a52 = MenubarPrimitive.Trigger) == null ? void 0 : _a52.displayName) || "MenubarTrigger";
var MenubarSubTrigger = React33.forwardRef((_a88, ref) => {
  var _b = _a88, { className, inset, children } = _b, props = __objRest(_b, ["className", "inset", "children"]);
  return /* @__PURE__ */ React33.createElement(
    MenubarPrimitive.SubTrigger,
    __spreadValues({
      ref,
      className: cn(
        "flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground",
        inset && "pl-8",
        className
      )
    }, props),
    children,
    /* @__PURE__ */ React33.createElement(import_lucide_react11.ChevronRight, { className: "ml-auto h-4 w-4" })
  );
});
var _a53;
MenubarSubTrigger.displayName = ((_a53 = MenubarPrimitive.SubTrigger) == null ? void 0 : _a53.displayName) || "MenubarSubTrigger";
var MenubarSubContent = React33.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React33.createElement(
    MenubarPrimitive.SubContent,
    __spreadValues({
      ref,
      className: cn(
        "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        className
      )
    }, props)
  );
});
var _a54;
MenubarSubContent.displayName = ((_a54 = MenubarPrimitive.SubContent) == null ? void 0 : _a54.displayName) || "MenubarSubContent";
var MenubarContent = React33.forwardRef(
  (_a88, ref) => {
    var _b = _a88, { className, align = "start", alignOffset = -4, sideOffset = 8 } = _b, props = __objRest(_b, ["className", "align", "alignOffset", "sideOffset"]);
    return /* @__PURE__ */ React33.createElement(MenubarPrimitive.Portal, null, /* @__PURE__ */ React33.createElement(
      MenubarPrimitive.Content,
      __spreadValues({
        ref,
        align,
        alignOffset,
        sideOffset,
        className: cn(
          "z-50 min-w-[12rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
          className
        )
      }, props)
    ));
  }
);
var _a55;
MenubarContent.displayName = ((_a55 = MenubarPrimitive.Content) == null ? void 0 : _a55.displayName) || "MenubarContent";
var MenubarItem = React33.forwardRef((_a88, ref) => {
  var _b = _a88, { className, inset } = _b, props = __objRest(_b, ["className", "inset"]);
  return /* @__PURE__ */ React33.createElement(
    MenubarPrimitive.Item,
    __spreadValues({
      ref,
      className: cn(
        "relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        inset && "pl-8",
        className
      )
    }, props)
  );
});
var _a56;
MenubarItem.displayName = ((_a56 = MenubarPrimitive.Item) == null ? void 0 : _a56.displayName) || "MenubarItem";
var MenubarCheckboxItem = React33.forwardRef((_a88, ref) => {
  var _b = _a88, { className, children, checked } = _b, props = __objRest(_b, ["className", "children", "checked"]);
  return /* @__PURE__ */ React33.createElement(
    MenubarPrimitive.CheckboxItem,
    __spreadValues({
      ref,
      className: cn(
        "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className
      ),
      checked
    }, props),
    /* @__PURE__ */ React33.createElement("span", { className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center" }, /* @__PURE__ */ React33.createElement(MenubarPrimitive.ItemIndicator, null, /* @__PURE__ */ React33.createElement(import_lucide_react11.Check, { className: "h-4 w-4" }))),
    children
  );
});
var _a57;
MenubarCheckboxItem.displayName = ((_a57 = MenubarPrimitive.CheckboxItem) == null ? void 0 : _a57.displayName) || "MenubarCheckboxItem";
var MenubarRadioItem = React33.forwardRef((_a88, ref) => {
  var _b = _a88, { className, children } = _b, props = __objRest(_b, ["className", "children"]);
  return /* @__PURE__ */ React33.createElement(
    MenubarPrimitive.RadioItem,
    __spreadValues({
      ref,
      className: cn(
        "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className
      ),
      value: ""
    }, props),
    /* @__PURE__ */ React33.createElement("span", { className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center" }, /* @__PURE__ */ React33.createElement(MenubarPrimitive.ItemIndicator, null, /* @__PURE__ */ React33.createElement(import_lucide_react11.Circle, { className: "h-2 w-2 fill-current" }))),
    children
  );
});
var _a58;
MenubarRadioItem.displayName = ((_a58 = MenubarPrimitive.RadioItem) == null ? void 0 : _a58.displayName) || "MenubarRadioItem";
var MenubarLabel = React33.forwardRef((_a88, ref) => {
  var _b = _a88, { className, inset } = _b, props = __objRest(_b, ["className", "inset"]);
  return /* @__PURE__ */ React33.createElement(
    MenubarPrimitive.Label,
    __spreadValues({
      ref,
      className: cn(
        "px-2 py-1.5 text-sm font-semibold",
        inset && "pl-8",
        className
      )
    }, props)
  );
});
var _a59;
MenubarLabel.displayName = ((_a59 = MenubarPrimitive.Label) == null ? void 0 : _a59.displayName) || "MenubarLabel";
var MenubarSeparator = React33.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React33.createElement(
    MenubarPrimitive.Separator,
    __spreadValues({
      ref,
      className: cn("-mx-1 my-1 h-px bg-muted", className)
    }, props)
  );
});
var _a60;
MenubarSeparator.displayName = ((_a60 = MenubarPrimitive.Separator) == null ? void 0 : _a60.displayName) || "MenubarSeparator";
var MenubarShortcut = (_a88) => {
  var _b = _a88, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ React33.createElement(
    "span",
    __spreadValues({
      className: cn(
        "ml-auto text-xs tracking-widest text-muted-foreground",
        className
      )
    }, props)
  );
};
MenubarShortcut.displayname = "MenubarShortcut";

// src/components/ui/slider.tsx
var React34 = __toESM(require("react"));
var SliderPrimitive = __toESM(require("@radix-ui/react-slider"));
var Slider = React34.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React34.createElement(
    SliderPrimitive.Root,
    __spreadValues({
      ref,
      className: cn(
        "relative flex w-full touch-none select-none items-center",
        className
      )
    }, props),
    /* @__PURE__ */ React34.createElement(SliderPrimitive.Track, { className: "relative h-2 w-full grow overflow-hidden rounded-full bg-secondary" }, /* @__PURE__ */ React34.createElement(SliderPrimitive.Range, { className: "absolute h-full bg-primary" })),
    /* @__PURE__ */ React34.createElement(SliderPrimitive.Thumb, { className: "block h-5 w-5 rounded-full border-2 border-primary bg-background ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50" })
  );
});
var _a61;
Slider.displayName = ((_a61 = SliderPrimitive.Root) == null ? void 0 : _a61.displayName) || "Slider";

// src/components/ui/breadcrumb.tsx
var React35 = __toESM(require("react"));
var import_react_slot4 = require("@radix-ui/react-slot");
var import_lucide_react12 = require("lucide-react");
var Breadcrumb = React35.forwardRef((_a88, ref) => {
  var props = __objRest(_a88, []);
  return /* @__PURE__ */ React35.createElement("nav", __spreadValues({ ref, "aria-label": "breadcrumb" }, props));
});
Breadcrumb.displayName = "Breadcrumb";
var BreadcrumbList = React35.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React35.createElement(
    "ol",
    __spreadValues({
      ref,
      className: cn(
        "flex flex-wrap items-center gap-1.5 break-words text-sm text-muted-foreground sm:gap-2.5",
        className
      )
    }, props)
  );
});
BreadcrumbList.displayName = "BreadcrumbList";
var BreadcrumbItem = React35.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React35.createElement(
    "li",
    __spreadValues({
      ref,
      className: cn("inline-flex items-center gap-1.5", className)
    }, props)
  );
});
BreadcrumbItem.displayName = "BreadcrumbItem";
var BreadcrumbLink = React35.forwardRef((_a88, ref) => {
  var _b = _a88, { asChild, className } = _b, props = __objRest(_b, ["asChild", "className"]);
  const Comp = asChild ? import_react_slot4.Slot : "a";
  return /* @__PURE__ */ React35.createElement(
    Comp,
    __spreadValues({
      ref,
      className: cn("transition-colors hover:text-foreground", className)
    }, props)
  );
});
BreadcrumbLink.displayName = "BreadcrumbLink";
var BreadcrumbPage = React35.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React35.createElement(
    "span",
    __spreadValues({
      ref,
      role: "link",
      "aria-disabled": "true",
      "aria-current": "page",
      className: cn("font-normal text-foreground", className)
    }, props)
  );
});
BreadcrumbPage.displayName = "BreadcrumbPage";
var BreadcrumbSeparator = (_a88) => {
  var _b = _a88, {
    children,
    className
  } = _b, props = __objRest(_b, [
    "children",
    "className"
  ]);
  return /* @__PURE__ */ React35.createElement(
    "li",
    __spreadValues({
      role: "presentation",
      "aria-hidden": "true",
      className: cn("[&>svg]:size-3.5", className)
    }, props),
    children != null ? children : /* @__PURE__ */ React35.createElement(import_lucide_react12.ChevronRight, null)
  );
};
BreadcrumbSeparator.displayName = "BreadcrumbSeparator";
var BreadcrumbEllipsis = (_a88) => {
  var _b = _a88, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ React35.createElement(
    "span",
    __spreadValues({
      role: "presentation",
      "aria-hidden": "true",
      className: cn("flex h-9 w-9 items-center justify-center", className)
    }, props),
    /* @__PURE__ */ React35.createElement(import_lucide_react12.MoreHorizontal, { className: "h-4 w-4" }),
    /* @__PURE__ */ React35.createElement("span", { className: "sr-only" }, "More")
  );
};
BreadcrumbEllipsis.displayName = "BreadcrumbEllipsis";

// src/components/ui/command.tsx
var React36 = __toESM(require("react"));
var import_cmdk = require("cmdk");
var import_lucide_react13 = require("lucide-react");
var Command = React36.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React36.createElement(
    import_cmdk.Command,
    __spreadValues({
      ref,
      className: cn(
        "flex h-full w-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground",
        className
      )
    }, props)
  );
});
var _a62;
Command.displayName = ((_a62 = import_cmdk.Command) == null ? void 0 : _a62.displayName) || "Command";
var CommandDialog = (_a88) => {
  var _b = _a88, { children } = _b, props = __objRest(_b, ["children"]);
  return /* @__PURE__ */ React36.createElement(Dialog, __spreadValues({}, props), /* @__PURE__ */ React36.createElement(DialogContent, { className: "overflow-hidden p-0 shadow-lg" }, /* @__PURE__ */ React36.createElement(Command, { className: "[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-group]]:px-2 [&_[cmdk-input-wrapper]_svg]:h-5 [&_[cmdk-input-wrapper]_svg]:w-5 [&_[cmdk-input]]:h-12 [&_[cmdk-item]]:px-2 [&_[cmdk-item]]:py-3 [&_[cmdk-item]_svg]:h-5 [&_[cmdk-item]_svg]:w-5" }, children)));
};
var CommandInput = React36.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React36.createElement("div", { className: "flex items-center border-b px-3", "cmdk-input-wrapper": "" }, /* @__PURE__ */ React36.createElement(import_lucide_react13.Search, { className: "mr-2 h-4 w-4 shrink-0 opacity-50" }), /* @__PURE__ */ React36.createElement(
    import_cmdk.Command.Input,
    __spreadValues({
      ref,
      className: cn(
        "flex h-11 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
        className
      )
    }, props)
  ));
});
var _a63;
CommandInput.displayName = ((_a63 = import_cmdk.Command.Input) == null ? void 0 : _a63.displayName) || "CommandInput";
var CommandList = React36.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React36.createElement(
    import_cmdk.Command.List,
    __spreadValues({
      ref,
      className: cn("max-h-[300px] overflow-y-auto overflow-x-hidden", className)
    }, props)
  );
});
var _a64;
CommandList.displayName = ((_a64 = import_cmdk.Command.List) == null ? void 0 : _a64.displayName) || "CommandList";
var CommandEmpty = React36.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React36.createElement(
    import_cmdk.Command.Empty,
    __spreadValues({
      ref,
      className: cn("py-6 text-center text-sm", className)
    }, props)
  );
});
var _a65;
CommandEmpty.displayName = ((_a65 = import_cmdk.Command.Empty) == null ? void 0 : _a65.displayName) || "CommandEmpty";
var CommandGroup = React36.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React36.createElement(
    import_cmdk.Command.Group,
    __spreadValues({
      ref,
      className: cn(
        "overflow-hidden p-1 text-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground",
        className
      )
    }, props)
  );
});
var _a66;
CommandGroup.displayName = ((_a66 = import_cmdk.Command.Group) == null ? void 0 : _a66.displayName) || "CommandGroup";
var CommandSeparator = React36.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React36.createElement(
    import_cmdk.Command.Separator,
    __spreadValues({
      ref,
      className: cn("-mx-1 h-px bg-border", className)
    }, props)
  );
});
var _a67;
CommandSeparator.displayName = ((_a67 = import_cmdk.Command.Separator) == null ? void 0 : _a67.displayName) || "CommandSeparator";
var CommandItem = React36.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React36.createElement(
    import_cmdk.Command.Item,
    __spreadValues({
      ref,
      className: cn(
        "relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none aria-selected:bg-accent aria-selected:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className
      )
    }, props)
  );
});
var _a68;
CommandItem.displayName = ((_a68 = import_cmdk.Command.Item) == null ? void 0 : _a68.displayName) || "CommandItem";
var CommandShortcut = (_a88) => {
  var _b = _a88, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ React36.createElement(
    "span",
    __spreadValues({
      className: cn(
        "ml-auto text-xs tracking-widest text-muted-foreground",
        className
      )
    }, props)
  );
};
CommandShortcut.displayName = "CommandShortcut";

// src/components/ui/hover-card.tsx
var React37 = __toESM(require("react"));
var HoverCardPrimitive = __toESM(require("@radix-ui/react-hover-card"));
var HoverCard = HoverCardPrimitive.Root;
var HoverCardTrigger = HoverCardPrimitive.Trigger;
var HoverCardContent = React37.forwardRef((_a88, ref) => {
  var _b = _a88, { className, align = "center", sideOffset = 4 } = _b, props = __objRest(_b, ["className", "align", "sideOffset"]);
  return /* @__PURE__ */ React37.createElement(
    HoverCardPrimitive.Content,
    __spreadValues({
      ref,
      align,
      sideOffset,
      className: cn(
        "z-50 w-64 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        className
      )
    }, props)
  );
});
var _a69;
HoverCardContent.displayName = ((_a69 = HoverCardPrimitive.Content) == null ? void 0 : _a69.displayName) || "HoverCardContent";

// src/components/ui/navigation-menu.tsx
var React38 = __toESM(require("react"));
var NavigationMenuPrimitive = __toESM(require("@radix-ui/react-navigation-menu"));
var import_class_variance_authority9 = require("class-variance-authority");
var import_lucide_react14 = require("lucide-react");
var NavigationMenu = React38.forwardRef((_a88, ref) => {
  var _b = _a88, { className, children } = _b, props = __objRest(_b, ["className", "children"]);
  return /* @__PURE__ */ React38.createElement(
    NavigationMenuPrimitive.Root,
    __spreadValues({
      ref,
      className: cn(
        "relative z-10 flex max-w-max flex-1 items-center justify-center",
        className
      )
    }, props),
    children,
    /* @__PURE__ */ React38.createElement(NavigationMenuViewport, null)
  );
});
var _a70;
NavigationMenu.displayName = ((_a70 = NavigationMenuPrimitive.Root) == null ? void 0 : _a70.displayName) || "NavigationMenu";
var NavigationMenuList = React38.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React38.createElement(
    NavigationMenuPrimitive.List,
    __spreadValues({
      ref,
      className: cn(
        "group flex flex-1 list-none items-center justify-center space-x-1",
        className
      )
    }, props)
  );
});
var _a71;
NavigationMenuList.displayName = ((_a71 = NavigationMenuPrimitive.List) == null ? void 0 : _a71.displayName) || "NavigationMenuList";
var NavigationMenuItem = NavigationMenuPrimitive.Item;
var navigationMenuTriggerStyle = (0, import_class_variance_authority9.cva)(
  "group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50"
);
var NavigationMenuTrigger = React38.forwardRef((_a88, ref) => {
  var _b = _a88, { className, children } = _b, props = __objRest(_b, ["className", "children"]);
  return /* @__PURE__ */ React38.createElement(
    NavigationMenuPrimitive.Trigger,
    __spreadValues({
      ref,
      className: cn(navigationMenuTriggerStyle(), "group", className)
    }, props),
    children,
    " ",
    /* @__PURE__ */ React38.createElement(
      import_lucide_react14.ChevronDown,
      {
        className: "relative top-[1px] ml-1 h-3 w-3 transition duration-200 group-data-[state=open]:rotate-180",
        "aria-hidden": "true"
      }
    )
  );
});
var _a72;
NavigationMenuTrigger.displayName = ((_a72 = NavigationMenuPrimitive.Trigger) == null ? void 0 : _a72.displayName) || "NavigationMenuTrigger";
var NavigationMenuContent = React38.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React38.createElement(
    NavigationMenuPrimitive.Content,
    __spreadValues({
      ref,
      className: cn(
        "left-0 top-0 w-full data-[motion^=from-]:animate-in data-[motion^=to-]:animate-out data-[motion^=from-]:fade-in data-[motion^=to-]:fade-out data-[motion=from-end]:slide-in-from-right-52 data-[motion=from-start]:slide-in-from-left-52 data-[motion=to-end]:slide-out-to-right-52 data-[motion=to-start]:slide-out-to-left-52 md:absolute md:w-auto",
        className
      )
    }, props)
  );
});
var _a73;
NavigationMenuContent.displayName = ((_a73 = NavigationMenuPrimitive.Content) == null ? void 0 : _a73.displayName) || "NavigationMenuContent";
var NavigationMenuLink = NavigationMenuPrimitive.Link;
var NavigationMenuViewport = React38.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React38.createElement("div", { className: cn("absolute left-0 top-full flex justify-center") }, /* @__PURE__ */ React38.createElement(
    NavigationMenuPrimitive.Viewport,
    __spreadValues({
      className: cn(
        "origin-top-center relative mt-1.5 h-[var(--radix-navigation-menu-viewport-height)] w-full overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-90 md:w-[var(--radix-navigation-menu-viewport-width)]",
        className
      ),
      ref
    }, props)
  ));
});
NavigationMenuViewport.displayName = NavigationMenuPrimitive.Viewport.displayName;
var NavigationMenuIndicator = React38.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React38.createElement(
    NavigationMenuPrimitive.Indicator,
    __spreadValues({
      ref,
      className: cn(
        "top-full z-[1] flex h-1.5 items-end justify-center overflow-hidden data-[state=visible]:animate-in data-[state=hidden]:animate-out data-[state=hidden]:fade-out data-[state=visible]:fade-in",
        className
      )
    }, props),
    /* @__PURE__ */ React38.createElement("div", { className: "relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm bg-border shadow-md" })
  );
});
NavigationMenuIndicator.displayName = NavigationMenuPrimitive.Indicator.displayName;

// src/components/ui/pagination.tsx
var React39 = __toESM(require("react"));
var import_lucide_react15 = require("lucide-react");
var Pagination = (_a88) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React39.createElement(
    "nav",
    __spreadValues({
      role: "navigation",
      "aria-label": "pagination",
      className: cn("mx-auto flex w-full justify-center", className)
    }, props)
  );
};
Pagination.displayName = "Pagination";
var PaginationContent = React39.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React39.createElement(
    "ul",
    __spreadValues({
      ref,
      className: cn("flex flex-row items-center gap-1", className)
    }, props)
  );
});
PaginationContent.displayName = "PaginationContent";
var PaginationItem = React39.forwardRef(
  (_a88, ref) => {
    var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
    return /* @__PURE__ */ React39.createElement("li", __spreadValues({ ref, className: cn("", className) }, props));
  }
);
PaginationItem.displayName = "PaginationItem";
var PaginationLink = (_a88) => {
  var _b = _a88, {
    className,
    isActive,
    size = "icon"
  } = _b, props = __objRest(_b, [
    "className",
    "isActive",
    "size"
  ]);
  return /* @__PURE__ */ React39.createElement(
    "a",
    __spreadValues({
      "aria-current": isActive ? "page" : void 0,
      className: cn(
        buttonVariants({
          variant: isActive ? "outline" : "ghost",
          size
        }),
        className
      )
    }, props)
  );
};
PaginationLink.displayName = "PaginationLink";
var PaginationPrevious = (_a88) => {
  var _b = _a88, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ React39.createElement(
    PaginationLink,
    __spreadValues({
      "aria-label": "Go to previous page",
      size: "default",
      className: cn("gap-1 pl-2.5", className)
    }, props),
    /* @__PURE__ */ React39.createElement(import_lucide_react15.ChevronLeft, { className: "h-4 w-4" }),
    /* @__PURE__ */ React39.createElement("span", null, "Previous")
  );
};
PaginationPrevious.displayName = "PaginationPrevious";
var PaginationNext = (_a88) => {
  var _b = _a88, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ React39.createElement(
    PaginationLink,
    __spreadValues({
      "aria-label": "Go to next page",
      size: "default",
      className: cn("gap-1 pr-2.5", className)
    }, props),
    /* @__PURE__ */ React39.createElement("span", null, "Next"),
    /* @__PURE__ */ React39.createElement(import_lucide_react15.ChevronRight, { className: "h-4 w-4" })
  );
};
PaginationNext.displayName = "PaginationNext";
var PaginationEllipsis = (_a88) => {
  var _b = _a88, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ React39.createElement(
    "span",
    __spreadValues({
      "aria-hidden": true,
      className: cn("flex h-9 w-9 items-center justify-center", className)
    }, props),
    /* @__PURE__ */ React39.createElement(import_lucide_react15.MoreHorizontal, { className: "h-4 w-4" }),
    /* @__PURE__ */ React39.createElement("span", { className: "sr-only" }, "More pages")
  );
};
PaginationEllipsis.displayName = "PaginationEllipsis";

// src/components/ui/toggle.tsx
var React40 = __toESM(require("react"));
var TogglePrimitive = __toESM(require("@radix-ui/react-toggle"));
var import_class_variance_authority10 = require("class-variance-authority");
var toggleVariants = (0, import_class_variance_authority10.cva)(
  "inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors hover:bg-muted hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=on]:bg-accent data-[state=on]:text-accent-foreground",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline: "border border-input bg-transparent hover:bg-accent hover:text-accent-foreground"
      },
      size: {
        default: "h-10 px-3",
        sm: "h-9 px-2.5",
        lg: "h-11 px-5"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
var Toggle = React40.forwardRef((_a88, ref) => {
  var _b = _a88, { className, variant, size } = _b, props = __objRest(_b, ["className", "variant", "size"]);
  return /* @__PURE__ */ React40.createElement(
    TogglePrimitive.Root,
    __spreadValues({
      ref,
      className: cn(toggleVariants({ variant, size, className }))
    }, props)
  );
});
var _a74;
Toggle.displayName = ((_a74 = TogglePrimitive.Root) == null ? void 0 : _a74.displayName) || "Toggle";

// src/components/ui/toggle-group.tsx
var React41 = __toESM(require("react"));
var ToggleGroupPrimitive = __toESM(require("@radix-ui/react-toggle-group"));
var import_class_variance_authority11 = require("class-variance-authority");
var toggleGroupVariants = (0, import_class_variance_authority11.cva)(
  "inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors hover:bg-muted hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=on]:bg-accent data-[state=on]:text-accent-foreground",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline: "border border-input bg-transparent hover:bg-accent hover:text-accent-foreground"
      },
      size: {
        default: "h-10 px-3",
        sm: "h-9 px-2.5",
        lg: "h-11 px-5"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
var ToggleGroup = React41.forwardRef((_a88, ref) => {
  var _b = _a88, { className, variant, size, children } = _b, props = __objRest(_b, ["className", "variant", "size", "children"]);
  return /* @__PURE__ */ React41.createElement(
    ToggleGroupPrimitive.Root,
    __spreadValues({
      ref,
      className: cn("flex items-center justify-center gap-1", className)
    }, props),
    children
  );
});
var _a75;
ToggleGroup.displayName = ((_a75 = ToggleGroupPrimitive.Root) == null ? void 0 : _a75.displayName) || "ToggleGroup";
var ToggleGroupItem = React41.forwardRef((_a88, ref) => {
  var _b = _a88, { className, children, variant, size } = _b, props = __objRest(_b, ["className", "children", "variant", "size"]);
  return /* @__PURE__ */ React41.createElement(
    ToggleGroupPrimitive.Item,
    __spreadValues({
      ref,
      className: cn(toggleGroupVariants({ variant, size, className }))
    }, props),
    children
  );
});
var _a76;
ToggleGroupItem.displayName = ((_a76 = ToggleGroupPrimitive.Item) == null ? void 0 : _a76.displayName) || "ToggleGroupItem";

// src/components/ui/context-menu.tsx
var React42 = __toESM(require("react"));
var ContextMenuPrimitive = __toESM(require("@radix-ui/react-context-menu"));
var import_lucide_react16 = require("lucide-react");
var ContextMenu = ContextMenuPrimitive.Root;
var ContextMenuTrigger = ContextMenuPrimitive.Trigger;
var ContextMenuGroup = ContextMenuPrimitive.Group;
var ContextMenuPortal = ContextMenuPrimitive.Portal;
var ContextMenuSub = ContextMenuPrimitive.Sub;
var ContextMenuRadioGroup = ContextMenuPrimitive.RadioGroup;
var ContextMenuSubTrigger = React42.forwardRef((_a88, ref) => {
  var _b = _a88, { className, inset, children } = _b, props = __objRest(_b, ["className", "inset", "children"]);
  return /* @__PURE__ */ React42.createElement(
    ContextMenuPrimitive.SubTrigger,
    __spreadValues({
      ref,
      className: cn(
        "flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground",
        inset && "pl-8",
        className
      )
    }, props),
    children,
    /* @__PURE__ */ React42.createElement(import_lucide_react16.ChevronRight, { className: "ml-auto h-4 w-4" })
  );
});
var _a77;
ContextMenuSubTrigger.displayName = ((_a77 = ContextMenuPrimitive.SubTrigger) == null ? void 0 : _a77.displayName) || "ContextMenuSubTrigger";
var ContextMenuSubContent = React42.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React42.createElement(
    ContextMenuPrimitive.SubContent,
    __spreadValues({
      ref,
      className: cn(
        "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        className
      )
    }, props)
  );
});
var _a78;
ContextMenuSubContent.displayName = ((_a78 = ContextMenuPrimitive.SubContent) == null ? void 0 : _a78.displayName) || "ContextMenuSubContent";
var ContextMenuContent = React42.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React42.createElement(ContextMenuPrimitive.Portal, null, /* @__PURE__ */ React42.createElement(
    ContextMenuPrimitive.Content,
    __spreadValues({
      ref,
      className: cn(
        "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md animate-in fade-in-80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        className
      )
    }, props)
  ));
});
var _a79;
ContextMenuContent.displayName = ((_a79 = ContextMenuPrimitive.Content) == null ? void 0 : _a79.displayName) || "ContextMenuContent";
var ContextMenuItem = React42.forwardRef((_a88, ref) => {
  var _b = _a88, { className, inset } = _b, props = __objRest(_b, ["className", "inset"]);
  return /* @__PURE__ */ React42.createElement(
    ContextMenuPrimitive.Item,
    __spreadValues({
      ref,
      className: cn(
        "relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        inset && "pl-8",
        className
      )
    }, props)
  );
});
var _a80;
ContextMenuItem.displayName = ((_a80 = ContextMenuPrimitive.Item) == null ? void 0 : _a80.displayName) || "ContextMenuItem";
var ContextMenuCheckboxItem = React42.forwardRef((_a88, ref) => {
  var _b = _a88, { className, children, checked } = _b, props = __objRest(_b, ["className", "children", "checked"]);
  return /* @__PURE__ */ React42.createElement(
    ContextMenuPrimitive.CheckboxItem,
    __spreadValues({
      ref,
      className: cn(
        "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className
      ),
      checked
    }, props),
    /* @__PURE__ */ React42.createElement("span", { className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center" }, /* @__PURE__ */ React42.createElement(ContextMenuPrimitive.ItemIndicator, null, /* @__PURE__ */ React42.createElement(import_lucide_react16.Check, { className: "h-4 w-4" }))),
    children
  );
});
var _a81;
ContextMenuCheckboxItem.displayName = ((_a81 = ContextMenuPrimitive.CheckboxItem) == null ? void 0 : _a81.displayName) || "ContextMenuCheckboxItem";
var ContextMenuRadioItem = React42.forwardRef((_a88, ref) => {
  var _b = _a88, { className, children } = _b, props = __objRest(_b, ["className", "children"]);
  return /* @__PURE__ */ React42.createElement(
    ContextMenuPrimitive.RadioItem,
    __spreadValues({
      ref,
      className: cn(
        "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className
      ),
      value: ""
    }, props),
    /* @__PURE__ */ React42.createElement("span", { className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center" }, /* @__PURE__ */ React42.createElement(ContextMenuPrimitive.ItemIndicator, null, /* @__PURE__ */ React42.createElement(import_lucide_react16.Circle, { className: "h-2 w-2 fill-current" }))),
    children
  );
});
var _a82;
ContextMenuRadioItem.displayName = ((_a82 = ContextMenuPrimitive.RadioItem) == null ? void 0 : _a82.displayName) || "ContextMenuRadioItem";
var ContextMenuLabel = React42.forwardRef((_a88, ref) => {
  var _b = _a88, { className, inset } = _b, props = __objRest(_b, ["className", "inset"]);
  return /* @__PURE__ */ React42.createElement(
    ContextMenuPrimitive.Label,
    __spreadValues({
      ref,
      className: cn(
        "px-2 py-1.5 text-sm font-semibold text-foreground",
        inset && "pl-8",
        className
      )
    }, props)
  );
});
var _a83;
ContextMenuLabel.displayName = ((_a83 = ContextMenuPrimitive.Label) == null ? void 0 : _a83.displayName) || "ContextMenuLabel";
var ContextMenuSeparator = React42.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React42.createElement(
    ContextMenuPrimitive.Separator,
    __spreadValues({
      ref,
      className: cn("-mx-1 my-1 h-px bg-border", className)
    }, props)
  );
});
var _a84;
ContextMenuSeparator.displayName = ((_a84 = ContextMenuPrimitive.Separator) == null ? void 0 : _a84.displayName) || "ContextMenuSeparator";
var ContextMenuShortcut = (_a88) => {
  var _b = _a88, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ React42.createElement(
    "span",
    __spreadValues({
      className: cn(
        "ml-auto text-xs tracking-widest text-muted-foreground",
        className
      )
    }, props)
  );
};
ContextMenuShortcut.displayName = "ContextMenuShortcut";

// src/components/ui/collapsible.tsx
var CollapsiblePrimitive = __toESM(require("@radix-ui/react-collapsible"));
var Collapsible = CollapsiblePrimitive.Root;
var CollapsibleTrigger2 = CollapsiblePrimitive.CollapsibleTrigger;
var CollapsibleContent2 = CollapsiblePrimitive.CollapsibleContent;

// src/components/ui/combobox.tsx
var React43 = __toESM(require("react"));
var import_lucide_react17 = require("lucide-react");
function Combobox({
  options,
  value,
  onValueChange,
  placeholder = "Select option...",
  searchPlaceholder = "Search...",
  emptyText = "No option found.",
  className,
  disabled
}) {
  var _a88;
  const [open, setOpen] = React43.useState(false);
  return /* @__PURE__ */ React43.createElement(Popover, { open, onOpenChange: setOpen }, /* @__PURE__ */ React43.createElement(PopoverTrigger, { asChild: true }, /* @__PURE__ */ React43.createElement(
    Button,
    {
      variant: "outline",
      role: "combobox",
      "aria-expanded": open,
      className: cn("w-full justify-between", className),
      disabled
    },
    value ? (_a88 = options.find((option) => option.value === value)) == null ? void 0 : _a88.label : placeholder,
    /* @__PURE__ */ React43.createElement(import_lucide_react17.ChevronsUpDown, { className: "ml-2 h-4 w-4 shrink-0 opacity-50" })
  )), /* @__PURE__ */ React43.createElement("div", { className: "w-full p-0" }, /* @__PURE__ */ React43.createElement("div", null, /* @__PURE__ */ React43.createElement("input", { placeholder: searchPlaceholder, className: "w-full p-2 border rounded" }), /* @__PURE__ */ React43.createElement("div", null, /* @__PURE__ */ React43.createElement("div", { className: "p-2 text-sm text-gray-500" }, emptyText), /* @__PURE__ */ React43.createElement("div", null, options.map((option) => /* @__PURE__ */ React43.createElement(
    "div",
    {
      key: option.value,
      onClick: () => {
        onValueChange == null ? void 0 : onValueChange(option.value === value ? "" : option.value);
        setOpen(false);
      },
      className: "cursor-pointer p-2 hover:bg-gray-100 flex items-center"
    },
    /* @__PURE__ */ React43.createElement(
      import_lucide_react17.Check,
      {
        className: cn(
          "mr-2 h-4 w-4",
          value === option.value ? "opacity-100" : "opacity-0"
        )
      }
    ),
    option.label
  )))))));
}

// src/components/ui/drawer.tsx
var React44 = __toESM(require("react"));
var import_vaul = require("vaul");
var Drawer = (_a88) => {
  var _b = _a88, {
    shouldScaleBackground = true
  } = _b, props = __objRest(_b, [
    "shouldScaleBackground"
  ]);
  return /* @__PURE__ */ React44.createElement(
    import_vaul.Drawer.Root,
    __spreadValues({
      shouldScaleBackground
    }, props)
  );
};
Drawer.displayName = "Drawer";
var DrawerTrigger = import_vaul.Drawer.Trigger;
var DrawerPortal = import_vaul.Drawer.Portal;
var DrawerClose = import_vaul.Drawer.Close;
var DrawerOverlay = React44.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React44.createElement(
    import_vaul.Drawer.Overlay,
    __spreadValues({
      ref,
      className: cn("fixed inset-0 z-50 bg-black/80", className)
    }, props)
  );
});
var _a85;
DrawerOverlay.displayName = ((_a85 = import_vaul.Drawer.Overlay) == null ? void 0 : _a85.displayName) || "DrawerOverlay";
var DrawerContent = React44.forwardRef((_a88, ref) => {
  var _b = _a88, { className, children } = _b, props = __objRest(_b, ["className", "children"]);
  return /* @__PURE__ */ React44.createElement(DrawerPortal, null, /* @__PURE__ */ React44.createElement(DrawerOverlay, null), /* @__PURE__ */ React44.createElement(
    import_vaul.Drawer.Content,
    __spreadValues({
      ref,
      className: cn(
        "fixed inset-x-0 bottom-0 z-50 mt-24 flex h-auto flex-col rounded-t-[10px] border bg-background",
        className
      )
    }, props),
    /* @__PURE__ */ React44.createElement("div", { className: "mx-auto mt-4 h-2 w-[100px] rounded-full bg-muted" }),
    children
  ));
});
DrawerContent.displayName = "DrawerContent";
var DrawerHeader = (_a88) => {
  var _b = _a88, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ React44.createElement(
    "div",
    __spreadValues({
      className: cn("grid gap-1.5 p-4 text-center sm:text-left", className)
    }, props)
  );
};
DrawerHeader.displayName = "DrawerHeader";
var DrawerFooter = (_a88) => {
  var _b = _a88, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ React44.createElement("div", __spreadValues({ className: cn("mt-auto flex flex-col gap-2 p-4", className) }, props));
};
DrawerFooter.displayName = "DrawerFooter";
var DrawerTitle = React44.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React44.createElement(
    import_vaul.Drawer.Title,
    __spreadValues({
      ref,
      className: cn(
        "text-lg font-semibold leading-none tracking-tight",
        className
      )
    }, props)
  );
});
var _a86;
DrawerTitle.displayName = ((_a86 = import_vaul.Drawer.Title) == null ? void 0 : _a86.displayName) || "DrawerTitle";
var DrawerDescription = React44.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React44.createElement(
    import_vaul.Drawer.Description,
    __spreadValues({
      ref,
      className: cn("text-sm text-muted-foreground", className)
    }, props)
  );
});
var _a87;
DrawerDescription.displayName = ((_a87 = import_vaul.Drawer.Description) == null ? void 0 : _a87.displayName) || "DrawerDescription";

// src/components/ui/resizable.tsx
var React45 = __toESM(require("react"));
var import_react_resizable_panels = require("react-resizable-panels");
var ResizablePanelGroup = (_a88) => {
  var _b = _a88, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ React45.createElement(
    import_react_resizable_panels.PanelGroup,
    __spreadValues({
      className: cn(
        "flex h-full w-full data-[panel-group-direction=vertical]:flex-col",
        className
      )
    }, props)
  );
};
var ResizablePanel = import_react_resizable_panels.Panel;
var ResizableHandle = (_a88) => {
  var _b = _a88, {
    withHandle,
    className
  } = _b, props = __objRest(_b, [
    "withHandle",
    "className"
  ]);
  return /* @__PURE__ */ React45.createElement(
    import_react_resizable_panels.PanelResizeHandle,
    __spreadValues({
      className: cn(
        "relative flex w-px items-center justify-center bg-border after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-1 data-[panel-group-direction=vertical]:h-px data-[panel-group-direction=vertical]:w-full data-[panel-group-direction=vertical]:after:left-0 data-[panel-group-direction=vertical]:after:h-1 data-[panel-group-direction=vertical]:after:w-full data-[panel-group-direction=vertical]:after:-translate-y-1/2 data-[panel-group-direction=vertical]:after:translate-x-0 [&[data-panel-group-direction=vertical]>div]:rotate-90",
        className
      )
    }, props),
    withHandle && /* @__PURE__ */ React45.createElement("div", { className: "z-10 flex h-4 w-3 items-center justify-center rounded-sm border bg-border" }, /* @__PURE__ */ React45.createElement(
      "svg",
      {
        width: "15",
        height: "15",
        viewBox: "0 0 15 15",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        className: "h-2.5 w-2.5"
      },
      /* @__PURE__ */ React45.createElement(
        "path",
        {
          d: "M5.5 4.625C6.12132 4.625 6.625 4.12132 6.625 3.5C6.625 2.87868 6.12132 2.375 5.5 2.375C4.87868 2.375 4.375 2.87868 4.375 3.5C4.375 4.12132 4.87868 4.625 5.5 4.625ZM9.5 4.625C10.1213 4.625 10.625 4.12132 10.625 3.5C10.625 2.87868 10.1213 2.375 9.5 2.375C8.87868 2.375 8.375 2.87868 8.375 3.5C8.375 4.12132 8.87868 4.625 9.5 4.625ZM5.5 8.125C6.12132 8.125 6.625 7.62132 6.625 7C6.625 6.37868 6.12132 5.875 5.5 5.875C4.87868 5.875 4.375 6.37868 4.375 7C4.375 7.62132 4.87868 8.125 5.5 8.125ZM9.5 8.125C10.1213 8.125 10.625 7.62132 10.625 7C10.625 6.37868 10.1213 5.875 9.5 5.875C8.87868 5.875 8.375 6.37868 8.375 7C8.375 7.62132 8.87868 8.125 9.5 8.125ZM5.5 11.625C6.12132 11.625 6.625 11.1213 6.625 10.5C6.625 9.87868 6.12132 9.375 5.5 9.375C4.87868 9.375 4.375 9.87868 4.375 10.5C4.375 11.1213 4.87868 11.625 5.5 11.625ZM9.5 11.625C10.1213 11.625 10.625 11.1213 10.625 10.5C10.625 9.87868 10.1213 9.375 9.5 9.375C8.87868 9.375 8.375 9.87868 8.375 10.5C8.375 11.1213 8.87868 11.625 9.5 11.625Z",
          fill: "currentColor",
          fillRule: "evenodd",
          clipRule: "evenodd"
        }
      )
    ))
  );
};

// src/components/ui/sonner.tsx
var React46 = __toESM(require("react"));
var import_next_themes = require("next-themes");
var import_sonner = require("sonner");
var Toaster2 = (_a88) => {
  var props = __objRest(_a88, []);
  const { theme = "system" } = (0, import_next_themes.useTheme)();
  return /* @__PURE__ */ React46.createElement(
    import_sonner.Toaster,
    __spreadValues({
      theme,
      className: "toaster group",
      toastOptions: {
        classNames: {
          toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
        }
      }
    }, props)
  );
};

// src/components/ui/typography.tsx
var React47 = __toESM(require("react"));
var TypographyH1 = (_a88) => {
  var _b = _a88, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ React47.createElement(
    "h1",
    __spreadValues({
      className: cn(
        "scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl",
        className
      )
    }, props)
  );
};
var TypographyH2 = (_a88) => {
  var _b = _a88, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ React47.createElement(
    "h2",
    __spreadValues({
      className: cn(
        "scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0",
        className
      )
    }, props)
  );
};
var TypographyH3 = (_a88) => {
  var _b = _a88, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ React47.createElement(
    "h3",
    __spreadValues({
      className: cn(
        "scroll-m-20 text-2xl font-semibold tracking-tight",
        className
      )
    }, props)
  );
};
var TypographyH4 = (_a88) => {
  var _b = _a88, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ React47.createElement(
    "h4",
    __spreadValues({
      className: cn(
        "scroll-m-20 text-xl font-semibold tracking-tight",
        className
      )
    }, props)
  );
};
var TypographyP = (_a88) => {
  var _b = _a88, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ React47.createElement(
    "p",
    __spreadValues({
      className: cn("leading-7 [&:not(:first-child)]:mt-6", className)
    }, props)
  );
};
var TypographyBlockquote = (_a88) => {
  var _b = _a88, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ React47.createElement(
    "blockquote",
    __spreadValues({
      className: cn("mt-6 border-l-2 pl-6 italic", className)
    }, props)
  );
};
var TypographyList = (_a88) => {
  var _b = _a88, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ React47.createElement("ul", __spreadValues({ className: cn("my-6 ml-6 list-disc [&>li]:mt-2", className) }, props));
};
var TypographyInlineCode = (_a88) => {
  var _b = _a88, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ React47.createElement(
    "code",
    __spreadValues({
      className: cn(
        "relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold",
        className
      )
    }, props)
  );
};
var TypographyLead = (_a88) => {
  var _b = _a88, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ React47.createElement(
    "p",
    __spreadValues({
      className: cn("text-xl text-muted-foreground", className)
    }, props)
  );
};
var TypographyLarge = (_a88) => {
  var _b = _a88, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ React47.createElement("div", __spreadValues({ className: cn("text-lg font-semibold", className) }, props));
};
var TypographySmall = (_a88) => {
  var _b = _a88, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ React47.createElement(
    "small",
    __spreadValues({
      className: cn("text-sm font-medium leading-none", className)
    }, props)
  );
};
var TypographyMuted = (_a88) => {
  var _b = _a88, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ React47.createElement(
    "p",
    __spreadValues({
      className: cn("text-sm text-muted-foreground", className)
    }, props)
  );
};

// src/components/ui/component-showcase.tsx
var React48 = __toESM(require("react"));
function ComponentShowcase() {
  const [sliderValue, setSliderValue] = React48.useState([50]);
  const [progressValue, setProgressValue] = React48.useState(33);
  return /* @__PURE__ */ React48.createElement("div", { className: "container mx-auto p-8 space-y-8" }, /* @__PURE__ */ React48.createElement(TypographyH1, null, "shadcn/ui Component Showcase"), /* @__PURE__ */ React48.createElement(TypographyP, { className: "text-muted-foreground" }, "A comprehensive showcase of all available shadcn/ui components with their variants and states."), /* @__PURE__ */ React48.createElement(Separator3, null), /* @__PURE__ */ React48.createElement(Card, null, /* @__PURE__ */ React48.createElement(CardHeader, null, /* @__PURE__ */ React48.createElement(CardTitle, null, "Typography"), /* @__PURE__ */ React48.createElement(CardDescription, null, "Text components with consistent styling")), /* @__PURE__ */ React48.createElement(CardContent, { className: "space-y-4" }, /* @__PURE__ */ React48.createElement(TypographyH1, null, "Heading 1"), /* @__PURE__ */ React48.createElement(TypographyH2, null, "Heading 2"), /* @__PURE__ */ React48.createElement(TypographyH3, null, "Heading 3"), /* @__PURE__ */ React48.createElement(TypographyP, null, "This is a paragraph with regular text styling."), /* @__PURE__ */ React48.createElement(TypographyMuted, null, "This is muted text for secondary information."))), /* @__PURE__ */ React48.createElement(Card, null, /* @__PURE__ */ React48.createElement(CardHeader, null, /* @__PURE__ */ React48.createElement(CardTitle, null, "Buttons"), /* @__PURE__ */ React48.createElement(CardDescription, null, "Various button styles and sizes")), /* @__PURE__ */ React48.createElement(CardContent, { className: "space-y-4" }, /* @__PURE__ */ React48.createElement("div", { className: "flex flex-wrap gap-2" }, /* @__PURE__ */ React48.createElement(Button, { variant: "default" }, "Default"), /* @__PURE__ */ React48.createElement(Button, { variant: "secondary" }, "Secondary"), /* @__PURE__ */ React48.createElement(Button, { variant: "destructive" }, "Destructive"), /* @__PURE__ */ React48.createElement(Button, { variant: "outline" }, "Outline"), /* @__PURE__ */ React48.createElement(Button, { variant: "ghost" }, "Ghost"), /* @__PURE__ */ React48.createElement(Button, { variant: "link" }, "Link"), /* @__PURE__ */ React48.createElement(Button, { variant: "success" }, "Success"), /* @__PURE__ */ React48.createElement(Button, { variant: "warning" }, "Warning"), /* @__PURE__ */ React48.createElement(Button, { variant: "info" }, "Info")), /* @__PURE__ */ React48.createElement("div", { className: "flex flex-wrap gap-2" }, /* @__PURE__ */ React48.createElement(Button, { size: "xs" }, "Extra Small"), /* @__PURE__ */ React48.createElement(Button, { size: "sm" }, "Small"), /* @__PURE__ */ React48.createElement(Button, { size: "default" }, "Default"), /* @__PURE__ */ React48.createElement(Button, { size: "lg" }, "Large"), /* @__PURE__ */ React48.createElement(Button, { size: "xl" }, "Extra Large"), /* @__PURE__ */ React48.createElement(Button, { size: "icon" }, "\u{1F680}")))), /* @__PURE__ */ React48.createElement(Card, null, /* @__PURE__ */ React48.createElement(CardHeader, null, /* @__PURE__ */ React48.createElement(CardTitle, null, "Form Elements"), /* @__PURE__ */ React48.createElement(CardDescription, null, "Input fields, selects, and form controls")), /* @__PURE__ */ React48.createElement(CardContent, { className: "space-y-4" }, /* @__PURE__ */ React48.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4" }, /* @__PURE__ */ React48.createElement("div", { className: "space-y-2" }, /* @__PURE__ */ React48.createElement(Label, { htmlFor: "email" }, "Email"), /* @__PURE__ */ React48.createElement(Input, { id: "email", type: "email", placeholder: "Enter your email" })), /* @__PURE__ */ React48.createElement("div", { className: "space-y-2" }, /* @__PURE__ */ React48.createElement(Label, { htmlFor: "password" }, "Password"), /* @__PURE__ */ React48.createElement(Input, { id: "password", type: "password", placeholder: "Enter your password" })), /* @__PURE__ */ React48.createElement("div", { className: "space-y-2" }, /* @__PURE__ */ React48.createElement(Label, { htmlFor: "message" }, "Message"), /* @__PURE__ */ React48.createElement(Textarea, { id: "message", placeholder: "Enter your message" })), /* @__PURE__ */ React48.createElement("div", { className: "space-y-2" }, /* @__PURE__ */ React48.createElement(Label, { htmlFor: "select" }, "Select Option"), /* @__PURE__ */ React48.createElement(Select, null, /* @__PURE__ */ React48.createElement(SelectTrigger, null, /* @__PURE__ */ React48.createElement(SelectValue, { placeholder: "Select an option" })), /* @__PURE__ */ React48.createElement(SelectContent, null, /* @__PURE__ */ React48.createElement(SelectItem, { value: "option1" }, "Option 1"), /* @__PURE__ */ React48.createElement(SelectItem, { value: "option2" }, "Option 2"), /* @__PURE__ */ React48.createElement(SelectItem, { value: "option3" }, "Option 3"))))), /* @__PURE__ */ React48.createElement("div", { className: "flex items-center space-x-4" }, /* @__PURE__ */ React48.createElement("div", { className: "flex items-center space-x-2" }, /* @__PURE__ */ React48.createElement(Checkbox, { id: "terms" }), /* @__PURE__ */ React48.createElement(Label, { htmlFor: "terms" }, "Accept terms and conditions")), /* @__PURE__ */ React48.createElement("div", { className: "flex items-center space-x-2" }, /* @__PURE__ */ React48.createElement(Switch, { id: "notifications" }), /* @__PURE__ */ React48.createElement(Label, { htmlFor: "notifications" }, "Enable notifications"))), /* @__PURE__ */ React48.createElement("div", { className: "space-y-2" }, /* @__PURE__ */ React48.createElement(Label, null, "Choose an option"), /* @__PURE__ */ React48.createElement("div", null, /* @__PURE__ */ React48.createElement("div", { className: "flex items-center space-x-2" }, /* @__PURE__ */ React48.createElement("input", { type: "radio", value: "option1", id: "r1", name: "radio-group", defaultChecked: true }), /* @__PURE__ */ React48.createElement(Label, { htmlFor: "r1" }, "Option 1")), /* @__PURE__ */ React48.createElement("div", { className: "flex items-center space-x-2" }, /* @__PURE__ */ React48.createElement("input", { type: "radio", value: "option2", id: "r2", name: "radio-group" }), /* @__PURE__ */ React48.createElement(Label, { htmlFor: "r2" }, "Option 2")))))), /* @__PURE__ */ React48.createElement(Card, null, /* @__PURE__ */ React48.createElement(CardHeader, null, /* @__PURE__ */ React48.createElement(CardTitle, null, "Data Display"), /* @__PURE__ */ React48.createElement(CardDescription, null, "Components for displaying data and information")), /* @__PURE__ */ React48.createElement(CardContent, { className: "space-y-4" }, /* @__PURE__ */ React48.createElement("div", { className: "flex flex-wrap gap-2" }, /* @__PURE__ */ React48.createElement(Badge, null, "Default"), /* @__PURE__ */ React48.createElement(Badge, { variant: "secondary" }, "Secondary"), /* @__PURE__ */ React48.createElement(Badge, { variant: "destructive" }, "Destructive"), /* @__PURE__ */ React48.createElement(Badge, { variant: "outline" }, "Outline")), /* @__PURE__ */ React48.createElement("div", { className: "flex items-center space-x-4" }, /* @__PURE__ */ React48.createElement(Avatar, null, /* @__PURE__ */ React48.createElement(AvatarImage, { src: "https://github.com/shadcn.png", alt: "User" }), /* @__PURE__ */ React48.createElement(AvatarFallback, null, "CN")), /* @__PURE__ */ React48.createElement("div", null, /* @__PURE__ */ React48.createElement("p", { className: "text-sm font-medium" }, "John Doe"), /* @__PURE__ */ React48.createElement("p", { className: "text-xs text-muted-foreground" }, "john@example.com"))), /* @__PURE__ */ React48.createElement(Alert, null, /* @__PURE__ */ React48.createElement(AlertTitle, null, "Heads up!"), /* @__PURE__ */ React48.createElement(AlertDescription, null, "You can add components to your app using the cli.")))), /* @__PURE__ */ React48.createElement(Card, null, /* @__PURE__ */ React48.createElement(CardHeader, null, /* @__PURE__ */ React48.createElement(CardTitle, null, "Navigation"), /* @__PURE__ */ React48.createElement(CardDescription, null, "Navigation components and breadcrumbs")), /* @__PURE__ */ React48.createElement(CardContent, { className: "space-y-4" }, /* @__PURE__ */ React48.createElement(Breadcrumb, null, /* @__PURE__ */ React48.createElement(BreadcrumbList, null, /* @__PURE__ */ React48.createElement(BreadcrumbItem, null, /* @__PURE__ */ React48.createElement(BreadcrumbLink, { href: "/" }, "Home")), /* @__PURE__ */ React48.createElement(BreadcrumbSeparator, null), /* @__PURE__ */ React48.createElement(BreadcrumbItem, null, /* @__PURE__ */ React48.createElement(BreadcrumbLink, { href: "/components" }, "Components")), /* @__PURE__ */ React48.createElement(BreadcrumbSeparator, null), /* @__PURE__ */ React48.createElement(BreadcrumbItem, null, /* @__PURE__ */ React48.createElement(BreadcrumbPage, null, "Breadcrumb")))), /* @__PURE__ */ React48.createElement(Tabs, { defaultValue: "account", className: "w-full" }, /* @__PURE__ */ React48.createElement(TabsList, null, /* @__PURE__ */ React48.createElement(TabsTrigger, { value: "account" }, "Account"), /* @__PURE__ */ React48.createElement(TabsTrigger, { value: "password" }, "Password")), /* @__PURE__ */ React48.createElement(TabsContent, { value: "account" }, /* @__PURE__ */ React48.createElement(Card, null, /* @__PURE__ */ React48.createElement(CardHeader, null, /* @__PURE__ */ React48.createElement(CardTitle, null, "Account"), /* @__PURE__ */ React48.createElement(CardDescription, null, "Make changes to your account here. Click save when you're done.")), /* @__PURE__ */ React48.createElement(CardContent, { className: "space-y-2" }, /* @__PURE__ */ React48.createElement("div", { className: "space-y-2" }, /* @__PURE__ */ React48.createElement(Label, { htmlFor: "name" }, "Name"), /* @__PURE__ */ React48.createElement(Input, { id: "name", defaultValue: "Pedro Duarte" })), /* @__PURE__ */ React48.createElement("div", { className: "space-y-2" }, /* @__PURE__ */ React48.createElement(Label, { htmlFor: "username" }, "Username"), /* @__PURE__ */ React48.createElement(Input, { id: "username", defaultValue: "@peduarte" }))))), /* @__PURE__ */ React48.createElement(TabsContent, { value: "password" }, /* @__PURE__ */ React48.createElement(Card, null, /* @__PURE__ */ React48.createElement(CardHeader, null, /* @__PURE__ */ React48.createElement(CardTitle, null, "Password"), /* @__PURE__ */ React48.createElement(CardDescription, null, "Change your password here. After saving, you'll be logged out.")), /* @__PURE__ */ React48.createElement(CardContent, { className: "space-y-2" }, /* @__PURE__ */ React48.createElement("div", { className: "space-y-2" }, /* @__PURE__ */ React48.createElement(Label, { htmlFor: "current" }, "Current password"), /* @__PURE__ */ React48.createElement(Input, { id: "current", type: "password" })), /* @__PURE__ */ React48.createElement("div", { className: "space-y-2" }, /* @__PURE__ */ React48.createElement(Label, { htmlFor: "new" }, "New password"), /* @__PURE__ */ React48.createElement(Input, { id: "new", type: "password" })))))))), /* @__PURE__ */ React48.createElement(Card, null, /* @__PURE__ */ React48.createElement(CardHeader, null, /* @__PURE__ */ React48.createElement(CardTitle, null, "Interactive Components"), /* @__PURE__ */ React48.createElement(CardDescription, null, "Components with interactive states and animations")), /* @__PURE__ */ React48.createElement(CardContent, { className: "space-y-4" }, /* @__PURE__ */ React48.createElement("div", { className: "space-y-2" }, /* @__PURE__ */ React48.createElement(Label, null, "Progress: ", progressValue, "%"), /* @__PURE__ */ React48.createElement("div", { className: "w-full bg-gray-200 rounded-full h-2" }, /* @__PURE__ */ React48.createElement(
    "div",
    {
      className: "bg-blue-500 h-2 rounded-full transition-all duration-300",
      style: { width: `${progressValue}%` }
    }
  )), /* @__PURE__ */ React48.createElement("div", { className: "flex gap-2" }, /* @__PURE__ */ React48.createElement(Button, { size: "sm", onClick: () => setProgressValue(Math.max(0, progressValue - 10)) }, "-10"), /* @__PURE__ */ React48.createElement(Button, { size: "sm", onClick: () => setProgressValue(Math.min(100, progressValue + 10)) }, "+10"))), /* @__PURE__ */ React48.createElement("div", { className: "space-y-2" }, /* @__PURE__ */ React48.createElement(Label, null, "Slider: ", sliderValue[0]), /* @__PURE__ */ React48.createElement(
    "input",
    {
      type: "range",
      min: "0",
      max: "100",
      step: "1",
      value: sliderValue[0],
      onChange: (e) => setSliderValue([parseInt(e.target.value)]),
      className: "w-full"
    }
  )), /* @__PURE__ */ React48.createElement("div", { className: "space-y-2" }, /* @__PURE__ */ React48.createElement(Label, null, "Toggle Group"), /* @__PURE__ */ React48.createElement("div", { className: "flex gap-2" }, /* @__PURE__ */ React48.createElement("button", { className: "px-3 py-1 border rounded hover:bg-gray-100" }, "Bold"), /* @__PURE__ */ React48.createElement("button", { className: "px-3 py-1 border rounded hover:bg-gray-100" }, "Italic"), /* @__PURE__ */ React48.createElement("button", { className: "px-3 py-1 border rounded hover:bg-gray-100" }, "Underline"))))), /* @__PURE__ */ React48.createElement(Card, null, /* @__PURE__ */ React48.createElement(CardHeader, null, /* @__PURE__ */ React48.createElement(CardTitle, null, "Data Table"), /* @__PURE__ */ React48.createElement(CardDescription, null, "A sample data table with user information")), /* @__PURE__ */ React48.createElement(CardContent, null, /* @__PURE__ */ React48.createElement(Table, null, /* @__PURE__ */ React48.createElement(TableHeader, null, /* @__PURE__ */ React48.createElement(TableRow, null, /* @__PURE__ */ React48.createElement(TableHead, null, "Name"), /* @__PURE__ */ React48.createElement(TableHead, null, "Status"), /* @__PURE__ */ React48.createElement(TableHead, null, "Email"), /* @__PURE__ */ React48.createElement(TableHead, null, "Actions"))), /* @__PURE__ */ React48.createElement(TableBody, null, /* @__PURE__ */ React48.createElement(TableRow, null, /* @__PURE__ */ React48.createElement(TableCell, { className: "font-medium" }, "John Doe"), /* @__PURE__ */ React48.createElement(TableCell, null, /* @__PURE__ */ React48.createElement(Badge, { variant: "secondary" }, "Active")), /* @__PURE__ */ React48.createElement(TableCell, null, "john@example.com"), /* @__PURE__ */ React48.createElement(TableCell, null, /* @__PURE__ */ React48.createElement(Button, { size: "sm", variant: "outline" }, "Edit"))), /* @__PURE__ */ React48.createElement(TableRow, null, /* @__PURE__ */ React48.createElement(TableCell, { className: "font-medium" }, "Jane Smith"), /* @__PURE__ */ React48.createElement(TableCell, null, /* @__PURE__ */ React48.createElement(Badge, { variant: "destructive" }, "Inactive")), /* @__PURE__ */ React48.createElement(TableCell, null, "jane@example.com"), /* @__PURE__ */ React48.createElement(TableCell, null, /* @__PURE__ */ React48.createElement(Button, { size: "sm", variant: "outline" }, "Edit"))))))), /* @__PURE__ */ React48.createElement(Card, null, /* @__PURE__ */ React48.createElement(CardHeader, null, /* @__PURE__ */ React48.createElement(CardTitle, null, "Accordion"), /* @__PURE__ */ React48.createElement(CardDescription, null, "Collapsible content sections")), /* @__PURE__ */ React48.createElement(CardContent, null, /* @__PURE__ */ React48.createElement(Accordion, { type: "single", collapsible: true, className: "w-full" }, /* @__PURE__ */ React48.createElement(AccordionItem, { value: "item-1" }, /* @__PURE__ */ React48.createElement(AccordionTrigger, null, "Is it accessible?"), /* @__PURE__ */ React48.createElement(AccordionContent, null, "Yes. It adheres to the WAI-ARIA design pattern.")), /* @__PURE__ */ React48.createElement(AccordionItem, { value: "item-2" }, /* @__PURE__ */ React48.createElement(AccordionTrigger, null, "Is it styled?"), /* @__PURE__ */ React48.createElement(AccordionContent, null, "Yes. It comes with default styles that matches the other components' aesthetic.")), /* @__PURE__ */ React48.createElement(AccordionItem, { value: "item-3" }, /* @__PURE__ */ React48.createElement(AccordionTrigger, null, "Is it animated?"), /* @__PURE__ */ React48.createElement(AccordionContent, null, "Yes. It's animated by default, but you can disable it if you prefer."))))), /* @__PURE__ */ React48.createElement(Card, null, /* @__PURE__ */ React48.createElement(CardHeader, null, /* @__PURE__ */ React48.createElement(CardTitle, null, "Pagination"), /* @__PURE__ */ React48.createElement(CardDescription, null, "Navigation for paginated content")), /* @__PURE__ */ React48.createElement(CardContent, null, /* @__PURE__ */ React48.createElement(Pagination, null, /* @__PURE__ */ React48.createElement(PaginationContent, null, /* @__PURE__ */ React48.createElement(PaginationItem, null, /* @__PURE__ */ React48.createElement(PaginationPrevious, { href: "#" })), /* @__PURE__ */ React48.createElement(PaginationItem, null, /* @__PURE__ */ React48.createElement(PaginationLink, { href: "#" }, "1")), /* @__PURE__ */ React48.createElement(PaginationItem, null, /* @__PURE__ */ React48.createElement(PaginationLink, { href: "#", isActive: true }, "2")), /* @__PURE__ */ React48.createElement(PaginationItem, null, /* @__PURE__ */ React48.createElement(PaginationLink, { href: "#" }, "3")), /* @__PURE__ */ React48.createElement(PaginationItem, null, /* @__PURE__ */ React48.createElement(PaginationEllipsis, null)), /* @__PURE__ */ React48.createElement(PaginationItem, null, /* @__PURE__ */ React48.createElement(PaginationNext, { href: "#" })))))), /* @__PURE__ */ React48.createElement(Card, null, /* @__PURE__ */ React48.createElement(CardHeader, null, /* @__PURE__ */ React48.createElement(CardTitle, null, "Loading States"), /* @__PURE__ */ React48.createElement(CardDescription, null, "Skeleton loaders and loading indicators")), /* @__PURE__ */ React48.createElement(CardContent, { className: "space-y-4" }, /* @__PURE__ */ React48.createElement("div", { className: "space-y-2" }, /* @__PURE__ */ React48.createElement(Skeleton, { className: "h-4 w-[250px]" }), /* @__PURE__ */ React48.createElement(Skeleton, { className: "h-4 w-[200px]" }), /* @__PURE__ */ React48.createElement(Skeleton, { className: "h-4 w-[150px]" })), /* @__PURE__ */ React48.createElement("div", { className: "flex items-center space-x-4" }, /* @__PURE__ */ React48.createElement(Skeleton, { className: "h-12 w-12 rounded-full" }), /* @__PURE__ */ React48.createElement("div", { className: "space-y-2" }, /* @__PURE__ */ React48.createElement(Skeleton, { className: "h-4 w-[200px]" }), /* @__PURE__ */ React48.createElement(Skeleton, { className: "h-4 w-[160px]" }))))));
}

// src/components/enhanced-button.tsx
var React49 = __toESM(require("react"));
var import_react_slot5 = require("@radix-ui/react-slot");
var import_class_variance_authority12 = require("class-variance-authority");
var buttonVariants2 = (0, import_class_variance_authority12.cva)(
  "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
  {
    variants: {
      variant: {
        default: "bg-primary-500 text-white shadow-md hover:bg-primary-600 hover:shadow-lg hover:-translate-y-0.5",
        destructive: "bg-error-500 text-white shadow-md hover:bg-error-600 hover:shadow-lg hover:-translate-y-0.5",
        outline: "border border-neutral-300 bg-white hover:bg-neutral-50 hover:border-neutral-400 shadow-sm hover:shadow-md",
        secondary: "bg-neutral-100 text-neutral-900 hover:bg-neutral-200 shadow-sm hover:shadow-md",
        ghost: "hover:bg-neutral-100 hover:text-neutral-900",
        link: "text-primary-500 underline-offset-4 hover:underline hover:text-primary-600",
        premium: "bg-gradient-to-r from-primary-600 to-primary-800 text-white shadow-lg hover:shadow-xl hover:-translate-y-1 relative overflow-hidden",
        glass: "bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 shadow-lg",
        success: "bg-success-500 text-white shadow-md hover:bg-success-600 hover:shadow-lg hover:-translate-y-0.5",
        warning: "bg-warning-500 text-white shadow-md hover:bg-warning-600 hover:shadow-lg hover:-translate-y-0.5",
        info: "bg-info-500 text-white shadow-md hover:bg-info-600 hover:shadow-lg hover:-translate-y-0.5"
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-12 rounded-lg px-8 text-base",
        xl: "h-14 rounded-xl px-10 text-lg",
        icon: "h-10 w-10",
        "icon-sm": "h-8 w-8",
        "icon-lg": "h-12 w-12"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
var EnhancedButton = React49.forwardRef(
  (_a88, ref) => {
    var _b = _a88, { className, variant, size, asChild = false, loading = false, leftIcon, rightIcon, children, disabled } = _b, props = __objRest(_b, ["className", "variant", "size", "asChild", "loading", "leftIcon", "rightIcon", "children", "disabled"]);
    const Comp = asChild ? import_react_slot5.Slot : "button";
    return /* @__PURE__ */ React49.createElement(
      Comp,
      __spreadValues({
        className: cn(buttonVariants2({ variant, size, className })),
        ref,
        disabled: disabled || loading
      }, props),
      loading && /* @__PURE__ */ React49.createElement("div", { className: "mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" }),
      leftIcon && !loading && /* @__PURE__ */ React49.createElement("span", { className: "mr-2" }, leftIcon),
      children,
      rightIcon && /* @__PURE__ */ React49.createElement("span", { className: "ml-2" }, rightIcon),
      variant === "premium" && /* @__PURE__ */ React49.createElement("div", { className: "absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform translate-x-[-100%] hover:translate-x-[100%] transition-transform duration-700" })
    );
  }
);
EnhancedButton.displayName = "EnhancedButton";

// src/components/enhanced-card.tsx
var React50 = __toESM(require("react"));
var import_class_variance_authority13 = require("class-variance-authority");
var cardVariants = (0, import_class_variance_authority13.cva)(
  "rounded-xl border bg-card text-card-foreground transition-all duration-200",
  {
    variants: {
      variant: {
        default: "border-neutral-200 shadow-sm hover:shadow-md",
        elevated: "border-neutral-200 shadow-lg hover:shadow-xl hover:-translate-y-1",
        glass: "bg-white/80 backdrop-blur-md border-white/30 shadow-lg",
        outline: "border-2 border-neutral-300 hover:border-primary-300 shadow-none",
        gradient: "bg-gradient-to-br from-primary-50 to-primary-100 border-primary-200 shadow-md",
        premium: "bg-gradient-to-br from-neutral-900 to-neutral-800 text-white border-neutral-700 shadow-xl",
        interactive: "border-neutral-200 shadow-sm hover:shadow-lg hover:-translate-y-1 cursor-pointer transition-all duration-300"
      },
      padding: {
        none: "p-0",
        sm: "p-4",
        default: "p-6",
        lg: "p-8"
      }
    },
    defaultVariants: {
      variant: "default",
      padding: "default"
    }
  }
);
var Card2 = React50.forwardRef((_a88, ref) => {
  var _b = _a88, { className, variant, padding } = _b, props = __objRest(_b, ["className", "variant", "padding"]);
  return /* @__PURE__ */ React50.createElement(
    "div",
    __spreadValues({
      ref,
      className: cn(cardVariants({ variant, padding }), className)
    }, props)
  );
});
Card2.displayName = "Card";
var CardHeader2 = React50.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React50.createElement(
    "div",
    __spreadValues({
      ref,
      className: cn("flex flex-col space-y-1.5 p-6", className)
    }, props)
  );
});
CardHeader2.displayName = "CardHeader";
var CardTitle2 = React50.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React50.createElement(
    "h3",
    __spreadValues({
      ref,
      className: cn("font-display text-2xl font-semibold leading-none tracking-tight", className)
    }, props)
  );
});
CardTitle2.displayName = "CardTitle";
var CardDescription2 = React50.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React50.createElement(
    "p",
    __spreadValues({
      ref,
      className: cn("text-sm text-muted-foreground leading-relaxed", className)
    }, props)
  );
});
CardDescription2.displayName = "CardDescription";
var CardContent2 = React50.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React50.createElement("div", __spreadValues({ ref, className: cn("p-6 pt-0", className) }, props));
});
CardContent2.displayName = "CardContent";
var CardFooter2 = React50.forwardRef((_a88, ref) => {
  var _b = _a88, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React50.createElement(
    "div",
    __spreadValues({
      ref,
      className: cn("flex items-center p-6 pt-0", className)
    }, props)
  );
});
CardFooter2.displayName = "CardFooter";
var EnhancedCard = Card2;
var EnhancedCardHeader = CardHeader2;
var EnhancedCardTitle = CardTitle2;
var EnhancedCardDescription = CardDescription2;
var EnhancedCardContent = CardContent2;
var EnhancedCardFooter = CardFooter2;

// src/components/modern-layout.tsx
var React51 = __toESM(require("react"));
var ModernLayout = React51.forwardRef(
  (_a88, ref) => {
    var _b = _a88, {
      children,
      className,
      sidebar,
      header,
      footer,
      mobileNavigation,
      variant = "default",
      showMobileNav = true
    } = _b, props = __objRest(_b, [
      "children",
      "className",
      "sidebar",
      "header",
      "footer",
      "mobileNavigation",
      "variant",
      "showMobileNav"
    ]);
    const layoutVariants = {
      default: "min-h-screen bg-neutral-50 font-sans",
      dashboard: "min-h-screen bg-neutral-50 font-sans",
      auth: "min-h-screen bg-gradient-to-br from-primary-50 via-blue-50 to-indigo-100 font-sans",
      landing: "min-h-screen bg-gradient-to-br from-neutral-900 via-primary-900 to-indigo-900 font-sans",
      "mobile-first": "min-h-screen bg-neutral-50 pb-16 md:pb-0 font-sans"
    };
    if (variant === "auth") {
      return /* @__PURE__ */ React51.createElement(
        "div",
        __spreadValues({
          ref,
          className: cn(layoutVariants[variant], className)
        }, props),
        /* @__PURE__ */ React51.createElement("div", { className: "absolute inset-0 opacity-30" }, /* @__PURE__ */ React51.createElement("div", { className: "w-full h-full", style: {
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat"
        } })),
        /* @__PURE__ */ React51.createElement("div", { className: "relative z-10 flex min-h-screen items-center justify-center px-4 py-12" }, children)
      );
    }
    if (variant === "mobile-first") {
      return /* @__PURE__ */ React51.createElement(
        "div",
        __spreadValues({
          ref,
          className: cn(layoutVariants[variant], className)
        }, props),
        header,
        /* @__PURE__ */ React51.createElement("main", { className: "container-fluid py-6" }, children),
        footer,
        showMobileNav && mobileNavigation
      );
    }
    return /* @__PURE__ */ React51.createElement(
      "div",
      __spreadValues({
        ref,
        className: cn(layoutVariants[variant], className)
      }, props),
      header && /* @__PURE__ */ React51.createElement("header", { className: "sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-neutral-200/50 shadow-sm" }, header),
      /* @__PURE__ */ React51.createElement("div", { className: "flex flex-1" }, sidebar && /* @__PURE__ */ React51.createElement("aside", { className: "hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 lg:pt-16 bg-white/80 backdrop-blur-sm border-r border-neutral-200/50" }, /* @__PURE__ */ React51.createElement("div", { className: "flex-1 flex flex-col min-h-0 pt-5 pb-4 overflow-y-auto" }, sidebar)), /* @__PURE__ */ React51.createElement("main", { className: cn(
        "flex-1 min-w-0",
        sidebar && "lg:pl-64",
        header && "pt-16"
      ) }, /* @__PURE__ */ React51.createElement("div", { className: "container-fluid py-8" }, children))),
      footer && /* @__PURE__ */ React51.createElement("footer", { className: "bg-white/95 backdrop-blur-md border-t border-neutral-200/50" }, footer),
      showMobileNav && mobileNavigation
    );
  }
);
ModernLayout.displayName = "ModernLayout";

// src/components/modern-navigation.tsx
var React52 = __toESM(require("react"));
var import_lucide_react18 = require("lucide-react");
var ModernNavigation = React52.forwardRef(
  (_a88, ref) => {
    var _b = _a88, { title, subtitle, items, user, onSignOut, className, variant = "default" } = _b, props = __objRest(_b, ["title", "subtitle", "items", "user", "onSignOut", "className", "variant"]);
    const [mobileMenuOpen, setMobileMenuOpen] = React52.useState(false);
    const variantClasses = {
      default: "bg-white/95 backdrop-blur-md border-b border-gray-200/50 shadow-sm",
      glass: "bg-white/10 backdrop-blur-xl border-b border-white/20",
      minimal: "bg-white border-b border-gray-100"
    };
    return /* @__PURE__ */ React52.createElement(
      "nav",
      __spreadValues({
        ref,
        className: cn(variantClasses[variant], "sticky top-0 z-50", className)
      }, props),
      /* @__PURE__ */ React52.createElement("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" }, /* @__PURE__ */ React52.createElement("div", { className: "flex items-center justify-between h-16" }, /* @__PURE__ */ React52.createElement("div", { className: "flex items-center" }, /* @__PURE__ */ React52.createElement("div", { className: "flex-shrink-0 flex items-center" }, /* @__PURE__ */ React52.createElement("div", { className: "h-10 w-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center" }, /* @__PURE__ */ React52.createElement("span", { className: "text-white font-bold text-lg" }, "A")), /* @__PURE__ */ React52.createElement("div", { className: "ml-3" }, /* @__PURE__ */ React52.createElement("h1", { className: "text-xl font-bold text-gray-900" }, title), subtitle && /* @__PURE__ */ React52.createElement("p", { className: "text-sm text-gray-500" }, subtitle)))), /* @__PURE__ */ React52.createElement("div", { className: "hidden md:block" }, /* @__PURE__ */ React52.createElement("div", { className: "flex items-center space-x-2" }, items.map((item) => /* @__PURE__ */ React52.createElement(
        "a",
        {
          key: item.href,
          href: item.href,
          className: cn(
            "px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2",
            item.active ? "bg-blue-100 text-blue-700 shadow-sm" : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
          )
        },
        item.icon,
        item.label,
        item.badge && /* @__PURE__ */ React52.createElement("span", { className: "inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-red-500 rounded-full" }, item.badge)
      )))), /* @__PURE__ */ React52.createElement("div", { className: "flex items-center gap-4" }, /* @__PURE__ */ React52.createElement("div", { className: "hidden sm:block" }, /* @__PURE__ */ React52.createElement("div", { className: "relative" }, /* @__PURE__ */ React52.createElement("div", { className: "absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none" }, /* @__PURE__ */ React52.createElement(import_lucide_react18.Search, { className: "h-4 w-4 text-gray-400" })), /* @__PURE__ */ React52.createElement(
        "input",
        {
          type: "text",
          placeholder: "Search...",
          className: "block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
        }
      ))), /* @__PURE__ */ React52.createElement("button", { className: "p-2 rounded-lg text-gray-400 hover:text-gray-500 hover:bg-gray-100 transition-colors" }, /* @__PURE__ */ React52.createElement(import_lucide_react18.Bell, { className: "h-5 w-5" })), user && /* @__PURE__ */ React52.createElement(DropdownMenu, null, /* @__PURE__ */ React52.createElement(DropdownMenuTrigger, { asChild: true }, /* @__PURE__ */ React52.createElement("button", { className: "flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100 transition-colors" }, /* @__PURE__ */ React52.createElement(Avatar, { className: "h-8 w-8" }, /* @__PURE__ */ React52.createElement(AvatarImage, { src: user.image, alt: user.name }), /* @__PURE__ */ React52.createElement(AvatarFallback, { className: "bg-blue-600 text-white text-sm font-medium" }, user.initials)), /* @__PURE__ */ React52.createElement("div", { className: "hidden sm:block text-left" }, /* @__PURE__ */ React52.createElement("p", { className: "text-sm font-medium text-gray-900" }, user.name), /* @__PURE__ */ React52.createElement("p", { className: "text-xs text-gray-500" }, user.email)))), /* @__PURE__ */ React52.createElement(DropdownMenuContent, { align: "end", className: "w-56" }, /* @__PURE__ */ React52.createElement(DropdownMenuLabel, null, /* @__PURE__ */ React52.createElement("div", { className: "flex flex-col space-y-1" }, /* @__PURE__ */ React52.createElement("p", { className: "text-sm font-medium leading-none" }, user.name), /* @__PURE__ */ React52.createElement("p", { className: "text-xs leading-none text-muted-foreground" }, user.email))), /* @__PURE__ */ React52.createElement(DropdownMenuSeparator, null), /* @__PURE__ */ React52.createElement(DropdownMenuItem, null, /* @__PURE__ */ React52.createElement(import_lucide_react18.User, { className: "mr-2 h-4 w-4" }), /* @__PURE__ */ React52.createElement("span", null, "Profile")), /* @__PURE__ */ React52.createElement(DropdownMenuItem, null, /* @__PURE__ */ React52.createElement(import_lucide_react18.Settings, { className: "mr-2 h-4 w-4" }), /* @__PURE__ */ React52.createElement("span", null, "Settings")), /* @__PURE__ */ React52.createElement(DropdownMenuSeparator, null), onSignOut && /* @__PURE__ */ React52.createElement(DropdownMenuItem, { onClick: onSignOut }, /* @__PURE__ */ React52.createElement(import_lucide_react18.LogOut, { className: "mr-2 h-4 w-4" }), /* @__PURE__ */ React52.createElement("span", null, "Sign out")))), /* @__PURE__ */ React52.createElement(
        "button",
        {
          onClick: () => setMobileMenuOpen(!mobileMenuOpen),
          className: "md:hidden p-2 rounded-lg text-gray-400 hover:text-gray-500 hover:bg-gray-100 transition-colors"
        },
        mobileMenuOpen ? /* @__PURE__ */ React52.createElement(import_lucide_react18.Menu, { className: "h-5 w-5" }) : /* @__PURE__ */ React52.createElement(import_lucide_react18.Menu, { className: "h-5 w-5" })
      ))), mobileMenuOpen && /* @__PURE__ */ React52.createElement("div", { className: "md:hidden" }, /* @__PURE__ */ React52.createElement("div", { className: "px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white/80 backdrop-blur-md border-t border-gray-200/50" }, items.map((item) => /* @__PURE__ */ React52.createElement(
        "a",
        {
          key: item.href,
          href: item.href,
          className: cn(
            "block px-3 py-2 rounded-lg text-base font-medium transition-colors flex items-center gap-2",
            item.active ? "bg-blue-100 text-blue-700" : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
          ),
          onClick: () => setMobileMenuOpen(false)
        },
        item.icon,
        item.label,
        item.badge && /* @__PURE__ */ React52.createElement("span", { className: "ml-auto inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-red-500 rounded-full" }, item.badge)
      )))))
    );
  }
);
ModernNavigation.displayName = "ModernNavigation";

// src/components/modern-auth.tsx
var React53 = __toESM(require("react"));
var import_lucide_react19 = require("lucide-react");
var ModernAuthForm = React53.forwardRef(
  (_a88, ref) => {
    var _b = _a88, { title, subtitle, onSubmit, loading = false, error, className, portalType } = _b, props = __objRest(_b, ["title", "subtitle", "onSubmit", "loading", "error", "className", "portalType"]);
    const [email, setEmail] = React53.useState("");
    const [password, setPassword] = React53.useState("");
    const [showPassword, setShowPassword] = React53.useState(false);
    const portalConfig = {
      admin: {
        gradient: "from-blue-600 to-indigo-700",
        icon: import_lucide_react19.Shield,
        accentColor: "blue"
      },
      owner: {
        gradient: "from-green-600 to-emerald-700",
        icon: import_lucide_react19.Shield,
        accentColor: "green"
      },
      tenant: {
        gradient: "from-purple-600 to-violet-700",
        icon: import_lucide_react19.Shield,
        accentColor: "purple"
      }
    };
    const config = portalConfig[portalType];
    const handleSubmit = async (e) => {
      e.preventDefault();
      await onSubmit(email, password);
    };
    return /* @__PURE__ */ React53.createElement(
      "div",
      __spreadValues({
        ref,
        className: cn("w-full max-w-md space-y-8", className)
      }, props),
      /* @__PURE__ */ React53.createElement("div", { className: "text-center" }, /* @__PURE__ */ React53.createElement("div", { className: cn(
        "mx-auto h-16 w-16 rounded-2xl bg-gradient-to-br flex items-center justify-center mb-6 shadow-lg",
        config.gradient
      ) }, /* @__PURE__ */ React53.createElement(config.icon, { className: "h-8 w-8 text-white" })), /* @__PURE__ */ React53.createElement("h2", { className: "text-3xl font-bold tracking-tight text-gray-900" }, title), subtitle && /* @__PURE__ */ React53.createElement("p", { className: "mt-2 text-sm text-gray-600" }, subtitle)),
      /* @__PURE__ */ React53.createElement(EnhancedCard, { variant: "elevated", className: "relative overflow-hidden" }, /* @__PURE__ */ React53.createElement("div", { className: cn(
        "absolute top-0 left-0 w-full h-1 bg-gradient-to-r",
        config.gradient
      ) }), /* @__PURE__ */ React53.createElement("form", { onSubmit: handleSubmit }, /* @__PURE__ */ React53.createElement(EnhancedCardHeader, { className: "text-center" }, /* @__PURE__ */ React53.createElement(EnhancedCardTitle, { className: "text-xl" }, "Sign in to continue"), /* @__PURE__ */ React53.createElement(EnhancedCardDescription, null, "Enter your credentials to access the ", portalType, " portal")), /* @__PURE__ */ React53.createElement(EnhancedCardContent, { className: "space-y-6" }, error && /* @__PURE__ */ React53.createElement("div", { className: "p-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2" }, /* @__PURE__ */ React53.createElement("div", { className: "w-4 h-4 bg-red-500 rounded-full flex-shrink-0" }), error), /* @__PURE__ */ React53.createElement("div", { className: "space-y-4" }, /* @__PURE__ */ React53.createElement("div", { className: "space-y-2" }, /* @__PURE__ */ React53.createElement(Label, { htmlFor: "email", className: "text-sm font-medium text-gray-700" }, "Email Address"), /* @__PURE__ */ React53.createElement("div", { className: "relative" }, /* @__PURE__ */ React53.createElement(import_lucide_react19.Mail, { className: "absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" }), /* @__PURE__ */ React53.createElement(
        Input,
        {
          id: "email",
          type: "email",
          placeholder: "Enter your email",
          value: email,
          onChange: (e) => setEmail(e.target.value),
          className: "pl-10 h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500",
          required: true
        }
      ))), /* @__PURE__ */ React53.createElement("div", { className: "space-y-2" }, /* @__PURE__ */ React53.createElement(Label, { htmlFor: "password", className: "text-sm font-medium text-gray-700" }, "Password"), /* @__PURE__ */ React53.createElement("div", { className: "relative" }, /* @__PURE__ */ React53.createElement(import_lucide_react19.Lock, { className: "absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" }), /* @__PURE__ */ React53.createElement(
        Input,
        {
          id: "password",
          type: showPassword ? "text" : "password",
          placeholder: "Enter your password",
          value: password,
          onChange: (e) => setPassword(e.target.value),
          className: "pl-10 pr-10 h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500",
          required: true
        }
      ), /* @__PURE__ */ React53.createElement(
        "button",
        {
          type: "button",
          onClick: () => setShowPassword(!showPassword),
          className: "absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
        },
        showPassword ? /* @__PURE__ */ React53.createElement(import_lucide_react19.EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ React53.createElement(import_lucide_react19.Eye, { className: "h-4 w-4" })
      )))), /* @__PURE__ */ React53.createElement(
        EnhancedButton,
        {
          type: "submit",
          className: "w-full h-12",
          variant: portalType === "tenant" ? "premium" : "default",
          loading,
          disabled: loading || !email || !password
        },
        loading ? "Signing in..." : "Sign in"
      ), /* @__PURE__ */ React53.createElement("div", { className: "text-center" }, /* @__PURE__ */ React53.createElement("p", { className: "text-xs text-gray-500" }, "Having trouble signing in?", " ", /* @__PURE__ */ React53.createElement("a", { href: "/auth/help", className: "text-blue-600 hover:text-blue-800 font-medium" }, "Get help")))))),
      /* @__PURE__ */ React53.createElement("div", { className: "text-center" }, /* @__PURE__ */ React53.createElement("p", { className: "text-xs text-gray-400 flex items-center justify-center gap-1" }, /* @__PURE__ */ React53.createElement(import_lucide_react19.Shield, { className: "h-3 w-3" }), "Your connection is secure and encrypted"))
    );
  }
);
ModernAuthForm.displayName = "ModernAuthForm";

// src/components/animated-stats.tsx
var React54 = __toESM(require("react"));
var import_lucide_react20 = require("lucide-react");
var AnimatedStat = React54.forwardRef(
  (_a88, ref) => {
    var _b = _a88, {
      label,
      value,
      previousValue,
      trend,
      trendValue,
      prefix = "",
      suffix = "",
      className,
      size = "md",
      variant = "default"
    } = _b, props = __objRest(_b, [
      "label",
      "value",
      "previousValue",
      "trend",
      "trendValue",
      "prefix",
      "suffix",
      "className",
      "size",
      "variant"
    ]);
    const [displayValue, setDisplayValue] = React54.useState(0);
    const [isAnimating, setIsAnimating] = React54.useState(false);
    React54.useEffect(() => {
      const numericValue = typeof value === "string" ? parseFloat(value.replace(/[^0-9.-]+/g, "")) : value;
      if (isNaN(numericValue)) return;
      setIsAnimating(true);
      const duration = 1e3;
      const startTime = Date.now();
      const startValue = displayValue;
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOutCubic = 1 - Math.pow(1 - progress, 3);
        const currentValue = startValue + (numericValue - startValue) * easeOutCubic;
        setDisplayValue(currentValue);
        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setIsAnimating(false);
        }
      };
      animate();
    }, [value]);
    const sizeClasses = {
      sm: "text-lg",
      md: "text-2xl",
      lg: "text-4xl"
    };
    const variantClasses = {
      default: "text-gray-900",
      success: "text-green-600",
      warning: "text-yellow-600",
      danger: "text-red-600"
    };
    const trendIcon = {
      up: /* @__PURE__ */ React54.createElement(import_lucide_react20.TrendingUp, { className: "h-4 w-4 text-green-500" }),
      down: /* @__PURE__ */ React54.createElement(import_lucide_react20.TrendingDown, { className: "h-4 w-4 text-red-500" }),
      neutral: /* @__PURE__ */ React54.createElement(import_lucide_react20.Minus, { className: "h-4 w-4 text-gray-500" })
    };
    return /* @__PURE__ */ React54.createElement(
      "div",
      __spreadValues({
        ref,
        className: cn("space-y-2", className)
      }, props),
      /* @__PURE__ */ React54.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ React54.createElement("p", { className: "text-sm font-medium text-gray-600" }, label), trend && trendValue && /* @__PURE__ */ React54.createElement("div", { className: "flex items-center gap-1" }, trendIcon[trend], /* @__PURE__ */ React54.createElement("span", { className: cn(
        "text-xs font-medium",
        trend === "up" && "text-green-600",
        trend === "down" && "text-red-600",
        trend === "neutral" && "text-gray-600"
      ) }, trendValue))),
      /* @__PURE__ */ React54.createElement("div", { className: cn(
        "font-bold transition-all duration-300",
        sizeClasses[size],
        variantClasses[variant],
        isAnimating && "transform scale-105"
      ) }, prefix, typeof value === "number" ? displayValue.toLocaleString() : value, suffix)
    );
  }
);
AnimatedStat.displayName = "AnimatedStat";
var StatsGrid = React54.forwardRef(
  (_a88, ref) => {
    var _b = _a88, { children, className, cols = 3 } = _b, props = __objRest(_b, ["children", "className", "cols"]);
    const gridCols = {
      2: "grid-cols-2",
      3: "grid-cols-1 sm:grid-cols-3",
      4: "grid-cols-2 lg:grid-cols-4"
    };
    return /* @__PURE__ */ React54.createElement(
      "div",
      __spreadValues({
        ref,
        className: cn(
          "grid gap-4",
          gridCols[cols],
          className
        )
      }, props),
      children
    );
  }
);
StatsGrid.displayName = "StatsGrid";

// src/components/advanced-data-table.tsx
var import_react2 = __toESM(require("react"));
var import_lucide_react21 = require("lucide-react");
function AdvancedDataTable({
  data,
  columns,
  pageSize = 10,
  searchable = true,
  selectable = true,
  bulkActions = [],
  onRowClick,
  loading = false,
  emptyMessage = "No data available",
  className = ""
}) {
  const [currentPage, setCurrentPage] = (0, import_react2.useState)(1);
  const [searchTerm, setSearchTerm] = (0, import_react2.useState)("");
  const [sortConfig, setSortConfig] = (0, import_react2.useState)(null);
  const [selectedRows, setSelectedRows] = (0, import_react2.useState)(/* @__PURE__ */ new Set());
  const [filters, setFilters] = (0, import_react2.useState)({});
  const filteredData = (0, import_react2.useMemo)(() => {
    let filtered = data;
    if (searchTerm) {
      filtered = filtered.filter(
        (row) => Object.values(row).some(
          (value) => String(value).toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }
    Object.entries(filters).forEach(([key, value]) => {
      if (value && value !== "") {
        filtered = filtered.filter((row) => {
          const rowValue = row[key];
          if (typeof value === "string") {
            return String(rowValue).toLowerCase().includes(value.toLowerCase());
          }
          return rowValue === value;
        });
      }
    });
    return filtered;
  }, [data, searchTerm, filters]);
  const sortedData = (0, import_react2.useMemo)(() => {
    if (!sortConfig) return filteredData;
    return [...filteredData].sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];
      if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });
  }, [filteredData, sortConfig]);
  const paginatedData = (0, import_react2.useMemo)(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return sortedData.slice(startIndex, startIndex + pageSize);
  }, [sortedData, currentPage, pageSize]);
  const handleSort = (0, import_react2.useCallback)((key) => {
    setSortConfig((current) => {
      if ((current == null ? void 0 : current.key) === key) {
        if (current.direction === "asc") {
          return { key, direction: "desc" };
        }
        return null;
      }
      return { key, direction: "asc" };
    });
  }, []);
  const handleSelectRow = (0, import_react2.useCallback)((rowId) => {
    setSelectedRows((current) => {
      const newSet = new Set(current);
      if (newSet.has(rowId)) {
        newSet.delete(rowId);
      } else {
        newSet.add(rowId);
      }
      return newSet;
    });
  }, []);
  const handleSelectAll = (0, import_react2.useCallback)(() => {
    if (selectedRows.size === paginatedData.length) {
      setSelectedRows(/* @__PURE__ */ new Set());
    } else {
      setSelectedRows(new Set(paginatedData.map((row) => String(row.id || row.key || row.name))));
    }
  }, [selectedRows.size, paginatedData]);
  const handleBulkAction = (0, import_react2.useCallback)((action) => {
    const selectedData = data.filter(
      (row) => selectedRows.has(String(row.id || row.key || row.name))
    );
    action(selectedData);
    setSelectedRows(/* @__PURE__ */ new Set());
  }, [data, selectedRows]);
  const totalPages = Math.ceil(filteredData.length / pageSize);
  const getRowId = (row) => String(row.id || row.key || row.name || Math.random());
  return /* @__PURE__ */ import_react2.default.createElement("div", { className: `space-y-4 ${className}` }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "flex flex-col sm:flex-row gap-4 items-start sm:items-center" }, searchable && /* @__PURE__ */ import_react2.default.createElement("div", { className: "relative" }, /* @__PURE__ */ import_react2.default.createElement(import_lucide_react21.Search, { className: "absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" }), /* @__PURE__ */ import_react2.default.createElement(
    Input,
    {
      placeholder: "Search...",
      value: searchTerm,
      onChange: (e) => setSearchTerm(e.target.value),
      className: "pl-10 w-64"
    }
  )), selectable && selectedRows.size > 0 && /* @__PURE__ */ import_react2.default.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "text-sm text-gray-600" }, selectedRows.size, " selected"), bulkActions.map((action, index) => /* @__PURE__ */ import_react2.default.createElement(
    Button,
    {
      key: index,
      variant: action.variant || "outline",
      size: "sm",
      onClick: () => handleBulkAction(action.action)
    },
    action.label
  )))), /* @__PURE__ */ import_react2.default.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react2.default.createElement(Button, { variant: "outline", size: "sm" }, /* @__PURE__ */ import_react2.default.createElement(import_lucide_react21.Filter, { className: "h-4 w-4 mr-2" }), "Filters"), /* @__PURE__ */ import_react2.default.createElement(Button, { variant: "outline", size: "sm" }, /* @__PURE__ */ import_react2.default.createElement(import_lucide_react21.Download, { className: "h-4 w-4 mr-2" }), "Export"))), /* @__PURE__ */ import_react2.default.createElement("div", { className: "border border-gray-200 rounded-lg overflow-hidden" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "overflow-x-auto" }, /* @__PURE__ */ import_react2.default.createElement("table", { className: "w-full" }, /* @__PURE__ */ import_react2.default.createElement("thead", { className: "bg-gray-50 border-b border-gray-200" }, /* @__PURE__ */ import_react2.default.createElement("tr", null, selectable && /* @__PURE__ */ import_react2.default.createElement("th", { className: "px-4 py-3 text-left" }, /* @__PURE__ */ import_react2.default.createElement(
    Checkbox,
    {
      checked: selectedRows.size === paginatedData.length && paginatedData.length > 0,
      onChange: handleSelectAll
    }
  )), columns.map((column) => /* @__PURE__ */ import_react2.default.createElement(
    "th",
    {
      key: String(column.key),
      className: `px-4 py-3 text-left text-sm font-medium text-gray-700 ${column.width ? `w-${column.width}` : ""} ${column.align === "center" ? "text-center" : column.align === "right" ? "text-right" : ""}`
    },
    /* @__PURE__ */ import_react2.default.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react2.default.createElement("span", null, column.header), column.sortable && /* @__PURE__ */ import_react2.default.createElement(
      "button",
      {
        onClick: () => handleSort(column.key),
        className: "hover:bg-gray-100 p-1 rounded"
      },
      (sortConfig == null ? void 0 : sortConfig.key) === column.key ? sortConfig.direction === "asc" ? /* @__PURE__ */ import_react2.default.createElement(import_lucide_react21.ChevronUp, { className: "h-4 w-4" }) : /* @__PURE__ */ import_react2.default.createElement(import_lucide_react21.ChevronDown, { className: "h-4 w-4" }) : /* @__PURE__ */ import_react2.default.createElement("div", { className: "h-4 w-4 text-gray-400" }, /* @__PURE__ */ import_react2.default.createElement(import_lucide_react21.ChevronUp, { className: "h-3 w-3" }), /* @__PURE__ */ import_react2.default.createElement(import_lucide_react21.ChevronDown, { className: "h-3 w-3 -mt-1" }))
    ))
  )), /* @__PURE__ */ import_react2.default.createElement("th", { className: "px-4 py-3 text-right w-16" }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "sr-only" }, "Actions")))), /* @__PURE__ */ import_react2.default.createElement("tbody", { className: "divide-y divide-gray-200" }, loading ? /* @__PURE__ */ import_react2.default.createElement("tr", null, /* @__PURE__ */ import_react2.default.createElement("td", { colSpan: columns.length + (selectable ? 2 : 1), className: "px-4 py-8 text-center" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "flex items-center justify-center" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" }), /* @__PURE__ */ import_react2.default.createElement("span", { className: "ml-2 text-gray-500" }, "Loading...")))) : paginatedData.length === 0 ? /* @__PURE__ */ import_react2.default.createElement("tr", null, /* @__PURE__ */ import_react2.default.createElement("td", { colSpan: columns.length + (selectable ? 2 : 1), className: "px-4 py-8 text-center text-gray-500" }, emptyMessage)) : paginatedData.map((row, rowIndex) => {
    const rowId = getRowId(row);
    return /* @__PURE__ */ import_react2.default.createElement(
      "tr",
      {
        key: rowId,
        className: `hover:bg-gray-50 ${onRowClick ? "cursor-pointer" : ""} ${selectedRows.has(rowId) ? "bg-blue-50" : ""}`,
        onClick: () => onRowClick == null ? void 0 : onRowClick(row)
      },
      selectable && /* @__PURE__ */ import_react2.default.createElement("td", { className: "px-4 py-3" }, /* @__PURE__ */ import_react2.default.createElement(
        Checkbox,
        {
          checked: selectedRows.has(rowId),
          onChange: () => handleSelectRow(rowId),
          onClick: (e) => e.stopPropagation()
        }
      )),
      columns.map((column) => /* @__PURE__ */ import_react2.default.createElement(
        "td",
        {
          key: String(column.key),
          className: `px-4 py-3 text-sm ${column.align === "center" ? "text-center" : column.align === "right" ? "text-right" : ""}`
        },
        column.render ? column.render(row[column.key], row) : /* @__PURE__ */ import_react2.default.createElement("span", { className: "text-gray-900" }, String(row[column.key] || ""))
      )),
      /* @__PURE__ */ import_react2.default.createElement("td", { className: "px-4 py-3 text-right" }, /* @__PURE__ */ import_react2.default.createElement(DropdownMenu, null, /* @__PURE__ */ import_react2.default.createElement(DropdownMenuTrigger, { asChild: true }, /* @__PURE__ */ import_react2.default.createElement(Button, { variant: "ghost", size: "sm", onClick: (e) => e.stopPropagation() }, /* @__PURE__ */ import_react2.default.createElement(import_lucide_react21.MoreHorizontal, { className: "h-4 w-4" }))), /* @__PURE__ */ import_react2.default.createElement(DropdownMenuContent, { align: "end" }, /* @__PURE__ */ import_react2.default.createElement(DropdownMenuItem, { onClick: (e) => e.stopPropagation() }, /* @__PURE__ */ import_react2.default.createElement(import_lucide_react21.Eye, { className: "h-4 w-4 mr-2" }), "View"), /* @__PURE__ */ import_react2.default.createElement(DropdownMenuItem, { onClick: (e) => e.stopPropagation() }, /* @__PURE__ */ import_react2.default.createElement(import_lucide_react21.Edit, { className: "h-4 w-4 mr-2" }), "Edit"), /* @__PURE__ */ import_react2.default.createElement(DropdownMenuItem, { onClick: (e) => e.stopPropagation(), className: "text-red-600" }, /* @__PURE__ */ import_react2.default.createElement(import_lucide_react21.Trash2, { className: "h-4 w-4 mr-2" }), "Delete"))))
    );
  }))))), totalPages > 1 && /* @__PURE__ */ import_react2.default.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "text-sm text-gray-700" }, "Showing ", (currentPage - 1) * pageSize + 1, " to", " ", Math.min(currentPage * pageSize, filteredData.length), " of ", filteredData.length, " results"), /* @__PURE__ */ import_react2.default.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react2.default.createElement(
    Button,
    {
      variant: "outline",
      size: "sm",
      onClick: () => setCurrentPage((current) => Math.max(1, current - 1)),
      disabled: currentPage === 1
    },
    "Previous"
  ), Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
    let pageNum;
    if (totalPages <= 5) {
      pageNum = i + 1;
    } else if (currentPage <= 3) {
      pageNum = i + 1;
    } else if (currentPage >= totalPages - 2) {
      pageNum = totalPages - 4 + i;
    } else {
      pageNum = currentPage - 2 + i;
    }
    return /* @__PURE__ */ import_react2.default.createElement(
      Button,
      {
        key: pageNum,
        variant: currentPage === pageNum ? "default" : "outline",
        size: "sm",
        onClick: () => setCurrentPage(pageNum)
      },
      pageNum
    );
  }), /* @__PURE__ */ import_react2.default.createElement(
    Button,
    {
      variant: "outline",
      size: "sm",
      onClick: () => setCurrentPage((current) => Math.min(totalPages, current + 1)),
      disabled: currentPage === totalPages
    },
    "Next"
  ))));
}

// src/components/multi-step-wizard.tsx
var import_react3 = __toESM(require("react"));
var import_lucide_react22 = require("lucide-react");
function MultiStepWizard({
  steps,
  onComplete,
  onStepChange,
  showProgress = true,
  showStepNumbers = true,
  allowStepNavigation = true,
  className = "",
  initialData = {}
}) {
  const [currentStep, setCurrentStep] = (0, import_react3.useState)(0);
  const [formData, setFormData] = (0, import_react3.useState)(initialData);
  const [completedSteps, setCompletedSteps] = (0, import_react3.useState)(/* @__PURE__ */ new Set());
  const [errors, setErrors] = (0, import_react3.useState)({});
  const [isSubmitting, setIsSubmitting] = (0, import_react3.useState)(false);
  const currentStepData = steps[currentStep];
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === steps.length - 1;
  const totalSteps = steps.length;
  const updateFormData = (0, import_react3.useCallback)((data) => {
    setFormData((prev) => __spreadValues(__spreadValues({}, prev), data));
  }, []);
  const validateCurrentStep = (0, import_react3.useCallback)(async () => {
    if (!currentStepData.validation) return true;
    try {
      const isValid = await currentStepData.validation();
      if (!isValid) {
        setErrors((prev) => __spreadProps(__spreadValues({}, prev), {
          [currentStepData.id]: "Please complete all required fields"
        }));
      }
      return isValid;
    } catch (error) {
      setErrors((prev) => __spreadProps(__spreadValues({}, prev), {
        [currentStepData.id]: "Validation failed"
      }));
      return false;
    }
  }, [currentStepData]);
  const goToStep = (0, import_react3.useCallback)(async (stepIndex) => {
    if (!allowStepNavigation) return;
    if (currentStepData.validation) {
      const isValid = await validateCurrentStep();
      if (!isValid) return;
    }
    setCurrentStep(stepIndex);
    onStepChange == null ? void 0 : onStepChange(stepIndex, steps[stepIndex].id);
    setErrors((prev) => __spreadProps(__spreadValues({}, prev), { [currentStepData.id]: "" }));
  }, [allowStepNavigation, currentStep, currentStepData, validateCurrentStep, onStepChange, steps]);
  const goToNextStep = (0, import_react3.useCallback)(async () => {
    if (isLastStep) return;
    const isValid = await validateCurrentStep();
    if (!isValid) return;
    setCompletedSteps((prev) => /* @__PURE__ */ new Set([...prev, currentStep]));
    const nextStep = currentStep + 1;
    setCurrentStep(nextStep);
    onStepChange == null ? void 0 : onStepChange(nextStep, steps[nextStep].id);
    setErrors((prev) => __spreadProps(__spreadValues({}, prev), { [currentStepData.id]: "" }));
  }, [currentStep, isLastStep, validateCurrentStep, onStepChange, steps, currentStepData.id]);
  const goToPreviousStep = (0, import_react3.useCallback)(() => {
    if (isFirstStep) return;
    const prevStep = currentStep - 1;
    setCurrentStep(prevStep);
    onStepChange == null ? void 0 : onStepChange(prevStep, steps[prevStep].id);
  }, [currentStep, isFirstStep, onStepChange, steps]);
  const completeWizard = (0, import_react3.useCallback)(async () => {
    const isValid = await validateCurrentStep();
    if (!isValid) return;
    setIsSubmitting(true);
    try {
      setCompletedSteps((prev) => /* @__PURE__ */ new Set([...prev, currentStep]));
      onComplete == null ? void 0 : onComplete(formData);
    } catch (error) {
      console.error("Error completing wizard:", error);
    } finally {
      setIsSubmitting(false);
    }
  }, [currentStep, validateCurrentStep, onComplete, formData]);
  const progressPercentage = (currentStep + 1) / totalSteps * 100;
  const isStepAccessible = (stepIndex) => {
    if (stepIndex === 0) return true;
    if (allowStepNavigation) return true;
    return completedSteps.has(stepIndex - 1);
  };
  const getStepStatus = (stepIndex) => {
    if (completedSteps.has(stepIndex)) return "completed";
    if (stepIndex === currentStep) return "current";
    if (isStepAccessible(stepIndex)) return "upcoming";
    return "locked";
  };
  return /* @__PURE__ */ import_react3.default.createElement("div", { className: `space-y-6 ${className}` }, showProgress && /* @__PURE__ */ import_react3.default.createElement("div", { className: "space-y-4" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between text-sm text-gray-600" }, /* @__PURE__ */ import_react3.default.createElement("span", null, "Step ", currentStep + 1, " of ", totalSteps), /* @__PURE__ */ import_react3.default.createElement("span", null, Math.round(progressPercentage), "% Complete")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "w-full bg-gray-200 rounded-full h-2" }, /* @__PURE__ */ import_react3.default.createElement(
    "div",
    {
      className: "bg-blue-600 h-2 rounded-full transition-all duration-300 ease-in-out",
      style: { width: `${progressPercentage}%` }
    }
  ))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" }, steps.map((step, index) => {
    const status = getStepStatus(index);
    const isAccessible = isStepAccessible(index);
    return /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        key: step.id,
        onClick: () => isAccessible && goToStep(index),
        disabled: !isAccessible,
        className: `
                relative p-4 rounded-lg border-2 transition-all duration-200 text-left
                ${status === "completed" ? "border-green-500 bg-green-50 hover:bg-green-100" : status === "current" ? "border-blue-500 bg-blue-50" : status === "upcoming" ? "border-gray-300 bg-white hover:bg-gray-50 hover:border-gray-400" : "border-gray-200 bg-gray-100 cursor-not-allowed opacity-50"}
                ${isAccessible ? "cursor-pointer" : "cursor-not-allowed"}
              `
      },
      /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-3" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: `
                  w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                  ${status === "completed" ? "bg-green-500 text-white" : status === "current" ? "bg-blue-500 text-white" : status === "upcoming" ? "bg-gray-300 text-gray-600" : "bg-gray-200 text-gray-400"}
                ` }, status === "completed" ? /* @__PURE__ */ import_react3.default.createElement(import_lucide_react22.Check, { className: "w-4 h-4" }) : showStepNumbers ? index + 1 : step.icon), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex-1" }, /* @__PURE__ */ import_react3.default.createElement("h3", { className: `font-medium ${status === "completed" ? "text-green-800" : status === "current" ? "text-blue-800" : status === "upcoming" ? "text-gray-800" : "text-gray-500"}` }, step.title), step.description && /* @__PURE__ */ import_react3.default.createElement("p", { className: `text-sm ${status === "completed" ? "text-green-600" : status === "current" ? "text-blue-600" : status === "upcoming" ? "text-gray-600" : "text-gray-400"}` }, step.description))),
      step.isOptional && /* @__PURE__ */ import_react3.default.createElement("span", { className: "absolute top-2 right-2 text-xs text-gray-500 bg-white px-2 py-1 rounded" }, "Optional")
    );
  })), /* @__PURE__ */ import_react3.default.createElement(Card, { className: "p-6" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "mb-6" }, /* @__PURE__ */ import_react3.default.createElement("h2", { className: "text-2xl font-semibold text-gray-900 mb-2" }, currentStepData.title), currentStepData.description && /* @__PURE__ */ import_react3.default.createElement("p", { className: "text-gray-600" }, currentStepData.description)), errors[currentStepData.id] && /* @__PURE__ */ import_react3.default.createElement("div", { className: "mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700" }, /* @__PURE__ */ import_react3.default.createElement(import_lucide_react22.AlertCircle, { className: "w-4 h-4" }), /* @__PURE__ */ import_react3.default.createElement("span", null, errors[currentStepData.id])), /* @__PURE__ */ import_react3.default.createElement("div", { className: "mb-6" }, import_react3.default.cloneElement(currentStepData.component, {
    formData,
    updateFormData,
    errors: errors[currentStepData.id]
  })), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center justify-between pt-6 border-t border-gray-200" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-3" }, !isFirstStep && /* @__PURE__ */ import_react3.default.createElement(
    Button,
    {
      variant: "outline",
      onClick: goToPreviousStep,
      disabled: isSubmitting
    },
    /* @__PURE__ */ import_react3.default.createElement(import_lucide_react22.ChevronLeft, { className: "w-4 h-4 mr-2" }),
    "Previous"
  )), /* @__PURE__ */ import_react3.default.createElement("div", { className: "flex items-center gap-3" }, currentStepData.isOptional && /* @__PURE__ */ import_react3.default.createElement(
    Button,
    {
      variant: "ghost",
      onClick: goToNextStep,
      disabled: isSubmitting
    },
    "Skip"
  ), !isLastStep ? /* @__PURE__ */ import_react3.default.createElement(
    Button,
    {
      onClick: goToNextStep,
      disabled: isSubmitting
    },
    "Next",
    /* @__PURE__ */ import_react3.default.createElement(import_lucide_react22.ChevronRight, { className: "w-4 h-4 ml-2" })
  ) : /* @__PURE__ */ import_react3.default.createElement(
    Button,
    {
      onClick: completeWizard,
      disabled: isSubmitting,
      className: "bg-green-600 hover:bg-green-700"
    },
    isSubmitting ? "Completing..." : "Complete",
    /* @__PURE__ */ import_react3.default.createElement(import_lucide_react22.Check, { className: "w-4 h-4 ml-2" })
  )))));
}

// src/components/file-upload.tsx
var import_react4 = __toESM(require("react"));
var import_lucide_react23 = require("lucide-react");
function FileUpload({
  multiple = false,
  accept,
  maxSize = 10 * 1024 * 1024,
  // 10MB default
  maxFiles = 10,
  onFilesChange,
  onUpload,
  showPreview = true,
  showProgress = true,
  className = "",
  disabled = false,
  dragActive = false
}) {
  const [files, setFiles] = (0, import_react4.useState)([]);
  const [isDragOver, setIsDragOver] = (0, import_react4.useState)(false);
  const [isUploading, setIsUploading] = (0, import_react4.useState)(false);
  const fileInputRef = (0, import_react4.useRef)(null);
  const generateId = () => Math.random().toString(36).substr(2, 9);
  const getFileIcon = (file) => {
    const type = file.type.split("/")[0];
    switch (type) {
      case "image":
        return /* @__PURE__ */ import_react4.default.createElement(import_lucide_react23.Image, { className: "w-8 h-8 text-blue-500" });
      case "text":
        return /* @__PURE__ */ import_react4.default.createElement(import_lucide_react23.FileText, { className: "w-8 h-8 text-green-500" });
      case "audio":
        return /* @__PURE__ */ import_react4.default.createElement(import_lucide_react23.Music, { className: "w-8 h-8 text-purple-500" });
      case "video":
        return /* @__PURE__ */ import_react4.default.createElement(import_lucide_react23.Video, { className: "w-8 h-8 text-red-500" });
      case "application":
        if (file.name.endsWith(".zip") || file.name.endsWith(".rar")) {
          return /* @__PURE__ */ import_react4.default.createElement(import_lucide_react23.Archive, { className: "w-8 h-8 text-orange-500" });
        }
        return /* @__PURE__ */ import_react4.default.createElement(import_lucide_react23.File, { className: "w-8 h-8 text-gray-500" });
      default:
        return /* @__PURE__ */ import_react4.default.createElement(import_lucide_react23.File, { className: "w-8 h-8 text-gray-500" });
    }
  };
  const formatFileSize = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };
  const validateFile = (file) => {
    if (maxSize && file.size > maxSize) {
      return `File size exceeds ${formatFileSize(maxSize)}`;
    }
    if (accept) {
      const acceptedTypes = accept.split(",").map((type) => type.trim());
      const fileType = file.type;
      const fileExtension = "." + file.name.split(".").pop();
      const isAccepted = acceptedTypes.some((type) => {
        if (type.startsWith(".")) {
          return fileExtension.toLowerCase() === type.toLowerCase();
        }
        return fileType === type || fileType.startsWith(type.replace("*", ""));
      });
      if (!isAccepted) {
        return `File type not allowed. Accepted: ${accept}`;
      }
    }
    return null;
  };
  const addFiles = (0, import_react4.useCallback)((newFiles) => {
    const fileArray = Array.from(newFiles);
    const validFiles = [];
    fileArray.forEach((file) => {
      const error = validateFile(file);
      if (error) {
        console.warn(`File ${file.name} rejected:`, error);
        return;
      }
      const fileId = generateId();
      const fileObj = {
        id: fileId,
        file,
        status: "uploading",
        progress: 0
      };
      if (file.type.startsWith("image/") && showPreview) {
        const reader = new FileReader();
        reader.onload = (e) => {
          setFiles((prev) => prev.map(
            (f) => {
              var _a88;
              return f.id === fileId ? __spreadProps(__spreadValues({}, f), { preview: (_a88 = e.target) == null ? void 0 : _a88.result }) : f;
            }
          ));
        };
        reader.readAsDataURL(file);
      }
      validFiles.push(fileObj);
    });
    if (validFiles.length > 0) {
      const updatedFiles = multiple ? [...files, ...validFiles] : validFiles;
      const finalFiles = updatedFiles.slice(-maxFiles);
      setFiles(finalFiles);
      onFilesChange == null ? void 0 : onFilesChange(finalFiles);
    }
  }, [files, multiple, maxFiles, showPreview, onFilesChange]);
  const removeFile = (0, import_react4.useCallback)((fileId) => {
    setFiles((prev) => {
      const updated = prev.filter((f) => f.id !== fileId);
      onFilesChange == null ? void 0 : onFilesChange(updated);
      return updated;
    });
  }, [onFilesChange]);
  const handleFileInputChange = (0, import_react4.useCallback)((event) => {
    const selectedFiles = event.target.files;
    if (selectedFiles) {
      addFiles(selectedFiles);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }, [addFiles]);
  const handleDragOver = (0, import_react4.useCallback)((event) => {
    event.preventDefault();
    if (!disabled) {
      setIsDragOver(true);
    }
  }, [disabled]);
  const handleDragLeave = (0, import_react4.useCallback)((event) => {
    event.preventDefault();
    setIsDragOver(false);
  }, []);
  const handleDrop = (0, import_react4.useCallback)((event) => {
    event.preventDefault();
    setIsDragOver(false);
    if (disabled) return;
    const droppedFiles = event.dataTransfer.files;
    if (droppedFiles.length > 0) {
      addFiles(droppedFiles);
    }
  }, [disabled, addFiles]);
  const handleUpload = (0, import_react4.useCallback)(async () => {
    if (!onUpload || files.length === 0) return;
    setIsUploading(true);
    try {
      const filesWithProgress = files.map((file) => __spreadProps(__spreadValues({}, file), { progress: 0 }));
      setFiles(filesWithProgress);
      for (let i = 0; i < filesWithProgress.length; i++) {
        const file = filesWithProgress[i];
        for (let progress = 0; progress <= 100; progress += 10) {
          await new Promise((resolve) => setTimeout(resolve, 100));
          setFiles((prev) => prev.map(
            (f) => f.id === file.id ? __spreadProps(__spreadValues({}, f), { progress }) : f
          ));
        }
      }
      setFiles((prev) => prev.map((f) => __spreadProps(__spreadValues({}, f), { status: "completed" })));
      await onUpload(files);
    } catch (error) {
      console.error("Upload failed:", error);
      setFiles((prev) => prev.map((f) => __spreadProps(__spreadValues({}, f), {
        status: "error",
        error: "Upload failed"
      })));
    } finally {
      setIsUploading(false);
    }
  }, [onUpload, files]);
  const openFilePicker = (0, import_react4.useCallback)(() => {
    var _a88;
    (_a88 = fileInputRef.current) == null ? void 0 : _a88.click();
  }, []);
  return /* @__PURE__ */ import_react4.default.createElement("div", { className: `space-y-4 ${className}` }, /* @__PURE__ */ import_react4.default.createElement(
    "input",
    {
      ref: fileInputRef,
      type: "file",
      multiple,
      accept,
      onChange: handleFileInputChange,
      className: "hidden",
      disabled
    }
  ), /* @__PURE__ */ import_react4.default.createElement(
    "div",
    {
      className: `
          relative border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200
          ${isDragOver ? "border-blue-500 bg-blue-50" : "border-gray-300 hover:border-gray-400"}
          ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
        `,
      onDragOver: handleDragOver,
      onDragLeave: handleDragLeave,
      onDrop: handleDrop,
      onClick: !disabled ? openFilePicker : void 0
    },
    /* @__PURE__ */ import_react4.default.createElement("div", { className: "space-y-4" }, /* @__PURE__ */ import_react4.default.createElement(import_lucide_react23.Upload, { className: `mx-auto h-12 w-12 ${isDragOver ? "text-blue-500" : "text-gray-400"}` }), /* @__PURE__ */ import_react4.default.createElement("div", null, /* @__PURE__ */ import_react4.default.createElement("p", { className: "text-lg font-medium text-gray-900" }, isDragOver ? "Drop files here" : "Drag and drop files here"), /* @__PURE__ */ import_react4.default.createElement("p", { className: "text-sm text-gray-500 mt-1" }, "or", " ", /* @__PURE__ */ import_react4.default.createElement(
      "button",
      {
        type: "button",
        onClick: (e) => {
          e.stopPropagation();
          openFilePicker();
        },
        className: "text-blue-600 hover:text-blue-500 font-medium",
        disabled
      },
      "browse files"
    ))), /* @__PURE__ */ import_react4.default.createElement("div", { className: "text-xs text-gray-500" }, accept && `Accepted formats: ${accept}`, maxSize && ` \u2022 Max size: ${formatFileSize(maxSize)}`, maxFiles > 1 && ` \u2022 Max files: ${maxFiles}`))
  ), files.length > 0 && /* @__PURE__ */ import_react4.default.createElement("div", { className: "space-y-3" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ import_react4.default.createElement("h3", { className: "text-lg font-medium text-gray-900" }, "Selected Files (", files.length, ")"), onUpload && /* @__PURE__ */ import_react4.default.createElement(
    Button,
    {
      onClick: handleUpload,
      disabled: isUploading || disabled,
      className: "bg-green-600 hover:bg-green-700"
    },
    isUploading ? "Uploading..." : "Upload All"
  )), /* @__PURE__ */ import_react4.default.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" }, files.map((fileObj) => /* @__PURE__ */ import_react4.default.createElement(
    "div",
    {
      key: fileObj.id,
      className: "border border-gray-200 rounded-lg p-4 space-y-3"
    },
    showPreview && fileObj.preview && fileObj.file.type.startsWith("image/") ? /* @__PURE__ */ import_react4.default.createElement("div", { className: "relative" }, /* @__PURE__ */ import_react4.default.createElement(
      "img",
      {
        src: fileObj.preview,
        alt: fileObj.file.name,
        className: "w-full h-32 object-cover rounded-lg"
      }
    ), /* @__PURE__ */ import_react4.default.createElement(
      "button",
      {
        onClick: () => removeFile(fileObj.id),
        className: "absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
      },
      /* @__PURE__ */ import_react4.default.createElement(import_lucide_react23.X, { className: "w-4 h-4" })
    )) : /* @__PURE__ */ import_react4.default.createElement("div", { className: "flex items-center gap-3" }, getFileIcon(fileObj.file), /* @__PURE__ */ import_react4.default.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ import_react4.default.createElement("p", { className: "text-sm font-medium text-gray-900 truncate" }, fileObj.file.name), /* @__PURE__ */ import_react4.default.createElement("p", { className: "text-xs text-gray-500" }, formatFileSize(fileObj.file.size))), /* @__PURE__ */ import_react4.default.createElement(
      "button",
      {
        onClick: () => removeFile(fileObj.id),
        className: "p-1 text-gray-400 hover:text-red-500 transition-colors"
      },
      /* @__PURE__ */ import_react4.default.createElement(import_lucide_react23.Trash2, { className: "w-4 h-4" })
    )),
    showProgress && fileObj.status === "uploading" && /* @__PURE__ */ import_react4.default.createElement("div", { className: "space-y-2" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "flex items-center justify-between text-xs text-gray-500" }, /* @__PURE__ */ import_react4.default.createElement("span", null, "Uploading..."), /* @__PURE__ */ import_react4.default.createElement("span", null, fileObj.progress, "%")), /* @__PURE__ */ import_react4.default.createElement("div", { className: "w-full bg-gray-200 rounded-full h-2" }, /* @__PURE__ */ import_react4.default.createElement(
      "div",
      {
        className: "bg-blue-500 h-2 rounded-full transition-all duration-300",
        style: { width: `${fileObj.progress || 0}%` }
      }
    ))),
    fileObj.status === "completed" && /* @__PURE__ */ import_react4.default.createElement("div", { className: "flex items-center gap-2 text-green-600 text-sm" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "w-2 h-2 bg-green-500 rounded-full" }), "Uploaded successfully"),
    fileObj.status === "error" && /* @__PURE__ */ import_react4.default.createElement("div", { className: "flex items-center gap-2 text-red-600 text-sm" }, /* @__PURE__ */ import_react4.default.createElement("div", { className: "w-2 h-2 bg-red-500 rounded-full" }), fileObj.error || "Upload failed")
  )))));
}

// src/components/smart-sidebar.tsx
var import_react5 = __toESM(require("react"));
var import_lucide_react24 = require("lucide-react");
function SmartSidebar({
  sections,
  isCollapsed = false,
  onCollapseChange,
  searchable = true,
  showSectionTitles = true,
  className = "",
  onItemClick,
  mobileOpen = false,
  onMobileToggle,
  showMobileOverlay = true
}) {
  const [searchTerm, setSearchTerm] = (0, import_react5.useState)("");
  const [collapsedSections, setCollapsedSections] = (0, import_react5.useState)(/* @__PURE__ */ new Set());
  const [localCollapsed, setLocalCollapsed] = (0, import_react5.useState)(isCollapsed);
  const handleCollapseToggle = (0, import_react5.useCallback)(() => {
    const newCollapsed = !localCollapsed;
    setLocalCollapsed(newCollapsed);
    onCollapseChange == null ? void 0 : onCollapseChange(newCollapsed);
  }, [localCollapsed, onCollapseChange]);
  const handleSectionCollapse = (0, import_react5.useCallback)((sectionId) => {
    setCollapsedSections((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(sectionId)) {
        newSet.delete(sectionId);
      } else {
        newSet.add(sectionId);
      }
      return newSet;
    });
  }, []);
  const filteredSections = (0, import_react5.useMemo)(() => {
    if (!searchTerm) return sections;
    return sections.map((section) => __spreadProps(__spreadValues({}, section), {
      items: section.items.filter(
        (item) => item.label.toLowerCase().includes(searchTerm.toLowerCase())
      )
    })).filter((section) => section.items.length > 0);
  }, [sections, searchTerm]);
  const handleItemClick = (0, import_react5.useCallback)((item, sectionId) => {
    if (item.isDisabled) return;
    if (item.onClick) {
      item.onClick();
    } else if (onItemClick) {
      onItemClick(item, sectionId);
    }
    if (mobileOpen && onMobileToggle) {
      onMobileToggle(false);
    }
  }, [mobileOpen, onMobileToggle, onItemClick]);
  const closeMobileSidebar = (0, import_react5.useCallback)(() => {
    if (onMobileToggle) {
      onMobileToggle(false);
    }
  }, [onMobileToggle]);
  const renderSidebarItem = (item, sectionId) => {
    const isActive = item.isActive;
    const isDisabled = item.isDisabled;
    return /* @__PURE__ */ import_react5.default.createElement(
      "button",
      {
        key: item.id,
        onClick: () => handleItemClick(item, sectionId),
        disabled: isDisabled,
        className: cn(
          "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
          "hover:bg-gray-100 hover:text-gray-900",
          isActive && "bg-blue-50 text-blue-700 hover:bg-blue-100",
          isDisabled && "opacity-50 cursor-not-allowed hover:bg-transparent hover:text-gray-500",
          localCollapsed && "justify-center px-2"
        )
      },
      item.icon && /* @__PURE__ */ import_react5.default.createElement("span", { className: cn(
        "flex-shrink-0",
        localCollapsed ? "w-5 h-5" : "w-4 h-4"
      ) }, item.icon),
      !localCollapsed && /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement("span", { className: "flex-1 text-left truncate" }, item.label), item.badge && /* @__PURE__ */ import_react5.default.createElement(
        Badge,
        {
          variant: item.badgeVariant || "secondary",
          className: "ml-auto flex-shrink-0"
        },
        item.badge
      ))
    );
  };
  const renderSidebarSection = (section) => {
    const isSectionCollapsed = collapsedSections.has(section.id);
    const hasItems = section.items.length > 0;
    if (!hasItems) return null;
    return /* @__PURE__ */ import_react5.default.createElement("div", { key: section.id, className: "space-y-2" }, showSectionTitles && !localCollapsed && /* @__PURE__ */ import_react5.default.createElement("div", { className: "flex items-center justify-between px-3 py-2" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "flex items-center gap-2" }, section.icon && /* @__PURE__ */ import_react5.default.createElement("span", { className: "w-4 h-4 text-gray-500" }, section.icon), /* @__PURE__ */ import_react5.default.createElement("h3", { className: "text-xs font-semibold text-gray-500 uppercase tracking-wider" }, section.title)), section.badge && /* @__PURE__ */ import_react5.default.createElement(Badge, { variant: "outline", className: "text-xs" }, section.badge), section.isCollapsible && /* @__PURE__ */ import_react5.default.createElement(
      "button",
      {
        onClick: () => handleSectionCollapse(section.id),
        className: "p-1 hover:bg-gray-100 rounded transition-colors"
      },
      /* @__PURE__ */ import_react5.default.createElement(
        import_lucide_react24.ChevronRight,
        {
          className: cn(
            "w-3 h-3 text-gray-400 transition-transform",
            isSectionCollapsed && "rotate-90"
          )
        }
      )
    )), (!section.isCollapsible || !isSectionCollapsed) && /* @__PURE__ */ import_react5.default.createElement("div", { className: "space-y-1" }, section.items.map((item) => renderSidebarItem(item, section.id))));
  };
  const sidebarContent = /* @__PURE__ */ import_react5.default.createElement("div", { className: cn(
    "flex flex-col h-full bg-white border-r border-gray-200 transition-all duration-300",
    localCollapsed ? "w-16" : "w-64",
    className
  ) }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "flex items-center justify-between p-4 border-b border-gray-200" }, !localCollapsed && /* @__PURE__ */ import_react5.default.createElement("h1", { className: "text-lg font-semibold text-gray-900" }, "AetherNest"), /* @__PURE__ */ import_react5.default.createElement(
    Button,
    {
      variant: "ghost",
      size: "sm",
      onClick: handleCollapseToggle,
      className: cn(
        "h-8 w-8 p-0",
        localCollapsed && "mx-auto"
      )
    },
    localCollapsed ? /* @__PURE__ */ import_react5.default.createElement(import_lucide_react24.ChevronRight, { className: "w-4 h-4" }) : /* @__PURE__ */ import_react5.default.createElement(import_lucide_react24.ChevronLeft, { className: "w-4 h-4" })
  )), searchable && !localCollapsed && /* @__PURE__ */ import_react5.default.createElement("div", { className: "p-4 border-b border-gray-200" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "relative" }, /* @__PURE__ */ import_react5.default.createElement(import_lucide_react24.Search, { className: "absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" }), /* @__PURE__ */ import_react5.default.createElement(
    Input,
    {
      placeholder: "Search...",
      value: searchTerm,
      onChange: (e) => setSearchTerm(e.target.value),
      className: "pl-10 h-9"
    }
  ))), /* @__PURE__ */ import_react5.default.createElement("div", { className: "flex-1 overflow-y-auto p-4 space-y-6" }, filteredSections.map(renderSidebarSection)), !localCollapsed && /* @__PURE__ */ import_react5.default.createElement("div", { className: "p-4 border-t border-gray-200" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "flex items-center gap-3 text-sm text-gray-500" }, /* @__PURE__ */ import_react5.default.createElement(import_lucide_react24.Settings, { className: "w-4 h-4" }), /* @__PURE__ */ import_react5.default.createElement("span", null, "Settings"))));
  if (showMobileOverlay && mobileOpen) {
    return /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement(
      "div",
      {
        className: "fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden",
        onClick: closeMobileSidebar
      }
    ), /* @__PURE__ */ import_react5.default.createElement("div", { className: "fixed inset-y-0 left-0 z-50 lg:hidden" }, sidebarContent));
  }
  return sidebarContent;
}
function MobileSidebarToggle({
  isOpen,
  onToggle,
  className = ""
}) {
  return /* @__PURE__ */ import_react5.default.createElement(
    Button,
    {
      variant: "ghost",
      size: "sm",
      onClick: () => onToggle(!isOpen),
      className: cn("lg:hidden", className)
    },
    isOpen ? /* @__PURE__ */ import_react5.default.createElement(import_lucide_react24.X, { className: "w-5 h-5" }) : /* @__PURE__ */ import_react5.default.createElement(import_lucide_react24.Menu, { className: "w-5 h-5" })
  );
}
function ResponsiveSidebar(props) {
  const [mobileOpen, setMobileOpen] = (0, import_react5.useState)(false);
  return /* @__PURE__ */ import_react5.default.createElement(import_react5.default.Fragment, null, /* @__PURE__ */ import_react5.default.createElement(
    MobileSidebarToggle,
    {
      isOpen: mobileOpen,
      onToggle: setMobileOpen,
      className: "fixed top-4 left-4 z-30 lg:hidden"
    }
  ), /* @__PURE__ */ import_react5.default.createElement(
    SmartSidebar,
    __spreadProps(__spreadValues({}, props), {
      mobileOpen,
      onMobileToggle: setMobileOpen
    })
  ));
}

// src/components/floating-action-button.tsx
var import_react6 = __toESM(require("react"));
var import_lucide_react25 = require("lucide-react");
function FloatingActionButton({
  items,
  mainIcon = /* @__PURE__ */ import_react6.default.createElement(import_lucide_react25.Plus, { className: "w-5 h-5" }),
  position = "bottom-right",
  direction = "up",
  spacing = 16,
  showLabels = true,
  className = "",
  disabled = false,
  autoHide = false,
  autoHideDelay = 3e3,
  onStateChange
}) {
  const [isOpen, setIsOpen] = (0, import_react6.useState)(false);
  const [isVisible, setIsVisible] = (0, import_react6.useState)(true);
  const [isHovered, setIsHovered] = (0, import_react6.useState)(false);
  const timeoutRef = (0, import_react6.useRef)();
  const containerRef = (0, import_react6.useRef)(null);
  (0, import_react6.useEffect)(() => {
    if (!autoHide || isOpen || isHovered) return;
    timeoutRef.current = setTimeout(() => {
      setIsVisible(false);
    }, autoHideDelay);
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [autoHide, autoHideDelay, isOpen, isHovered]);
  (0, import_react6.useEffect)(() => {
    const handleScroll = () => setIsVisible(true);
    const handleMouseMove = () => setIsVisible(true);
    if (autoHide) {
      window.addEventListener("scroll", handleScroll, { passive: true });
      document.addEventListener("mousemove", handleMouseMove, { passive: true });
      return () => {
        window.removeEventListener("scroll", handleScroll);
        document.removeEventListener("mousemove", handleMouseMove);
      };
    }
  }, [autoHide]);
  const handleMainClick = (0, import_react6.useCallback)(() => {
    if (disabled) return;
    const newState = !isOpen;
    setIsOpen(newState);
    onStateChange == null ? void 0 : onStateChange(newState);
    if (newState && autoHide) {
      setIsVisible(true);
    }
  }, [disabled, isOpen, onStateChange, autoHide]);
  const handleItemClick = (0, import_react6.useCallback)((item) => {
    if (item.disabled) return;
    item.onClick();
    setIsOpen(false);
    onStateChange == null ? void 0 : onStateChange(false);
  }, [onStateChange]);
  const handleContainerHover = (0, import_react6.useCallback)((hovered) => {
    setIsHovered(hovered);
    if (hovered && autoHide) {
      setIsVisible(true);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    }
  }, [autoHide]);
  const getPositionClasses = () => {
    const baseClasses = "fixed z-50";
    switch (position) {
      case "bottom-right":
        return `${baseClasses} bottom-6 right-6`;
      case "bottom-left":
        return `${baseClasses} bottom-6 left-6`;
      case "top-right":
        return `${baseClasses} top-6 right-6`;
      case "top-left":
        return `${baseClasses} top-6 left-6`;
      default:
        return `${baseClasses} bottom-6 right-6`;
    }
  };
  const getDirectionStyles = () => {
    switch (direction) {
      case "up":
        return {
          containerClass: "flex-col-reverse",
          itemStyle: (index) => ({
            transform: `translateY(${(index + 1) * spacing}px)`,
            opacity: isOpen ? 1 : 0,
            pointerEvents: isOpen ? "auto" : "none"
          })
        };
      case "down":
        return {
          containerClass: "flex-col",
          itemStyle: (index) => ({
            transform: `translateY(-${(index + 1) * spacing}px)`,
            opacity: isOpen ? 1 : 0,
            pointerEvents: isOpen ? "auto" : "none"
          })
        };
      case "left":
        return {
          containerClass: "flex-row-reverse",
          itemStyle: (index) => ({
            transform: `translateX(${(index + 1) * spacing}px)`,
            opacity: isOpen ? 1 : 0,
            pointerEvents: isOpen ? "auto" : "none"
          })
        };
      case "right":
        return {
          containerClass: "flex-row",
          itemStyle: (index) => ({
            transform: `translateX(-${(index + 1) * spacing}px)`,
            opacity: isOpen ? 1 : 0,
            pointerEvents: isOpen ? "auto" : "none"
          })
        };
      default:
        return {
          containerClass: "flex-col-reverse",
          itemStyle: (index) => ({
            transform: `translateY(${(index + 1) * spacing}px)`,
            opacity: isOpen ? 1 : 0,
            pointerEvents: isOpen ? "auto" : "none"
          })
        };
    }
  };
  const { containerClass, itemStyle } = getDirectionStyles();
  if (!isVisible) return null;
  return /* @__PURE__ */ import_react6.default.createElement(
    "div",
    {
      ref: containerRef,
      className: cn(getPositionClasses(), className),
      onMouseEnter: () => handleContainerHover(true),
      onMouseLeave: () => handleContainerHover(false)
    },
    /* @__PURE__ */ import_react6.default.createElement("div", { className: cn("flex items-center", containerClass) }, items.map((item, index) => /* @__PURE__ */ import_react6.default.createElement(
      "div",
      {
        key: item.id,
        className: "mb-2 last:mb-0 transition-all duration-300 ease-out",
        style: itemStyle(index)
      },
      /* @__PURE__ */ import_react6.default.createElement("div", { className: "flex items-center gap-2" }, showLabels && isOpen && /* @__PURE__ */ import_react6.default.createElement("div", { className: "flex flex-col items-end" }, /* @__PURE__ */ import_react6.default.createElement("span", { className: "text-sm font-medium text-gray-900 bg-white px-3 py-1 rounded-lg shadow-lg border border-gray-200 whitespace-nowrap" }, item.label), item.description && /* @__PURE__ */ import_react6.default.createElement("span", { className: "text-xs text-gray-500 bg-white px-2 py-1 rounded shadow-lg border border-gray-200 mt-1 max-w-32 text-right" }, item.description)), /* @__PURE__ */ import_react6.default.createElement(
        Button,
        {
          variant: item.variant || "default",
          size: "sm",
          onClick: () => handleItemClick(item),
          disabled: item.disabled,
          className: cn(
            "h-12 w-12 rounded-full shadow-lg transition-all duration-200",
            "hover:scale-110 active:scale-95",
            item.disabled && "opacity-50 cursor-not-allowed"
          )
        },
        item.icon,
        item.badge && /* @__PURE__ */ import_react6.default.createElement("span", { className: "absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center" }, item.badge)
      ))
    ))),
    /* @__PURE__ */ import_react6.default.createElement(
      Button,
      {
        variant: "default",
        size: "lg",
        onClick: handleMainClick,
        disabled,
        className: cn(
          "h-14 w-14 rounded-full shadow-lg transition-all duration-300",
          "hover:scale-110 active:scale-95",
          isOpen && "rotate-45",
          disabled && "opacity-50 cursor-not-allowed"
        )
      },
      isOpen ? /* @__PURE__ */ import_react6.default.createElement(import_lucide_react25.X, { className: "w-6 h-6" }) : mainIcon
    )
  );
}
function QuickActionFAB({
  primaryAction,
  secondaryActions = [],
  className = ""
}) {
  const allActions = [primaryAction, ...secondaryActions];
  return /* @__PURE__ */ import_react6.default.createElement(
    FloatingActionButton,
    {
      items: allActions,
      mainIcon: primaryAction.icon,
      showLabels: false,
      className
    }
  );
}
function ContextualFAB({
  context,
  className = ""
}) {
  const getContextActions = () => {
    switch (context) {
      case "dashboard":
        return [
          {
            id: "quick-report",
            label: "Quick Report",
            icon: /* @__PURE__ */ import_react6.default.createElement(import_lucide_react25.ChevronUp, { className: "w-5 h-5" }),
            onClick: () => console.log("Quick Report")
          },
          {
            id: "add-property",
            label: "Add Property",
            icon: /* @__PURE__ */ import_react6.default.createElement(import_lucide_react25.Plus, { className: "w-5 h-5" }),
            onClick: () => console.log("Add Property")
          }
        ];
      case "properties":
        return [
          {
            id: "add-property",
            label: "Add Property",
            icon: /* @__PURE__ */ import_react6.default.createElement(import_lucide_react25.Plus, { className: "w-5 h-5" }),
            onClick: () => console.log("Add Property")
          },
          {
            id: "import-properties",
            label: "Import Properties",
            icon: /* @__PURE__ */ import_react6.default.createElement(import_lucide_react25.ChevronDown, { className: "w-5 h-5" }),
            onClick: () => console.log("Import Properties")
          }
        ];
      case "tenants":
        return [
          {
            id: "add-tenant",
            label: "Add Tenant",
            icon: /* @__PURE__ */ import_react6.default.createElement(import_lucide_react25.Plus, { className: "w-5 h-5" }),
            onClick: () => console.log("Add Tenant")
          }
        ];
      case "maintenance":
        return [
          {
            id: "create-request",
            label: "Create Request",
            icon: /* @__PURE__ */ import_react6.default.createElement(import_lucide_react25.Plus, { className: "w-5 h-5" }),
            onClick: () => console.log("Create Request")
          }
        ];
      case "financials":
        return [
          {
            id: "add-transaction",
            label: "Add Transaction",
            icon: /* @__PURE__ */ import_react6.default.createElement(import_lucide_react25.Plus, { className: "w-5 h-5" }),
            onClick: () => console.log("Add Transaction")
          }
        ];
      default:
        return [];
    }
  };
  return /* @__PURE__ */ import_react6.default.createElement(
    FloatingActionButton,
    {
      items: getContextActions(),
      className
    }
  );
}

// src/components/interactive-charts.tsx
var import_react7 = __toESM(require("react"));
var import_lucide_react26 = require("lucide-react");
function InteractiveBarChart({
  data,
  title,
  height = 300,
  color = "rgb(59 130 246)",
  showValues = true,
  animate = true,
  className,
  onBarClick
}) {
  const [hoveredIndex, setHoveredIndex] = (0, import_react7.useState)(null);
  const maxValue = Math.max(...data.map((d) => d.value));
  return /* @__PURE__ */ import_react7.default.createElement("div", { className: cn("w-full", className) }, title && /* @__PURE__ */ import_react7.default.createElement("h3", { className: "text-lg font-semibold text-gray-900 mb-4" }, title), /* @__PURE__ */ import_react7.default.createElement("div", { className: "relative", style: { height } }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "flex items-end justify-between h-full gap-2 px-4" }, data.map((item, index) => {
    const barHeight = item.value / maxValue * (height - 60);
    const isHovered = hoveredIndex === index;
    return /* @__PURE__ */ import_react7.default.createElement(
      "div",
      {
        key: item.label,
        className: "flex flex-col items-center flex-1 group cursor-pointer",
        onMouseEnter: () => setHoveredIndex(index),
        onMouseLeave: () => setHoveredIndex(null),
        onClick: () => onBarClick == null ? void 0 : onBarClick(item)
      },
      (showValues || isHovered) && /* @__PURE__ */ import_react7.default.createElement("div", { className: cn(
        "mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded transition-all duration-200",
        isHovered ? "opacity-100 scale-110" : "opacity-0 group-hover:opacity-100"
      ) }, typeof item.value === "number" ? item.value.toLocaleString() : item.value),
      /* @__PURE__ */ import_react7.default.createElement(
        "div",
        {
          className: cn(
            "w-full rounded-t-lg transition-all duration-300 relative overflow-hidden",
            animate && "animate-chart-bar",
            isHovered && "shadow-lg"
          ),
          style: {
            height: barHeight,
            backgroundColor: item.color || color,
            opacity: isHovered ? 1 : 0.8,
            transform: isHovered ? "scale(1.05)" : "scale(1)"
          }
        },
        /* @__PURE__ */ import_react7.default.createElement("div", { className: cn(
          "absolute inset-0 bg-white/20 transition-opacity duration-200",
          isHovered ? "opacity-100" : "opacity-0"
        ) })
      ),
      /* @__PURE__ */ import_react7.default.createElement("div", { className: "mt-2 text-xs font-medium text-gray-600 text-center truncate w-full" }, item.label)
    );
  }))));
}
function InteractiveLineChart({
  data,
  title,
  height = 300,
  color = "rgb(59 130 246)",
  showDots = true,
  animate = true,
  className,
  onPointClick
}) {
  const [hoveredIndex, setHoveredIndex] = (0, import_react7.useState)(null);
  const maxValue = Math.max(...data.map((d) => d.value));
  const minValue = Math.min(...data.map((d) => d.value));
  const range = maxValue - minValue;
  const pathData = (0, import_react7.useMemo)(() => {
    if (data.length === 0) return "";
    const width = 100;
    const stepX = width / (data.length - 1);
    const points = data.map((point, index) => {
      const x = index * stepX;
      const y = 100 - (point.value - minValue) / range * 80;
      return `${x},${y}`;
    });
    return `M ${points.join(" L ")}`;
  }, [data, maxValue, minValue, range]);
  return /* @__PURE__ */ import_react7.default.createElement("div", { className: cn("w-full", className) }, title && /* @__PURE__ */ import_react7.default.createElement("h3", { className: "text-lg font-semibold text-gray-900 mb-4" }, title), /* @__PURE__ */ import_react7.default.createElement("div", { className: "relative", style: { height } }, /* @__PURE__ */ import_react7.default.createElement("svg", { className: "w-full h-full", viewBox: "0 0 100 100", preserveAspectRatio: "none" }, /* @__PURE__ */ import_react7.default.createElement("defs", null, /* @__PURE__ */ import_react7.default.createElement("pattern", { id: "grid", width: "10", height: "10", patternUnits: "userSpaceOnUse" }, /* @__PURE__ */ import_react7.default.createElement("path", { d: "M 10 0 L 0 0 0 10", fill: "none", stroke: "#f3f4f6", strokeWidth: "0.5" }))), /* @__PURE__ */ import_react7.default.createElement("rect", { width: "100", height: "100", fill: "url(#grid)" }), /* @__PURE__ */ import_react7.default.createElement(
    "path",
    {
      d: pathData,
      fill: "none",
      stroke: color,
      strokeWidth: "2",
      vectorEffect: "non-scaling-stroke",
      className: cn(animate && "animate-chart-line")
    }
  ), showDots && data.map((point, index) => {
    const x = index / (data.length - 1) * 100;
    const y = 100 - (point.value - minValue) / range * 80;
    const isHovered = hoveredIndex === index;
    return /* @__PURE__ */ import_react7.default.createElement(
      "circle",
      {
        key: index,
        cx: x,
        cy: y,
        r: isHovered ? "3" : "2",
        fill: color,
        className: "cursor-pointer transition-all duration-200",
        onMouseEnter: () => setHoveredIndex(index),
        onMouseLeave: () => setHoveredIndex(null),
        onClick: () => onPointClick == null ? void 0 : onPointClick(point)
      }
    );
  })), hoveredIndex !== null && /* @__PURE__ */ import_react7.default.createElement(
    "div",
    {
      className: "absolute bg-gray-900 text-white text-xs px-2 py-1 rounded shadow-lg pointer-events-none z-10",
      style: {
        left: `${hoveredIndex / (data.length - 1) * 100}%`,
        top: `${100 - (data[hoveredIndex].value - minValue) / range * 80}%`,
        transform: "translate(-50%, -100%)",
        marginTop: "-8px"
      }
    },
    /* @__PURE__ */ import_react7.default.createElement("div", { className: "font-medium" }, data[hoveredIndex].value.toLocaleString()),
    /* @__PURE__ */ import_react7.default.createElement("div", { className: "text-gray-300" }, data[hoveredIndex].date)
  )));
}
function ChartContainer({
  title,
  description,
  children,
  actions = [],
  className
}) {
  return /* @__PURE__ */ import_react7.default.createElement(EnhancedCard, { variant: "elevated", className }, /* @__PURE__ */ import_react7.default.createElement(EnhancedCardHeader, null, /* @__PURE__ */ import_react7.default.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ import_react7.default.createElement("div", null, /* @__PURE__ */ import_react7.default.createElement(EnhancedCardTitle, { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react7.default.createElement(import_lucide_react26.BarChart3, { className: "h-5 w-5" }), title), description && /* @__PURE__ */ import_react7.default.createElement("p", { className: "text-sm text-gray-600 mt-1" }, description)), actions.length > 0 && /* @__PURE__ */ import_react7.default.createElement("div", { className: "flex items-center gap-2" }, actions.map((action, index) => /* @__PURE__ */ import_react7.default.createElement(
    EnhancedButton,
    {
      key: index,
      variant: "ghost",
      size: "icon-sm",
      onClick: action.onClick,
      className: "h-8 w-8"
    },
    action.icon || /* @__PURE__ */ import_react7.default.createElement(import_lucide_react26.MoreHorizontal, { className: "h-4 w-4" })
  ))))), /* @__PURE__ */ import_react7.default.createElement(EnhancedCardContent, null, children));
}
function PerformanceMetrics({ metrics, className }) {
  const formatChange = (current, previous) => {
    const change = (current - previous) / previous * 100;
    return {
      value: Math.abs(change).toFixed(1),
      isPositive: change >= 0
    };
  };
  const metricCards = [
    {
      label: "Revenue",
      value: `$${metrics.revenue.current.toLocaleString()}`,
      change: formatChange(metrics.revenue.current, metrics.revenue.previous),
      icon: /* @__PURE__ */ import_react7.default.createElement(import_lucide_react26.DollarSign, { className: "h-5 w-5" }),
      color: "green"
    },
    {
      label: "Occupancy Rate",
      value: `${metrics.occupancy.current}%`,
      change: formatChange(metrics.occupancy.current, metrics.occupancy.previous),
      icon: /* @__PURE__ */ import_react7.default.createElement(import_lucide_react26.Building2, { className: "h-5 w-5" }),
      color: "blue"
    },
    {
      label: "Maintenance Requests",
      value: metrics.maintenance.current.toString(),
      change: formatChange(metrics.maintenance.current, metrics.maintenance.previous),
      icon: /* @__PURE__ */ import_react7.default.createElement(import_lucide_react26.BarChart3, { className: "h-5 w-5" }),
      color: "orange"
    },
    {
      label: "Tenant Satisfaction",
      value: `${metrics.satisfaction.current}/5`,
      change: formatChange(metrics.satisfaction.current, metrics.satisfaction.previous),
      icon: /* @__PURE__ */ import_react7.default.createElement(import_lucide_react26.TrendingUp, { className: "h-5 w-5" }),
      color: "purple"
    }
  ];
  return /* @__PURE__ */ import_react7.default.createElement("div", { className: cn("grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4", className) }, metricCards.map((metric, index) => /* @__PURE__ */ import_react7.default.createElement(EnhancedCard, { key: index, variant: "elevated", className: "group cursor-pointer" }, /* @__PURE__ */ import_react7.default.createElement(EnhancedCardContent, { className: "p-6" }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ import_react7.default.createElement("div", { className: cn(
    "p-2 rounded-lg",
    metric.color === "green" && "bg-green-50 text-green-600",
    metric.color === "blue" && "bg-blue-50 text-blue-600",
    metric.color === "orange" && "bg-orange-50 text-orange-600",
    metric.color === "purple" && "bg-purple-50 text-purple-600"
  ) }, metric.icon), /* @__PURE__ */ import_react7.default.createElement("div", { className: cn(
    "flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full",
    metric.change.isPositive ? "text-green-600 bg-green-50" : "text-red-600 bg-red-50"
  ) }, metric.change.isPositive ? /* @__PURE__ */ import_react7.default.createElement(import_lucide_react26.TrendingUp, { className: "h-3 w-3" }) : /* @__PURE__ */ import_react7.default.createElement(import_lucide_react26.TrendingDown, { className: "h-3 w-3" }), metric.change.value, "%")), /* @__PURE__ */ import_react7.default.createElement("div", { className: "mt-4" }, /* @__PURE__ */ import_react7.default.createElement("p", { className: "text-2xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors" }, metric.value), /* @__PURE__ */ import_react7.default.createElement("p", { className: "text-sm text-gray-600" }, metric.label))))));
}
function DashboardWidget({
  title,
  description,
  children,
  size = "medium",
  draggable = false,
  onEdit,
  onRemove,
  className
}) {
  const sizeClasses = {
    small: "col-span-1",
    medium: "col-span-1 md:col-span-2",
    large: "col-span-1 md:col-span-2 lg:col-span-3",
    full: "col-span-full"
  };
  return /* @__PURE__ */ import_react7.default.createElement(
    EnhancedCard,
    __spreadValues({
      variant: "elevated",
      className: cn(
        sizeClasses[size],
        draggable && "cursor-move",
        className
      )
    }, draggable && { draggable: true }),
    /* @__PURE__ */ import_react7.default.createElement(EnhancedCardHeader, null, /* @__PURE__ */ import_react7.default.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ import_react7.default.createElement("div", null, /* @__PURE__ */ import_react7.default.createElement(EnhancedCardTitle, { className: "text-lg" }, title), description && /* @__PURE__ */ import_react7.default.createElement("p", { className: "text-sm text-gray-600 mt-1" }, description)), (onEdit || onRemove) && /* @__PURE__ */ import_react7.default.createElement("div", { className: "flex items-center gap-1" }, onEdit && /* @__PURE__ */ import_react7.default.createElement(EnhancedButton, { variant: "ghost", size: "icon-sm", onClick: onEdit }, /* @__PURE__ */ import_react7.default.createElement(import_lucide_react26.MoreHorizontal, { className: "h-4 w-4" }))))),
    /* @__PURE__ */ import_react7.default.createElement(EnhancedCardContent, null, children)
  );
}
function QuickStats({ stats, className }) {
  return /* @__PURE__ */ import_react7.default.createElement("div", { className: cn("grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4", className) }, stats.map((stat, index) => /* @__PURE__ */ import_react7.default.createElement("div", { key: index, className: "bg-white/20 backdrop-blur-sm rounded-lg p-4" }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "text-2xl font-bold text-white" }, stat.value), /* @__PURE__ */ import_react7.default.createElement("div", { className: "text-white/80 text-sm" }, stat.label), stat.subtext && /* @__PURE__ */ import_react7.default.createElement("div", { className: "text-white/60 text-xs mt-1" }, stat.subtext))));
}
function MetricCard({ metric, className }) {
  const colorClasses = {
    blue: "text-blue-600 bg-blue-50",
    green: "text-green-600 bg-green-50",
    red: "text-red-600 bg-red-50",
    yellow: "text-yellow-600 bg-yellow-50",
    purple: "text-purple-600 bg-purple-50",
    gray: "text-gray-600 bg-gray-50"
  };
  const changeColorClasses = {
    up: "text-green-600 bg-green-50",
    down: "text-red-600 bg-red-50",
    neutral: "text-gray-600 bg-gray-50"
  };
  const iconColorClass = colorClasses[metric.color || "blue"];
  const changeColorClass = metric.change ? changeColorClasses[metric.change.trend] : "";
  return /* @__PURE__ */ import_react7.default.createElement(
    "div",
    {
      className: cn("rounded-xl border bg-white text-gray-900 shadow-lg hover:shadow-xl hover:-translate-y-1 cursor-pointer group transition-all duration-300", className),
      onClick: metric.onClick
    },
    /* @__PURE__ */ import_react7.default.createElement("div", { className: "p-6" }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "flex-1" }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "flex items-center gap-3 mb-3" }, /* @__PURE__ */ import_react7.default.createElement("div", { className: cn("p-2 rounded-lg", iconColorClass) }, metric.icon), /* @__PURE__ */ import_react7.default.createElement("div", null, /* @__PURE__ */ import_react7.default.createElement("p", { className: "text-sm font-medium text-gray-600" }, metric.label), metric.description && /* @__PURE__ */ import_react7.default.createElement("p", { className: "text-xs text-gray-500" }, metric.description))), /* @__PURE__ */ import_react7.default.createElement("div", { className: "space-y-2" }, /* @__PURE__ */ import_react7.default.createElement("p", { className: "text-3xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors" }, typeof metric.value === "number" ? metric.value.toLocaleString() : metric.value), metric.change && /* @__PURE__ */ import_react7.default.createElement("div", { className: cn("inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium", changeColorClass) }, metric.change.trend === "up" ? /* @__PURE__ */ import_react7.default.createElement(import_lucide_react26.TrendingUp, { className: "h-3 w-3" }) : metric.change.trend === "down" ? /* @__PURE__ */ import_react7.default.createElement(import_lucide_react26.TrendingDown, { className: "h-3 w-3" }) : null, /* @__PURE__ */ import_react7.default.createElement("span", null, metric.change.value), metric.change.period && /* @__PURE__ */ import_react7.default.createElement("span", { className: "text-gray-500" }, "\u2022 ", metric.change.period)))), /* @__PURE__ */ import_react7.default.createElement("div", { className: "opacity-0 group-hover:opacity-100 transition-opacity" }, /* @__PURE__ */ import_react7.default.createElement(import_lucide_react26.Eye, { className: "h-4 w-4 text-gray-400" }))))
  );
}

// src/components/enhanced-forms.tsx
var import_react8 = __toESM(require("react"));
var import_lucide_react27 = require("lucide-react");
function EnhancedFileUpload({
  accept = "*/*",
  multiple = false,
  maxSize = 10,
  onFilesSelected,
  onError,
  className,
  disabled = false,
  preview = true,
  dragDropText = "Drag and drop files here, or click to browse",
  browseText = "Browse Files"
}) {
  const [isDragging, setIsDragging] = (0, import_react8.useState)(false);
  const [uploadedFiles, setUploadedFiles] = (0, import_react8.useState)([]);
  const [previews, setPreviews] = (0, import_react8.useState)([]);
  const fileInputRef = (0, import_react8.useRef)(null);
  const handleDragEnter = (0, import_react8.useCallback)((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) setIsDragging(true);
  }, [disabled]);
  const handleDragLeave = (0, import_react8.useCallback)((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);
  const handleDragOver = (0, import_react8.useCallback)((e) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);
  const validateFile = (file) => {
    if (maxSize && file.size > maxSize * 1024 * 1024) {
      return `File size must be less than ${maxSize}MB`;
    }
    return null;
  };
  const processFiles = (0, import_react8.useCallback)((files) => {
    const fileArray = Array.from(files);
    const validFiles = [];
    for (const file of fileArray) {
      const error = validateFile(file);
      if (error) {
        onError == null ? void 0 : onError(error);
        continue;
      }
      validFiles.push(file);
    }
    if (validFiles.length > 0) {
      setUploadedFiles((prev) => multiple ? [...prev, ...validFiles] : validFiles);
      onFilesSelected == null ? void 0 : onFilesSelected(validFiles);
      if (preview) {
        validFiles.forEach((file) => {
          if (file.type.startsWith("image/")) {
            const reader = new FileReader();
            reader.onload = (e) => {
              setPreviews((prev) => {
                var _a88;
                return [...prev, (_a88 = e.target) == null ? void 0 : _a88.result];
              });
            };
            reader.readAsDataURL(file);
          }
        });
      }
    }
  }, [multiple, onFilesSelected, onError, preview, maxSize]);
  const handleDrop = (0, import_react8.useCallback)((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (disabled) return;
    const files = e.dataTransfer.files;
    processFiles(files);
  }, [disabled, processFiles]);
  const handleFileSelect = (0, import_react8.useCallback)((e) => {
    const files = e.target.files;
    if (files) {
      processFiles(files);
    }
  }, [processFiles]);
  const removeFile = (0, import_react8.useCallback)((index) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index));
    setPreviews((prev) => prev.filter((_, i) => i !== index));
  }, []);
  const getFileIcon = (file) => {
    if (file.type.startsWith("image/")) return /* @__PURE__ */ import_react8.default.createElement(import_lucide_react27.Image, { className: "h-4 w-4" });
    if (file.type.startsWith("video/")) return /* @__PURE__ */ import_react8.default.createElement(import_lucide_react27.Video, { className: "h-4 w-4" });
    if (file.type.includes("pdf") || file.type.includes("document")) return /* @__PURE__ */ import_react8.default.createElement(import_lucide_react27.FileText, { className: "h-4 w-4" });
    return /* @__PURE__ */ import_react8.default.createElement(import_lucide_react27.File, { className: "h-4 w-4" });
  };
  return /* @__PURE__ */ import_react8.default.createElement("div", { className: cn("space-y-4", className) }, /* @__PURE__ */ import_react8.default.createElement(
    "div",
    {
      className: cn(
        "border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200",
        isDragging ? "border-primary-500 bg-primary-50" : "border-gray-300",
        disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer hover:border-primary-400 hover:bg-gray-50"
      ),
      onDragEnter: handleDragEnter,
      onDragLeave: handleDragLeave,
      onDragOver: handleDragOver,
      onDrop: handleDrop,
      onClick: () => {
        var _a88;
        return !disabled && ((_a88 = fileInputRef.current) == null ? void 0 : _a88.click());
      }
    },
    /* @__PURE__ */ import_react8.default.createElement(import_lucide_react27.Upload, { className: cn(
      "h-10 w-10 mx-auto mb-4 transition-colors",
      isDragging ? "text-primary-500" : "text-gray-400"
    ) }),
    /* @__PURE__ */ import_react8.default.createElement("p", { className: "text-gray-600 mb-2" }, dragDropText),
    /* @__PURE__ */ import_react8.default.createElement(
      EnhancedButton,
      {
        variant: "outline",
        size: "sm",
        disabled,
        onClick: (e) => {
          var _a88;
          e.stopPropagation();
          (_a88 = fileInputRef.current) == null ? void 0 : _a88.click();
        }
      },
      browseText
    ),
    /* @__PURE__ */ import_react8.default.createElement("p", { className: "text-xs text-gray-500 mt-2" }, "Maximum file size: ", maxSize, "MB")
  ), /* @__PURE__ */ import_react8.default.createElement(
    "input",
    {
      ref: fileInputRef,
      type: "file",
      accept,
      multiple,
      onChange: handleFileSelect,
      className: "hidden",
      disabled
    }
  ), uploadedFiles.length > 0 && /* @__PURE__ */ import_react8.default.createElement("div", { className: "space-y-2" }, /* @__PURE__ */ import_react8.default.createElement("h4", { className: "text-sm font-medium text-gray-900" }, "Uploaded Files"), uploadedFiles.map((file, index) => /* @__PURE__ */ import_react8.default.createElement("div", { key: index, className: "flex items-center gap-3 p-3 bg-gray-50 rounded-lg" }, getFileIcon(file), /* @__PURE__ */ import_react8.default.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ import_react8.default.createElement("p", { className: "text-sm font-medium text-gray-900 truncate" }, file.name), /* @__PURE__ */ import_react8.default.createElement("p", { className: "text-xs text-gray-500" }, (file.size / 1024 / 1024).toFixed(2), " MB")), /* @__PURE__ */ import_react8.default.createElement(
    EnhancedButton,
    {
      variant: "ghost",
      size: "icon-sm",
      onClick: () => removeFile(index),
      className: "h-6 w-6 text-gray-400 hover:text-red-500"
    },
    /* @__PURE__ */ import_react8.default.createElement(import_lucide_react27.X, { className: "h-4 w-4" })
  )))), preview && previews.length > 0 && /* @__PURE__ */ import_react8.default.createElement("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4" }, previews.map((preview2, index) => /* @__PURE__ */ import_react8.default.createElement("div", { key: index, className: "relative group" }, /* @__PURE__ */ import_react8.default.createElement(
    "img",
    {
      src: preview2,
      alt: `Preview ${index + 1}`,
      className: "w-full h-24 object-cover rounded-lg"
    }
  ), /* @__PURE__ */ import_react8.default.createElement(
    EnhancedButton,
    {
      variant: "ghost",
      size: "icon-sm",
      onClick: () => {
        removeFile(index);
        setPreviews((prev) => prev.filter((_, i) => i !== index));
      },
      className: "absolute top-1 right-1 h-6 w-6 bg-red-500 text-white opacity-0 group-hover:opacity-100 transition-opacity"
    },
    /* @__PURE__ */ import_react8.default.createElement(import_lucide_react27.X, { className: "h-3 w-3" })
  )))));
}
function EnhancedInput(_a88) {
  var _b = _a88, {
    label,
    error,
    success,
    helper,
    leftIcon,
    rightIcon,
    loading,
    className,
    type
  } = _b, props = __objRest(_b, [
    "label",
    "error",
    "success",
    "helper",
    "leftIcon",
    "rightIcon",
    "loading",
    "className",
    "type"
  ]);
  const [showPassword, setShowPassword] = (0, import_react8.useState)(false);
  const [isFocused, setIsFocused] = (0, import_react8.useState)(false);
  const isPassword = type === "password";
  const inputType = isPassword && showPassword ? "text" : type;
  return /* @__PURE__ */ import_react8.default.createElement("div", { className: "space-y-2" }, label && /* @__PURE__ */ import_react8.default.createElement("label", { className: "text-sm font-medium text-gray-700" }, label), /* @__PURE__ */ import_react8.default.createElement("div", { className: "relative" }, leftIcon && /* @__PURE__ */ import_react8.default.createElement("div", { className: "absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" }, leftIcon), /* @__PURE__ */ import_react8.default.createElement(
    "input",
    __spreadValues({
      type: inputType,
      className: cn(
        "flex h-11 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm transition-all duration-200",
        "placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent",
        "disabled:cursor-not-allowed disabled:opacity-50",
        leftIcon && "pl-10",
        (rightIcon || isPassword || loading) && "pr-10",
        error && "border-red-500 focus:ring-red-500",
        success && "border-green-500 focus:ring-green-500",
        isFocused && "ring-2 ring-primary-500 border-transparent",
        className
      ),
      onFocus: () => setIsFocused(true),
      onBlur: () => setIsFocused(false)
    }, props)
  ), /* @__PURE__ */ import_react8.default.createElement("div", { className: "absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center gap-2" }, loading && /* @__PURE__ */ import_react8.default.createElement("div", { className: "h-4 w-4 animate-spin rounded-full border-2 border-primary-500 border-t-transparent" }), isPassword && /* @__PURE__ */ import_react8.default.createElement(
    "button",
    {
      type: "button",
      onClick: () => setShowPassword(!showPassword),
      className: "text-gray-400 hover:text-gray-600 transition-colors"
    },
    showPassword ? /* @__PURE__ */ import_react8.default.createElement(import_lucide_react27.EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ import_react8.default.createElement(import_lucide_react27.Eye, { className: "h-4 w-4" })
  ), rightIcon && !isPassword && !loading && /* @__PURE__ */ import_react8.default.createElement("div", { className: "text-gray-400" }, rightIcon))), (error || success || helper) && /* @__PURE__ */ import_react8.default.createElement("div", { className: "flex items-center gap-2 text-xs" }, error && /* @__PURE__ */ import_react8.default.createElement(import_react8.default.Fragment, null, /* @__PURE__ */ import_react8.default.createElement(import_lucide_react27.AlertCircle, { className: "h-3 w-3 text-red-500" }), /* @__PURE__ */ import_react8.default.createElement("span", { className: "text-red-600" }, error)), success && !error && /* @__PURE__ */ import_react8.default.createElement(import_react8.default.Fragment, null, /* @__PURE__ */ import_react8.default.createElement(import_lucide_react27.Check, { className: "h-3 w-3 text-green-500" }), /* @__PURE__ */ import_react8.default.createElement("span", { className: "text-green-600" }, success)), helper && !error && !success && /* @__PURE__ */ import_react8.default.createElement("span", { className: "text-gray-500" }, helper)));
}
function AutoSaveForm({
  children,
  onSave,
  saveInterval = 3e4,
  // 30 seconds
  className
}) {
  const [lastSaved, setLastSaved] = (0, import_react8.useState)(null);
  const [isSaving, setIsSaving] = (0, import_react8.useState)(false);
  const formRef = (0, import_react8.useRef)(null);
  const handleSave = (0, import_react8.useCallback)(async () => {
    if (!onSave || !formRef.current || isSaving) return;
    setIsSaving(true);
    try {
      const formData = new FormData(formRef.current);
      await onSave(formData);
      setLastSaved(/* @__PURE__ */ new Date());
    } catch (error) {
      console.error("Auto-save failed:", error);
    } finally {
      setIsSaving(false);
    }
  }, [onSave, isSaving]);
  import_react8.default.useEffect(() => {
    if (!onSave || saveInterval <= 0) return;
    const interval = setInterval(handleSave, saveInterval);
    return () => clearInterval(interval);
  }, [handleSave, saveInterval, onSave]);
  return /* @__PURE__ */ import_react8.default.createElement("form", { ref: formRef, className: cn("space-y-6", className) }, children, onSave && /* @__PURE__ */ import_react8.default.createElement("div", { className: "flex items-center gap-2 text-xs text-gray-500" }, isSaving ? /* @__PURE__ */ import_react8.default.createElement(import_react8.default.Fragment, null, /* @__PURE__ */ import_react8.default.createElement("div", { className: "h-3 w-3 animate-spin rounded-full border border-gray-400 border-t-transparent" }), /* @__PURE__ */ import_react8.default.createElement("span", null, "Saving...")) : lastSaved ? /* @__PURE__ */ import_react8.default.createElement(import_react8.default.Fragment, null, /* @__PURE__ */ import_react8.default.createElement(import_lucide_react27.Check, { className: "h-3 w-3 text-green-500" }), /* @__PURE__ */ import_react8.default.createElement("span", null, "Last saved: ", lastSaved.toLocaleTimeString())) : /* @__PURE__ */ import_react8.default.createElement("span", null, "Auto-save enabled")));
}
function RichTextEditor({
  value = "",
  onChange,
  placeholder = "Start typing...",
  className,
  disabled = false
}) {
  const [content, setContent] = (0, import_react8.useState)(value);
  const [isFocused, setIsFocused] = (0, import_react8.useState)(false);
  const handleChange = (0, import_react8.useCallback)((e) => {
    const newValue = e.target.value;
    setContent(newValue);
    onChange == null ? void 0 : onChange(newValue);
  }, [onChange]);
  return /* @__PURE__ */ import_react8.default.createElement("div", { className: cn("space-y-2", className) }, /* @__PURE__ */ import_react8.default.createElement("div", { className: "flex items-center gap-1 p-2 border border-gray-300 rounded-t-lg bg-gray-50" }, /* @__PURE__ */ import_react8.default.createElement(EnhancedButton, { variant: "ghost", size: "icon-sm", disabled }, /* @__PURE__ */ import_react8.default.createElement(import_lucide_react27.FileText, { className: "h-4 w-4" })), /* @__PURE__ */ import_react8.default.createElement("div", { className: "w-px h-6 bg-gray-300 mx-1" }), /* @__PURE__ */ import_react8.default.createElement("span", { className: "text-xs text-gray-500" }, "Rich text formatting")), /* @__PURE__ */ import_react8.default.createElement(
    "textarea",
    {
      value: content,
      onChange: handleChange,
      placeholder,
      disabled,
      onFocus: () => setIsFocused(true),
      onBlur: () => setIsFocused(false),
      className: cn(
        "w-full min-h-32 p-3 border border-gray-300 rounded-b-lg resize-y transition-all duration-200",
        "placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent",
        "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-gray-50",
        isFocused && "ring-2 ring-primary-500 border-transparent"
      ),
      rows: 6
    }
  ));
}
function AdvancedSearch({
  onSearch,
  placeholder = "Search...",
  filters = [],
  className
}) {
  const [query, setQuery] = (0, import_react8.useState)("");
  const [activeFilters, setActiveFilters] = (0, import_react8.useState)({});
  const [showFilters, setShowFilters] = (0, import_react8.useState)(false);
  const handleSearch = (0, import_react8.useCallback)(() => {
    onSearch == null ? void 0 : onSearch(query, activeFilters);
  }, [query, activeFilters, onSearch]);
  const handleFilterChange = (0, import_react8.useCallback)((key, value) => {
    setActiveFilters((prev) => __spreadProps(__spreadValues({}, prev), {
      [key]: value
    }));
  }, []);
  return /* @__PURE__ */ import_react8.default.createElement("div", { className: cn("space-y-4", className) }, /* @__PURE__ */ import_react8.default.createElement("div", { className: "flex gap-2" }, /* @__PURE__ */ import_react8.default.createElement("div", { className: "flex-1 relative" }, /* @__PURE__ */ import_react8.default.createElement(import_lucide_react27.Search, { className: "absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" }), /* @__PURE__ */ import_react8.default.createElement(
    "input",
    {
      type: "text",
      value: query,
      onChange: (e) => setQuery(e.target.value),
      onKeyDown: (e) => e.key === "Enter" && handleSearch(),
      placeholder,
      className: "w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
    }
  )), /* @__PURE__ */ import_react8.default.createElement(EnhancedButton, { onClick: handleSearch }, "Search"), filters.length > 0 && /* @__PURE__ */ import_react8.default.createElement(
    EnhancedButton,
    {
      variant: "outline",
      onClick: () => setShowFilters(!showFilters),
      rightIcon: /* @__PURE__ */ import_react8.default.createElement(import_lucide_react27.ChevronDown, { className: cn("h-4 w-4 transition-transform", showFilters && "rotate-180") })
    },
    "Filters"
  )), showFilters && filters.length > 0 && /* @__PURE__ */ import_react8.default.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg" }, filters.map((filter) => /* @__PURE__ */ import_react8.default.createElement("div", { key: filter.key, className: "space-y-2" }, /* @__PURE__ */ import_react8.default.createElement("label", { className: "text-sm font-medium text-gray-700" }, filter.label), filter.type === "select" && filter.options && /* @__PURE__ */ import_react8.default.createElement(
    "select",
    {
      value: activeFilters[filter.key] || "",
      onChange: (e) => handleFilterChange(filter.key, e.target.value),
      className: "w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
    },
    /* @__PURE__ */ import_react8.default.createElement("option", { value: "" }, "All"),
    filter.options.map((option) => /* @__PURE__ */ import_react8.default.createElement("option", { key: option.value, value: option.value }, option.label))
  ), filter.type === "date" && /* @__PURE__ */ import_react8.default.createElement(
    "input",
    {
      type: "date",
      value: activeFilters[filter.key] || "",
      onChange: (e) => handleFilterChange(filter.key, e.target.value),
      className: "w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
    }
  ))), /* @__PURE__ */ import_react8.default.createElement("div", { className: "flex items-end" }, /* @__PURE__ */ import_react8.default.createElement(
    EnhancedButton,
    {
      variant: "outline",
      size: "sm",
      onClick: () => {
        setActiveFilters({});
        setQuery("");
      },
      className: "w-full"
    },
    "Clear All"
  ))));
}

// src/components/mobile-navigation.tsx
var import_react9 = __toESM(require("react"));
var import_lucide_react28 = require("lucide-react");
function BottomTabNavigation({
  items,
  className
}) {
  return /* @__PURE__ */ import_react9.default.createElement("div", { className: cn(
    "fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 md:hidden",
    "backdrop-blur-md bg-white/95",
    className
  ) }, /* @__PURE__ */ import_react9.default.createElement("div", { className: "grid grid-cols-5 h-16" }, items.slice(0, 5).map((item) => /* @__PURE__ */ import_react9.default.createElement(
    "button",
    {
      key: item.id,
      onClick: item.onClick,
      className: cn(
        "flex flex-col items-center justify-center gap-1 px-2 py-2 transition-all duration-200",
        item.active ? "text-primary-600 bg-primary-50" : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
      )
    },
    /* @__PURE__ */ import_react9.default.createElement("div", { className: "relative" }, item.icon, item.badge && /* @__PURE__ */ import_react9.default.createElement("span", { className: "absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center" }, item.badge > 9 ? "9+" : item.badge)),
    /* @__PURE__ */ import_react9.default.createElement("span", { className: "text-xs font-medium truncate" }, item.label)
  ))));
}
function DrawerNavigation({
  items,
  user,
  onSignOut,
  isOpen,
  onClose,
  className
}) {
  var _a88;
  return /* @__PURE__ */ import_react9.default.createElement(import_react9.default.Fragment, null, isOpen && /* @__PURE__ */ import_react9.default.createElement(
    "div",
    {
      className: "fixed inset-0 bg-black/50 z-40 md:hidden animate-fade-in",
      onClick: onClose
    }
  ), /* @__PURE__ */ import_react9.default.createElement("div", { className: cn(
    "fixed top-0 left-0 h-full w-80 bg-white shadow-xl z-50 transform transition-transform duration-300 md:hidden",
    isOpen ? "translate-x-0" : "-translate-x-full",
    className
  ) }, /* @__PURE__ */ import_react9.default.createElement("div", { className: "flex items-center justify-between p-4 border-b border-gray-200" }, /* @__PURE__ */ import_react9.default.createElement("div", { className: "flex items-center gap-3" }, /* @__PURE__ */ import_react9.default.createElement("div", { className: "h-10 w-10 bg-gradient-to-br from-primary-600 to-primary-800 rounded-xl flex items-center justify-center" }, /* @__PURE__ */ import_react9.default.createElement("span", { className: "text-white font-bold text-lg" }, "A")), /* @__PURE__ */ import_react9.default.createElement("div", null, /* @__PURE__ */ import_react9.default.createElement("h2", { className: "font-semibold text-gray-900" }, "AetherNest"), /* @__PURE__ */ import_react9.default.createElement("p", { className: "text-xs text-gray-500" }, "Property Management"))), /* @__PURE__ */ import_react9.default.createElement(EnhancedButton, { variant: "ghost", size: "icon-sm", onClick: onClose }, /* @__PURE__ */ import_react9.default.createElement(import_lucide_react28.X, { className: "h-5 w-5" }))), user && /* @__PURE__ */ import_react9.default.createElement("div", { className: "p-4 border-b border-gray-200" }, /* @__PURE__ */ import_react9.default.createElement("div", { className: "flex items-center gap-3" }, /* @__PURE__ */ import_react9.default.createElement("div", { className: "h-12 w-12 bg-primary-600 rounded-full flex items-center justify-center" }, /* @__PURE__ */ import_react9.default.createElement("span", { className: "text-white font-medium" }, user.initials || ((_a88 = user.name) == null ? void 0 : _a88.charAt(0)) || "U")), /* @__PURE__ */ import_react9.default.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ import_react9.default.createElement("p", { className: "font-medium text-gray-900 truncate" }, user.name || "User"), /* @__PURE__ */ import_react9.default.createElement("p", { className: "text-sm text-gray-500 truncate" }, user.email)))), /* @__PURE__ */ import_react9.default.createElement("div", { className: "flex-1 overflow-y-auto py-4" }, items.map((item) => /* @__PURE__ */ import_react9.default.createElement(
    "button",
    {
      key: item.id,
      onClick: () => {
        var _a89;
        (_a89 = item.onClick) == null ? void 0 : _a89.call(item);
        onClose();
      },
      className: cn(
        "w-full flex items-center gap-3 px-4 py-3 text-left transition-colors duration-200",
        item.active ? "bg-primary-50 text-primary-700 border-r-2 border-primary-600" : "text-gray-700 hover:bg-gray-50"
      )
    },
    /* @__PURE__ */ import_react9.default.createElement("span", { className: "w-5 h-5" }, item.icon),
    /* @__PURE__ */ import_react9.default.createElement("span", { className: "flex-1 font-medium" }, item.label),
    item.badge && /* @__PURE__ */ import_react9.default.createElement("span", { className: "bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center" }, item.badge > 9 ? "9+" : item.badge),
    /* @__PURE__ */ import_react9.default.createElement(import_lucide_react28.ChevronRight, { className: "h-4 w-4 text-gray-400" })
  ))), onSignOut && /* @__PURE__ */ import_react9.default.createElement("div", { className: "p-4 border-t border-gray-200" }, /* @__PURE__ */ import_react9.default.createElement(
    EnhancedButton,
    {
      variant: "outline",
      className: "w-full",
      onClick: onSignOut,
      leftIcon: /* @__PURE__ */ import_react9.default.createElement(import_lucide_react28.LogOut, { className: "h-4 w-4" })
    },
    "Sign Out"
  ))));
}
function MobileNavToggle({
  isOpen,
  onToggle,
  className
}) {
  return /* @__PURE__ */ import_react9.default.createElement(
    EnhancedButton,
    {
      variant: "ghost",
      size: "icon",
      onClick: onToggle,
      className: cn("md:hidden", className)
    },
    isOpen ? /* @__PURE__ */ import_react9.default.createElement(import_lucide_react28.X, { className: "h-5 w-5" }) : /* @__PURE__ */ import_react9.default.createElement(import_lucide_react28.Menu, { className: "h-5 w-5" })
  );
}
function MobileNavigation({
  items,
  user,
  onSignOut,
  className,
  variant = "drawer"
}) {
  const [isDrawerOpen, setIsDrawerOpen] = (0, import_react9.useState)(false);
  const toggleDrawer = (0, import_react9.useCallback)(() => {
    setIsDrawerOpen((prev) => !prev);
  }, []);
  const closeDrawer = (0, import_react9.useCallback)(() => {
    setIsDrawerOpen(false);
  }, []);
  if (variant === "bottom-tabs") {
    return /* @__PURE__ */ import_react9.default.createElement(BottomTabNavigation, { items, className });
  }
  return /* @__PURE__ */ import_react9.default.createElement(import_react9.default.Fragment, null, /* @__PURE__ */ import_react9.default.createElement(
    MobileNavToggle,
    {
      isOpen: isDrawerOpen,
      onToggle: toggleDrawer,
      className
    }
  ), /* @__PURE__ */ import_react9.default.createElement(
    DrawerNavigation,
    {
      items,
      user,
      onSignOut,
      isOpen: isDrawerOpen,
      onClose: closeDrawer
    }
  ));
}

// src/components/notification-system.tsx
var import_react10 = __toESM(require("react"));
var import_lucide_react29 = require("lucide-react");
function NotificationItem({
  notification,
  onMarkRead,
  onDismiss,
  className
}) {
  const getIcon = () => {
    switch (notification.type) {
      case "success":
        return /* @__PURE__ */ import_react10.default.createElement(import_lucide_react29.CheckCircle, { className: "h-5 w-5 text-success-600" });
      case "warning":
        return /* @__PURE__ */ import_react10.default.createElement(import_lucide_react29.AlertTriangle, { className: "h-5 w-5 text-warning-600" });
      case "error":
        return /* @__PURE__ */ import_react10.default.createElement(import_lucide_react29.XCircle, { className: "h-5 w-5 text-error-600" });
      default:
        return /* @__PURE__ */ import_react10.default.createElement(import_lucide_react29.Info, { className: "h-5 w-5 text-info-600" });
    }
  };
  const getBorderColor = () => {
    switch (notification.type) {
      case "success":
        return "border-l-success-500";
      case "warning":
        return "border-l-warning-500";
      case "error":
        return "border-l-error-500";
      default:
        return "border-l-info-500";
    }
  };
  const formatTime = (date) => {
    const now = /* @__PURE__ */ new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 6e4);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);
    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };
  return /* @__PURE__ */ import_react10.default.createElement("div", { className: cn(
    "p-4 border-l-4 bg-white hover:bg-gray-50 transition-colors duration-200 group",
    getBorderColor(),
    !notification.read && "bg-blue-50/50",
    className
  ) }, /* @__PURE__ */ import_react10.default.createElement("div", { className: "flex items-start gap-3" }, /* @__PURE__ */ import_react10.default.createElement("div", { className: "flex-shrink-0 mt-0.5" }, getIcon()), /* @__PURE__ */ import_react10.default.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ import_react10.default.createElement("div", { className: "flex items-start justify-between gap-2" }, /* @__PURE__ */ import_react10.default.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ import_react10.default.createElement("h4", { className: cn(
    "text-sm font-medium text-gray-900 truncate",
    !notification.read && "font-semibold"
  ) }, notification.title), /* @__PURE__ */ import_react10.default.createElement("p", { className: "text-sm text-gray-600 mt-1 line-clamp-2" }, notification.message)), /* @__PURE__ */ import_react10.default.createElement("div", { className: "flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity" }, !notification.read && onMarkRead && /* @__PURE__ */ import_react10.default.createElement(
    EnhancedButton,
    {
      variant: "ghost",
      size: "icon-sm",
      onClick: () => onMarkRead(notification.id),
      className: "h-6 w-6"
    },
    /* @__PURE__ */ import_react10.default.createElement(import_lucide_react29.Check, { className: "h-3 w-3" })
  ), onDismiss && /* @__PURE__ */ import_react10.default.createElement(
    EnhancedButton,
    {
      variant: "ghost",
      size: "icon-sm",
      onClick: () => onDismiss(notification.id),
      className: "h-6 w-6"
    },
    /* @__PURE__ */ import_react10.default.createElement(import_lucide_react29.X, { className: "h-3 w-3" })
  ))), /* @__PURE__ */ import_react10.default.createElement("div", { className: "flex items-center justify-between mt-2" }, /* @__PURE__ */ import_react10.default.createElement("span", { className: "text-xs text-gray-500 flex items-center gap-1" }, /* @__PURE__ */ import_react10.default.createElement(import_lucide_react29.Clock, { className: "h-3 w-3" }), formatTime(notification.timestamp)), !notification.read && /* @__PURE__ */ import_react10.default.createElement("div", { className: "h-2 w-2 bg-primary-500 rounded-full" })), notification.actions && notification.actions.length > 0 && /* @__PURE__ */ import_react10.default.createElement("div", { className: "flex gap-2 mt-3" }, notification.actions.map((action, index) => /* @__PURE__ */ import_react10.default.createElement(
    EnhancedButton,
    {
      key: index,
      variant: action.variant || "outline",
      size: "sm",
      onClick: action.onClick,
      className: "text-xs"
    },
    action.label
  ))))));
}
function NotificationBell({
  count: count2 = 0,
  onClick,
  className,
  variant = "default"
}) {
  return /* @__PURE__ */ import_react10.default.createElement(
    EnhancedButton,
    {
      variant: variant === "minimal" ? "ghost" : "outline",
      size: "icon",
      onClick,
      className: cn("relative", className)
    },
    /* @__PURE__ */ import_react10.default.createElement(import_lucide_react29.Bell, { className: cn(
      "h-5 w-5",
      count2 > 0 && "animate-pulse-soft"
    ) }),
    count2 > 0 && /* @__PURE__ */ import_react10.default.createElement("span", { className: "absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-scale-in" }, count2 > 99 ? "99+" : count2)
  );
}
function NotificationPanel({
  notifications,
  onMarkRead,
  onMarkAllRead,
  onDismiss,
  onClearAll,
  className,
  maxHeight = 400
}) {
  const unreadCount = notifications.filter((n) => !n.read).length;
  return /* @__PURE__ */ import_react10.default.createElement(EnhancedCard, { variant: "elevated", className: cn("w-full max-w-md", className) }, /* @__PURE__ */ import_react10.default.createElement(EnhancedCardHeader, null, /* @__PURE__ */ import_react10.default.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ import_react10.default.createElement(EnhancedCardTitle, { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react10.default.createElement(import_lucide_react29.Bell, { className: "h-5 w-5" }), "Notifications", unreadCount > 0 && /* @__PURE__ */ import_react10.default.createElement("span", { className: "bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center" }, unreadCount)), /* @__PURE__ */ import_react10.default.createElement("div", { className: "flex items-center gap-1" }, unreadCount > 0 && onMarkAllRead && /* @__PURE__ */ import_react10.default.createElement(
    EnhancedButton,
    {
      variant: "ghost",
      size: "sm",
      onClick: onMarkAllRead,
      className: "text-xs"
    },
    "Mark all read"
  ), notifications.length > 0 && onClearAll && /* @__PURE__ */ import_react10.default.createElement(
    EnhancedButton,
    {
      variant: "ghost",
      size: "icon-sm",
      onClick: onClearAll,
      className: "h-6 w-6"
    },
    /* @__PURE__ */ import_react10.default.createElement(import_lucide_react29.Trash2, { className: "h-3 w-3" })
  )))), /* @__PURE__ */ import_react10.default.createElement(EnhancedCardContent, { className: "p-0" }, notifications.length === 0 ? /* @__PURE__ */ import_react10.default.createElement("div", { className: "p-8 text-center text-gray-500" }, /* @__PURE__ */ import_react10.default.createElement(import_lucide_react29.Bell, { className: "h-12 w-12 mx-auto mb-3 text-gray-300" }), /* @__PURE__ */ import_react10.default.createElement("p", { className: "font-medium" }, "No notifications"), /* @__PURE__ */ import_react10.default.createElement("p", { className: "text-sm" }, "You're all caught up!")) : /* @__PURE__ */ import_react10.default.createElement(
    "div",
    {
      className: "divide-y divide-gray-200 overflow-y-auto",
      style: { maxHeight }
    },
    notifications.map((notification) => /* @__PURE__ */ import_react10.default.createElement(
      NotificationItem,
      {
        key: notification.id,
        notification,
        onMarkRead,
        onDismiss
      }
    ))
  )));
}
function ToastNotification({
  notification,
  duration = 5e3,
  onDismiss,
  position = "top-right",
  className
}) {
  const [isVisible, setIsVisible] = (0, import_react10.useState)(true);
  (0, import_react10.useEffect)(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(() => onDismiss == null ? void 0 : onDismiss(), 300);
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onDismiss]);
  const positionClasses = {
    "top-right": "top-4 right-4",
    "top-left": "top-4 left-4",
    "bottom-right": "bottom-4 right-4",
    "bottom-left": "bottom-4 left-4"
  };
  const getBgColor = () => {
    switch (notification.type) {
      case "success":
        return "bg-success-50 border-success-200";
      case "warning":
        return "bg-warning-50 border-warning-200";
      case "error":
        return "bg-error-50 border-error-200";
      default:
        return "bg-info-50 border-info-200";
    }
  };
  if (!isVisible) return null;
  return /* @__PURE__ */ import_react10.default.createElement("div", { className: cn(
    "fixed z-50 w-80 max-w-sm animate-slide-in-right",
    positionClasses[position],
    className
  ) }, /* @__PURE__ */ import_react10.default.createElement("div", { className: cn(
    "rounded-xl border shadow-lg p-4",
    getBgColor()
  ) }, /* @__PURE__ */ import_react10.default.createElement("div", { className: "flex items-start gap-3" }, /* @__PURE__ */ import_react10.default.createElement("div", { className: "flex-shrink-0 mt-0.5" }, notification.type === "success" && /* @__PURE__ */ import_react10.default.createElement(import_lucide_react29.CheckCircle, { className: "h-5 w-5 text-success-600" }), notification.type === "warning" && /* @__PURE__ */ import_react10.default.createElement(import_lucide_react29.AlertTriangle, { className: "h-5 w-5 text-warning-600" }), notification.type === "error" && /* @__PURE__ */ import_react10.default.createElement(import_lucide_react29.XCircle, { className: "h-5 w-5 text-error-600" }), notification.type === "info" && /* @__PURE__ */ import_react10.default.createElement(import_lucide_react29.Info, { className: "h-5 w-5 text-info-600" })), /* @__PURE__ */ import_react10.default.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ import_react10.default.createElement("h4", { className: "text-sm font-semibold text-gray-900" }, notification.title), /* @__PURE__ */ import_react10.default.createElement("p", { className: "text-sm text-gray-600 mt-1" }, notification.message), notification.actions && /* @__PURE__ */ import_react10.default.createElement("div", { className: "flex gap-2 mt-3" }, notification.actions.map((action, index) => /* @__PURE__ */ import_react10.default.createElement(
    EnhancedButton,
    {
      key: index,
      variant: action.variant || "outline",
      size: "sm",
      onClick: action.onClick,
      className: "text-xs"
    },
    action.label
  )))), /* @__PURE__ */ import_react10.default.createElement(
    EnhancedButton,
    {
      variant: "ghost",
      size: "icon-sm",
      onClick: () => {
        setIsVisible(false);
        setTimeout(() => onDismiss == null ? void 0 : onDismiss(), 300);
      },
      className: "h-6 w-6"
    },
    /* @__PURE__ */ import_react10.default.createElement(import_lucide_react29.X, { className: "h-3 w-3" })
  ))));
}
var NotificationContext = import_react10.default.createContext(void 0);
function NotificationProvider({ children }) {
  const [notifications, setNotifications] = (0, import_react10.useState)([]);
  const addNotification = (0, import_react10.useCallback)((notification) => {
    const newNotification = __spreadProps(__spreadValues({}, notification), {
      id: Date.now().toString(),
      timestamp: /* @__PURE__ */ new Date(),
      read: false
    });
    setNotifications((prev) => [newNotification, ...prev]);
  }, []);
  const removeNotification = (0, import_react10.useCallback)((id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);
  const markAsRead = (0, import_react10.useCallback)((id) => {
    setNotifications(
      (prev) => prev.map((n) => n.id === id ? __spreadProps(__spreadValues({}, n), { read: true }) : n)
    );
  }, []);
  const markAllAsRead = (0, import_react10.useCallback)(() => {
    setNotifications((prev) => prev.map((n) => __spreadProps(__spreadValues({}, n), { read: true })));
  }, []);
  const clearAll = (0, import_react10.useCallback)(() => {
    setNotifications([]);
  }, []);
  return /* @__PURE__ */ import_react10.default.createElement(NotificationContext.Provider, { value: {
    notifications,
    addNotification,
    removeNotification,
    markAsRead,
    markAllAsRead,
    clearAll
  } }, children);
}
function useNotifications() {
  const context = import_react10.default.useContext(NotificationContext);
  if (!context) {
    throw new Error("useNotifications must be used within a NotificationProvider");
  }
  return context;
}
function NotificationCenter({
  className,
  maxNotifications = 5
}) {
  const [isOpen, setIsOpen] = (0, import_react10.useState)(false);
  const { notifications, markAsRead, markAllAsRead, removeNotification, clearAll } = useNotifications();
  const unreadCount = notifications.filter((n) => !n.read).length;
  const displayNotifications = notifications.slice(0, maxNotifications);
  return /* @__PURE__ */ import_react10.default.createElement("div", { className: cn("relative", className) }, /* @__PURE__ */ import_react10.default.createElement(
    NotificationBell,
    {
      count: unreadCount,
      onClick: () => setIsOpen(!isOpen)
    }
  ), isOpen && /* @__PURE__ */ import_react10.default.createElement(import_react10.default.Fragment, null, /* @__PURE__ */ import_react10.default.createElement(
    "div",
    {
      className: "fixed inset-0 z-30",
      onClick: () => setIsOpen(false)
    }
  ), /* @__PURE__ */ import_react10.default.createElement("div", { className: "absolute top-full right-0 mt-2 z-40 animate-scale-in" }, /* @__PURE__ */ import_react10.default.createElement(
    NotificationPanel,
    {
      notifications: displayNotifications,
      onMarkRead: markAsRead,
      onMarkAllRead: markAllAsRead,
      onDismiss: removeNotification,
      onClearAll: clearAll
    }
  ))));
}

// src/components/scroll-animations.tsx
var import_react11 = __toESM(require("react"));
function ScrollReveal({
  children,
  direction = "up",
  delay = 0,
  duration = 600,
  threshold = 0.1,
  className,
  once = true
}) {
  const [isVisible, setIsVisible] = (0, import_react11.useState)(false);
  const [hasBeenVisible, setHasBeenVisible] = (0, import_react11.useState)(false);
  const ref = (0, import_react11.useRef)(null);
  (0, import_react11.useEffect)(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!hasBeenVisible || !once) {
            setTimeout(() => {
              setIsVisible(true);
              setHasBeenVisible(true);
            }, delay);
          }
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold }
    );
    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [delay, threshold, once, hasBeenVisible]);
  const getTransformClasses = () => {
    const baseClasses = "transition-all ease-out";
    if (!isVisible) {
      switch (direction) {
        case "up":
          return `${baseClasses} opacity-0 translate-y-8`;
        case "down":
          return `${baseClasses} opacity-0 -translate-y-8`;
        case "left":
          return `${baseClasses} opacity-0 translate-x-8`;
        case "right":
          return `${baseClasses} opacity-0 -translate-x-8`;
        case "fade":
          return `${baseClasses} opacity-0`;
        default:
          return `${baseClasses} opacity-0 translate-y-8`;
      }
    }
    return `${baseClasses} opacity-100 translate-x-0 translate-y-0`;
  };
  return /* @__PURE__ */ import_react11.default.createElement(
    "div",
    {
      ref,
      className: cn(getTransformClasses(), className),
      style: { transitionDuration: `${duration}ms` }
    },
    children
  );
}
function StaggeredList({
  children,
  staggerDelay = 100,
  className
}) {
  return /* @__PURE__ */ import_react11.default.createElement("div", { className: cn("space-y-4", className) }, children.map((child, index) => /* @__PURE__ */ import_react11.default.createElement(
    ScrollReveal,
    {
      key: index,
      delay: index * staggerDelay,
      direction: "up"
    },
    child
  )));
}
function Parallax({
  children,
  speed = 0.5,
  className
}) {
  const [offset, setOffset] = (0, import_react11.useState)(0);
  const ref = (0, import_react11.useRef)(null);
  (0, import_react11.useEffect)(() => {
    const handleScroll = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        const scrolled = window.pageYOffset;
        const rate = scrolled * speed;
        setOffset(rate);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [speed]);
  return /* @__PURE__ */ import_react11.default.createElement(
    "div",
    {
      ref,
      className: cn("relative overflow-hidden", className),
      style: {
        transform: `translateY(${offset}px)`
      }
    },
    children
  );
}

// src/hooks/use-responsive.ts
var import_react12 = require("react");
var breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536
};
function useResponsive() {
  const [windowSize, setWindowSize] = (0, import_react12.useState)({
    width: typeof window !== "undefined" ? window.innerWidth : 0,
    height: typeof window !== "undefined" ? window.innerHeight : 0
  });
  (0, import_react12.useEffect)(() => {
    function handleResize() {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    }
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  const isMobile = windowSize.width < breakpoints.md;
  const isTablet = windowSize.width >= breakpoints.md && windowSize.width < breakpoints.lg;
  const isDesktop = windowSize.width >= breakpoints.lg;
  const isLargeDesktop = windowSize.width >= breakpoints.xl;
  const isBreakpoint = (breakpoint) => {
    return windowSize.width >= breakpoints[breakpoint];
  };
  const isBetween = (min, max) => {
    return windowSize.width >= breakpoints[min] && windowSize.width < breakpoints[max];
  };
  return {
    windowSize,
    isMobile,
    isTablet,
    isDesktop,
    isLargeDesktop,
    isBreakpoint,
    isBetween,
    breakpoints
  };
}
function useMediaQuery(query) {
  const [matches, setMatches] = (0, import_react12.useState)(false);
  (0, import_react12.useEffect)(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }
    const listener = () => setMatches(media.matches);
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, [matches, query]);
  return matches;
}
function useTouchDevice() {
  const [isTouch, setIsTouch] = (0, import_react12.useState)(false);
  (0, import_react12.useEffect)(() => {
    const checkTouch = () => {
      setIsTouch(
        "ontouchstart" in window || navigator.maxTouchPoints > 0 || // @ts-ignore
        navigator.msMaxTouchPoints > 0
      );
    };
    checkTouch();
    window.addEventListener("resize", checkTouch);
    return () => window.removeEventListener("resize", checkTouch);
  }, []);
  return isTouch;
}
function useOrientation() {
  const [orientation, setOrientation] = (0, import_react12.useState)("portrait");
  (0, import_react12.useEffect)(() => {
    const updateOrientation = () => {
      setOrientation(window.innerHeight > window.innerWidth ? "portrait" : "landscape");
    };
    updateOrientation();
    window.addEventListener("resize", updateOrientation);
    window.addEventListener("orientationchange", updateOrientation);
    return () => {
      window.removeEventListener("resize", updateOrientation);
      window.removeEventListener("orientationchange", updateOrientation);
    };
  }, []);
  return orientation;
}
function useSafeArea() {
  const [safeArea, setSafeArea] = (0, import_react12.useState)({
    top: 0,
    right: 0,
    bottom: 0,
    left: 0
  });
  (0, import_react12.useEffect)(() => {
    const updateSafeArea = () => {
      const style = getComputedStyle(document.documentElement);
      setSafeArea({
        top: parseInt(style.getPropertyValue("env(safe-area-inset-top)") || "0"),
        right: parseInt(style.getPropertyValue("env(safe-area-inset-right)") || "0"),
        bottom: parseInt(style.getPropertyValue("env(safe-area-inset-bottom)") || "0"),
        left: parseInt(style.getPropertyValue("env(safe-area-inset-left)") || "0")
      });
    };
    updateSafeArea();
    window.addEventListener("resize", updateSafeArea);
    window.addEventListener("orientationchange", updateSafeArea);
    return () => {
      window.removeEventListener("resize", updateSafeArea);
      window.removeEventListener("orientationchange", updateSafeArea);
    };
  }, []);
  return safeArea;
}
function useReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = (0, import_react12.useState)(false);
  (0, import_react12.useEffect)(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const handleChange = (e) => {
      setPrefersReducedMotion(e.matches);
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);
  return prefersReducedMotion;
}

// src/components/core/command-center.tsx
var import_react13 = __toESM(require("react"));
var import_framer_motion = require("framer-motion");
var import_lucide_react30 = require("lucide-react");
function CommandCenter({ className }) {
  const [searchQuery, setSearchQuery] = (0, import_react13.useState)("");
  const [isSearchOpen, setIsSearchOpen] = (0, import_react13.useState)(false);
  const [quickActions] = (0, import_react13.useState)([
    {
      id: "1",
      title: "Process Payments",
      description: "Handle pending rent payments",
      icon: /* @__PURE__ */ import_react13.default.createElement(import_lucide_react30.TrendingUp, { className: "h-4 w-4" }),
      action: () => console.log("Process payments"),
      priority: "high"
    },
    {
      id: "2",
      title: "Review Applications",
      description: "New tenant applications pending",
      icon: /* @__PURE__ */ import_react13.default.createElement(import_lucide_react30.CheckCircle, { className: "h-4 w-4" }),
      action: () => console.log("Review applications"),
      priority: "medium"
    },
    {
      id: "3",
      title: "Maintenance Alerts",
      description: "3 urgent work orders",
      icon: /* @__PURE__ */ import_react13.default.createElement(import_lucide_react30.AlertCircle, { className: "h-4 w-4" }),
      action: () => console.log("View maintenance"),
      priority: "high"
    },
    {
      id: "4",
      title: "Quick Reports",
      description: "Generate daily summary",
      icon: /* @__PURE__ */ import_react13.default.createElement(import_lucide_react30.Zap, { className: "h-4 w-4" }),
      action: () => console.log("Generate reports"),
      priority: "low"
    }
  ]);
  const [activities] = (0, import_react13.useState)([
    {
      id: "1",
      type: "success",
      message: "Rent payment processed for Unit 2A",
      timestamp: new Date(Date.now() - 5 * 60 * 1e3),
      priority: "medium"
    },
    {
      id: "2",
      type: "warning",
      message: "Maintenance request escalated",
      timestamp: new Date(Date.now() - 15 * 60 * 1e3),
      priority: "high"
    },
    {
      id: "3",
      type: "info",
      message: "New tenant application received",
      timestamp: new Date(Date.now() - 30 * 60 * 1e3),
      priority: "medium"
    }
  ]);
  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800 border-red-200";
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "low":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };
  const getTypeIcon = (type) => {
    switch (type) {
      case "success":
        return /* @__PURE__ */ import_react13.default.createElement(import_lucide_react30.CheckCircle, { className: "h-4 w-4 text-green-500" });
      case "warning":
        return /* @__PURE__ */ import_react13.default.createElement(import_lucide_react30.AlertCircle, { className: "h-4 w-4 text-yellow-500" });
      case "error":
        return /* @__PURE__ */ import_react13.default.createElement(import_lucide_react30.AlertCircle, { className: "h-4 w-4 text-red-500" });
      case "info":
        return /* @__PURE__ */ import_react13.default.createElement(import_lucide_react30.Clock, { className: "h-4 w-4 text-blue-500" });
      default:
        return /* @__PURE__ */ import_react13.default.createElement(import_lucide_react30.Clock, { className: "h-4 w-4 text-gray-500" });
    }
  };
  const formatTimeAgo = (date) => {
    const now = /* @__PURE__ */ new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1e3 * 60));
    if (diffInMinutes < 1) return "Just now";
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };
  return /* @__PURE__ */ import_react13.default.createElement("div", { className: `space-y-6 ${className}` }, /* @__PURE__ */ import_react13.default.createElement("div", { className: "relative" }, /* @__PURE__ */ import_react13.default.createElement("div", { className: "flex items-center space-x-4" }, /* @__PURE__ */ import_react13.default.createElement("div", { className: "relative flex-1" }, /* @__PURE__ */ import_react13.default.createElement(import_lucide_react30.Search, { className: "absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" }), /* @__PURE__ */ import_react13.default.createElement(
    Input,
    {
      placeholder: "Search properties, tenants, reports...",
      value: searchQuery,
      onChange: (e) => setSearchQuery(e.target.value),
      className: "pl-10 h-12 text-lg"
    }
  )), /* @__PURE__ */ import_react13.default.createElement(
    Button,
    {
      onClick: () => setIsSearchOpen(!isSearchOpen),
      variant: "outline",
      size: "lg",
      className: "h-12 px-6"
    },
    /* @__PURE__ */ import_react13.default.createElement(import_lucide_react30.Command, { className: "h-4 w-4 mr-2" }),
    "Quick Actions"
  ))), /* @__PURE__ */ import_react13.default.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" }, /* @__PURE__ */ import_react13.default.createElement(import_framer_motion.AnimatePresence, null, quickActions.map((action, index) => /* @__PURE__ */ import_react13.default.createElement(
    import_framer_motion.motion.div,
    {
      key: action.id,
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: index * 0.1 }
    },
    /* @__PURE__ */ import_react13.default.createElement(Card, { className: "hover:shadow-lg transition-all duration-300 cursor-pointer group border-l-4 border-l-primary/20 hover:border-l-primary/60" }, /* @__PURE__ */ import_react13.default.createElement(CardHeader, { className: "pb-3" }, /* @__PURE__ */ import_react13.default.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ import_react13.default.createElement("div", { className: "p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors" }, action.icon), /* @__PURE__ */ import_react13.default.createElement(
      Badge,
      {
        variant: "secondary",
        className: `${getPriorityColor(action.priority)} text-xs`
      },
      action.priority
    )), /* @__PURE__ */ import_react13.default.createElement(CardTitle, { className: "text-lg group-hover:text-primary transition-colors" }, action.title)), /* @__PURE__ */ import_react13.default.createElement(CardContent, null, /* @__PURE__ */ import_react13.default.createElement("p", { className: "text-sm text-muted-foreground mb-4" }, action.description), /* @__PURE__ */ import_react13.default.createElement(
      Button,
      {
        onClick: action.action,
        className: "w-full group-hover:bg-primary group-hover:text-white transition-all",
        variant: "outline"
      },
      "Take Action"
    )))
  )))), /* @__PURE__ */ import_react13.default.createElement(Card, null, /* @__PURE__ */ import_react13.default.createElement(CardHeader, null, /* @__PURE__ */ import_react13.default.createElement(CardTitle, { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react13.default.createElement(import_lucide_react30.Clock, { className: "h-5 w-5" }), "Real-time Activity Feed")), /* @__PURE__ */ import_react13.default.createElement(CardContent, null, /* @__PURE__ */ import_react13.default.createElement("div", { className: "space-y-4" }, /* @__PURE__ */ import_react13.default.createElement(import_framer_motion.AnimatePresence, null, activities.map((activity, index) => /* @__PURE__ */ import_react13.default.createElement(
    import_framer_motion.motion.div,
    {
      key: activity.id,
      initial: { opacity: 0, x: -20 },
      animate: { opacity: 1, x: 0 },
      transition: { delay: index * 0.1 },
      className: "flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
    },
    /* @__PURE__ */ import_react13.default.createElement("div", { className: "flex-shrink-0 mt-1" }, getTypeIcon(activity.type)),
    /* @__PURE__ */ import_react13.default.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ import_react13.default.createElement("p", { className: "text-sm font-medium text-foreground" }, activity.message), /* @__PURE__ */ import_react13.default.createElement("div", { className: "flex items-center space-x-2 mt-1" }, /* @__PURE__ */ import_react13.default.createElement("span", { className: "text-xs text-muted-foreground" }, formatTimeAgo(activity.timestamp)), /* @__PURE__ */ import_react13.default.createElement(
      Badge,
      {
        variant: "secondary",
        className: `${getPriorityColor(activity.priority)} text-xs`
      },
      activity.priority
    )))
  )))))));
}

// src/components/core/investment-dashboard.tsx
var import_react14 = __toESM(require("react"));
var import_framer_motion2 = require("framer-motion");
var import_lucide_react31 = require("lucide-react");
function InvestmentDashboard({ className }) {
  const [selectedTimeframe, setSelectedTimeframe] = (0, import_react14.useState)("3M");
  const [selectedProperty, setSelectedProperty] = (0, import_react14.useState)(null);
  const properties = [
    {
      id: "1",
      name: "Sunset Apartments",
      address: "123 Main St, Downtown",
      type: "residential",
      occupancy: 95,
      monthlyRevenue: 45e3,
      monthlyExpenses: 18e3,
      roi: 12.5,
      status: "performing",
      image: "/api/placeholder/300/200"
    },
    {
      id: "2",
      name: "Business Plaza",
      address: "456 Oak Ave, Midtown",
      type: "commercial",
      occupancy: 88,
      monthlyRevenue: 75e3,
      monthlyExpenses: 25e3,
      roi: 15.2,
      status: "performing",
      image: "/api/placeholder/300/200"
    },
    {
      id: "3",
      name: "Riverside Complex",
      address: "789 River Rd, Suburbs",
      type: "mixed",
      occupancy: 72,
      monthlyRevenue: 38e3,
      monthlyExpenses: 22e3,
      roi: 8.9,
      status: "underperforming",
      image: "/api/placeholder/300/200"
    }
  ];
  const financialMetrics = [
    {
      label: "Total Portfolio Value",
      value: "$2,450,000",
      change: 8.5,
      trend: "up",
      format: "currency"
    },
    {
      label: "Monthly Cash Flow",
      value: "$158,000",
      change: 12.3,
      trend: "up",
      format: "currency"
    },
    {
      label: "Average ROI",
      value: "12.2%",
      change: -1.8,
      trend: "down",
      format: "percentage"
    },
    {
      label: "Occupancy Rate",
      value: "85%",
      change: 2.1,
      trend: "up",
      format: "percentage"
    }
  ];
  const getStatusColor = (status) => {
    switch (status) {
      case "performing":
        return "bg-green-100 text-green-800 border-green-200";
      case "underperforming":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "vacant":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };
  const getPropertyTypeIcon = (type) => {
    switch (type) {
      case "residential":
        return /* @__PURE__ */ import_react14.default.createElement(import_lucide_react31.Users, { className: "h-4 w-4" });
      case "commercial":
        return /* @__PURE__ */ import_react14.default.createElement(import_lucide_react31.Building, { className: "h-4 w-4" });
      case "mixed":
        return /* @__PURE__ */ import_react14.default.createElement(import_lucide_react31.BarChart3, { className: "h-4 w-4" });
      default:
        return /* @__PURE__ */ import_react14.default.createElement(import_lucide_react31.Building, { className: "h-4 w-4" });
    }
  };
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };
  return /* @__PURE__ */ import_react14.default.createElement("div", { className: `space-y-6 ${className}` }, /* @__PURE__ */ import_react14.default.createElement("div", { className: "flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0" }, /* @__PURE__ */ import_react14.default.createElement("div", null, /* @__PURE__ */ import_react14.default.createElement("h1", { className: "text-3xl font-bold font-display text-foreground" }, "Investment Portfolio"), /* @__PURE__ */ import_react14.default.createElement("p", { className: "text-muted-foreground" }, "Track your property investments and financial performance")), /* @__PURE__ */ import_react14.default.createElement("div", { className: "flex space-x-2" }, ["1M", "3M", "6M", "1Y"].map((timeframe) => /* @__PURE__ */ import_react14.default.createElement(
    Button,
    {
      key: timeframe,
      variant: selectedTimeframe === timeframe ? "default" : "outline",
      size: "sm",
      onClick: () => setSelectedTimeframe(timeframe),
      className: "min-w-[60px]"
    },
    timeframe
  )))), /* @__PURE__ */ import_react14.default.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" }, /* @__PURE__ */ import_react14.default.createElement(import_framer_motion2.AnimatePresence, null, financialMetrics.map((metric, index) => /* @__PURE__ */ import_react14.default.createElement(
    import_framer_motion2.motion.div,
    {
      key: metric.label,
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: index * 0.1 }
    },
    /* @__PURE__ */ import_react14.default.createElement(Card, { className: "hover:shadow-lg transition-all duration-300" }, /* @__PURE__ */ import_react14.default.createElement(CardHeader, { className: "pb-3" }, /* @__PURE__ */ import_react14.default.createElement(CardTitle, { className: "text-sm font-medium text-muted-foreground" }, metric.label)), /* @__PURE__ */ import_react14.default.createElement(CardContent, null, /* @__PURE__ */ import_react14.default.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ import_react14.default.createElement("div", { className: "text-2xl font-bold text-foreground" }, metric.value), /* @__PURE__ */ import_react14.default.createElement("div", { className: `flex items-center space-x-1 ${metric.trend === "up" ? "text-green-600" : "text-red-600"}` }, metric.trend === "up" ? /* @__PURE__ */ import_react14.default.createElement(import_lucide_react31.ArrowUpRight, { className: "h-4 w-4" }) : /* @__PURE__ */ import_react14.default.createElement(import_lucide_react31.ArrowDownRight, { className: "h-4 w-4" }), /* @__PURE__ */ import_react14.default.createElement("span", { className: "text-sm font-medium" }, metric.change > 0 ? "+" : "", metric.change, "%")))))
  )))), /* @__PURE__ */ import_react14.default.createElement("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6" }, /* @__PURE__ */ import_react14.default.createElement("div", { className: "lg:col-span-2" }, /* @__PURE__ */ import_react14.default.createElement(Card, null, /* @__PURE__ */ import_react14.default.createElement(CardHeader, null, /* @__PURE__ */ import_react14.default.createElement(CardTitle, { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react14.default.createElement(import_lucide_react31.Building, { className: "h-5 w-5" }), "Portfolio Properties")), /* @__PURE__ */ import_react14.default.createElement(CardContent, null, /* @__PURE__ */ import_react14.default.createElement("div", { className: "space-y-4" }, properties.map((property, index) => /* @__PURE__ */ import_react14.default.createElement(
    import_framer_motion2.motion.div,
    {
      key: property.id,
      initial: { opacity: 0, x: -20 },
      animate: { opacity: 1, x: 0 },
      transition: { delay: index * 0.1 },
      className: `p-4 rounded-lg border-2 transition-all duration-300 cursor-pointer hover:shadow-md ${selectedProperty === property.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/30"}`,
      onClick: () => setSelectedProperty(property.id)
    },
    /* @__PURE__ */ import_react14.default.createElement("div", { className: "flex items-start space-x-4" }, /* @__PURE__ */ import_react14.default.createElement("div", { className: "w-20 h-20 rounded-lg bg-muted flex items-center justify-center" }, getPropertyTypeIcon(property.type)), /* @__PURE__ */ import_react14.default.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ import_react14.default.createElement("div", { className: "flex items-start justify-between" }, /* @__PURE__ */ import_react14.default.createElement("div", null, /* @__PURE__ */ import_react14.default.createElement("h3", { className: "font-semibold text-foreground" }, property.name), /* @__PURE__ */ import_react14.default.createElement("p", { className: "text-sm text-muted-foreground" }, property.address)), /* @__PURE__ */ import_react14.default.createElement(
      Badge,
      {
        variant: "secondary",
        className: getStatusColor(property.status)
      },
      property.status
    )), /* @__PURE__ */ import_react14.default.createElement("div", { className: "grid grid-cols-2 gap-4 mt-3" }, /* @__PURE__ */ import_react14.default.createElement("div", null, /* @__PURE__ */ import_react14.default.createElement("p", { className: "text-xs text-muted-foreground" }, "Monthly Revenue"), /* @__PURE__ */ import_react14.default.createElement("p", { className: "font-medium text-foreground" }, formatCurrency(property.monthlyRevenue))), /* @__PURE__ */ import_react14.default.createElement("div", null, /* @__PURE__ */ import_react14.default.createElement("p", { className: "text-xs text-muted-foreground" }, "ROI"), /* @__PURE__ */ import_react14.default.createElement("p", { className: "font-medium text-foreground" }, property.roi, "%"))), /* @__PURE__ */ import_react14.default.createElement("div", { className: "mt-3" }, /* @__PURE__ */ import_react14.default.createElement("div", { className: "flex items-center justify-between text-sm mb-1" }, /* @__PURE__ */ import_react14.default.createElement("span", { className: "text-muted-foreground" }, "Occupancy"), /* @__PURE__ */ import_react14.default.createElement("span", { className: "font-medium" }, property.occupancy, "%")), /* @__PURE__ */ import_react14.default.createElement("div", { className: "w-full bg-gray-200 rounded-full h-2" }, /* @__PURE__ */ import_react14.default.createElement(
      "div",
      {
        className: "bg-blue-500 h-2 rounded-full transition-all duration-300",
        style: { width: `${property.occupancy}%` }
      }
    )))))
  )))))), /* @__PURE__ */ import_react14.default.createElement("div", { className: "space-y-6" }, /* @__PURE__ */ import_react14.default.createElement(Card, null, /* @__PURE__ */ import_react14.default.createElement(CardHeader, null, /* @__PURE__ */ import_react14.default.createElement(CardTitle, { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react14.default.createElement(import_lucide_react31.TrendingUp, { className: "h-5 w-5" }), "Market Insights")), /* @__PURE__ */ import_react14.default.createElement(CardContent, null, /* @__PURE__ */ import_react14.default.createElement("div", { className: "space-y-4" }, /* @__PURE__ */ import_react14.default.createElement("div", { className: "p-3 rounded-lg bg-green-50 border border-green-200" }, /* @__PURE__ */ import_react14.default.createElement("div", { className: "flex items-center space-x-2" }, /* @__PURE__ */ import_react14.default.createElement(import_lucide_react31.TrendingUp, { className: "h-4 w-4 text-green-600" }), /* @__PURE__ */ import_react14.default.createElement("span", { className: "text-sm font-medium text-green-800" }, "Market is up 5.2% this quarter"))), /* @__PURE__ */ import_react14.default.createElement("div", { className: "p-3 rounded-lg bg-blue-50 border border-blue-200" }, /* @__PURE__ */ import_react14.default.createElement("div", { className: "flex items-center space-x-2" }, /* @__PURE__ */ import_react14.default.createElement(import_lucide_react31.BarChart3, { className: "h-4 w-4 text-blue-600" }), /* @__PURE__ */ import_react14.default.createElement("span", { className: "text-sm font-medium text-blue-800" }, "Rental demand increased 12%"))), /* @__PURE__ */ import_react14.default.createElement("div", { className: "p-3 rounded-lg bg-purple-50 border border-purple-200" }, /* @__PURE__ */ import_react14.default.createElement("div", { className: "flex items-center space-x-2" }, /* @__PURE__ */ import_react14.default.createElement(import_lucide_react31.PieChart, { className: "h-4 w-4 text-purple-600" }), /* @__PURE__ */ import_react14.default.createElement("span", { className: "text-sm font-medium text-purple-800" }, "Your portfolio outperforms market by 3.1%")))))), /* @__PURE__ */ import_react14.default.createElement(Card, null, /* @__PURE__ */ import_react14.default.createElement(CardHeader, null, /* @__PURE__ */ import_react14.default.createElement(CardTitle, { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react14.default.createElement(import_lucide_react31.DollarSign, { className: "h-5 w-5" }), "Quick Actions")), /* @__PURE__ */ import_react14.default.createElement(CardContent, null, /* @__PURE__ */ import_react14.default.createElement("div", { className: "space-y-3" }, /* @__PURE__ */ import_react14.default.createElement(Button, { className: "w-full justify-start", variant: "outline" }, /* @__PURE__ */ import_react14.default.createElement(import_lucide_react31.Eye, { className: "h-4 w-4 mr-2" }), "View Detailed Reports"), /* @__PURE__ */ import_react14.default.createElement(Button, { className: "w-full justify-start", variant: "outline" }, /* @__PURE__ */ import_react14.default.createElement(import_lucide_react31.Download, { className: "h-4 w-4 mr-2" }), "Export Portfolio Data"), /* @__PURE__ */ import_react14.default.createElement(Button, { className: "w-full justify-start", variant: "outline" }, /* @__PURE__ */ import_react14.default.createElement(import_lucide_react31.Share2, { className: "h-4 w-4 mr-2" }), "Share with Investors")))))));
}

// src/components/core/resident-dashboard.tsx
var import_react15 = __toESM(require("react"));
var import_framer_motion3 = require("framer-motion");
var import_lucide_react32 = require("lucide-react");
function ResidentDashboard({ className }) {
  const [selectedTab, setSelectedTab] = (0, import_react15.useState)("overview");
  const serviceRequests = [
    {
      id: "1",
      title: "Kitchen Sink Clogged",
      description: "Water is backing up in the kitchen sink",
      status: "in-progress",
      priority: "medium",
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1e3),
      estimatedCompletion: new Date(Date.now() + 1 * 24 * 60 * 60 * 1e3),
      category: "plumbing"
    },
    {
      id: "2",
      title: "AC Not Cooling",
      description: "Air conditioning unit not providing cool air",
      status: "pending",
      priority: "high",
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1e3),
      category: "hvac"
    },
    {
      id: "3",
      title: "Light Bulb Replacement",
      description: "Need new light bulbs in living room",
      status: "completed",
      priority: "low",
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1e3),
      category: "general"
    }
  ];
  const announcements = [
    {
      id: "1",
      title: "Pool Maintenance Tomorrow",
      content: "The pool will be closed for maintenance from 9 AM to 2 PM tomorrow.",
      type: "maintenance",
      postedAt: new Date(Date.now() - 2 * 60 * 60 * 1e3),
      author: "Property Manager",
      isPinned: true
    },
    {
      id: "2",
      title: "Community BBQ This Weekend",
      content: "Join us for our monthly community BBQ this Saturday at 4 PM!",
      type: "event",
      postedAt: new Date(Date.now() - 6 * 60 * 60 * 1e3),
      author: "Community Events",
      isPinned: false
    },
    {
      id: "3",
      title: "New Package Delivery System",
      content: "We've installed a new secure package delivery system in the lobby.",
      type: "info",
      postedAt: new Date(Date.now() - 12 * 60 * 60 * 1e3),
      author: "Property Manager",
      isPinned: false
    }
  ];
  const paymentInfo = {
    amount: 1250,
    dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1e3),
    status: "pending",
    method: "credit-card"
  };
  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 border-green-200";
      case "in-progress":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "cancelled":
        return "bg-gray-100 text-gray-800 border-gray-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };
  const getPriorityColor = (priority) => {
    switch (priority) {
      case "urgent":
        return "bg-red-100 text-red-800 border-red-200";
      case "high":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "low":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };
  const getCategoryIcon = (category) => {
    switch (category) {
      case "plumbing":
        return /* @__PURE__ */ import_react15.default.createElement(import_lucide_react32.Wrench, { className: "h-4 w-4" });
      case "electrical":
        return /* @__PURE__ */ import_react15.default.createElement(import_lucide_react32.Wrench, { className: "h-4 w-4" });
      case "hvac":
        return /* @__PURE__ */ import_react15.default.createElement(import_lucide_react32.Wrench, { className: "h-4 w-4" });
      case "emergency":
        return /* @__PURE__ */ import_react15.default.createElement(import_lucide_react32.AlertCircle, { className: "h-4 w-4" });
      default:
        return /* @__PURE__ */ import_react15.default.createElement(import_lucide_react32.Wrench, { className: "h-4 w-4" });
    }
  };
  const getAnnouncementIcon = (type) => {
    switch (type) {
      case "event":
        return /* @__PURE__ */ import_react15.default.createElement(import_lucide_react32.Calendar, { className: "h-4 w-4" });
      case "maintenance":
        return /* @__PURE__ */ import_react15.default.createElement(import_lucide_react32.Wrench, { className: "h-4 w-4" });
      case "emergency":
        return /* @__PURE__ */ import_react15.default.createElement(import_lucide_react32.AlertCircle, { className: "h-4 w-4" });
      case "info":
        return /* @__PURE__ */ import_react15.default.createElement(import_lucide_react32.Info, { className: "h-4 w-4" });
      default:
        return /* @__PURE__ */ import_react15.default.createElement(import_lucide_react32.Info, { className: "h-4 w-4" });
    }
  };
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };
  const formatDate = (date) => {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit"
    }).format(date);
  };
  const daysUntilDue = Math.ceil((paymentInfo.dueDate.getTime() - Date.now()) / (1e3 * 60 * 60 * 24));
  return /* @__PURE__ */ import_react15.default.createElement("div", { className: `space-y-6 ${className}` }, /* @__PURE__ */ import_react15.default.createElement("div", { className: "bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-6 text-white" }, /* @__PURE__ */ import_react15.default.createElement("div", { className: "flex items-center space-x-4" }, /* @__PURE__ */ import_react15.default.createElement(Avatar, { className: "h-16 w-16 border-4 border-white/20" }, /* @__PURE__ */ import_react15.default.createElement(AvatarImage, { src: "/api/placeholder/64/64" }), /* @__PURE__ */ import_react15.default.createElement(AvatarFallback, { className: "text-lg font-semibold" }, "JD")), /* @__PURE__ */ import_react15.default.createElement("div", null, /* @__PURE__ */ import_react15.default.createElement("h1", { className: "text-2xl font-bold font-display" }, "Welcome back, John!"), /* @__PURE__ */ import_react15.default.createElement("p", { className: "text-primary-100" }, "Your home at Sunset Apartments - Unit 2A"), /* @__PURE__ */ import_react15.default.createElement("div", { className: "flex items-center space-x-2 mt-2" }, /* @__PURE__ */ import_react15.default.createElement(import_lucide_react32.MapPin, { className: "h-4 w-4" }), /* @__PURE__ */ import_react15.default.createElement("span", { className: "text-sm text-primary-100" }, "123 Main St, Downtown"))))), /* @__PURE__ */ import_react15.default.createElement("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4" }, /* @__PURE__ */ import_react15.default.createElement(Card, { className: "hover:shadow-lg transition-all duration-300" }, /* @__PURE__ */ import_react15.default.createElement(CardContent, { className: "p-4" }, /* @__PURE__ */ import_react15.default.createElement("div", { className: "flex items-center space-x-3" }, /* @__PURE__ */ import_react15.default.createElement("div", { className: "p-2 rounded-lg bg-green-100" }, /* @__PURE__ */ import_react15.default.createElement(import_lucide_react32.CheckCircle, { className: "h-5 w-5 text-green-600" })), /* @__PURE__ */ import_react15.default.createElement("div", null, /* @__PURE__ */ import_react15.default.createElement("p", { className: "text-sm text-muted-foreground" }, "Rent Status"), /* @__PURE__ */ import_react15.default.createElement("p", { className: "text-lg font-semibold text-foreground" }, paymentInfo.status === "paid" ? "Paid" : `${daysUntilDue} days left`))))), /* @__PURE__ */ import_react15.default.createElement(Card, { className: "hover:shadow-lg transition-all duration-300" }, /* @__PURE__ */ import_react15.default.createElement(CardContent, { className: "p-4" }, /* @__PURE__ */ import_react15.default.createElement("div", { className: "flex items-center space-x-3" }, /* @__PURE__ */ import_react15.default.createElement("div", { className: "p-2 rounded-lg bg-blue-100" }, /* @__PURE__ */ import_react15.default.createElement(import_lucide_react32.Wrench, { className: "h-5 w-5 text-blue-600" })), /* @__PURE__ */ import_react15.default.createElement("div", null, /* @__PURE__ */ import_react15.default.createElement("p", { className: "text-sm text-muted-foreground" }, "Active Requests"), /* @__PURE__ */ import_react15.default.createElement("p", { className: "text-lg font-semibold text-foreground" }, serviceRequests.filter((r) => r.status !== "completed").length))))), /* @__PURE__ */ import_react15.default.createElement(Card, { className: "hover:shadow-lg transition-all duration-300" }, /* @__PURE__ */ import_react15.default.createElement(CardContent, { className: "p-4" }, /* @__PURE__ */ import_react15.default.createElement("div", { className: "flex items-center space-x-3" }, /* @__PURE__ */ import_react15.default.createElement("div", { className: "p-2 rounded-lg bg-purple-100" }, /* @__PURE__ */ import_react15.default.createElement(import_lucide_react32.Bell, { className: "h-5 w-5 text-purple-600" })), /* @__PURE__ */ import_react15.default.createElement("div", null, /* @__PURE__ */ import_react15.default.createElement("p", { className: "text-sm text-muted-foreground" }, "New Updates"), /* @__PURE__ */ import_react15.default.createElement("p", { className: "text-lg font-semibold text-foreground" }, announcements.filter((a) => a.postedAt > new Date(Date.now() - 24 * 60 * 60 * 1e3)).length)))))), /* @__PURE__ */ import_react15.default.createElement("div", { className: "flex space-x-1 bg-muted p-1 rounded-lg" }, ["overview", "services", "community", "payments"].map((tab) => /* @__PURE__ */ import_react15.default.createElement(
    Button,
    {
      key: tab,
      variant: selectedTab === tab ? "default" : "ghost",
      size: "sm",
      onClick: () => setSelectedTab(tab),
      className: "flex-1 capitalize"
    },
    tab === "overview" && /* @__PURE__ */ import_react15.default.createElement(import_lucide_react32.Home, { className: "h-4 w-4 mr-2" }),
    tab === "services" && /* @__PURE__ */ import_react15.default.createElement(import_lucide_react32.Wrench, { className: "h-4 w-4 mr-2" }),
    tab === "community" && /* @__PURE__ */ import_react15.default.createElement(import_lucide_react32.MessageSquare, { className: "h-4 w-4 mr-2" }),
    tab === "payments" && /* @__PURE__ */ import_react15.default.createElement(import_lucide_react32.CreditCard, { className: "h-4 w-4 mr-2" }),
    tab
  ))), /* @__PURE__ */ import_react15.default.createElement(import_framer_motion3.AnimatePresence, { mode: "wait" }, selectedTab === "overview" && /* @__PURE__ */ import_react15.default.createElement(
    import_framer_motion3.motion.div,
    {
      key: "overview",
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -20 },
      className: "space-y-6"
    },
    /* @__PURE__ */ import_react15.default.createElement(Card, null, /* @__PURE__ */ import_react15.default.createElement(CardHeader, null, /* @__PURE__ */ import_react15.default.createElement(CardTitle, { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react15.default.createElement(import_lucide_react32.CreditCard, { className: "h-5 w-5" }), "Rent Payment")), /* @__PURE__ */ import_react15.default.createElement(CardContent, null, /* @__PURE__ */ import_react15.default.createElement("div", { className: "space-y-4" }, /* @__PURE__ */ import_react15.default.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ import_react15.default.createElement("span", { className: "text-2xl font-bold text-foreground" }, formatCurrency(paymentInfo.amount)), /* @__PURE__ */ import_react15.default.createElement(
      Badge,
      {
        variant: "secondary",
        className: paymentInfo.status === "paid" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
      },
      paymentInfo.status === "paid" ? "Paid" : "Due Soon"
    )), /* @__PURE__ */ import_react15.default.createElement("div", { className: "space-y-2" }, /* @__PURE__ */ import_react15.default.createElement("div", { className: "flex items-center justify-between text-sm" }, /* @__PURE__ */ import_react15.default.createElement("span", { className: "text-muted-foreground" }, "Due Date"), /* @__PURE__ */ import_react15.default.createElement("span", { className: "font-medium" }, paymentInfo.dueDate.toLocaleDateString())), /* @__PURE__ */ import_react15.default.createElement("div", { className: "flex items-center justify-between text-sm" }, /* @__PURE__ */ import_react15.default.createElement("span", { className: "text-muted-foreground" }, "Days Remaining"), /* @__PURE__ */ import_react15.default.createElement("span", { className: "font-medium" }, daysUntilDue))), paymentInfo.status !== "paid" && /* @__PURE__ */ import_react15.default.createElement(Button, { className: "w-full" }, "Pay Rent Now")))),
    /* @__PURE__ */ import_react15.default.createElement(Card, null, /* @__PURE__ */ import_react15.default.createElement(CardHeader, null, /* @__PURE__ */ import_react15.default.createElement(CardTitle, { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react15.default.createElement(import_lucide_react32.Wrench, { className: "h-5 w-5" }), "Recent Service Requests")), /* @__PURE__ */ import_react15.default.createElement(CardContent, null, /* @__PURE__ */ import_react15.default.createElement("div", { className: "space-y-3" }, serviceRequests.slice(0, 2).map((request) => /* @__PURE__ */ import_react15.default.createElement("div", { key: request.id, className: "flex items-center space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors" }, /* @__PURE__ */ import_react15.default.createElement("div", { className: "p-2 rounded-lg bg-muted" }, getCategoryIcon(request.category)), /* @__PURE__ */ import_react15.default.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ import_react15.default.createElement("p", { className: "font-medium text-foreground" }, request.title), /* @__PURE__ */ import_react15.default.createElement("p", { className: "text-sm text-muted-foreground" }, formatDate(request.createdAt))), /* @__PURE__ */ import_react15.default.createElement(Badge, { variant: "secondary", className: getStatusColor(request.status) }, request.status))), /* @__PURE__ */ import_react15.default.createElement(Button, { variant: "outline", className: "w-full" }, "View All Requests"))))
  ), selectedTab === "services" && /* @__PURE__ */ import_react15.default.createElement(
    import_framer_motion3.motion.div,
    {
      key: "services",
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -20 },
      className: "space-y-6"
    },
    /* @__PURE__ */ import_react15.default.createElement("div", { className: "flex justify-between items-center" }, /* @__PURE__ */ import_react15.default.createElement("h2", { className: "text-xl font-semibold" }, "Service Requests"), /* @__PURE__ */ import_react15.default.createElement(Button, null, /* @__PURE__ */ import_react15.default.createElement(import_lucide_react32.Wrench, { className: "h-4 w-4 mr-2" }), "New Request")),
    /* @__PURE__ */ import_react15.default.createElement("div", { className: "space-y-4" }, serviceRequests.map((request, index) => /* @__PURE__ */ import_react15.default.createElement(
      import_framer_motion3.motion.div,
      {
        key: request.id,
        initial: { opacity: 0, x: -20 },
        animate: { opacity: 1, x: 0 },
        transition: { delay: index * 0.1 }
      },
      /* @__PURE__ */ import_react15.default.createElement(Card, { className: "hover:shadow-md transition-all duration-300" }, /* @__PURE__ */ import_react15.default.createElement(CardContent, { className: "p-4" }, /* @__PURE__ */ import_react15.default.createElement("div", { className: "flex items-start space-x-4" }, /* @__PURE__ */ import_react15.default.createElement("div", { className: "p-3 rounded-lg bg-muted" }, getCategoryIcon(request.category)), /* @__PURE__ */ import_react15.default.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ import_react15.default.createElement("div", { className: "flex items-start justify-between" }, /* @__PURE__ */ import_react15.default.createElement("div", null, /* @__PURE__ */ import_react15.default.createElement("h3", { className: "font-semibold text-foreground" }, request.title), /* @__PURE__ */ import_react15.default.createElement("p", { className: "text-sm text-muted-foreground mt-1" }, request.description)), /* @__PURE__ */ import_react15.default.createElement("div", { className: "flex flex-col items-end space-y-2" }, /* @__PURE__ */ import_react15.default.createElement(Badge, { variant: "secondary", className: getStatusColor(request.status) }, request.status), /* @__PURE__ */ import_react15.default.createElement(Badge, { variant: "secondary", className: getPriorityColor(request.priority) }, request.priority))), /* @__PURE__ */ import_react15.default.createElement("div", { className: "flex items-center justify-between mt-3 text-sm text-muted-foreground" }, /* @__PURE__ */ import_react15.default.createElement("span", null, "Submitted ", formatDate(request.createdAt)), request.estimatedCompletion && /* @__PURE__ */ import_react15.default.createElement("span", null, "Estimated completion: ", formatDate(request.estimatedCompletion)))))))
    )))
  ), selectedTab === "community" && /* @__PURE__ */ import_react15.default.createElement(
    import_framer_motion3.motion.div,
    {
      key: "community",
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -20 },
      className: "space-y-6"
    },
    /* @__PURE__ */ import_react15.default.createElement("div", { className: "space-y-4" }, announcements.map((announcement, index) => /* @__PURE__ */ import_react15.default.createElement(
      import_framer_motion3.motion.div,
      {
        key: announcement.id,
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: index * 0.1 }
      },
      /* @__PURE__ */ import_react15.default.createElement(Card, { className: `hover:shadow-md transition-all duration-300 ${announcement.isPinned ? "border-l-4 border-l-primary" : ""}` }, /* @__PURE__ */ import_react15.default.createElement(CardContent, { className: "p-4" }, /* @__PURE__ */ import_react15.default.createElement("div", { className: "flex items-start space-x-3" }, /* @__PURE__ */ import_react15.default.createElement("div", { className: "p-2 rounded-lg bg-muted" }, getAnnouncementIcon(announcement.type)), /* @__PURE__ */ import_react15.default.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ import_react15.default.createElement("div", { className: "flex items-start justify-between" }, /* @__PURE__ */ import_react15.default.createElement("div", null, /* @__PURE__ */ import_react15.default.createElement("h3", { className: "font-semibold text-foreground flex items-center gap-2" }, announcement.title, announcement.isPinned && /* @__PURE__ */ import_react15.default.createElement(Badge, { variant: "secondary", className: "bg-primary/10 text-primary border-primary/20" }, "Pinned")), /* @__PURE__ */ import_react15.default.createElement("p", { className: "text-sm text-muted-foreground mt-1" }, announcement.content)), /* @__PURE__ */ import_react15.default.createElement(Badge, { variant: "secondary", className: "text-xs" }, announcement.type)), /* @__PURE__ */ import_react15.default.createElement("div", { className: "flex items-center justify-between mt-3 text-sm text-muted-foreground" }, /* @__PURE__ */ import_react15.default.createElement("span", null, "Posted by ", announcement.author), /* @__PURE__ */ import_react15.default.createElement("span", null, formatDate(announcement.postedAt)))))))
    )))
  ), selectedTab === "payments" && /* @__PURE__ */ import_react15.default.createElement(
    import_framer_motion3.motion.div,
    {
      key: "payments",
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -20 },
      className: "space-y-6"
    },
    /* @__PURE__ */ import_react15.default.createElement(Card, null, /* @__PURE__ */ import_react15.default.createElement(CardHeader, null, /* @__PURE__ */ import_react15.default.createElement(CardTitle, { className: "flex items-center gap-2" }, /* @__PURE__ */ import_react15.default.createElement(import_lucide_react32.CreditCard, { className: "h-5 w-5" }), "Payment Center")), /* @__PURE__ */ import_react15.default.createElement(CardContent, { className: "space-y-6" }, /* @__PURE__ */ import_react15.default.createElement("div", { className: "text-center p-6 bg-muted rounded-lg" }, /* @__PURE__ */ import_react15.default.createElement("p", { className: "text-sm text-muted-foreground mb-2" }, "Current Balance"), /* @__PURE__ */ import_react15.default.createElement("p", { className: "text-3xl font-bold text-foreground" }, formatCurrency(paymentInfo.amount)), /* @__PURE__ */ import_react15.default.createElement("p", { className: "text-sm text-muted-foreground mt-2" }, "Due ", paymentInfo.dueDate.toLocaleDateString())), /* @__PURE__ */ import_react15.default.createElement("div", null, /* @__PURE__ */ import_react15.default.createElement("h3", { className: "font-medium mb-3" }, "Payment Methods"), /* @__PURE__ */ import_react15.default.createElement("div", { className: "space-y-3" }, /* @__PURE__ */ import_react15.default.createElement(Button, { variant: "outline", className: "w-full justify-start" }, /* @__PURE__ */ import_react15.default.createElement(import_lucide_react32.CreditCard, { className: "h-4 w-4 mr-2" }), "Credit/Debit Card"), /* @__PURE__ */ import_react15.default.createElement(Button, { variant: "outline", className: "w-full justify-start" }, /* @__PURE__ */ import_react15.default.createElement(import_lucide_react32.Mail, { className: "h-4 w-4 mr-2" }), "Bank Transfer"), /* @__PURE__ */ import_react15.default.createElement(Button, { variant: "outline", className: "w-full justify-start" }, /* @__PURE__ */ import_react15.default.createElement(import_lucide_react32.FileText, { className: "h-4 w-4 mr-2" }), "Check"))), /* @__PURE__ */ import_react15.default.createElement("div", null, /* @__PURE__ */ import_react15.default.createElement("h3", { className: "font-medium mb-3" }, "Recent Payments"), /* @__PURE__ */ import_react15.default.createElement("div", { className: "space-y-2 text-sm" }, /* @__PURE__ */ import_react15.default.createElement("div", { className: "flex items-center justify-between p-2 rounded bg-muted/50" }, /* @__PURE__ */ import_react15.default.createElement("span", null, "March 2024"), /* @__PURE__ */ import_react15.default.createElement("span", { className: "text-green-600 font-medium" }, "$1,250.00")), /* @__PURE__ */ import_react15.default.createElement("div", { className: "flex items-center justify-between p-2 rounded bg-muted/50" }, /* @__PURE__ */ import_react15.default.createElement("span", null, "February 2024"), /* @__PURE__ */ import_react15.default.createElement("span", { className: "text-green-600 font-medium" }, "$1,250.00")), /* @__PURE__ */ import_react15.default.createElement("div", { className: "flex items-center justify-between p-2 rounded bg-muted/50" }, /* @__PURE__ */ import_react15.default.createElement("span", null, "January 2024"), /* @__PURE__ */ import_react15.default.createElement("span", { className: "text-green-600 font-medium" }, "$1,250.00"))))))
  )), /* @__PURE__ */ import_react15.default.createElement(Card, { className: "border-l-4 border-l-red-500" }, /* @__PURE__ */ import_react15.default.createElement(CardHeader, null, /* @__PURE__ */ import_react15.default.createElement(CardTitle, { className: "flex items-center gap-2 text-red-600" }, /* @__PURE__ */ import_react15.default.createElement(import_lucide_react32.Phone, { className: "h-5 w-5" }), "Emergency Contacts")), /* @__PURE__ */ import_react15.default.createElement(CardContent, null, /* @__PURE__ */ import_react15.default.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4" }, /* @__PURE__ */ import_react15.default.createElement("div", { className: "p-3 rounded-lg bg-red-50 border border-red-200" }, /* @__PURE__ */ import_react15.default.createElement("div", { className: "flex items-center space-x-2" }, /* @__PURE__ */ import_react15.default.createElement(import_lucide_react32.Phone, { className: "h-4 w-4 text-red-600" }), /* @__PURE__ */ import_react15.default.createElement("div", null, /* @__PURE__ */ import_react15.default.createElement("p", { className: "font-medium text-red-800" }, "Emergency Maintenance"), /* @__PURE__ */ import_react15.default.createElement("p", { className: "text-sm text-red-600" }, "(555) 123-4567")))), /* @__PURE__ */ import_react15.default.createElement("div", { className: "p-3 rounded-lg bg-blue-50 border border-blue-200" }, /* @__PURE__ */ import_react15.default.createElement("div", { className: "flex items-center space-x-2" }, /* @__PURE__ */ import_react15.default.createElement(import_lucide_react32.Mail, { className: "h-4 w-4 text-blue-600" }), /* @__PURE__ */ import_react15.default.createElement("div", null, /* @__PURE__ */ import_react15.default.createElement("p", { className: "font-medium text-blue-800" }, "Property Manager"), /* @__PURE__ */ import_react15.default.createElement("p", { className: "text-sm text-blue-600" }, "manager@aetherproperties.com"))))))));
}

// src/components/loading-states.tsx
var import_react16 = __toESM(require("react"));
function Skeleton2({
  className,
  variant = "default",
  width,
  height,
  lines = 1
}) {
  const baseClasses = "animate-skeleton bg-gradient-to-r from-neutral-200 via-neutral-100 to-neutral-200 bg-[length:200%_100%]";
  const variantClasses = {
    default: "rounded-lg",
    circular: "rounded-full",
    rectangular: "rounded-none",
    text: "rounded h-4"
  };
  if (variant === "text" && lines > 1) {
    return /* @__PURE__ */ import_react16.default.createElement("div", { className: cn("space-y-2", className) }, Array.from({ length: lines }).map((_, i) => /* @__PURE__ */ import_react16.default.createElement(
      "div",
      {
        key: i,
        className: cn(baseClasses, variantClasses.text),
        style: {
          width: i === lines - 1 ? "75%" : "100%",
          height: height || "1rem"
        }
      }
    )));
  }
  return /* @__PURE__ */ import_react16.default.createElement(
    "div",
    {
      className: cn(baseClasses, variantClasses[variant], className),
      style: {
        width: width || (variant === "circular" ? "40px" : "100%"),
        height: height || (variant === "circular" ? "40px" : "20px")
      }
    }
  );
}
function CardSkeleton({ className }) {
  return /* @__PURE__ */ import_react16.default.createElement("div", { className: cn("p-6 bg-white rounded-xl border border-neutral-200 shadow-sm", className) }, /* @__PURE__ */ import_react16.default.createElement("div", { className: "flex items-center gap-3 mb-4" }, /* @__PURE__ */ import_react16.default.createElement(Skeleton2, { variant: "circular", width: 40, height: 40 }), /* @__PURE__ */ import_react16.default.createElement("div", { className: "flex-1" }, /* @__PURE__ */ import_react16.default.createElement(Skeleton2, { variant: "text", width: "60%" }), /* @__PURE__ */ import_react16.default.createElement(Skeleton2, { variant: "text", width: "40%", className: "mt-2" }))), /* @__PURE__ */ import_react16.default.createElement(Skeleton2, { variant: "text", lines: 3 }), /* @__PURE__ */ import_react16.default.createElement("div", { className: "flex gap-2 mt-4" }, /* @__PURE__ */ import_react16.default.createElement(Skeleton2, { width: 80, height: 32 }), /* @__PURE__ */ import_react16.default.createElement(Skeleton2, { width: 100, height: 32 })));
}
function TableSkeleton({
  rows = 5,
  columns = 4,
  className
}) {
  return /* @__PURE__ */ import_react16.default.createElement("div", { className: cn("space-y-4", className) }, /* @__PURE__ */ import_react16.default.createElement("div", { className: "grid gap-4", style: { gridTemplateColumns: `repeat(${columns}, 1fr)` } }, Array.from({ length: columns }).map((_, i) => /* @__PURE__ */ import_react16.default.createElement(Skeleton2, { key: i, height: 20 }))), Array.from({ length: rows }).map((_, rowIndex) => /* @__PURE__ */ import_react16.default.createElement("div", { key: rowIndex, className: "grid gap-4", style: { gridTemplateColumns: `repeat(${columns}, 1fr)` } }, Array.from({ length: columns }).map((_2, colIndex) => /* @__PURE__ */ import_react16.default.createElement(Skeleton2, { key: colIndex, height: 16 })))));
}
function DashboardSkeleton({ className }) {
  return /* @__PURE__ */ import_react16.default.createElement("div", { className: cn("space-y-8", className) }, /* @__PURE__ */ import_react16.default.createElement("div", { className: "h-32 bg-gradient-to-r from-neutral-200 to-neutral-300 rounded-2xl animate-skeleton" }), /* @__PURE__ */ import_react16.default.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" }, Array.from({ length: 4 }).map((_, i) => /* @__PURE__ */ import_react16.default.createElement(CardSkeleton, { key: i }))), /* @__PURE__ */ import_react16.default.createElement("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6" }, /* @__PURE__ */ import_react16.default.createElement("div", { className: "lg:col-span-2" }, /* @__PURE__ */ import_react16.default.createElement(CardSkeleton, { className: "h-96" })), /* @__PURE__ */ import_react16.default.createElement("div", null, /* @__PURE__ */ import_react16.default.createElement(CardSkeleton, { className: "h-96" }))));
}
function LoadingSpinner({
  size = "md",
  variant = "default",
  color = "rgb(59 130 246)",
  className
}) {
  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-8 w-8",
    lg: "h-12 w-12",
    xl: "h-16 w-16"
  };
  if (variant === "dots") {
    return /* @__PURE__ */ import_react16.default.createElement("div", { className: cn("flex items-center gap-1", className) }, Array.from({ length: 3 }).map((_, i) => /* @__PURE__ */ import_react16.default.createElement(
      "div",
      {
        key: i,
        className: cn("rounded-full animate-dots", sizeClasses.sm),
        style: {
          backgroundColor: color,
          animationDelay: `${i * 0.1}s`
        }
      }
    )));
  }
  if (variant === "pulse") {
    return /* @__PURE__ */ import_react16.default.createElement(
      "div",
      {
        className: cn("rounded-full animate-pulse-soft", sizeClasses[size], className),
        style: { backgroundColor: color }
      }
    );
  }
  if (variant === "bars") {
    return /* @__PURE__ */ import_react16.default.createElement("div", { className: cn("flex items-center gap-1", className) }, Array.from({ length: 4 }).map((_, i) => /* @__PURE__ */ import_react16.default.createElement(
      "div",
      {
        key: i,
        className: "w-1 animate-bounce-soft",
        style: {
          height: `${16 + i * 4}px`,
          backgroundColor: color,
          animationDelay: `${i * 0.1}s`
        }
      }
    )));
  }
  return /* @__PURE__ */ import_react16.default.createElement(
    "div",
    {
      className: cn(
        "animate-spinner rounded-full border-2 border-transparent",
        sizeClasses[size],
        className
      ),
      style: {
        borderTopColor: color,
        borderRightColor: color
      }
    }
  );
}
function PageLoading({
  title = "Loading...",
  subtitle,
  className
}) {
  return /* @__PURE__ */ import_react16.default.createElement("div", { className: cn(
    "min-h-screen bg-neutral-50 flex items-center justify-center p-4",
    className
  ) }, /* @__PURE__ */ import_react16.default.createElement("div", { className: "text-center space-y-6 animate-fade-in" }, /* @__PURE__ */ import_react16.default.createElement(LoadingSpinner, { size: "lg" }), /* @__PURE__ */ import_react16.default.createElement("div", { className: "space-y-2" }, /* @__PURE__ */ import_react16.default.createElement("h2", { className: "text-xl font-semibold text-gray-900" }, title), subtitle && /* @__PURE__ */ import_react16.default.createElement("p", { className: "text-gray-600" }, subtitle))));
}
function ContentLoading({
  lines = 3,
  showAvatar = false,
  showImage = false,
  className
}) {
  return /* @__PURE__ */ import_react16.default.createElement("div", { className: cn("space-y-4", className) }, showAvatar && /* @__PURE__ */ import_react16.default.createElement("div", { className: "flex items-center gap-3" }, /* @__PURE__ */ import_react16.default.createElement(Skeleton2, { variant: "circular", width: 48, height: 48 }), /* @__PURE__ */ import_react16.default.createElement("div", { className: "flex-1" }, /* @__PURE__ */ import_react16.default.createElement(Skeleton2, { variant: "text", width: "40%" }), /* @__PURE__ */ import_react16.default.createElement(Skeleton2, { variant: "text", width: "30%", className: "mt-2" }))), showImage && /* @__PURE__ */ import_react16.default.createElement(Skeleton2, { height: 200, className: "rounded-xl" }), /* @__PURE__ */ import_react16.default.createElement(Skeleton2, { variant: "text", lines }), /* @__PURE__ */ import_react16.default.createElement("div", { className: "flex gap-2" }, /* @__PURE__ */ import_react16.default.createElement(Skeleton2, { width: 80, height: 32 }), /* @__PURE__ */ import_react16.default.createElement(Skeleton2, { width: 100, height: 32 })));
}
function LoadingButton(_a88) {
  var _b = _a88, {
    loading = false,
    children,
    loadingText,
    className,
    disabled
  } = _b, props = __objRest(_b, [
    "loading",
    "children",
    "loadingText",
    "className",
    "disabled"
  ]);
  return /* @__PURE__ */ import_react16.default.createElement(
    "button",
    __spreadValues({
      className: cn(
        "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        "bg-primary-500 text-white hover:bg-primary-600 px-4 py-2",
        className
      ),
      disabled: disabled || loading
    }, props),
    loading && /* @__PURE__ */ import_react16.default.createElement(LoadingSpinner, { size: "sm", color: "currentColor" }),
    loading ? loadingText || "Loading..." : children
  );
}
function LoadingOverlay({
  isLoading,
  children,
  loadingText = "Loading...",
  className,
  variant = "overlay"
}) {
  if (variant === "replace" && isLoading) {
    return /* @__PURE__ */ import_react16.default.createElement("div", { className: cn("flex flex-col items-center justify-center p-8 space-y-4", className) }, /* @__PURE__ */ import_react16.default.createElement(LoadingSpinner, { size: "lg" }), /* @__PURE__ */ import_react16.default.createElement("p", { className: "text-gray-600 font-medium" }, loadingText));
  }
  if (variant === "inline" && isLoading) {
    return /* @__PURE__ */ import_react16.default.createElement("div", { className: cn("flex items-center gap-3 p-4", className) }, /* @__PURE__ */ import_react16.default.createElement(LoadingSpinner, { size: "sm" }), /* @__PURE__ */ import_react16.default.createElement("p", { className: "text-gray-600" }, loadingText));
  }
  return /* @__PURE__ */ import_react16.default.createElement("div", { className: cn("relative", className) }, children, isLoading && /* @__PURE__ */ import_react16.default.createElement("div", { className: "absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-50 rounded-lg" }, /* @__PURE__ */ import_react16.default.createElement("div", { className: "flex flex-col items-center space-y-3" }, /* @__PURE__ */ import_react16.default.createElement(LoadingSpinner, { size: "lg" }), /* @__PURE__ */ import_react16.default.createElement("p", { className: "text-gray-600 font-medium" }, loadingText))));
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  AdvancedDataTable,
  AdvancedSearch,
  Alert,
  AlertDescription,
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  AlertTitle,
  AnimatedStat,
  AutoSaveForm,
  Avatar,
  AvatarFallback,
  AvatarImage,
  Badge,
  BottomTabNavigation,
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  Calendar,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardSkeleton,
  CardTitle,
  ChartContainer,
  Checkbox,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Combobox,
  Command,
  CommandCenter,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
  ComponentShowcase,
  ContentLoading,
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuPortal,
  ContextMenuRadioGroup,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
  ContextualFAB,
  DashboardSkeleton,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerNavigation,
  DrawerOverlay,
  DrawerPortal,
  DrawerTitle,
  DrawerTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  EnhancedButton,
  EnhancedCard,
  EnhancedCardContent,
  EnhancedCardDescription,
  EnhancedCardFooter,
  EnhancedCardHeader,
  EnhancedCardTitle,
  EnhancedFileUpload,
  EnhancedInput,
  FileUpload,
  FloatingActionButton,
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  Input,
  InteractiveBarChart,
  InteractiveLineChart,
  InvestmentDashboard,
  Label,
  LoadingButton,
  LoadingOverlay,
  LoadingSkeleton,
  LoadingSpinner,
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
  MetricCard,
  MobileNavToggle,
  MobileNavigation,
  MobileSidebarToggle,
  ModernAuthForm,
  ModernDashboardWidget,
  ModernLayout,
  ModernNavigation,
  MultiStepWizard,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
  NotificationBell,
  NotificationCenter,
  NotificationItem,
  NotificationPanel,
  NotificationProvider,
  PageLoading,
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  Parallax,
  PerformanceMetrics,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Progress,
  QuickActionFAB,
  QuickStats,
  RadioGroup,
  RadioGroupItem,
  ResidentDashboard,
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  ResponsiveSidebar,
  RichTextEditor,
  ScrollArea,
  ScrollBar,
  ScrollReveal,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
  Separator,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Sidebar,
  Skeleton,
  Slider,
  SmartSidebar,
  SonnerToaster,
  StaggeredList,
  StatsGrid,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableSkeleton,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastNotification,
  ToastProvider,
  ToastTitle,
  ToastViewport,
  Toaster,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  TypographyBlockquote,
  TypographyH1,
  TypographyH2,
  TypographyH3,
  TypographyH4,
  TypographyInlineCode,
  TypographyLarge,
  TypographyLead,
  TypographyList,
  TypographyMuted,
  TypographyP,
  TypographySmall,
  badgeVariants,
  buttonVariants,
  cardVariants,
  cn,
  inputVariants,
  navigationMenuTriggerStyle,
  toast,
  toggleGroupVariants,
  toggleVariants,
  useAccessibility,
  useMediaQuery,
  useNotifications,
  useOrientation,
  useReducedMotion,
  useResponsive,
  useSafeArea,
  useToast,
  useTouchDevice
});
