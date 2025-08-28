import { useDroppable } from "@dnd-kit/core";

const DroppableColumn = ({ id, title, children }) => {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <div
      ref={setNodeRef}
      className={`p-4 rounded-lg w-full sm:w-[48%] md:w-[31%] lg:w-[23%] xl:w-[19%] 
        min-w-[280px] transition-colors duration-300 ease-in-out 
        ${isOver ? "bg-blue-200 scale-[1.02] shadow-lg" : "bg-gray-100"}`}
    >
      <h2 className="text-xl font-bold capitalize mb-2">{title}</h2>
      <div
        className="space-y-2 transition-all duration-300 ease-in-out"
      >
        {children}
      </div>
    </div>
  );
};

export default DroppableColumn;
