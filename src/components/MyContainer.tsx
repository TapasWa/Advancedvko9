import { useState } from 'react';
import MyList from './MyList';

type TItem = {
  id: string;
  text: string;
  clicked: boolean;
};

function MyContainer() {
  const [items, setItems] = useState<TItem[]>([
    { id: '1', text: 'This is first task', clicked: false },
    { id: '2', text: 'This is second task', clicked: false }
  ]);

  const [inputText, setInputText] = useState<string>('');

  const addItem = () => {
    if (inputText.trim()) {
      const newItem: TItem = {
        id: String(items.length + 1),
        text: inputText,
        clicked: false
      };
      setItems([...items, newItem]);
      setInputText('');
    }
  };

  const updateClickedItem = (id: string) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, clicked: !item.clicked } : item
    ));
  };

  return (
    <div>
      <textarea 
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        placeholder="Enter new item text..."
      />
      <button onClick={addItem}>Add Item</button>
      <MyList 
        header="This is list header" 
        items={items} 
        updateList={updateClickedItem}
      />
    </div>
  );
}

export default MyContainer;
