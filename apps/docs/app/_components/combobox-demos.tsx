'use client';

import * as React from 'react';
import {
  Code,
  Combobox,
  comboboxContentVariants,
  comboboxSizes,
  Field,
  fieldVariants,
  Grid,
  Text,
  type ComboboxContentVariant,
  type ComboboxSize,
  type FieldVariant,
} from '@vladimirmysko/stomme';

const fruits = [
  'Apple',
  'Apricot',
  'Banana',
  'Blackberry',
  'Blueberry',
  'Cherry',
  'Coconut',
  'Fig',
  'Grape',
  'Grapefruit',
  'Kiwi',
  'Lemon',
  'Lime',
  'Mango',
  'Melon',
  'Nectarine',
  'Orange',
  'Papaya',
  'Peach',
  'Pear',
  'Pineapple',
  'Plum',
  'Pomegranate',
  'Raspberry',
  'Strawberry',
  'Watermelon',
];

interface Produce {
  value: string;
  items: string[];
}

const produce: Produce[] = [
  { value: 'Fruits', items: ['Apple', 'Banana', 'Cherry', 'Grape', 'Mango', 'Orange'] },
  { value: 'Vegetables', items: ['Broccoli', 'Carrot', 'Cucumber', 'Lettuce', 'Pepper'] },
  { value: 'Herbs', items: ['Basil', 'Dill', 'Mint', 'Parsley', 'Thyme'] },
];

interface Country {
  code: string;
  name: string;
}

const countries: Country[] = [
  { code: 'AR', name: 'Argentina' },
  { code: 'AU', name: 'Australia' },
  { code: 'BR', name: 'Brazil' },
  { code: 'CA', name: 'Canada' },
  { code: 'DE', name: 'Germany' },
  { code: 'FR', name: 'France' },
  { code: 'IN', name: 'India' },
  { code: 'JP', name: 'Japan' },
  { code: 'KZ', name: 'Kazakhstan' },
  { code: 'MX', name: 'Mexico' },
  { code: 'NL', name: 'Netherlands' },
  { code: 'NZ', name: 'New Zealand' },
  { code: 'NO', name: 'Norway' },
  { code: 'ES', name: 'Spain' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'US', name: 'United States' },
];

// Made once, outside render, as Base UI asks.
const countryItems = Combobox.createItems(countries, {
  getValue: (country) => country.code,
  getLabel: (country) => country.name,
});

function FruitList() {
  return (
    <>
      <Combobox.Empty>No fruit found.</Combobox.Empty>
      <Combobox.List>
        {(fruit: string) => (
          <Combobox.Item key={fruit} value={fruit}>
            {fruit}
          </Combobox.Item>
        )}
      </Combobox.List>
    </>
  );
}

interface FruitPickerProps {
  size?: ComboboxSize;
  variant?: FieldVariant;
  contentVariant?: ComboboxContentVariant;
  highContrast?: boolean;
  defaultValue?: string;
  'aria-label'?: string;
}

/** The fruit picker the page opens with: a clear button, a trigger and an empty state. */
export function FruitPicker(props: FruitPickerProps) {
  const {
    size,
    variant,
    contentVariant,
    highContrast,
    defaultValue,
    'aria-label': ariaLabel = 'Fruit',
  } = props;
  return (
    <Combobox.Root items={fruits} size={size} defaultValue={defaultValue}>
      <Combobox.Input variant={variant} placeholder="Choose a fruit" aria-label={ariaLabel}>
        <Combobox.Slot side="right">
          <Combobox.Clear />
          <Combobox.Trigger />
        </Combobox.Slot>
      </Combobox.Input>
      <Combobox.Content variant={contentVariant} highContrast={highContrast}>
        <FruitList />
      </Combobox.Content>
    </Combobox.Root>
  );
}

export function BasicDemo() {
  return (
    <div style={{ width: '100%', maxWidth: 320 }}>
      <FruitPicker />
    </div>
  );
}

export function SizeDemo() {
  return (
    <Grid columns={{ initial: '1', sm: '3' }} gap="3" align="center">
      {comboboxSizes.map((size) => (
        <FruitPicker key={size} size={size} aria-label={`Fruit, size ${size}`} />
      ))}
    </Grid>
  );
}

export function VariantDemo() {
  return (
    <Grid columns={{ initial: '1', sm: '3' }} gap="3">
      {fieldVariants.map((variant) => (
        <FruitPicker key={variant} variant={variant} aria-label={`Fruit, ${variant}`} />
      ))}
    </Grid>
  );
}

export function ContentVariantDemo() {
  return (
    <Grid columns={{ initial: '1', sm: '3' }} gap="3">
      {comboboxContentVariants.map((variant) => (
        <FruitPicker
          key={variant}
          contentVariant={variant}
          defaultValue="Cherry"
          aria-label={`Fruit, ${variant} highlight`}
        />
      ))}
      <FruitPicker highContrast defaultValue="Cherry" aria-label="Fruit, high contrast" />
    </Grid>
  );
}

export function FieldDemo() {
  return (
    <Field.Root style={{ width: '100%', maxWidth: 320 }}>
      <Field.Label>Favourite fruit</Field.Label>
      <Combobox.Root items={fruits}>
        <Combobox.Input placeholder="Choose a fruit">
          <Combobox.Slot side="right">
            <Combobox.Trigger />
          </Combobox.Slot>
        </Combobox.Input>
        <Combobox.Content>
          <FruitList />
        </Combobox.Content>
      </Combobox.Root>
      <Field.Description>Only fruits on the list.</Field.Description>
    </Field.Root>
  );
}

export function MultipleDemo() {
  return (
    <Field.Root style={{ width: '100%', maxWidth: 360 }}>
      <Field.Label>Fruits</Field.Label>
      <Combobox.Root items={fruits} multiple defaultValue={['Apple', 'Mango']}>
        <Combobox.InputGroup>
          <Combobox.Chips aria-label="Selected fruits">
            <Combobox.Value>
              {(values: string[]) =>
                values.map((fruit) => (
                  <Combobox.Chip key={fruit} aria-label={fruit}>
                    {fruit}
                    <Combobox.ChipRemove aria-label={`Remove ${fruit}`} />
                  </Combobox.Chip>
                ))
              }
            </Combobox.Value>
            <Combobox.Input placeholder="Add a fruit" />
          </Combobox.Chips>
          <Combobox.Slot side="right">
            <Combobox.Clear />
          </Combobox.Slot>
        </Combobox.InputGroup>
        <Combobox.Content>
          <FruitList />
        </Combobox.Content>
      </Combobox.Root>
    </Field.Root>
  );
}

export function ObjectsDemo() {
  const [value, setValue] = React.useState<string | null>('KZ');
  return (
    <Grid gap="2" style={{ width: '100%', maxWidth: 320 }}>
      <Combobox.Root items={countryItems} value={value} onValueChange={setValue}>
        <Combobox.Input placeholder="Choose a country" aria-label="Country">
          <Combobox.Slot side="right">
            <Combobox.Trigger />
          </Combobox.Slot>
        </Combobox.Input>
        <Combobox.Content>
          <Combobox.Empty>No country found.</Combobox.Empty>
          <Combobox.List>
            {(country: Country) => (
              <Combobox.Item key={country.code} value={country.code}>
                {country.name}
              </Combobox.Item>
            )}
          </Combobox.List>
        </Combobox.Content>
      </Combobox.Root>
      <Text size="2" color="gray">
        Value: <Code>{value ?? 'null'}</Code>
      </Text>
    </Grid>
  );
}

export function GroupsDemo() {
  return (
    <div style={{ width: '100%', maxWidth: 320 }}>
      <Combobox.Root items={produce}>
        <Combobox.Input placeholder="Choose produce" aria-label="Produce">
          <Combobox.Slot side="right">
            <Combobox.Trigger />
          </Combobox.Slot>
        </Combobox.Input>
        <Combobox.Content>
          <Combobox.Empty>Nothing found.</Combobox.Empty>
          <Combobox.List>
            {(group: Produce) => (
              <Combobox.Group key={group.value} items={group.items}>
                <Combobox.GroupLabel>{group.value}</Combobox.GroupLabel>
                <Combobox.Collection>
                  {(item: string) => (
                    <Combobox.Item key={item} value={item}>
                      {item}
                    </Combobox.Item>
                  )}
                </Combobox.Collection>
              </Combobox.Group>
            )}
          </Combobox.List>
        </Combobox.Content>
      </Combobox.Root>
    </div>
  );
}
