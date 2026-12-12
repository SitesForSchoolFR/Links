// Variante opcional: npm install react react-dom @tanstack/react-virtual
import React, { useMemo, useRef, useState } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';

export default function CullingVirtualizado() {
  const parent = useRef(null);
  const [state, setState] = useState({});
  const [visible, setVisible] = useState(0);
  const items = useMemo(() => Array.from({ length: 1000 }, (_, i) => `item-${i + 1}`), []);
  const virtualizer = useVirtualizer({
    count: items.length,
    getScrollElement: () => parent.current,
    estimateSize: () => 120,
    getItemKey: index => items[index],
    overscan: 4,
    onChange: instance => setVisible(instance.getVirtualItems().length),
  });
  const save = (id, patch) => setState(old => ({ ...old, [id]: { ...old[id], ...patch } }));
  return <>
    <p>Itens no DOM (com margem): {visible} / {items.length}</p>
    <div ref={parent} style={{ height: 600, overflow: 'auto' }} aria-label="Lista virtualizada" tabIndex={0}>
      <div style={{ height: virtualizer.getTotalSize(), position: 'relative' }}>
        {virtualizer.getVirtualItems().map(row => {
          const id = items[row.index], value = state[id] || {};
          return <section key={id} data-index={row.index} ref={virtualizer.measureElement}
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', transform: `translateY(${row.start}px)`, padding: 12, boxSizing: 'border-box' }}>
            <strong>Item {row.index + 1}</strong><br />
            <label>Anotação: <input value={value.text || ''} onChange={e => save(id, { text: e.target.value })} /></label>
            <label><input type="checkbox" checked={!!value.checked} onChange={e => save(id, { checked: e.target.checked })} /> Concluído</label>
          </section>;
        })}
      </div>
    </div>
  </>;
}
