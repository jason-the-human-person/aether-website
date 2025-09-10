# @aethernest/ui

A comprehensive UI component library built with shadcn/ui, Radix UI primitives, and Tailwind CSS. This package provides a complete set of accessible, customizable components for the AetherNest property management platform.

## Features

- 🎨 **Beautiful Design**: Carefully crafted components with consistent styling
- ♿ **Accessible**: Built on Radix UI primitives with full accessibility support
- 🎯 **TypeScript**: Full type safety with comprehensive TypeScript definitions
- 🎭 **Customizable**: Easy to customize with CSS variables and Tailwind classes
- 🌙 **Dark Mode**: Built-in dark mode support
- 📱 **Responsive**: Mobile-first responsive design
- ⚡ **Performance**: Optimized for performance with proper tree-shaking
- 🔧 **Developer Experience**: Excellent developer experience with proper IntelliSense

## Installation

```bash
npm install @aethernest/ui
```

## Quick Start

```tsx
import { Button, Card, CardContent, CardHeader, CardTitle } from '@aethernest/ui'

function App() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Welcome to AetherNest</CardTitle>
      </CardHeader>
      <CardContent>
        <Button>Get Started</Button>
      </CardContent>
    </Card>
  )
}
```

## Components

### Layout Components

- **Card** - Container for content with header, content, and footer
- **Separator** - Visual divider between content sections
- **Sheet** - Slide-out panel for additional content
- **Resizable** - Resizable panel groups for layouts

### Form Components

- **Button** - Interactive button with multiple variants and sizes
- **Input** - Text input with validation states
- **Textarea** - Multi-line text input
- **Select** - Dropdown selection component
- **Checkbox** - Boolean input control
- **RadioGroup** - Single selection from multiple options
- **Switch** - Toggle switch control
- **Slider** - Range input control
- **Form** - Form wrapper with validation support

### Data Display

- **Table** - Data table with sorting and filtering
- **Badge** - Status indicators and labels
- **Avatar** - User profile images
- **Alert** - Notification messages
- **Skeleton** - Loading placeholders
- **Progress** - Progress indicators
- **Typography** - Text styling components

### Navigation

- **Breadcrumb** - Navigation breadcrumbs
- **Tabs** - Tabbed content navigation
- **Pagination** - Page navigation controls
- **NavigationMenu** - Main navigation component
- **Menubar** - Application menu bar

### Overlays

- **Dialog** - Modal dialogs
- **AlertDialog** - Confirmation dialogs
- **Popover** - Floating content containers
- **HoverCard** - Hover-triggered content
- **Tooltip** - Contextual information
- **Drawer** - Mobile-friendly slide-out panels

### Interactive

- **Command** - Command palette interface
- **Combobox** - Searchable select input
- **Toggle** - Toggle button controls
- **ToggleGroup** - Grouped toggle controls
- **ContextMenu** - Right-click context menus
- **Accordion** - Collapsible content sections
- **Collapsible** - Simple collapsible content

### Feedback

- **Toast** - Notification toasts
- **Toaster** - Toast container
- **Sonner** - Alternative toast system

## Component Variants

### Button Variants

```tsx
<Button variant="default">Default</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>
<Button variant="success">Success</Button>
<Button variant="warning">Warning</Button>
<Button variant="info">Info</Button>
```

### Button Sizes

```tsx
<Button size="xs">Extra Small</Button>
<Button size="sm">Small</Button>
<Button size="default">Default</Button>
<Button size="lg">Large</Button>
<Button size="xl">Extra Large</Button>
<Button size="icon">🚀</Button>
```

### Input Variants

```tsx
<Input variant="default" placeholder="Default input" />
<Input variant="error" placeholder="Error state" />
<Input variant="success" placeholder="Success state" />
<Input variant="warning" placeholder="Warning state" />
```

## Styling

### CSS Variables

The components use CSS variables for theming. You can customize the appearance by overriding these variables:

```css
:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --card: 0 0% 100%;
  --card-foreground: 222.2 84% 4.9%;
  --popover: 0 0% 100%;
  --popover-foreground: 222.2 84% 4.9%;
  --primary: 222.2 47.4% 11.2%;
  --primary-foreground: 210 40% 98%;
  --secondary: 210 40% 96%;
  --secondary-foreground: 222.2 84% 4.9%;
  --muted: 210 40% 96%;
  --muted-foreground: 215.4 16.3% 46.9%;
  --accent: 210 40% 96%;
  --accent-foreground: 222.2 84% 4.9%;
  --destructive: 0 84.2% 60.2%;
  --destructive-foreground: 210 40% 98%;
  --border: 214.3 31.8% 91.4%;
  --input: 214.3 31.8% 91.4%;
  --ring: 222.2 84% 4.9%;
  --radius: 0.5rem;
}
```

### Dark Mode

Dark mode is supported out of the box. Add the `dark` class to enable dark mode:

```css
.dark {
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  /* ... other dark mode variables */
}
```

## Accessibility

All components are built with accessibility in mind:

- **Keyboard Navigation**: Full keyboard support for all interactive components
- **Screen Readers**: Proper ARIA labels and descriptions
- **Focus Management**: Clear focus indicators and logical tab order
- **Color Contrast**: Meets WCAG AA contrast requirements
- **Semantic HTML**: Proper semantic markup for screen readers

## TypeScript

The package is fully typed with TypeScript. All components include proper type definitions:

```tsx
import { Button, ButtonProps } from '@aethernest/ui'

const MyButton: React.FC<ButtonProps> = ({ variant, size, ...props }) => {
  return <Button variant={variant} size={size} {...props} />
}
```

## Examples

### Form Example

```tsx
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  Form, 
  FormControl, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormMessage, 
  Input, 
  Button 
} from '@aethernest/ui'

function ContactForm() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Contact Us</CardTitle>
      </CardHeader>
      <CardContent>
        <Form>
          <FormField name="email">
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" placeholder="Enter your email" />
              </FormControl>
              <FormMessage />
            </FormItem>
          </FormField>
          <Button type="submit">Submit</Button>
        </Form>
      </CardContent>
    </Card>
  )
}
```

### Data Table Example

```tsx
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow, 
  Badge 
} from '@aethernest/ui'

function UserTable({ users }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Email</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user) => (
          <TableRow key={user.id}>
            <TableCell>{user.name}</TableCell>
            <TableCell>
              <Badge variant={user.active ? "default" : "secondary"}>
                {user.active ? "Active" : "Inactive"}
              </Badge>
            </TableCell>
            <TableCell>{user.email}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
```

## Component Showcase

To see all components in action, use the `ComponentShowcase` component:

```tsx
import { ComponentShowcase } from '@aethernest/ui'

function App() {
  return <ComponentShowcase />
}
```

## Contributing

When contributing to this package:

1. Follow the existing component patterns
2. Ensure all components are accessible
3. Add proper TypeScript types
4. Include comprehensive documentation
5. Test components across different screen sizes
6. Verify dark mode support

## License

This package is part of the AetherNest project and is licensed under the MIT License.
