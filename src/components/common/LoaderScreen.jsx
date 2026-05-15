import { Loader2 } from "lucide-react";

export default function LoaderScreen() {
    return (
        <div className="fixed inset-0 flex items-center justify-center bg-[#050505] z-50">
            <Loader2 className="w-8 h-8 text-zinc-600 animate-spin" />
        </div>
    );
}