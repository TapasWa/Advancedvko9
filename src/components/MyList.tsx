type TItem = {
  id: string;
  text: string;
  clicked: boolean;
};

interface ListProps {
  header: string;
  items: TItem[];
  updateList: (id: string) => void;
}

function MyList(props: ListProps) {
  return (
    <div>
      <h2>{props.header}</h2>
      <ol>
        {props.items.map((item) => (
          <li 
            key={item.id}
            onClick={() => props.updateList(item.id)}
            style={{ 
              textDecoration: item.clicked ? 'line-through' : 'none',
              cursor: 'pointer'
            }}
          >
            {item.text}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default MyList;
