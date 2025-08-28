import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import DraggableItem from "./DraggableItem";

const DraggableCard = ({
  card,
  onItemClick,
  onDelete,
  handleCheckboxToggle,
}) => {
  return (
    <div className="mb-4">
      {/* Wrap the entire list of items in SortableContext only ONCE */}
      <SortableContext
        items={card.items.map((item) => item.id)}
        strategy={verticalListSortingStrategy}
      >
        {card.items.map((item) => (
          <DraggableItem
            key={item.id}
            item={item}
            onItemClick={onItemClick}
            onDelete={onDelete}
            handleCheckboxToggle={handleCheckboxToggle}
          />
        ))}
      </SortableContext>
    </div>
  );
};

export default DraggableCard;
