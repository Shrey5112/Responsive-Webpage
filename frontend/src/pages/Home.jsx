import React, { useEffect, useState } from "react";
import logo from "../assets/logo.png";
import photo from "../assets/469.jpg";
import CardsComponent from "@/components/CardsComponent";
import PopupList from "@/components/PopupList";
import Swal from "sweetalert2";
import { archiveItems } from "../redux/archiveSlice.js";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setInitialList, updateList } from "../redux/boardSlice.js";
import { arrayMove } from "@dnd-kit/sortable";

const Home = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const list = useSelector((state) => state.board.list);
  const [isDeleteDisable, setIsDeleteDisable] = useState(false);
  // console.log("list", list);

  const cards = [
    {
      id: "card-1",
      type: "todo",
      title: "To Do",
      attachments: 3,

      items: [
        {
          id: "item-1",
          description: "Write email",
          title: "Title",
          user: "User",
          // ImageUrl: "",
          image: photo,
          status: "complete",
        },
        {
          id: "item-2",
          description: "Design banner",
          title: "Title",
          user: "User",
          image: "",
          status: "complete",
        },
        {
          id: "item-11",
          title: "Title",
          user: "User",
          description: "Write email",
          image: photo,
          status: "inprogress",
        },
      ],
    },
    {
      id: "card-2",
      type: "research",
      title: "Research",
      date: "Feb 20",
      comments: 2,

      items: [
        {
          id: "item-3",
          title: "Title",
          user: "User",
          image: "",
          description: "Code login flow",
          status: "complete",
          users: 2,
        },
        {
          id: "item-12",
          description: "Code login flow",
          title: "Title",
          user: "User",
          image: "",
          status: "pending",
          users: 1,
        },
        {
          id: "item-4",
          description: "Fix bug #42",
          title: "Title",
          user: "User",
          status: "complete",
          users: 1,
          image:
            "https://www.wpbeginner.com/wp-content/uploads/2019/07/howtogeturlofimagesyouuploadinwordpress.png",
        },
        {
          id: "item-13",
          description: "Code login flow",
          title: "Title",
          user: "User",
          image: "",
          status: "pending",
          users: 1,
        },
      ],
    },
    {
      id: "card-3",
      type: "inprogress",
      title: "In Progress",
      status: "Completed",
      items: [
        {
          id: "item-5",
          description: "Code login flow",
          title: "Title",
          user: "User",
          status: "complete",
          users: 1,
          image:
            "https://www.wpbeginner.com/wp-content/uploads/2019/07/howtogeturlofimagesyouuploadinwordpress.png",
        },
        {
          id: "item-6",
          description: "Fix bug #42",
          title: "Title",
          user: "User",
          image: "",
          status: "complete",
          users: 1,
        },
        {
          id: "item-14",
          description: "Code login flow",
          title: "Title",
          user: "User",
          image: "",
          status: "complete",
          users: 1,
        },
        {
          id: "item-15",
          description: "Code login flow",
          title: "Title",
          user: "User",
          image: "",
          status: "pending",
          users: 1,
        },
        {
          id: "item-16",
          description: "Code login flow",
          title: "Title",
          user: "User",
          image: "",
          status: "complete",
          users: 2,
        },
      ],
    },
    {
      id: "card-4",
      type: "review",
      title: "Review",
      attachments: 1,
      items: [
        {
          id: "item-7",
          description: "Code login flow",
          title: "Title",
          user: "User",
          image: "",
          status: "complete",
          users: 2,
        },
        {
          id: "item-17",
          description: "Code login flow",
          title: "Title",
          user: "User",
          image: "",
          status: "complete",
          users: 1,
        },
        {
          id: "item-18",
          description: "Code login flow",
          title: "Title",
          user: "User",
          image: "",
          status: "inprogress",
          users: 3,
        },
        {
          id: "item-8",
          description: "Fix bug #42",
          title: "Title",
          user: "User",
          status: "complete",
          users: 2,
          image:
            "https://www.wpbeginner.com/wp-content/uploads/2019/07/howtogeturlofimagesyouuploadinwordpress.png",
        },
      ],
    },
    {
      id: "card-5",
      type: "completed",
      title: "Completed",
      date: "Mar 5",
      comments: 5,
      items: [
        {
          id: "item-19",
          description: "Fix bug #42",
          title: "Title",
          user: "User",
          image: "",
          status: "complete",
          users: 1,
        },
        {
          id: "item-20",
          description: "Fix bug #42",
          title: "Title",
          user: "User",
          image: "",
          status: "inprogress",
          users: 2,
        },
        {
          id: "item-9",
          description: "Code login flow",
          title: "Title",
          user: "User",
          status: "complete",
          users: 2,
          image:
            "https://www.wpbeginner.com/wp-content/uploads/2019/07/howtogeturlofimagesyouuploadinwordpress.png",
        },
        {
          id: "item-10",
          description: "Fix bug #42",
          title: "Title",
          user: "User",
          image: "",
          status: "pending",
          users: 1,
        },
        {
          id: "item-21",
          description: "Fix bug #42",
          title: "Title",
          user: "User",
          image: "",
          status: "complete",
          users: 1,
        },
      ],
    },
  ];

  const initialColumns = {
    todo: {
      title: "To Do",
      cards: cards.filter((card) => card.type === "todo"),
    },
    research: {
      title: "Research",
      cards: cards.filter((card) => card.type === "research"),
    },
    inprogress: {
      title: "In Progress",
      cards: cards.filter((card) => card.type === "inprogress"),
    },
    review: {
      title: "Review",
      cards: cards.filter((card) => card.type === "review"),
    },
    completed: {
      title: "Completed",
      cards: cards.filter((card) => card.type === "completed"),
    },
  };

  useEffect(() => {
    if (!list) {
      dispatch(setInitialList(initialColumns));
    }
  }, [list, dispatch]);

  useEffect(() => {
    if (!list) return;

    console.log("selectedIds:", selectedIds);
    console.log("list:", list);

    const disabled =
      selectedIds.length === 0 ||
      Object.values(list).some((col) =>
        col.cards?.some((card) =>
          card.items.some(
            (item) =>
              selectedIds.includes(item.id) &&
              (card.type === "review" || card.type === "completed")
          )
        )
      );

    console.log("Delete disabled:", disabled);
    setIsDeleteDisable(disabled);
  }, [selectedIds, list]);

//   const handleDragEnd = (event) => {
//   const { active, over } = event;
//   if (!over) return; // dropped outside

//   const activeId = active.id;
//   const overId = over.id;

//   if (activeId === overId) return; // dropped on same place

//   // Find source card + column
//   let sourceColumnKey, sourceCardId, movedItem;

//   for (const [colKey, col] of Object.entries(list)) {
//     for (const card of col.cards) {
//       const found = card.items.find((it) => it.id === activeId);
//       if (found) {
//         sourceColumnKey = colKey;
//         sourceCardId = card.id;
//         movedItem = found;
//         break;
//       }
//     }
//   }

//   if (!movedItem) return;

//   // Find destination card
//   let destColumnKey, destCardId;
//   for (const [colKey, col] of Object.entries(list)) {
//     for (const card of col.cards) {
//       if (card.id === overId || card.items.some((it) => it.id === overId)) {
//         destColumnKey = colKey;
//         destCardId = card.id;
//         break;
//       }
//     }
//   }

//   if (!destCardId) return;

//   // Remove item from source card
//   const newList = Object.fromEntries(
//     Object.entries(list).map(([colKey, col]) => [
//       colKey,
//       {
//         ...col,
//         cards: col.cards.map((card) => {
//           if (card.id === sourceCardId) {
//             return { ...card, items: card.items.filter((it) => it.id !== activeId) };
//           }
//           if (card.id === destCardId) {
//             return { ...card, items: [...card.items, movedItem] };
//           }
//           return card;
//         }),
//       },
//     ])
//   );

//   dispatch(updateList(newList));
// };

const handleDragEnd = (event) => {
  const { active, over } = event;
  if (!over) return;

  const activeId = active.id;
  const overId = over.id;

  if (activeId === overId) return;

  // Find source card + column
  let sourceColumnKey, sourceCardId, movedItem;

  for (const [colKey, col] of Object.entries(list)) {
    for (const card of col.cards) {
      const found = card.items.find((it) => it.id === activeId);
      if (found) {
        sourceColumnKey = colKey;
        sourceCardId = card.id;
        movedItem = found;
        break;
      }
    }
  }

  if (!movedItem) return;

  // Find destination card
  let destColumnKey, destCardId;
  for (const [colKey, col] of Object.entries(list)) {
    for (const card of col.cards) {
      if (card.id === overId || card.items.some((it) => it.id === overId)) {
        destColumnKey = colKey;
        destCardId = card.id;
        break;
      }
    }
  }

  if (!destCardId) return;

  // ✅ Case 1: Reordering inside the same card
  if (sourceCardId === destCardId) {
    const newList = Object.fromEntries(
      Object.entries(list).map(([colKey, col]) => [
        colKey,
        {
          ...col,
          cards: col.cards.map((card) => {
            if (card.id === sourceCardId) {
              const oldIndex = card.items.findIndex((it) => it.id === activeId);
              const newIndex = card.items.findIndex((it) => it.id === overId);
              return {
                ...card,
                items: arrayMove(card.items, oldIndex, newIndex),
              };
            }
            return card;
          }),
        },
      ])
    );

    dispatch(updateList(newList));
    return;
  }

  // ✅ Case 2: Moving to a different card
  const newList = Object.fromEntries(
    Object.entries(list).map(([colKey, col]) => [
      colKey,
      {
        ...col,
        cards: col.cards.map((card) => {
          if (card.id === sourceCardId) {
            return {
              ...card,
              items: card.items.filter((it) => it.id !== activeId),
            };
          }
          if (card.id === destCardId) {
            return { ...card, items: [...card.items, movedItem] };
          }
          return card;
        }),
      },
    ])
  );

  dispatch(updateList(newList));
};


  const handleSave = (updatedItem) => {
    dispatch(
      updateList((prevList) => {
        const newList = { ...prevList };

        for (const key in newList) {
          newList[key] = {
            ...newList[key],
            cards: newList[key].cards.map((card) => ({
              ...card,
              items: card.items.map((item) =>
                item.id === updatedItem.id ? { ...item, ...updatedItem } : item
              ),
            })),
          };
        }

        return newList;
      })
    );

    setSelectedItem(null);
  };

  const handleDelete = (itemId) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        const newList = Object.fromEntries(
          Object.entries(list).map(([key, value]) => [
            key,
            {
              ...value,
              cards: value.cards.map((card) => ({
                ...card,
                items: card.items.filter((item) => item.id !== itemId),
              })),
            },
          ])
        );

        dispatch(updateList(newList));

        Swal.fire({
          title: "Deleted!",
          text: "Your file has been deleted.",
          icon: "success",
        });
      }
    });

    setSelectedItem(null);
  };

  const handleCheckboxToggle = (id, isChecked) => {
    // console.log("<<", isChecked)
    setSelectedIds((prev) =>
      isChecked ? [...prev, id] : prev.filter((storedId) => storedId !== id)
    );
  };

  // ✅ Delete Multiple
  const handleDeleteSelected = () => {
    if (selectedIds.length === 0) return;

    // ✅ Build new list
    const newList = Object.fromEntries(
      Object.entries(list).map(([key, value]) => [
        key,
        {
          ...value,
          cards: value.cards.map((card) => ({
            ...card,
            items: card.items.filter((item) => !selectedIds.includes(item.id)),
          })),
        },
      ])
    );

    // ✅ Dispatch updated list
    dispatch(updateList(newList));

    // ✅ Reset selection
    setSelectedIds([]);
  };

  const handleArchiveSelected = () => {
    const archivedItems = [];

    // Step 1: Build updated list and collect archived items
    const updatedList = Object.fromEntries(
      Object.entries(list).map(([key, column]) => {
        const updatedCards = column.cards.map((card) => {
          const remainingItems = [];

          card.items.forEach((item) => {
            if (selectedIds.includes(item.id)) {
              archivedItems.push({
                ...item,
                isArchived: true,
                columnId: key,
                cardId: card.id,
              });
            } else {
              remainingItems.push(item);
            }
          });

          return { ...card, items: remainingItems };
        });

        return [key, { ...column, cards: updatedCards }];
      })
    );
    console.log("fsdfsd", archivedItems);

    // Step 2: Update board state
    dispatch(updateList(updatedList));

    // Step 3: Dispatch archived items to Redux
    if (archivedItems.length > 0) {
      dispatch(archiveItems(archivedItems));
    }

    // Step 4: Clear selection
    setSelectedIds([]);
  };

  return (
    <>
      <div className="bg-gray-200 items-start">
        <div className="pt-2 ml-3 items-start">
          <div className="text-3xl mb-2 ml-7">
            <img src={logo} alt="" width="100px" />
          </div>

          <button
            onClick={handleDeleteSelected}
            disabled={isDeleteDisable}
            className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 disabled:opacity-50"
          >
            Delete Selected
          </button>
          <button
            onClick={handleArchiveSelected}
            disabled={selectedIds.length === 0}
            className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 disabled:opacity-50"
          >
            Archive Selected
          </button>
          <button
            onClick={() => navigate("/archive")}
            className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
          >
            Archive Page
          </button>
          <div className="flex gap-1.5">
            {/* Pass a handler to open dialog */}
            <CardsComponent
              list={list}
              onItemClick={setSelectedItem}
              onDragEnd={handleDragEnd}
              onDelete={handleDelete}
              handleCheckboxToggle={handleCheckboxToggle}
            />

            {/* Dialog */}
            {selectedItem && (
              <PopupList
                item={selectedItem}
                onClose={() => setSelectedItem(null)}
                onSave={handleSave}
              />
            )}
          </div>
        </div>
        {/* <ArchivePage /> */}
      </div>
    </>
  );
};

export default Home;
