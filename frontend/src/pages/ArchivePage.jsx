import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { unarchiveItem } from "../redux/archiveSlice.js";
import { AiOutlinePaperClip } from "react-icons/ai";
import { FaRegCircleUser } from "react-icons/fa6";
import { FiAlignLeft } from "react-icons/fi";
import { Button } from "../components/ui/button.jsx";
import { useNavigate } from "react-router-dom";
import { updateList } from "@/redux/boardSlice.js";

const ArchivePage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const archivedItems = useSelector((state) => state.archive.items);
  const list = useSelector((state) => state.board.list);

  const handleUnarchive = (item) => {
  const updatedList = { ...list };

  // restore the item back to its original column/card
  const column = updatedList[item.columnId];

console.log("fsfsdf", column)
console.log("item", item)


  if (column) {
    const updatedCards = column.cards.map((card) => {
      if (card.id === item.cardId) {
        return {
          ...card,
          items: [
            { ...item, isArchived: false }, // reinsert this item
            ...card.items,
          ],
        };
      }
      return card;
    });

    updatedList[item.columnId] = { ...column, cards: updatedCards };
  }

  // update board state
  dispatch(updateList(updatedList));

  // remove only this item from archive
  dispatch(unarchiveItem(item.id));

  console.log("Unarchived:", item);
};



  return (
    <div style={{ padding: "1.5rem" }}>
      <h1
        style={{ fontSize: "1.5rem", fontWeight: "bold", marginBottom: "1rem" }}
      >
        Archived Items
      </h1>
      <button onClick={() => navigate("/")}>Home</button>

      {archivedItems.length === 0 ? (
        <p style={{ color: "#666" }}>No archived items yet.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {archivedItems.map((item) => (
            <li key={item.id}>
              <div className="bg-white shadow-md rounded-md p-4 mb-4 w-1/5">
                {/* Image Preview */}
                {item.image && (
                  <img
                    src={item.image}
                    alt=""
                    className="w-full rounded-md mb-2"
                  />
                )}

                {/* Status Indicator */}
                <div
                  className={`w-1/4 h-3 rounded-full mt-2 ${
                    item.status === "complete"
                      ? "bg-green-500"
                      : item.status === "inprogress"
                      ? "bg-yellow-500"
                      : "bg-orange-500"
                  }`}
                />

                {/* Title & Description */}
                <p className="text-sm font-medium mb-1">{item.title}</p>
                <p className="text-sm text-gray-700 mb-2">{item.description}</p>

                {/* Meta Info */}
                <div className="flex justify-between items-center text-sm text-gray-600 mb-2">
                  <div className="flex gap-2 items-center">
                    <FiAlignLeft />
                    <AiOutlinePaperClip />
                    <span>{item.attachments || 0}</span>
                  </div>
                  <div className="flex gap-1.5">
                    {Array.from({ length: item.users || 0 }).map((_, index) => (
                      <FaRegCircleUser key={index} />
                    ))}
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="flex justify-between items-center">
                  <p className="text-xs text-gray-500">{item.user}</p>
                  <Button
                    onClick={() => handleUnarchive(item)}
                    className="text-blue-500 hover:text-blue-700 text-sm font-medium"
                    variant="outline"
                  >
                    Unarchive
                  </Button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ArchivePage;
