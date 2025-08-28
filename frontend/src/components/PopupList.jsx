import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const PopupList = ({ item, onClose, onSave }) => {
  const [open, setOpen] = useState(false);
  // const [previewUrl, ] = useState("");

  const [input, setInput] = useState({
    id: "", // keep id so we can update the right item
    title: "",
    description: "",
    user: "",
    image: "",
  });

  // Sync when item changes
  useEffect(() => {
    if (item) {
      setInput({
        id: item.id || "",
        title: item.title || "",
        description: item.description || "",
        user: item.user || "", // ✅ use correct key
        image: item.image || "",
      });
      setOpen(true);
    } else {
      setOpen(false);
    }
  }, [item]);

  const changeEventHandler = (e) => {
    const { name, value } = e.target;
    setInput((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    // ✅ Call parent onSave with updated item
    onSave({
      ...input,
      User: input.user, // keep consistent key
    });
    console.log("Saved Data:", input);
    setOpen(false);
    onClose();
  };

  const fileChangeHandler = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setInput((prev) => ({
        ...prev,
        image: reader.result, // base64 string or preview URL
      }));
    };

    reader.readAsDataURL(file); // or use URL.createObjectURL(file) for blob
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit Item</DialogTitle>
          <DialogDescription>
            Make changes to your item here. Click save when you're done.
          </DialogDescription>
        </DialogHeader>

        <form className="grid gap-4" onSubmit={handleSave}>
          <div className="grid gap-3">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              name="title"
              value={input.title}
              onChange={changeEventHandler}
            />
          </div>

          <div className="grid gap-3">
            <Label htmlFor="description">Description</Label>
            <Input
              id="description"
              name="description"
              value={input.description}
              onChange={changeEventHandler}
            />
          </div>

          <div className="flex gap-2">
            <div className="grid gap-3">
              <Label htmlFor="user">Assign By</Label>
              <Input
                id="user"
                name="user"
                value={input.user}
                onChange={changeEventHandler}
              />
            </div>
            {/* <div className="grid gap-3">
              <Label htmlFor="description">Category</Label>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline">Category</Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-full">
                  <DropdownMenuLabel>Appearance</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuCheckboxItem
                    // checked={showStatusBar}
                    // onCheckedChange={setShowStatusBar}
                  >
                    Status Bar
                  </DropdownMenuCheckboxItem>
                  <DropdownMenuCheckboxItem
                    // checked={showActivityBar}
                    // onCheckedChange={setShowActivityBar}
                    // disabled
                  >
                    Activity Bar
                  </DropdownMenuCheckboxItem>
                  <DropdownMenuCheckboxItem
                    // checked={showPanel}
                    // onCheckedChange={setShowPanel}
                  >
                    Panel
                  </DropdownMenuCheckboxItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div> */}
          </div>

          {/* <div className="grid gap-3">
            <Label htmlFor="image">Image URL</Label>
            <Input
              id="image"
              name="image"
              value={input.image}
              onChange={changeEventHandler}
              placeholder="Enter image URL..."
            />
          </div> */}
          <div>
            <Label htmlFor="file" className="text-right">
              Picture
            </Label>
            <Input
              id="file"
              type="file"
              accept="image/*"
              onChange={fileChangeHandler}
              className="w-[277px]"
            />
          </div>

          <DialogFooter className="mt-4">
            <DialogClose asChild>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setOpen(false);
                  onClose();
                }}
              >
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default PopupList;
