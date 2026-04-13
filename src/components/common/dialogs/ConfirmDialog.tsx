import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export default function ConfirmDialog({
    preventCloseOnOutsideClick = false,
    confirmButtonText = "Confirm",
    cancelButtonText = "Cancel",
    onOpenChange,
    description,
    onConfirm,
    onCancel,
    title,
    open,
}: {
    onOpenChange: (open: boolean) => void;
    preventCloseOnOutsideClick?: boolean;
    confirmButtonText: string;
    cancelButtonText: string;
    onConfirm: () => void;
    onCancel: () => void;
    description: string;
    title: string;
    open: boolean;
}) {

    const handleOpenChange = (isOpen: boolean) => {
        if (preventCloseOnOutsideClick && !isOpen) return;
        onOpenChange(isOpen);
    };


    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogContent
                onPointerDownOutside={preventCloseOnOutsideClick ? (e) => e.preventDefault() : undefined}
                onEscapeKeyDown={preventCloseOnOutsideClick ? (e) => e.preventDefault() : undefined}
            >
                <DialogHeader>
                    <DialogTitle>{title}</DialogTitle>
                    <DialogDescription>{description}</DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <Button className="cursor-pointer" variant="outline" onClick={onCancel}>
                        {cancelButtonText}
                    </Button>
                    <Button className="cursor-pointer" variant="destructive" onClick={onConfirm}>
                        {confirmButtonText}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}