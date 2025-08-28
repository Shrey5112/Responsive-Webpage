import React, { useRef, useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { FiAlignLeft } from "react-icons/fi";
import { AiOutlinePaperClip } from "react-icons/ai";
import { FaRegCircleUser } from "react-icons/fa6";
import { MdOutlineDelete } from "react-icons/md";

const DraggableItem = ({
  item,
  onItemClick,
  onDelete,
  handleCheckboxToggle,
}) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useSortable({ id: item.id });

  const [dragEnabled, setDragEnabled] = useState(false);
  const holdTimer = useRef(null);

  const style = {
    transform: CSS.Transform.toString(transform),
    transition: "transform 200ms ease",
    opacity: isDragging ? 0.8 : 1,
    zIndex: isDragging ? 999 : "auto",
    cursor: dragEnabled ? "grab" : "pointer",
  };

  const handlePointerDown = (e) => {
    holdTimer.current = setTimeout(() => {
      setDragEnabled(true);
    }, 250);
  };

  const handlePointerUp = () => {
    clearTimeout(holdTimer.current);
    if (!dragEnabled && !isDragging) {
      onItemClick(item);
    }
    setDragEnabled(false);
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      // className="bg-white p-4 pt-1.5 mb-2 rounded-md shadow"
      className={`bg-white p-4 pt-2 mb-3 select-none rounded-lg shadow-md border border-gray-200 transition-all duration-200 ${
        isDragging ? "ring-2 ring-blue-400 scale-[1.02]" : ""
      }`}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      // Only spread drag listeners when drag mode is enabled
      {...attributes}
      {...(dragEnabled ? listeners : {})}
    >
      {/* Image */}
      {item.image && (
        <img src={item.image} alt="" className="w-full rounded-md mb-2" />
      )}

      {/* Status */}
      <div
        className={`w-1/4 h-3 rounded-full mt-2 ${
          item.status === "complete"
            ? "bg-green-500"
            : item.status === "inprogress"
            ? "bg-yellow-500"
            : "bg-orange-500"
        }`}
      />

      <p className="text-sm font-medium mb-1">{item.title}</p>
      <p className="text-sm font-medium mb-1">{item.description}</p>

      <div className="flex gap-2 justify-between items-center">
        <div className="flex gap-2 items-center text-gray-600 text-sm">
          <FiAlignLeft />
          <AiOutlinePaperClip />
          <span>{item.attachments || 0}</span>
          <button
            onClick={() => onDelete(item.id)}
            className="text-red-500 hover:text-red-700"
          >
            <MdOutlineDelete size={18} />
          </button>
        </div>
        <div className="flex gap-1.5">
          {Array.from({ length: item.users || 0 }).map((_, index) => (
            <FaRegCircleUser key={index} />
          ))}
        </div>
      </div>
      <div className="flex justify-between items-center">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => e.stopPropagation()}
            onPointerUp={(e) => e.stopPropagation()}
            onChange={(e) => {
              const isChecked = e.target.checked;
              handleCheckboxToggle(item.id, isChecked);
            }}
            className="accent-black w-4 h-4"
          />
        </label>

        {/* User label */}
        <p className="text-right text-xs text-gray-600">{item.user}</p>
      </div>
    </div>
  );
};

export default DraggableItem;
