// src/components/GenericList.tsx
import React from 'react';

type GenericListProps<T> = {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
};

function GenericList<T>({ items, renderItem }: GenericListProps<T>) {
  return <div>{items.map((it, idx) => <div key={idx}>{renderItem(it, idx)}</div>)}</div>;
}

export default GenericList;
