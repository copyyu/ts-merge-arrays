# ts-merge-arrays

Merge three sorted integer arrays into one ascending-sorted array — **without using any sort function**.

## Problem Statement

```typescript
merge(collection_1: number[], collection_2: number[], collection_3: number[]): number[]
```

| Parameter      | Sort Order                  |
| -------------- | --------------------------- |
| `collection_1` | Ascending (min `0` → max)   |
| `collection_2` | **Descending** (max → min `0`) |
| `collection_3` | Ascending (min `0` → max)   |

Returns a single array sorted in **ascending** order containing all elements.

## Algorithm

1. **Reverse** `collection_2` to convert it from descending → ascending (O(n), not sorting).
2. **Pairwise two-pointer merge** the three ascending arrays: first merge `collection_1` with reversed `collection_2`, then merge that result with `collection_3` (O(n)).

Overall time complexity: **O(n)** where n = total number of elements.

## Setup & Run

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- npm (comes with Node.js)

### Install Dependencies

```bash
npm install
```

### Run Unit Tests

```bash
npm test
```

### Run Tests with Verbose Output

```bash
npx jest --verbose
```

### Run Tests with Coverage

```bash
npm run test:coverage
```

### Build TypeScript

```bash
npm run build
```

## Project Structure

```
ts-merge-arrays/
├── src/
│   ├── merge.ts          # Core merge function
│   └── merge.test.ts     # Unit tests (14 test cases)
├── jest.config.js         # Jest configuration
├── tsconfig.json          # TypeScript configuration
├── package.json           # Project metadata & scripts
└── README.md
```
