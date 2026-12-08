export interface NavItem {
  title: string;
  href: string;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

/** The sidebar, in order. Every page of the docs is listed here once. */
export const navigation: NavGroup[] = [
  {
    title: 'Overview',
    items: [
      { title: 'Quick start', href: '/' },
      { title: 'Theming', href: '/theming' },
      { title: 'Colours', href: '/colors' },
    ],
  },
  {
    title: 'Layout',
    items: [
      { title: 'Box', href: '/components/box' },
      { title: 'Flex', href: '/components/flex' },
      { title: 'Grid', href: '/components/grid' },
      { title: 'Container', href: '/components/container' },
      { title: 'Aspect Ratio', href: '/components/aspect-ratio' },
      { title: 'Inset', href: '/components/inset' },
    ],
  },
  {
    title: 'Typography',
    items: [
      { title: 'Text', href: '/components/text' },
      { title: 'Heading', href: '/components/heading' },
      { title: 'Code', href: '/components/code' },
      { title: 'Code Block', href: '/components/code-block' },
      { title: 'Link', href: '/components/link' },
      { title: 'Kbd', href: '/components/kbd' },
      { title: 'Blockquote', href: '/components/blockquote' },
    ],
  },
  {
    title: 'Components',
    items: [
      { title: 'Button', href: '/components/button' },
      { title: 'Icon Button', href: '/components/icon-button' },
      { title: 'Field', href: '/components/field' },
      { title: 'Accordion', href: '/components/accordion' },
      { title: 'Alert Dialog', href: '/components/alert-dialog' },
      { title: 'Autocomplete', href: '/components/autocomplete' },
      { title: 'Avatar', href: '/components/avatar' },
      { title: 'Badge', href: '/components/badge' },
      { title: 'Callout', href: '/components/callout' },
      { title: 'Card', href: '/components/card' },
      { title: 'Checkbox', href: '/components/checkbox' },
      { title: 'Checkbox Cards', href: '/components/checkbox-cards' },
      { title: 'Checkbox Group', href: '/components/checkbox-group' },
      { title: 'Combobox', href: '/components/combobox' },
      { title: 'Context Menu', href: '/components/context-menu' },
      { title: 'Data List', href: '/components/data-list' },
      { title: 'Dialog', href: '/components/dialog' },
      { title: 'Drawer', href: '/components/drawer' },
      { title: 'Dropdown Menu', href: '/components/dropdown-menu' },
      { title: 'Hover Card', href: '/components/hover-card' },
      { title: 'Popover', href: '/components/popover' },
      { title: 'Progress', href: '/components/progress' },
      { title: 'Radio', href: '/components/radio' },
      { title: 'Radio Cards', href: '/components/radio-cards' },
      { title: 'Radio Group', href: '/components/radio-group' },
      { title: 'Scroll Area', href: '/components/scroll-area' },
      { title: 'Segmented Control', href: '/components/segmented-control' },
      { title: 'Separator', href: '/components/separator' },
      { title: 'Slider', href: '/components/slider' },
      { title: 'Spinner', href: '/components/spinner' },
      { title: 'Switch', href: '/components/switch' },
      { title: 'Table', href: '/components/table' },
      { title: 'Text Area', href: '/components/text-area' },
      { title: 'Tooltip', href: '/components/tooltip' },
    ],
  },
];
