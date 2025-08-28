import { DndContext, closestCenter } from "@dnd-kit/core";
import DraggableCard from "./DragabbleCard";
import DroppableColumn from "./DroppableColumn";

const CardsComponent = ({
  list,
  onItemClick,
  onDragEnd,
  onDelete,
  handleCheckboxToggle,
}) => {
  return (
    <DndContext collisionDetection={closestCenter} onDragEnd={onDragEnd}>
      <div className="flex flex-wrap items-start gap-4">
        {Object.entries(list || {}).map(([columnId, columnData]) => (
          <DroppableColumn
            key={columnId}
            id={columnId}
            title={columnData.title}
          >
            {columnData.cards?.map((card) => (
              <DraggableCard
                key={card.id}
                card={card}
                onItemClick={onItemClick}
                onDelete={onDelete}
                handleCheckboxToggle={handleCheckboxToggle}
              />
            ))}
          </DroppableColumn>
        ))}
      </div>
    </DndContext>
  );
};

export default CardsComponent;
