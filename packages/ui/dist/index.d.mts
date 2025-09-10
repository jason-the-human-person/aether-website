import { ClassValue } from 'clsx';
import * as class_variance_authority_types from 'class-variance-authority/types';
import * as React from 'react';
import React__default from 'react';
import { VariantProps } from 'class-variance-authority';
import * as LabelPrimitive from '@radix-ui/react-label';
import * as AvatarPrimitive from '@radix-ui/react-avatar';
import * as AlertDialogPrimitive from '@radix-ui/react-alert-dialog';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { DialogProps } from '@radix-ui/react-dialog';
import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import * as _radix_ui_react_slot from '@radix-ui/react-slot';
import * as react_hook_form from 'react-hook-form';
import { FieldValues, FieldPath, ControllerProps } from 'react-hook-form';
import * as SelectPrimitive from '@radix-ui/react-select';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import * as ToastPrimitives from '@radix-ui/react-toast';
import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group';
import * as SwitchPrimitives from '@radix-ui/react-switch';
import * as SeparatorPrimitive from '@radix-ui/react-separator';
import * as ScrollAreaPrimitive from '@radix-ui/react-scroll-area';
import { DayPicker } from 'react-day-picker';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import * as ProgressPrimitive from '@radix-ui/react-progress';
import * as PopoverPrimitive from '@radix-ui/react-popover';
import * as SliderPrimitive from '@radix-ui/react-slider';
import * as HoverCardPrimitive from '@radix-ui/react-hover-card';
import * as NavigationMenuPrimitive from '@radix-ui/react-navigation-menu';
import * as TogglePrimitive from '@radix-ui/react-toggle';
import * as ToggleGroupPrimitive from '@radix-ui/react-toggle-group';
import * as ContextMenuPrimitive from '@radix-ui/react-context-menu';
import * as CollapsiblePrimitive from '@radix-ui/react-collapsible';
import { Drawer as Drawer$1 } from 'vaul';
import * as react_resizable_panels from 'react-resizable-panels';
import { PanelResizeHandle, PanelGroup } from 'react-resizable-panels';
import { Toaster as Toaster$2 } from 'sonner';

declare function cn(...inputs: ClassValue[]): string;

declare function useAccessibility(): {
    isReducedMotion: boolean;
    isHighContrast: boolean;
};

declare const buttonVariants$1: (props?: ({
    variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link" | "success" | "warning" | "info" | null | undefined;
    size?: "default" | "sm" | "lg" | "icon" | "xs" | "xl" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface ButtonProps$1 extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants$1> {
    asChild?: boolean;
}
declare const Button: React.ForwardRefExoticComponent<ButtonProps$1 & React.RefAttributes<HTMLButtonElement>>;

declare const Card: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLDivElement> & React.RefAttributes<HTMLDivElement>>;
declare const CardHeader: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLDivElement> & React.RefAttributes<HTMLDivElement>>;
declare const CardTitle: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLHeadingElement> & React.RefAttributes<HTMLParagraphElement>>;
declare const CardDescription: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLParagraphElement> & React.RefAttributes<HTMLParagraphElement>>;
declare const CardContent: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLDivElement> & React.RefAttributes<HTMLDivElement>>;
declare const CardFooter: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLDivElement> & React.RefAttributes<HTMLDivElement>>;

declare const inputVariants: (props?: ({
    variant?: "default" | "success" | "warning" | "error" | null | undefined;
    size?: "default" | "sm" | "lg" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>, VariantProps<typeof inputVariants> {
}
declare const Input: React.ForwardRefExoticComponent<InputProps & React.RefAttributes<HTMLInputElement>>;

declare const Label: React.ForwardRefExoticComponent<Omit<LabelPrimitive.LabelProps & React.RefAttributes<HTMLLabelElement>, "ref"> & VariantProps<(props?: class_variance_authority_types.ClassProp | undefined) => string> & React.RefAttributes<HTMLLabelElement>>;

declare const badgeVariants: (props?: ({
    variant?: "default" | "destructive" | "outline" | "secondary" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {
}
declare function Badge({ className, variant, ...props }: BadgeProps): React.JSX.Element;

declare const Avatar: React.ForwardRefExoticComponent<Omit<AvatarPrimitive.AvatarProps & React.RefAttributes<HTMLSpanElement>, "ref"> & React.RefAttributes<HTMLSpanElement>>;
declare const AvatarImage: React.ForwardRefExoticComponent<Omit<AvatarPrimitive.AvatarImageProps & React.RefAttributes<HTMLImageElement>, "ref"> & React.RefAttributes<HTMLImageElement>>;
declare const AvatarFallback: React.ForwardRefExoticComponent<Omit<AvatarPrimitive.AvatarFallbackProps & React.RefAttributes<HTMLSpanElement>, "ref"> & React.RefAttributes<HTMLSpanElement>>;

declare const Alert: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLDivElement> & VariantProps<(props?: ({
    variant?: "default" | "destructive" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string> & React.RefAttributes<HTMLDivElement>>;
declare const AlertTitle: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLHeadingElement> & React.RefAttributes<HTMLParagraphElement>>;
declare const AlertDescription: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLParagraphElement> & React.RefAttributes<HTMLParagraphElement>>;

declare const AlertDialog: typeof AlertDialogPrimitive.Root;
declare const AlertDialogTrigger: typeof AlertDialogPrimitive.Trigger;
declare const AlertDialogContent: React.ForwardRefExoticComponent<Omit<AlertDialogPrimitive.AlertDialogContentProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
declare const AlertDialogHeader: {
    ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element;
    displayName: string;
};
declare const AlertDialogFooter: {
    ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element;
    displayName: string;
};
declare const AlertDialogTitle: React.ForwardRefExoticComponent<Omit<AlertDialogPrimitive.AlertDialogTitleProps & React.RefAttributes<HTMLHeadingElement>, "ref"> & React.RefAttributes<HTMLHeadingElement>>;
declare const AlertDialogDescription: React.ForwardRefExoticComponent<Omit<AlertDialogPrimitive.AlertDialogDescriptionProps & React.RefAttributes<HTMLParagraphElement>, "ref"> & React.RefAttributes<HTMLParagraphElement>>;
declare const AlertDialogAction: React.ForwardRefExoticComponent<Omit<AlertDialogPrimitive.AlertDialogActionProps & React.RefAttributes<HTMLButtonElement>, "ref"> & React.RefAttributes<HTMLButtonElement>>;
declare const AlertDialogCancel: React.ForwardRefExoticComponent<Omit<AlertDialogPrimitive.AlertDialogCancelProps & React.RefAttributes<HTMLButtonElement>, "ref"> & React.RefAttributes<HTMLButtonElement>>;

declare const Dialog: typeof DialogPrimitive.Root;
declare const DialogTrigger: typeof DialogPrimitive.Trigger;
declare const DialogContent: React.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogContentProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
declare const DialogHeader: {
    ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element;
    displayName: string;
};
declare const DialogFooter: {
    ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element;
    displayName: string;
};
declare const DialogTitle: React.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogTitleProps & React.RefAttributes<HTMLHeadingElement>, "ref"> & React.RefAttributes<HTMLHeadingElement>>;
declare const DialogDescription: React.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogDescriptionProps & React.RefAttributes<HTMLParagraphElement>, "ref"> & React.RefAttributes<HTMLParagraphElement>>;

declare const DropdownMenu: typeof DropdownMenuPrimitive.Root;
declare const DropdownMenuTrigger: typeof DropdownMenuPrimitive.Trigger;
declare const DropdownMenuContent: React.ForwardRefExoticComponent<Omit<DropdownMenuPrimitive.DropdownMenuContentProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
declare const DropdownMenuItem: React.ForwardRefExoticComponent<Omit<DropdownMenuPrimitive.DropdownMenuItemProps & React.RefAttributes<HTMLDivElement>, "ref"> & {
    inset?: boolean;
} & React.RefAttributes<HTMLDivElement>>;
declare const DropdownMenuLabel: React.ForwardRefExoticComponent<Omit<DropdownMenuPrimitive.DropdownMenuLabelProps & React.RefAttributes<HTMLDivElement>, "ref"> & {
    inset?: boolean;
} & React.RefAttributes<HTMLDivElement>>;
declare const DropdownMenuSeparator: React.ForwardRefExoticComponent<Omit<DropdownMenuPrimitive.DropdownMenuSeparatorProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;

declare const Form: <TFieldValues extends FieldValues, TContext = any, TTransformedValues = TFieldValues>(props: react_hook_form.FormProviderProps<TFieldValues, TContext, TTransformedValues>) => React.JSX.Element;
declare const FormField: <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ ...props }: ControllerProps<TFieldValues, TName>) => React.JSX.Element;
declare const FormItem: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLDivElement> & React.RefAttributes<HTMLDivElement>>;
declare const FormLabel: React.ForwardRefExoticComponent<Omit<LabelPrimitive.LabelProps & React.RefAttributes<HTMLLabelElement>, "ref"> & React.RefAttributes<HTMLLabelElement>>;
declare const FormControl: React.ForwardRefExoticComponent<Omit<_radix_ui_react_slot.SlotProps & React.RefAttributes<HTMLElement>, "ref"> & React.RefAttributes<HTMLElement>>;
declare const FormDescription: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLParagraphElement> & React.RefAttributes<HTMLParagraphElement>>;
declare const FormMessage: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLParagraphElement> & React.RefAttributes<HTMLParagraphElement>>;

declare const Select: typeof SelectPrimitive.Root;
declare const SelectGroup: typeof SelectPrimitive.Group;
declare const SelectValue: typeof SelectPrimitive.Value;
declare const SelectTrigger: React.ForwardRefExoticComponent<Omit<SelectPrimitive.SelectTriggerProps & React.RefAttributes<HTMLButtonElement>, "ref"> & React.RefAttributes<HTMLButtonElement>>;
declare const SelectScrollUpButton: React.ForwardRefExoticComponent<Omit<SelectPrimitive.SelectScrollUpButtonProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
declare const SelectScrollDownButton: React.ForwardRefExoticComponent<Omit<SelectPrimitive.SelectScrollDownButtonProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
declare const SelectContent: React.ForwardRefExoticComponent<Omit<SelectPrimitive.SelectContentProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
declare const SelectLabel: React.ForwardRefExoticComponent<Omit<SelectPrimitive.SelectLabelProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
declare const SelectItem: React.ForwardRefExoticComponent<Omit<SelectPrimitive.SelectItemProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
declare const SelectSeparator: React.ForwardRefExoticComponent<Omit<SelectPrimitive.SelectSeparatorProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;

declare const Tabs: typeof TabsPrimitive.Root;
declare const TabsList: React.ForwardRefExoticComponent<Omit<TabsPrimitive.TabsListProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
declare const TabsTrigger: React.ForwardRefExoticComponent<Omit<TabsPrimitive.TabsTriggerProps & React.RefAttributes<HTMLButtonElement>, "ref"> & React.RefAttributes<HTMLButtonElement>>;
declare const TabsContent: React.ForwardRefExoticComponent<Omit<TabsPrimitive.TabsContentProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;

declare const ToastProvider: React.FC<ToastPrimitives.ToastProviderProps>;
declare const ToastViewport: React.ForwardRefExoticComponent<Omit<ToastPrimitives.ToastViewportProps & React.RefAttributes<HTMLOListElement>, "ref"> & React.RefAttributes<HTMLOListElement>>;
declare const Toast$1: React.ForwardRefExoticComponent<Omit<ToastPrimitives.ToastProps & React.RefAttributes<HTMLLIElement>, "ref"> & VariantProps<(props?: ({
    variant?: "default" | "destructive" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string> & React.RefAttributes<HTMLLIElement>>;
declare const ToastAction: React.ForwardRefExoticComponent<Omit<ToastPrimitives.ToastActionProps & React.RefAttributes<HTMLButtonElement>, "ref"> & React.RefAttributes<HTMLButtonElement>>;
declare const ToastClose: React.ForwardRefExoticComponent<Omit<ToastPrimitives.ToastCloseProps & React.RefAttributes<HTMLButtonElement>, "ref"> & React.RefAttributes<HTMLButtonElement>>;
declare const ToastTitle: React.ForwardRefExoticComponent<Omit<ToastPrimitives.ToastTitleProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
declare const ToastDescription: React.ForwardRefExoticComponent<Omit<ToastPrimitives.ToastDescriptionProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
type ToastProps = React.ComponentPropsWithoutRef<typeof Toast$1>;
type ToastActionElement = React.ReactElement<typeof ToastAction>;

declare function Toaster$1(): React.JSX.Element;

type ToasterToast = ToastProps & {
    id: string;
    title?: React.ReactNode;
    description?: React.ReactNode;
    action?: ToastActionElement;
};
type Toast = Omit<ToasterToast, "id">;
declare function toast({ ...props }: Toast): {
    id: string;
    dismiss: () => void;
    update: (props: ToasterToast) => void;
};
declare function useToast(): {
    toast: typeof toast;
    dismiss: (toastId?: string) => void;
    toasts: ToasterToast[];
};

declare const TooltipProvider: typeof TooltipPrimitive.Provider;
declare const Tooltip: typeof TooltipPrimitive.Root;
declare const TooltipTrigger: typeof TooltipPrimitive.Trigger;
declare const TooltipContent: React.ForwardRefExoticComponent<Omit<TooltipPrimitive.TooltipContentProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;

declare const Checkbox: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root> & React.RefAttributes<React.ElementRef<typeof CheckboxPrimitive.Root>>>;

declare const RadioGroup: React.ForwardRefExoticComponent<Omit<RadioGroupPrimitive.RadioGroupProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
declare const RadioGroupItem: React.ForwardRefExoticComponent<Omit<RadioGroupPrimitive.RadioGroupItemProps & React.RefAttributes<HTMLButtonElement>, "ref"> & React.RefAttributes<HTMLButtonElement>>;

declare const Switch: React.ForwardRefExoticComponent<Omit<SwitchPrimitives.SwitchProps & React.RefAttributes<HTMLButtonElement>, "ref"> & React.RefAttributes<HTMLButtonElement>>;

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
}
declare const Textarea: React.ForwardRefExoticComponent<TextareaProps & React.RefAttributes<HTMLTextAreaElement>>;

declare const Table: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLTableElement> & React.RefAttributes<HTMLTableElement>>;
declare const TableHeader: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLTableSectionElement> & React.RefAttributes<HTMLTableSectionElement>>;
declare const TableBody: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLTableSectionElement> & React.RefAttributes<HTMLTableSectionElement>>;
declare const TableRow: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLTableRowElement> & React.RefAttributes<HTMLTableRowElement>>;
declare const TableHead: React.ForwardRefExoticComponent<React.ThHTMLAttributes<HTMLTableCellElement> & React.RefAttributes<HTMLTableCellElement>>;
declare const TableCell: React.ForwardRefExoticComponent<React.TdHTMLAttributes<HTMLTableCellElement> & React.RefAttributes<HTMLTableCellElement>>;

declare const Separator: React.ForwardRefExoticComponent<Omit<SeparatorPrimitive.SeparatorProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;

declare function Skeleton$1({ className, ...props }: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element;

declare const Sheet: typeof DialogPrimitive.Root;
declare const SheetTrigger: typeof DialogPrimitive.Trigger;
declare const sheetVariants: (props?: ({
    side?: "top" | "right" | "bottom" | "left" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface SheetContentProps extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>, VariantProps<typeof sheetVariants> {
}
declare const SheetContent: React.ForwardRefExoticComponent<SheetContentProps & React.RefAttributes<HTMLDivElement>>;
declare const SheetHeader: {
    ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element;
    displayName: string;
};
declare const SheetFooter: {
    ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element;
    displayName: string;
};
declare const SheetTitle: React.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogTitleProps & React.RefAttributes<HTMLHeadingElement>, "ref"> & React.RefAttributes<HTMLHeadingElement>>;
declare const SheetDescription: React.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogDescriptionProps & React.RefAttributes<HTMLParagraphElement>, "ref"> & React.RefAttributes<HTMLParagraphElement>>;

declare const ScrollArea: React.ForwardRefExoticComponent<Omit<ScrollAreaPrimitive.ScrollAreaProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
declare const ScrollBar: React.ForwardRefExoticComponent<Omit<ScrollAreaPrimitive.ScrollAreaScrollbarProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;

type CalendarProps = React.ComponentProps<typeof DayPicker>;
declare function Calendar({ className, classNames, showOutsideDays, ...props }: CalendarProps): React.JSX.Element;
declare namespace Calendar {
    var displayName: string;
}

declare const Accordion: typeof AccordionPrimitive.Root;
declare const AccordionItem: React.ForwardRefExoticComponent<Omit<any, "ref"> & React.RefAttributes<any>>;
declare const AccordionTrigger: React.ForwardRefExoticComponent<Omit<any, "ref"> & React.RefAttributes<any>>;
declare const AccordionContent: React.ForwardRefExoticComponent<Omit<any, "ref"> & React.RefAttributes<any>>;

declare const Sidebar: React.ForwardRefExoticComponent<Omit<React.ClassAttributes<HTMLDivElement> & React.HTMLAttributes<HTMLDivElement> & {
    side?: "left" | "right";
    variant?: "sidebar" | "floating" | "inset";
    collapsible?: "offcanvas" | "icon" | "none";
}, "ref"> & React.RefAttributes<HTMLDivElement>>;

declare const Progress: React.ForwardRefExoticComponent<Omit<ProgressPrimitive.ProgressProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;

declare const Popover: typeof PopoverPrimitive.Root;
declare const PopoverTrigger: typeof PopoverPrimitive.Trigger;
declare const PopoverContent: React.ForwardRefExoticComponent<Omit<PopoverPrimitive.PopoverContentProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;

declare function MenubarMenu({ ...props }: any): React.JSX.Element;
declare const Menubar: React.ForwardRefExoticComponent<Omit<any, "ref"> & React.RefAttributes<any>>;
declare const MenubarTrigger: React.ForwardRefExoticComponent<Omit<any, "ref"> & React.RefAttributes<any>>;
declare const MenubarContent: React.ForwardRefExoticComponent<Omit<any, "ref"> & React.RefAttributes<any>>;
declare const MenubarItem: React.ForwardRefExoticComponent<Omit<any, "ref"> & React.RefAttributes<any>>;
declare const MenubarSeparator: React.ForwardRefExoticComponent<Omit<any, "ref"> & React.RefAttributes<any>>;
declare const MenubarShortcut: {
    ({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>): React.JSX.Element;
    displayname: string;
};

declare const Slider: React.ForwardRefExoticComponent<Omit<SliderPrimitive.SliderProps & React.RefAttributes<HTMLSpanElement>, "ref"> & React.RefAttributes<HTMLSpanElement>>;

declare const Breadcrumb: React.ForwardRefExoticComponent<Omit<React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>, "ref"> & {
    separator?: React.ComponentType<{
        className?: string;
    }>;
} & React.RefAttributes<HTMLElement>>;
declare const BreadcrumbList: React.ForwardRefExoticComponent<Omit<React.DetailedHTMLProps<React.OlHTMLAttributes<HTMLOListElement>, HTMLOListElement>, "ref"> & React.RefAttributes<HTMLOListElement>>;
declare const BreadcrumbItem: React.ForwardRefExoticComponent<Omit<React.DetailedHTMLProps<React.LiHTMLAttributes<HTMLLIElement>, HTMLLIElement>, "ref"> & React.RefAttributes<HTMLLIElement>>;
declare const BreadcrumbLink: React.ForwardRefExoticComponent<Omit<React.DetailedHTMLProps<React.AnchorHTMLAttributes<HTMLAnchorElement>, HTMLAnchorElement>, "ref"> & {
    asChild?: boolean;
} & React.RefAttributes<HTMLAnchorElement>>;
declare const BreadcrumbPage: React.ForwardRefExoticComponent<Omit<React.DetailedHTMLProps<React.HTMLAttributes<HTMLSpanElement>, HTMLSpanElement>, "ref"> & React.RefAttributes<HTMLSpanElement>>;
declare const BreadcrumbSeparator: {
    ({ children, className, ...props }: React.ComponentProps<"li">): React.JSX.Element;
    displayName: string;
};
declare const BreadcrumbEllipsis: {
    ({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;
    displayName: string;
};

declare const Command: React.ForwardRefExoticComponent<Omit<any, "ref"> & React.RefAttributes<any>>;
interface CommandDialogProps extends DialogProps {
}
declare const CommandDialog: ({ children, ...props }: CommandDialogProps) => React.JSX.Element;
declare const CommandInput: React.ForwardRefExoticComponent<Omit<any, "ref"> & React.RefAttributes<any>>;
declare const CommandList: React.ForwardRefExoticComponent<Omit<any, "ref"> & React.RefAttributes<any>>;
declare const CommandEmpty: React.ForwardRefExoticComponent<Omit<any, "ref"> & React.RefAttributes<any>>;
declare const CommandGroup: React.ForwardRefExoticComponent<Omit<any, "ref"> & React.RefAttributes<any>>;
declare const CommandSeparator: React.ForwardRefExoticComponent<Omit<any, "ref"> & React.RefAttributes<any>>;
declare const CommandItem: React.ForwardRefExoticComponent<Omit<any, "ref"> & React.RefAttributes<any>>;
declare const CommandShortcut: {
    ({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>): React.JSX.Element;
    displayName: string;
};

declare const HoverCard: typeof HoverCardPrimitive.Root;
declare const HoverCardTrigger: typeof HoverCardPrimitive.Trigger;
declare const HoverCardContent: React.ForwardRefExoticComponent<Omit<any, "ref"> & React.RefAttributes<any>>;

declare const NavigationMenu: React.ForwardRefExoticComponent<Omit<NavigationMenuPrimitive.NavigationMenuProps & React.RefAttributes<HTMLElement>, "ref"> & React.RefAttributes<HTMLElement>>;
declare const NavigationMenuList: React.ForwardRefExoticComponent<Omit<NavigationMenuPrimitive.NavigationMenuListProps & React.RefAttributes<HTMLUListElement>, "ref"> & React.RefAttributes<HTMLUListElement>>;
declare const NavigationMenuItem: typeof NavigationMenuPrimitive.Item;
declare const navigationMenuTriggerStyle: (props?: class_variance_authority_types.ClassProp | undefined) => string;
declare const NavigationMenuTrigger: React.ForwardRefExoticComponent<Omit<NavigationMenuPrimitive.NavigationMenuTriggerProps & React.RefAttributes<HTMLButtonElement>, "ref"> & React.RefAttributes<HTMLButtonElement>>;
declare const NavigationMenuContent: React.ForwardRefExoticComponent<Omit<NavigationMenuPrimitive.NavigationMenuContentProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
declare const NavigationMenuLink: typeof NavigationMenuPrimitive.Link;
declare const NavigationMenuViewport: React.ForwardRefExoticComponent<Omit<NavigationMenuPrimitive.NavigationMenuViewportProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
declare const NavigationMenuIndicator: React.ForwardRefExoticComponent<Omit<NavigationMenuPrimitive.NavigationMenuIndicatorProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;

declare const Pagination: {
    ({ className, ...props }: React.ComponentProps<"nav">): React.JSX.Element;
    displayName: string;
};
declare const PaginationContent: React.ForwardRefExoticComponent<Omit<React.DetailedHTMLProps<React.HTMLAttributes<HTMLUListElement>, HTMLUListElement>, "ref"> & React.RefAttributes<HTMLUListElement>>;
declare const PaginationItem: React.ForwardRefExoticComponent<Omit<React.DetailedHTMLProps<React.LiHTMLAttributes<HTMLLIElement>, HTMLLIElement>, "ref"> & React.RefAttributes<HTMLLIElement>>;
type PaginationLinkProps = {
    isActive?: boolean;
} & Pick<ButtonProps$1, "size"> & React.ComponentProps<"a">;
declare const PaginationLink: {
    ({ className, isActive, size, ...props }: PaginationLinkProps): React.JSX.Element;
    displayName: string;
};
declare const PaginationPrevious: {
    ({ className, ...props }: React.ComponentProps<typeof PaginationLink>): React.JSX.Element;
    displayName: string;
};
declare const PaginationNext: {
    ({ className, ...props }: React.ComponentProps<typeof PaginationLink>): React.JSX.Element;
    displayName: string;
};
declare const PaginationEllipsis: {
    ({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;
    displayName: string;
};

declare const toggleVariants: (props?: ({
    variant?: "default" | "outline" | null | undefined;
    size?: "default" | "sm" | "lg" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
declare const Toggle: React.ForwardRefExoticComponent<Omit<TogglePrimitive.ToggleProps & React.RefAttributes<HTMLButtonElement>, "ref"> & VariantProps<(props?: ({
    variant?: "default" | "outline" | null | undefined;
    size?: "default" | "sm" | "lg" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string> & React.RefAttributes<HTMLButtonElement>>;

declare const toggleGroupVariants: (props?: ({
    variant?: "default" | "outline" | null | undefined;
    size?: "default" | "sm" | "lg" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
declare const ToggleGroup: React.ForwardRefExoticComponent<((Omit<ToggleGroupPrimitive.ToggleGroupSingleProps & React.RefAttributes<HTMLDivElement>, "ref"> | Omit<ToggleGroupPrimitive.ToggleGroupMultipleProps & React.RefAttributes<HTMLDivElement>, "ref">) & VariantProps<(props?: ({
    variant?: "default" | "outline" | null | undefined;
    size?: "default" | "sm" | "lg" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string>) & React.RefAttributes<HTMLDivElement>>;
declare const ToggleGroupItem: React.ForwardRefExoticComponent<Omit<ToggleGroupPrimitive.ToggleGroupItemProps & React.RefAttributes<HTMLButtonElement>, "ref"> & VariantProps<(props?: ({
    variant?: "default" | "outline" | null | undefined;
    size?: "default" | "sm" | "lg" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string> & React.RefAttributes<HTMLButtonElement>>;

declare const ContextMenu: typeof ContextMenuPrimitive.Root;
declare const ContextMenuTrigger: typeof ContextMenuPrimitive.Trigger;
declare const ContextMenuGroup: typeof ContextMenuPrimitive.Group;
declare const ContextMenuPortal: typeof ContextMenuPrimitive.Portal;
declare const ContextMenuSub: typeof ContextMenuPrimitive.Sub;
declare const ContextMenuRadioGroup: typeof ContextMenuPrimitive.RadioGroup;
declare const ContextMenuSubTrigger: React.ForwardRefExoticComponent<Omit<ContextMenuPrimitive.ContextMenuSubTriggerProps & React.RefAttributes<HTMLDivElement>, "ref"> & {
    inset?: boolean;
} & React.RefAttributes<HTMLDivElement>>;
declare const ContextMenuSubContent: React.ForwardRefExoticComponent<Omit<any, "ref"> & React.RefAttributes<any>>;
declare const ContextMenuContent: React.ForwardRefExoticComponent<Omit<any, "ref"> & React.RefAttributes<any>>;
declare const ContextMenuItem: React.ForwardRefExoticComponent<Omit<any, "ref"> & React.RefAttributes<any>>;
declare const ContextMenuCheckboxItem: React.ForwardRefExoticComponent<Omit<any, "ref"> & React.RefAttributes<any>>;
declare const ContextMenuLabel: React.ForwardRefExoticComponent<Omit<any, "ref"> & React.RefAttributes<any>>;
declare const ContextMenuSeparator: React.ForwardRefExoticComponent<Omit<any, "ref"> & React.RefAttributes<any>>;
declare const ContextMenuShortcut: {
    ({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>): React.JSX.Element;
    displayName: string;
};

declare const Collapsible: typeof CollapsiblePrimitive.Root;
declare const CollapsibleTrigger: typeof CollapsiblePrimitive.CollapsibleTrigger;
declare const CollapsibleContent: typeof CollapsiblePrimitive.CollapsibleContent;

interface ComboboxProps {
    options: {
        value: string;
        label: string;
    }[];
    value?: string;
    onValueChange?: (value: string) => void;
    placeholder?: string;
    searchPlaceholder?: string;
    emptyText?: string;
    className?: string;
    disabled?: boolean;
}
declare function Combobox({ options, value, onValueChange, placeholder, searchPlaceholder, emptyText, className, disabled, }: ComboboxProps): React.JSX.Element;

declare const Drawer: {
    ({ shouldScaleBackground, ...props }: React.ComponentProps<typeof Drawer$1.Root>): React.JSX.Element;
    displayName: string;
};
declare const DrawerTrigger: typeof Drawer$1.Trigger;
declare const DrawerPortal: typeof Drawer$1.Portal;
declare const DrawerClose: typeof Drawer$1.Close;
declare const DrawerOverlay: React.ForwardRefExoticComponent<Omit<any, "ref"> & React.RefAttributes<any>>;
declare const DrawerContent: React.ForwardRefExoticComponent<Omit<any, "ref"> & React.RefAttributes<any>>;
declare const DrawerHeader: {
    ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element;
    displayName: string;
};
declare const DrawerFooter: {
    ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element;
    displayName: string;
};
declare const DrawerTitle: React.ForwardRefExoticComponent<Omit<any, "ref"> & React.RefAttributes<any>>;
declare const DrawerDescription: React.ForwardRefExoticComponent<Omit<any, "ref"> & React.RefAttributes<any>>;

declare const ResizablePanelGroup: ({ className, ...props }: React.ComponentProps<typeof PanelGroup>) => React.JSX.Element;
declare const ResizablePanel: React.ForwardRefExoticComponent<Omit<React.HTMLAttributes<HTMLButtonElement | HTMLElement | HTMLDivElement | HTMLParagraphElement | HTMLHeadingElement | HTMLInputElement | HTMLLabelElement | HTMLObjectElement | HTMLLinkElement | HTMLFormElement | HTMLSlotElement | HTMLStyleElement | HTMLTitleElement | HTMLDialogElement | HTMLImageElement | HTMLOptionElement | HTMLTableElement | HTMLTimeElement | HTMLAnchorElement | HTMLLIElement | HTMLOListElement | HTMLSelectElement | HTMLSpanElement | HTMLUListElement | HTMLAreaElement | HTMLAudioElement | HTMLBaseElement | HTMLQuoteElement | HTMLBodyElement | HTMLBRElement | HTMLCanvasElement | HTMLTableColElement | HTMLDataElement | HTMLDataListElement | HTMLModElement | HTMLDetailsElement | HTMLDListElement | HTMLEmbedElement | HTMLFieldSetElement | HTMLHeadElement | HTMLHRElement | HTMLHtmlElement | HTMLIFrameElement | HTMLLegendElement | HTMLMapElement | HTMLMetaElement | HTMLMeterElement | HTMLOptGroupElement | HTMLOutputElement | HTMLPreElement | HTMLProgressElement | HTMLScriptElement | HTMLSourceElement | HTMLTemplateElement | HTMLTableSectionElement | HTMLTableCellElement | HTMLTextAreaElement | HTMLTableRowElement | HTMLTrackElement | HTMLVideoElement | HTMLTableCaptionElement | HTMLMenuElement | HTMLPictureElement>, "id" | "onResize"> & {
    className?: string | undefined;
    collapsedSize?: number | undefined;
    collapsible?: boolean | undefined;
    defaultSize?: number | undefined;
    id?: string | undefined;
    maxSize?: number | undefined;
    minSize?: number | undefined;
    onCollapse?: react_resizable_panels.PanelOnCollapse | undefined;
    onExpand?: react_resizable_panels.PanelOnExpand | undefined;
    onResize?: react_resizable_panels.PanelOnResize | undefined;
    order?: number | undefined;
    style?: object | undefined;
    tagName?: keyof HTMLElementTagNameMap | undefined;
} & {
    children?: React.ReactNode;
} & React.RefAttributes<react_resizable_panels.ImperativePanelHandle>>;
declare const ResizableHandle: ({ withHandle, className, ...props }: React.ComponentProps<typeof PanelResizeHandle> & {
    withHandle?: boolean;
}) => React.JSX.Element;

type ToasterProps = React.ComponentProps<typeof Toaster$2>;
declare const Toaster: ({ ...props }: ToasterProps) => React.JSX.Element;

declare const TypographyH1: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => React.JSX.Element;
declare const TypographyH2: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => React.JSX.Element;
declare const TypographyH3: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => React.JSX.Element;
declare const TypographyH4: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => React.JSX.Element;
declare const TypographyP: ({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => React.JSX.Element;
declare const TypographyBlockquote: ({ className, ...props }: React.HTMLAttributes<HTMLQuoteElement>) => React.JSX.Element;
declare const TypographyList: ({ className, ...props }: React.HTMLAttributes<HTMLUListElement>) => React.JSX.Element;
declare const TypographyInlineCode: ({ className, ...props }: React.HTMLAttributes<HTMLElement>) => React.JSX.Element;
declare const TypographyLead: ({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => React.JSX.Element;
declare const TypographyLarge: ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => React.JSX.Element;
declare const TypographySmall: ({ className, ...props }: React.HTMLAttributes<HTMLElement>) => React.JSX.Element;
declare const TypographyMuted: ({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => React.JSX.Element;

declare function ComponentShowcase(): React.JSX.Element;

declare const buttonVariants: (props?: ({
    variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link" | "success" | "warning" | "info" | "premium" | "glass" | null | undefined;
    size?: "default" | "sm" | "lg" | "icon" | "xl" | "icon-sm" | "icon-lg" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
    asChild?: boolean;
    loading?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}
declare const EnhancedButton: React.ForwardRefExoticComponent<ButtonProps & React.RefAttributes<HTMLButtonElement>>;

declare const cardVariants: (props?: ({
    variant?: "default" | "outline" | "premium" | "glass" | "elevated" | "gradient" | "interactive" | null | undefined;
    padding?: "default" | "sm" | "lg" | "none" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
declare const EnhancedCard: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLDivElement> & VariantProps<(props?: ({
    variant?: "default" | "outline" | "premium" | "glass" | "elevated" | "gradient" | "interactive" | null | undefined;
    padding?: "default" | "sm" | "lg" | "none" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string> & React.RefAttributes<HTMLDivElement>>;
declare const EnhancedCardHeader: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLDivElement> & React.RefAttributes<HTMLDivElement>>;
declare const EnhancedCardTitle: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLHeadingElement> & React.RefAttributes<HTMLParagraphElement>>;
declare const EnhancedCardDescription: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLParagraphElement> & React.RefAttributes<HTMLParagraphElement>>;
declare const EnhancedCardContent: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLDivElement> & React.RefAttributes<HTMLDivElement>>;
declare const EnhancedCardFooter: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLDivElement> & React.RefAttributes<HTMLDivElement>>;

interface ModernLayoutProps {
    children: React.ReactNode;
    className?: string;
    sidebar?: React.ReactNode;
    header?: React.ReactNode;
    footer?: React.ReactNode;
    mobileNavigation?: React.ReactNode;
    variant?: 'default' | 'dashboard' | 'auth' | 'landing' | 'mobile-first';
    showMobileNav?: boolean;
}
declare const ModernLayout: React.ForwardRefExoticComponent<ModernLayoutProps & React.RefAttributes<HTMLDivElement>>;

interface NavigationItem {
    label: string;
    href: string;
    icon?: React.ReactNode;
    badge?: number;
    active?: boolean;
}
interface ModernNavigationProps {
    title: string;
    subtitle?: string;
    items: NavigationItem[];
    user?: {
        name?: string;
        email?: string;
        image?: string;
        initials?: string;
    };
    onSignOut?: () => void;
    className?: string;
    variant?: 'default' | 'glass' | 'minimal';
}
declare const ModernNavigation: React.ForwardRefExoticComponent<ModernNavigationProps & React.RefAttributes<HTMLDivElement>>;

interface ModernAuthFormProps {
    title: string;
    subtitle?: string;
    onSubmit: (email: string, password: string) => Promise<void>;
    loading?: boolean;
    error?: string;
    className?: string;
    portalType: 'admin' | 'owner' | 'tenant';
}
declare const ModernAuthForm: React.ForwardRefExoticComponent<ModernAuthFormProps & React.RefAttributes<HTMLDivElement>>;

interface AnimatedStatProps {
    label: string;
    value: string | number;
    previousValue?: string | number;
    trend?: 'up' | 'down' | 'neutral';
    trendValue?: string;
    prefix?: string;
    suffix?: string;
    className?: string;
    size?: 'sm' | 'md' | 'lg';
    variant?: 'default' | 'success' | 'warning' | 'danger';
}
declare const AnimatedStat: React.ForwardRefExoticComponent<AnimatedStatProps & React.RefAttributes<HTMLDivElement>>;
interface StatsGridProps {
    children: React.ReactNode;
    className?: string;
    cols?: 2 | 3 | 4;
}
declare const StatsGrid: React.ForwardRefExoticComponent<StatsGridProps & React.RefAttributes<HTMLDivElement>>;

interface DataTableColumn<T> {
    key: keyof T;
    header: string;
    sortable?: boolean;
    filterable?: boolean;
    width?: string;
    render?: (value: any, row: T) => React__default.ReactNode;
    align?: 'left' | 'center' | 'right';
}
interface DataTableProps<T> {
    data: T[];
    columns: DataTableColumn<T>[];
    pageSize?: number;
    searchable?: boolean;
    selectable?: boolean;
    bulkActions?: {
        label: string;
        action: (selectedRows: T[]) => void;
        variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
    }[];
    onRowClick?: (row: T) => void;
    loading?: boolean;
    emptyMessage?: string;
    className?: string;
}
declare function AdvancedDataTable<T extends Record<string, any>>({ data, columns, pageSize, searchable, selectable, bulkActions, onRowClick, loading, emptyMessage, className, }: DataTableProps<T>): React__default.JSX.Element;

interface WizardStep {
    id: string;
    title: string;
    description?: string;
    icon?: React__default.ReactNode;
    component: React__default.ReactNode;
    validation?: () => boolean | Promise<boolean>;
    isOptional?: boolean;
}
interface MultiStepWizardProps {
    steps: WizardStep[];
    onComplete?: (data: any) => void;
    onStepChange?: (currentStep: number, stepId: string) => void;
    showProgress?: boolean;
    showStepNumbers?: boolean;
    allowStepNavigation?: boolean;
    className?: string;
    initialData?: any;
}
declare function MultiStepWizard({ steps, onComplete, onStepChange, showProgress, showStepNumbers, allowStepNavigation, className, initialData, }: MultiStepWizardProps): React__default.JSX.Element;

interface FileUploadFile {
    id: string;
    file: File;
    preview?: string;
    progress?: number;
    status: 'uploading' | 'completed' | 'error';
    error?: string;
}
interface FileUploadProps$1 {
    multiple?: boolean;
    accept?: string;
    maxSize?: number;
    maxFiles?: number;
    onFilesChange?: (files: FileUploadFile[]) => void;
    onUpload?: (files: FileUploadFile[]) => Promise<void>;
    showPreview?: boolean;
    showProgress?: boolean;
    className?: string;
    disabled?: boolean;
    dragActive?: boolean;
}
declare function FileUpload({ multiple, accept, maxSize, // 10MB default
maxFiles, onFilesChange, onUpload, showPreview, showProgress, className, disabled, dragActive, }: FileUploadProps$1): React__default.JSX.Element;

interface SidebarItem {
    id: string;
    label: string;
    href?: string;
    icon?: React__default.ReactNode;
    badge?: string | number;
    badgeVariant?: 'default' | 'secondary' | 'destructive' | 'outline';
    onClick?: () => void;
    isActive?: boolean;
    isDisabled?: boolean;
}
interface SidebarSection {
    id: string;
    title: string;
    items: SidebarItem[];
    isCollapsible?: boolean;
    isCollapsed?: boolean;
    icon?: React__default.ReactNode;
    badge?: string | number;
}
interface SmartSidebarProps {
    sections: SidebarSection[];
    isCollapsed?: boolean;
    onCollapseChange?: (collapsed: boolean) => void;
    searchable?: boolean;
    showSectionTitles?: boolean;
    className?: string;
    onItemClick?: (item: SidebarItem, sectionId: string) => void;
    mobileOpen?: boolean;
    onMobileToggle?: (open: boolean) => void;
    showMobileOverlay?: boolean;
}
declare function SmartSidebar({ sections, isCollapsed, onCollapseChange, searchable, showSectionTitles, className, onItemClick, mobileOpen, onMobileToggle, showMobileOverlay, }: SmartSidebarProps): React__default.JSX.Element;
declare function MobileSidebarToggle({ isOpen, onToggle, className, }: {
    isOpen: boolean;
    onToggle: (open: boolean) => void;
    className?: string;
}): React__default.JSX.Element;
declare function ResponsiveSidebar(props: SmartSidebarProps): React__default.JSX.Element;

interface FloatingActionItem {
    id: string;
    label: string;
    icon: React__default.ReactNode;
    onClick: () => void;
    variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
    disabled?: boolean;
    badge?: string | number;
    description?: string;
}
interface FloatingActionButtonProps {
    items: FloatingActionItem[];
    mainIcon?: React__default.ReactNode;
    position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
    direction?: 'up' | 'down' | 'left' | 'right';
    spacing?: number;
    showLabels?: boolean;
    className?: string;
    disabled?: boolean;
    autoHide?: boolean;
    autoHideDelay?: number;
    onStateChange?: (isOpen: boolean) => void;
}
declare function FloatingActionButton({ items, mainIcon, position, direction, spacing, showLabels, className, disabled, autoHide, autoHideDelay, onStateChange, }: FloatingActionButtonProps): React__default.JSX.Element | null;
declare function QuickActionFAB({ primaryAction, secondaryActions, className, }: {
    primaryAction: FloatingActionItem;
    secondaryActions?: FloatingActionItem[];
    className?: string;
}): React__default.JSX.Element;
declare function ContextualFAB({ context, className, }: {
    context: 'dashboard' | 'properties' | 'tenants' | 'maintenance' | 'financials';
    className?: string;
}): React__default.JSX.Element;

interface ChartDataPoint {
    label: string;
    value: number;
    color?: string;
    metadata?: Record<string, any>;
}
interface TimeSeriesDataPoint {
    date: string;
    value: number;
    category?: string;
    metadata?: Record<string, any>;
}
interface InteractiveBarChartProps {
    data: ChartDataPoint[];
    title?: string;
    height?: number;
    color?: string;
    showValues?: boolean;
    animate?: boolean;
    className?: string;
    onBarClick?: (dataPoint: ChartDataPoint) => void;
}
declare function InteractiveBarChart({ data, title, height, color, showValues, animate, className, onBarClick }: InteractiveBarChartProps): React__default.JSX.Element;
interface InteractiveLineChartProps {
    data: TimeSeriesDataPoint[];
    title?: string;
    height?: number;
    color?: string;
    showDots?: boolean;
    animate?: boolean;
    className?: string;
    onPointClick?: (dataPoint: TimeSeriesDataPoint) => void;
}
declare function InteractiveLineChart({ data, title, height, color, showDots, animate, className, onPointClick }: InteractiveLineChartProps): React__default.JSX.Element;
interface ChartContainerProps {
    title: string;
    description?: string;
    children: React__default.ReactNode;
    actions?: Array<{
        label: string;
        icon?: React__default.ReactNode;
        onClick: () => void;
    }>;
    className?: string;
}
declare function ChartContainer({ title, description, children, actions, className }: ChartContainerProps): React__default.JSX.Element;
interface PerformanceMetricsProps {
    metrics: {
        revenue: {
            current: number;
            previous: number;
            trend: 'up' | 'down';
        };
        occupancy: {
            current: number;
            previous: number;
            trend: 'up' | 'down';
        };
        maintenance: {
            current: number;
            previous: number;
            trend: 'up' | 'down';
        };
        satisfaction: {
            current: number;
            previous: number;
            trend: 'up' | 'down';
        };
    };
    className?: string;
}
declare function PerformanceMetrics({ metrics, className }: PerformanceMetricsProps): React__default.JSX.Element;
interface DashboardWidgetProps {
    title: string;
    description?: string;
    children: React__default.ReactNode;
    size?: 'small' | 'medium' | 'large' | 'full';
    draggable?: boolean;
    onEdit?: () => void;
    onRemove?: () => void;
    className?: string;
}
declare function DashboardWidget({ title, description, children, size, draggable, onEdit, onRemove, className }: DashboardWidgetProps): React__default.JSX.Element;
interface QuickStatsProps {
    stats: Array<{
        label: string;
        value: string | number;
        subtext?: string;
        color?: string;
    }>;
    className?: string;
}
declare function QuickStats({ stats, className }: QuickStatsProps): React__default.JSX.Element;
interface DashboardMetric {
    id: string;
    label: string;
    value: string | number;
    change?: {
        value: string;
        trend: 'up' | 'down' | 'neutral';
        period?: string;
    };
    icon: React__default.ReactNode;
    color?: 'blue' | 'green' | 'red' | 'yellow' | 'purple' | 'gray';
    description?: string;
    onClick?: () => void;
}
interface MetricCardProps {
    metric: DashboardMetric;
    className?: string;
}
declare function MetricCard({ metric, className }: MetricCardProps): React__default.JSX.Element;

interface FileUploadProps {
    accept?: string;
    multiple?: boolean;
    maxSize?: number;
    onFilesSelected?: (files: File[]) => void;
    onError?: (error: string) => void;
    className?: string;
    disabled?: boolean;
    preview?: boolean;
    dragDropText?: string;
    browseText?: string;
}
declare function EnhancedFileUpload({ accept, multiple, maxSize, onFilesSelected, onError, className, disabled, preview, dragDropText, browseText }: FileUploadProps): React__default.JSX.Element;
interface EnhancedInputProps extends React__default.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    success?: string;
    helper?: string;
    leftIcon?: React__default.ReactNode;
    rightIcon?: React__default.ReactNode;
    loading?: boolean;
}
declare function EnhancedInput({ label, error, success, helper, leftIcon, rightIcon, loading, className, type, ...props }: EnhancedInputProps): React__default.JSX.Element;
interface AutoSaveFormProps {
    children: React__default.ReactNode;
    onSave?: (data: FormData) => Promise<void>;
    saveInterval?: number;
    className?: string;
}
declare function AutoSaveForm({ children, onSave, saveInterval, // 30 seconds
className }: AutoSaveFormProps): React__default.JSX.Element;
interface RichTextEditorProps {
    value?: string;
    onChange?: (value: string) => void;
    placeholder?: string;
    className?: string;
    disabled?: boolean;
}
declare function RichTextEditor({ value, onChange, placeholder, className, disabled }: RichTextEditorProps): React__default.JSX.Element;
interface AdvancedSearchProps {
    onSearch?: (query: string, filters: Record<string, any>) => void;
    placeholder?: string;
    filters?: Array<{
        key: string;
        label: string;
        type: 'select' | 'date' | 'range';
        options?: Array<{
            label: string;
            value: string;
        }>;
    }>;
    className?: string;
}
declare function AdvancedSearch({ onSearch, placeholder, filters, className }: AdvancedSearchProps): React__default.JSX.Element;

interface MobileNavItem {
    id: string;
    label: string;
    href: string;
    icon: React__default.ReactNode;
    badge?: number;
    active?: boolean;
    onClick?: () => void;
}
interface MobileNavigationProps {
    items: MobileNavItem[];
    user?: {
        name?: string;
        email?: string;
        image?: string;
        initials?: string;
    };
    onSignOut?: () => void;
    className?: string;
    variant?: 'default' | 'bottom-tabs' | 'drawer';
}
declare function BottomTabNavigation({ items, className }: {
    items: MobileNavItem[];
    className?: string;
}): React__default.JSX.Element;
declare function DrawerNavigation({ items, user, onSignOut, isOpen, onClose, className }: {
    items: MobileNavItem[];
    user?: MobileNavigationProps['user'];
    onSignOut?: () => void;
    isOpen: boolean;
    onClose: () => void;
    className?: string;
}): React__default.JSX.Element;
declare function MobileNavToggle({ isOpen, onToggle, className }: {
    isOpen: boolean;
    onToggle: () => void;
    className?: string;
}): React__default.JSX.Element;
declare function MobileNavigation({ items, user, onSignOut, className, variant }: MobileNavigationProps): React__default.JSX.Element;

interface Notification {
    id: string;
    title: string;
    message: string;
    type: 'info' | 'success' | 'warning' | 'error';
    timestamp: Date;
    read?: boolean;
    actionable?: boolean;
    actions?: Array<{
        label: string;
        onClick: () => void;
        variant?: 'default' | 'outline' | 'ghost';
    }>;
    metadata?: Record<string, any>;
}
interface NotificationItemProps {
    notification: Notification;
    onMarkRead?: (id: string) => void;
    onDismiss?: (id: string) => void;
    className?: string;
}
declare function NotificationItem({ notification, onMarkRead, onDismiss, className }: NotificationItemProps): React__default.JSX.Element;
interface NotificationBellProps {
    count?: number;
    onClick?: () => void;
    className?: string;
    variant?: 'default' | 'minimal';
}
declare function NotificationBell({ count, onClick, className, variant }: NotificationBellProps): React__default.JSX.Element;
interface NotificationPanelProps {
    notifications: Notification[];
    onMarkRead?: (id: string) => void;
    onMarkAllRead?: () => void;
    onDismiss?: (id: string) => void;
    onClearAll?: () => void;
    className?: string;
    maxHeight?: number;
}
declare function NotificationPanel({ notifications, onMarkRead, onMarkAllRead, onDismiss, onClearAll, className, maxHeight }: NotificationPanelProps): React__default.JSX.Element;
interface ToastNotificationProps {
    notification: Omit<Notification, 'timestamp'>;
    duration?: number;
    onDismiss?: () => void;
    position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
    className?: string;
}
declare function ToastNotification({ notification, duration, onDismiss, position, className }: ToastNotificationProps): React__default.JSX.Element | null;
interface NotificationContextType {
    notifications: Notification[];
    addNotification: (notification: Omit<Notification, 'id' | 'timestamp'>) => void;
    removeNotification: (id: string) => void;
    markAsRead: (id: string) => void;
    markAllAsRead: () => void;
    clearAll: () => void;
}
declare function NotificationProvider({ children }: {
    children: React__default.ReactNode;
}): React__default.JSX.Element;
declare function useNotifications(): NotificationContextType;
interface NotificationCenterProps {
    className?: string;
    maxNotifications?: number;
}
declare function NotificationCenter({ className, maxNotifications }: NotificationCenterProps): React__default.JSX.Element;

interface ScrollRevealProps {
    children: React__default.ReactNode;
    direction?: 'up' | 'down' | 'left' | 'right' | 'fade';
    delay?: number;
    duration?: number;
    threshold?: number;
    className?: string;
    once?: boolean;
}
declare function ScrollReveal({ children, direction, delay, duration, threshold, className, once }: ScrollRevealProps): React__default.JSX.Element;
interface StaggeredListProps {
    children: React__default.ReactNode[];
    staggerDelay?: number;
    className?: string;
}
declare function StaggeredList({ children, staggerDelay, className }: StaggeredListProps): React__default.JSX.Element;
interface ParallaxProps {
    children: React__default.ReactNode;
    speed?: number;
    className?: string;
}
declare function Parallax({ children, speed, className }: ParallaxProps): React__default.JSX.Element;

declare const breakpoints: {
    readonly sm: 640;
    readonly md: 768;
    readonly lg: 1024;
    readonly xl: 1280;
    readonly '2xl': 1536;
};
type Breakpoint = keyof typeof breakpoints;
declare function useResponsive(): {
    windowSize: {
        width: number;
        height: number;
    };
    isMobile: boolean;
    isTablet: boolean;
    isDesktop: boolean;
    isLargeDesktop: boolean;
    isBreakpoint: (breakpoint: Breakpoint) => boolean;
    isBetween: (min: Breakpoint, max: Breakpoint) => boolean;
    breakpoints: {
        readonly sm: 640;
        readonly md: 768;
        readonly lg: 1024;
        readonly xl: 1280;
        readonly '2xl': 1536;
    };
};
declare function useMediaQuery(query: string): boolean;
declare function useTouchDevice(): boolean;
declare function useOrientation(): "portrait" | "landscape";
declare function useSafeArea(): {
    top: number;
    right: number;
    bottom: number;
    left: number;
};
declare function useReducedMotion(): boolean;

interface CommandCenterProps {
    className?: string;
}
declare function CommandCenter({ className }: CommandCenterProps): React__default.JSX.Element;

declare function InvestmentDashboard({ className }: {
    className?: string;
}): React__default.JSX.Element;

declare function ResidentDashboard({ className }: {
    className?: string;
}): React__default.JSX.Element;

interface SkeletonProps {
    className?: string;
    variant?: 'default' | 'circular' | 'rectangular' | 'text';
    width?: string | number;
    height?: string | number;
    lines?: number;
}
declare function Skeleton({ className, variant, width, height, lines }: SkeletonProps): React__default.JSX.Element;
declare function CardSkeleton({ className }: {
    className?: string;
}): React__default.JSX.Element;
declare function TableSkeleton({ rows, columns, className }: {
    rows?: number;
    columns?: number;
    className?: string;
}): React__default.JSX.Element;
declare function DashboardSkeleton({ className }: {
    className?: string;
}): React__default.JSX.Element;
interface LoadingSpinnerProps {
    size?: 'sm' | 'md' | 'lg' | 'xl';
    variant?: 'default' | 'dots' | 'pulse' | 'bars';
    color?: string;
    className?: string;
}
declare function LoadingSpinner({ size, variant, color, className }: LoadingSpinnerProps): React__default.JSX.Element;
interface PageLoadingProps {
    title?: string;
    subtitle?: string;
    className?: string;
}
declare function PageLoading({ title, subtitle, className }: PageLoadingProps): React__default.JSX.Element;
interface ContentLoadingProps {
    lines?: number;
    showAvatar?: boolean;
    showImage?: boolean;
    className?: string;
}
declare function ContentLoading({ lines, showAvatar, showImage, className }: ContentLoadingProps): React__default.JSX.Element;
interface LoadingButtonProps extends React__default.ButtonHTMLAttributes<HTMLButtonElement> {
    loading?: boolean;
    children: React__default.ReactNode;
    loadingText?: string;
    variant?: 'default' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
}
declare function LoadingButton({ loading, children, loadingText, className, disabled, ...props }: LoadingButtonProps): React__default.JSX.Element;
interface LoadingOverlayProps {
    isLoading: boolean;
    children: React__default.ReactNode;
    loadingText?: string;
    className?: string;
    variant?: 'overlay' | 'replace' | 'inline';
}
declare function LoadingOverlay({ isLoading, children, loadingText, className, variant }: LoadingOverlayProps): React__default.JSX.Element;

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger, AdvancedDataTable, AdvancedSearch, Alert, AlertDescription, AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger, AlertTitle, AnimatedStat, AutoSaveForm, Avatar, AvatarFallback, AvatarImage, Badge, BottomTabNavigation, Breadcrumb, BreadcrumbEllipsis, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator, Button, type ButtonProps, Calendar, Card, CardContent, CardDescription, CardFooter, CardHeader, CardSkeleton, CardTitle, ChartContainer, Checkbox, Collapsible, CollapsibleContent, CollapsibleTrigger, Combobox, Command, CommandCenter, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut, ComponentShowcase, ContentLoading, ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuGroup, ContextMenuItem, ContextMenuLabel, ContextMenuPortal, ContextMenuRadioGroup, ContextMenuSeparator, ContextMenuShortcut, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger, ContextualFAB, DashboardSkeleton, type DataTableColumn, type DataTableProps, Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerNavigation, DrawerOverlay, DrawerPortal, DrawerTitle, DrawerTrigger, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger, EnhancedButton, EnhancedCard, EnhancedCardContent, EnhancedCardDescription, EnhancedCardFooter, EnhancedCardHeader, EnhancedCardTitle, EnhancedFileUpload, EnhancedInput, FileUpload, type FileUploadFile, type FileUploadProps$1 as FileUploadProps, FloatingActionButton, type FloatingActionButtonProps, type FloatingActionItem, Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage, HoverCard, HoverCardContent, HoverCardTrigger, Input, InteractiveBarChart, InteractiveLineChart, InvestmentDashboard, Label, LoadingButton, LoadingOverlay, Skeleton as LoadingSkeleton, LoadingSpinner, Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarShortcut, MenubarTrigger, MetricCard, MobileNavToggle, MobileNavigation, MobileSidebarToggle, ModernAuthForm, DashboardWidget as ModernDashboardWidget, ModernLayout, ModernNavigation, MultiStepWizard, type MultiStepWizardProps, NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, NavigationMenuViewport, type Notification, NotificationBell, NotificationCenter, NotificationItem, NotificationPanel, NotificationProvider, PageLoading, Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious, Parallax, PerformanceMetrics, Popover, PopoverContent, PopoverTrigger, Progress, QuickActionFAB, QuickStats, RadioGroup, RadioGroupItem, ResidentDashboard, ResizableHandle, ResizablePanel, ResizablePanelGroup, ResponsiveSidebar, RichTextEditor, ScrollArea, ScrollBar, ScrollReveal, Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectScrollDownButton, SelectScrollUpButton, SelectSeparator, SelectTrigger, SelectValue, Separator, Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger, Sidebar, type SidebarItem, type SidebarSection, Skeleton$1 as Skeleton, Slider, SmartSidebar, type SmartSidebarProps, Toaster as SonnerToaster, StaggeredList, StatsGrid, Switch, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableSkeleton, Tabs, TabsContent, TabsList, TabsTrigger, Textarea, Toast$1 as Toast, ToastAction, ToastClose, ToastDescription, ToastNotification, ToastProvider, ToastTitle, ToastViewport, Toaster$1 as Toaster, Toggle, ToggleGroup, ToggleGroupItem, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger, TypographyBlockquote, TypographyH1, TypographyH2, TypographyH3, TypographyH4, TypographyInlineCode, TypographyLarge, TypographyLead, TypographyList, TypographyMuted, TypographyP, TypographySmall, type WizardStep, badgeVariants, buttonVariants$1 as buttonVariants, cardVariants, cn, inputVariants, navigationMenuTriggerStyle, toast, toggleGroupVariants, toggleVariants, useAccessibility, useMediaQuery, useNotifications, useOrientation, useReducedMotion, useResponsive, useSafeArea, useToast, useTouchDevice };
