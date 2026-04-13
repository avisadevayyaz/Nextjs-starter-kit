import { User, Mail, Lock, ChevronRight } from 'lucide-react'

interface Propstypes {
  activeTab: "profile" | "email" | "password";
  setActiveTab: React.Dispatch<
    React.SetStateAction<"profile" | "email" | "password">
  >;
}
export default function ProfileView({ activeTab, setActiveTab }: Propstypes) {
  return (
    <div className=" w-full">
      <div className="space-y-3 sm:space-y-4 ">
        <div
          onClick={() => setActiveTab("profile")}
          className={`w-full rounded-lg flex items-center justify-between transition cursor-pointer p-2 border
              ${activeTab === "profile"
              ? "bg-primary text-white border border-tab-active"
              : "bg-background hover:bg-muted/50"
            }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center border bg-background shadow-sm">
              <User className="w-5 h-5 text-muted-foreground" />
            </div>
            <span className={`text-sm font-semibold ${activeTab === "profile" ? "text-white" : "text-foreground"}`}>
              Profile Update
            </span>
          </div>
          <ChevronRight className={`w-5 h-5 transition-transform group-hover:translate-x-1 ${activeTab === "profile" ? "text-white" : "text-muted-foreground"}`} />
        </div>

        <div
          onClick={() => setActiveTab("email")}
          className={`w-full rounded-lg flex items-center justify-between transition cursor-pointer p-2 border
              ${activeTab === "email"
              ? "bg-primary text-white border border-tab-active"
              : "bg-background hover:bg-muted/50"
            }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center border bg-background shadow-sm">
              <Mail className="w-5 h-5 text-muted-foreground" />
            </div>
            <span className={`text-sm font-semibold ${activeTab === "email" ? "text-white" : "text-foreground"}`}>
              Update Email
            </span>
          </div>
          <ChevronRight className={`w-5 h-5 transition-transform group-hover:translate-x-1 ${activeTab === "email" ? "text-white" : "text-muted-foreground"}`} />
        </div>

        <div
          onClick={() => setActiveTab("password")}
          className={`w-full rounded-lg flex items-center justify-between transition cursor-pointer p-2 border
              ${activeTab === "password"
              ? "bg-primary text-white border border-tab-active"
              : "bg-background hover:bg-muted/50"
            }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center border bg-background shadow-sm">
              <Lock className="w-5 h-5 text-muted-foreground" />
            </div>
            <span className={`text-sm font-semibold ${activeTab === "password" ? "text-white" : "text-foreground"}`}>
              Update Password
            </span>
          </div>
          <ChevronRight className={`w-5 h-5 transition-transform group-hover:translate-x-1 ${activeTab === "password" ? "text-white" : "text-muted-foreground"}`} />
        </div>

      </div>
    </div>
  );
}