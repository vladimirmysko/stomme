'use client';

import * as React from 'react';
import {
  Autocomplete,
  autocompleteSizes,
  Field,
  fieldVariants,
  Grid,
  Spinner,
  type AutocompleteContentVariant,
  type AutocompleteSize,
  type FieldVariant,
} from '@vladimirmysko/stomme';
import { MagnifyingGlassIcon } from '@vladimirmysko/stomme/icons';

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

interface FruitSearchProps {
  size?: AutocompleteSize;
  variant?: FieldVariant;
  contentVariant?: AutocompleteContentVariant;
  highContrast?: boolean;
  placeholder?: string;
  'aria-label'?: string;
}

/** The fruit search the page opens with: an icon, a clear button and an empty state. */
export function FruitSearch(props: FruitSearchProps) {
  const {
    size,
    variant,
    contentVariant,
    highContrast,
    placeholder = 'Search fruit…',
    'aria-label': ariaLabel = 'Fruit',
  } = props;
  return (
    <Autocomplete.Root items={fruits} size={size}>
      <Autocomplete.Input variant={variant} placeholder={placeholder} aria-label={ariaLabel}>
        <Autocomplete.Slot>
          <MagnifyingGlassIcon />
        </Autocomplete.Slot>
        <Autocomplete.Slot>
          <Autocomplete.Clear />
        </Autocomplete.Slot>
      </Autocomplete.Input>
      <Autocomplete.Content variant={contentVariant} highContrast={highContrast}>
        <Autocomplete.Empty>No fruit found.</Autocomplete.Empty>
        <Autocomplete.List>
          {(fruit: string) => (
            <Autocomplete.Item key={fruit} value={fruit}>
              {fruit}
            </Autocomplete.Item>
          )}
        </Autocomplete.List>
      </Autocomplete.Content>
    </Autocomplete.Root>
  );
}

export function BasicDemo() {
  return (
    <div style={{ width: '100%', maxWidth: 320 }}>
      <FruitSearch />
    </div>
  );
}

export function SizeDemo() {
  return (
    <Grid columns={{ initial: '1', sm: '3' }} gap="3" align="center">
      {autocompleteSizes.map((size) => (
        <FruitSearch key={size} size={size} aria-label={`Fruit, size ${size}`} />
      ))}
    </Grid>
  );
}

export function VariantDemo() {
  return (
    <Grid columns={{ initial: '1', sm: '3' }} gap="3">
      {fieldVariants.map((variant) => (
        <FruitSearch key={variant} variant={variant} aria-label={`Fruit, ${variant}`} />
      ))}
    </Grid>
  );
}

export function ContentVariantDemo() {
  return (
    <Grid columns={{ initial: '1', sm: '3' }} gap="3">
      <FruitSearch contentVariant="solid" placeholder="Solid" aria-label="Fruit, solid" />
      <FruitSearch contentVariant="soft" placeholder="Soft" aria-label="Fruit, soft" />
      <FruitSearch
        contentVariant="solid"
        highContrast
        placeholder="High contrast"
        aria-label="Fruit, high contrast"
      />
    </Grid>
  );
}

export function FieldDemo() {
  return (
    <Field.Root style={{ width: '100%', maxWidth: 320 }}>
      <Field.Label>Favourite fruit</Field.Label>
      <Autocomplete.Root items={fruits}>
        <Autocomplete.Input placeholder="Start typing…" />
        <Autocomplete.Content>
          <Autocomplete.Empty>No fruit found.</Autocomplete.Empty>
          <Autocomplete.List>
            {(fruit: string) => (
              <Autocomplete.Item key={fruit} value={fruit}>
                {fruit}
              </Autocomplete.Item>
            )}
          </Autocomplete.List>
        </Autocomplete.Content>
      </Autocomplete.Root>
      <Field.Description>Any fruit will do, listed or not.</Field.Description>
    </Field.Root>
  );
}

export function TriggerDemo() {
  return (
    <div style={{ width: '100%', maxWidth: 320 }}>
      <Autocomplete.Root items={fruits} openOnInputClick>
        <Autocomplete.Input placeholder="Pick or type a fruit" aria-label="Fruit">
          <Autocomplete.Slot side="right">
            <Autocomplete.Clear />
            <Autocomplete.Trigger />
          </Autocomplete.Slot>
        </Autocomplete.Input>
        <Autocomplete.Content>
          <Autocomplete.Empty>No fruit found.</Autocomplete.Empty>
          <Autocomplete.List>
            {(fruit: string) => (
              <Autocomplete.Item key={fruit} value={fruit}>
                {fruit}
              </Autocomplete.Item>
            )}
          </Autocomplete.List>
        </Autocomplete.Content>
      </Autocomplete.Root>
    </div>
  );
}

export function GroupsDemo() {
  return (
    <div style={{ width: '100%', maxWidth: 320 }}>
      <Autocomplete.Root items={produce}>
        <Autocomplete.Input placeholder="Search produce…" aria-label="Produce" />
        <Autocomplete.Content>
          <Autocomplete.Empty>Nothing found.</Autocomplete.Empty>
          <Autocomplete.List>
            {(group: Produce, index: number) => (
              <React.Fragment key={group.value}>
                {index > 0 && <Autocomplete.Separator />}
                <Autocomplete.Group items={group.items}>
                  <Autocomplete.GroupLabel>{group.value}</Autocomplete.GroupLabel>
                  <Autocomplete.Collection>
                    {(item: string) => (
                      <Autocomplete.Item key={item} value={item}>
                        {item}
                      </Autocomplete.Item>
                    )}
                  </Autocomplete.Collection>
                </Autocomplete.Group>
              </React.Fragment>
            )}
          </Autocomplete.List>
        </Autocomplete.Content>
      </Autocomplete.Root>
    </div>
  );
}

export function InlineDemo() {
  return (
    <Grid columns={{ initial: '1', sm: '2' }} gap="3" style={{ width: '100%', maxWidth: 660 }}>
      <Autocomplete.Root items={fruits} mode="both">
        <Autocomplete.Input placeholder="Completes as you type" aria-label="Fruit, inline" />
        <FruitContent />
      </Autocomplete.Root>
      <Autocomplete.Root items={fruits} autoHighlight>
        <Autocomplete.Input placeholder="autoHighlight" aria-label="Fruit, highlighted" />
        <FruitContent />
      </Autocomplete.Root>
    </Grid>
  );
}

function FruitContent() {
  return (
    <Autocomplete.Content>
      <Autocomplete.Empty>No fruit found.</Autocomplete.Empty>
      <Autocomplete.List>
        {(fruit: string) => (
          <Autocomplete.Item key={fruit} value={fruit}>
            {fruit}
          </Autocomplete.Item>
        )}
      </Autocomplete.List>
    </Autocomplete.Content>
  );
}

/** A search that waits 400ms for “the server”, which matches by `contains`. */
export function AsyncDemo() {
  const [value, setValue] = React.useState('');
  const [results, setResults] = React.useState<string[]>([]);
  const [loading, setLoading] = React.useState(false);
  const timeout = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  const { contains } = Autocomplete.useFilter();

  React.useEffect(
    () => () => {
      clearTimeout(timeout.current);
    },
    [],
  );

  function search(next: string) {
    setValue(next);
    clearTimeout(timeout.current);
    if (next === '') {
      setResults([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    timeout.current = setTimeout(() => {
      setResults(fruits.filter((fruit) => contains(fruit, next)));
      setLoading(false);
    }, 400);
  }

  let status: React.ReactNode = null;
  if (loading) {
    status = (
      <>
        <Spinner size="1" />
        Searching…
      </>
    );
  } else if (value !== '' && results.length === 0) {
    status = `No fruit matches “${value}”.`;
  }

  return (
    <div style={{ width: '100%', maxWidth: 320 }}>
      <Autocomplete.Root items={results} filter={null} value={value} onValueChange={search}>
        <Autocomplete.Input placeholder="Search the market…" aria-label="Fruit, from the server">
          <Autocomplete.Slot>
            <MagnifyingGlassIcon />
          </Autocomplete.Slot>
        </Autocomplete.Input>
        <Autocomplete.Content aria-busy={loading || undefined}>
          <Autocomplete.Status>{status}</Autocomplete.Status>
          {!loading && (
            <Autocomplete.List>
              {(fruit: string) => (
                <Autocomplete.Item key={fruit} value={fruit}>
                  {fruit}
                </Autocomplete.Item>
              )}
            </Autocomplete.List>
          )}
        </Autocomplete.Content>
      </Autocomplete.Root>
    </div>
  );
}

export function LimitDemo() {
  const [value, setValue] = React.useState('');
  const { contains } = Autocomplete.useFilter();
  const limit = 5;
  const matches = fruits.filter((fruit) => contains(fruit, value)).length;
  return (
    <div style={{ width: '100%', maxWidth: 320 }}>
      <Autocomplete.Root items={fruits} limit={limit} value={value} onValueChange={setValue}>
        <Autocomplete.Input placeholder="Search fruit…" aria-label="Fruit, at most five" />
        <Autocomplete.Content>
          <Autocomplete.List>
            {(fruit: string) => (
              <Autocomplete.Item key={fruit} value={fruit}>
                {fruit}
              </Autocomplete.Item>
            )}
          </Autocomplete.List>
          <Autocomplete.Status>
            {matches > limit ? `${matches - limit} more; type to narrow them down.` : null}
          </Autocomplete.Status>
        </Autocomplete.Content>
      </Autocomplete.Root>
    </div>
  );
}
