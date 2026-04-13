import { SpinnerLoader } from "@/components/ui/spinnerloader";

export default function Loading() {

    return (
        <div className="flex min-h-screen items-center justify-center">
            <SpinnerLoader text="Loading page..." />
        </div>
    )
}
