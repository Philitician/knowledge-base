# Connectors

Connectors pull content from external systems (e.g., Google Drive, Confluence).

## Interface (pseudo)

```ts
export interface Connector {
  id: string;
  listItems(since?: string): Promise<ItemRef[]>;
  download(item: ItemRef): Promise<ArrayBuffer>;
  mapToDocument(item: ItemRef, file: ArrayBuffer): Promise<NewDocument>;
  suggestTags?(item: ItemRef, file: ArrayBuffer): Promise<string[]>;
}
```

Use Inngest to schedule periodic syncs and backfills.

Connectors should only recommend tags; final approval and access controls remain with org/project memberships.
