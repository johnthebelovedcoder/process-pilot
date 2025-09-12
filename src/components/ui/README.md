# UI Component Library

This is the shared component library for ProcessPilot. All components are built with accessibility, reusability, and consistency in mind.

## Components

### Button
A versatile button component with multiple variants and sizes.

```tsx
import { Button } from '@/components/ui/Button'

// Default button
<Button>Click me</Button>

// With variant
<Button variant="outline">Outline</Button>

// With size
<Button size="lg">Large</Button>

// Disabled
<Button disabled>Disabled</Button>
```

### Card
A container component for grouping related content.

```tsx
import { 
  Card, 
  CardHeader, 
  CardTitle, 
  CardDescription, 
  CardContent, 
  CardFooter 
} from '@/components/ui/Card'

<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Card Description</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Card content</p>
  </CardContent>
  <CardFooter>
    <p>Card footer</p>
  </CardFooter>
</Card>
```

### Input
A customizable input component.

```tsx
import { Input } from '@/components/ui/Input'

<Input placeholder="Enter text..." />
<Input type="email" />
<Input disabled />
```

### Table
A responsive table component with header, body, and footer sections.

```tsx
import { 
  Table, 
  TableHeader, 
  TableBody, 
  TableFooter, 
  TableHead, 
  TableRow, 
  TableCell, 
  TableCaption 
} from '@/components/ui/Table'

<Table>
  <TableCaption>A list of users</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>Name</TableHead>
      <TableHead>Email</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>John Doe</TableCell>
      <TableCell>john@example.com</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

### Modal
A dialog component for displaying content over the main application.

```tsx
import { Modal } from '@/components/ui/Modal'
import { useState } from 'react'

const [isOpen, setIsOpen] = useState(false)

<Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Modal Title">
  <p>Modal content</p>
</Modal>
```

### Tabs
A tabbed interface for organizing content.

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs'

<Tabs defaultValue="tab1">
  <TabsList>
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
    <TabsTrigger value="tab2">Tab 2</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">
    <p>Content for Tab 1</p>
  </TabsContent>
  <TabsContent value="tab2">
    <p>Content for Tab 2</p>
  </TabsContent>
</Tabs>
```

### Select
A dropdown selection component.

```tsx
import { Select } from '@/components/ui/Select'

const options = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' }
]

<Select options={options} />
```

## Accessibility

All components follow WCAG 2.1 AA guidelines:
- Proper ARIA attributes
- Keyboard navigation support
- Sufficient color contrast
- Focus management
- Screen reader compatibility

## Internationalization

All components support i18n through react-i18next:
- Translatable text content
- RTL layout support
- Locale-specific formatting

## Testing

Each component has comprehensive tests:
- Unit tests with Jest and React Testing Library
- Accessibility tests
- Integration tests