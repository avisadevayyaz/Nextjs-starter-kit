"use client"
import {
  TableHeader,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Table,
} from "@/components/ui/table"
import { Eye, Trash2, Search, X, MoreVertical, Ban, VenusAndMars, Cake, Globe, Calendar, Users, Hash } from "lucide-react"
import { SpinnerLoader } from "@/components/ui/spinnerloader"
import CustomPagination from "@/components/ui/pagination"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { formatUserDate } from "@/lib/utils"
import { useRouter } from "next/navigation"
import { User } from "../../types/types"
import Image from "next/image"

export interface UserViewProps {
  handleStatusToggle: (id: string, newIsBan: boolean) => Promise<void>,
  onSearchChange: (query: string) => void
  onPageChange: (page: number) => void,
  onDeleteClick: (id: string) => void,
  toggleSelect: (id: string) => void,
  selectedIds: Set<string>,
  toggleAll: () => void,
  specificuserId: string,
  error?: string | null,
  currentPage?: number,
  isbanloader: boolean,
  isLoading?: boolean,
  totalPages?: number,
  totaluser: number,
  search: string,
  user: User[],
}

export default function UsersView({
  handleStatusToggle,
  specificuserId,
  onSearchChange,
  onDeleteClick,
  onPageChange,
  selectedIds,
  currentPage,
  isbanloader,
  totalPages,
  isLoading,
  totaluser,
  search,
  error,
  user,
}: UserViewProps) {
  const router = useRouter();
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Users : {totaluser}
        </h1>
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search users..."
            className="pl-9 pr- bg-card border-border border-0 "
          />
          {search && (
            <X
              onClick={() => onSearchChange("")}
              className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground"
            />
          )}
        </div>
      </div>

      <div className="rounded-md border border-border bg-card min-h-400px flex flex-col">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="text-muted-foreground font-semibold">
                <div className="flex items-center gap-2">
                  <Hash className="w-4 h-4" /> ID
                </div>
              </TableHead>

              <TableHead className="text-muted-foreground font-semibold">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" /> User Profile
                </div>
              </TableHead>

              <TableHead className="text-muted-foreground font-semibold">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" /> Joined Date
                </div>
              </TableHead>

              <TableHead className="text-muted-foreground font-semibold">
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4" /> Country
                </div>
              </TableHead>

              <TableHead className="text-muted-foreground font-semibold">
                <div className="flex items-center gap-2">
                  <Cake className="w-4 h-4" /> Date of Birth
                </div>
              </TableHead>

              <TableHead className="text-muted-foreground font-semibold">
                <div className="flex items-center gap-2">
                  <VenusAndMars className="w-4 h-4" /> Gender
                </div>
              </TableHead>

              <TableHead className="text-muted-foreground font-semibold">
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4" /> Blink Status
                </div>
              </TableHead>

              <TableHead className="text-muted-foreground font-semibold">
                <div className="flex items-center gap-2">
                  <Ban className="w-4 h-4" /> Ban Status
                </div>
              </TableHead>

              <TableHead className="text-muted-foreground font-semibold">
                <div className="flex items-center gap-2 justify-end">
                  <MoreVertical className="w-4 h-4" /> Actions
                </div>
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={9} className="h-64 text-center">
                  <div className="flex items-center justify-center">
                    <SpinnerLoader text="Fetching users..." />
                  </div>
                </TableCell>
              </TableRow>
            ) : error ? (
              <TableRow>
                <TableCell
                  colSpan={9}
                  className="h-64 text-center text-destructive"
                >
                  <div className="flex flex-col items-center justify-center gap-2">
                    <p className="text-sm">{error}</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : user && user.length > 0 ? (
              user.map((u, index) => {
                const userId = u._id || "";
                const isSelected = selectedIds.has(userId);

                return (
                  <TableRow
                    key={userId}
                    className={`border-border hover:bg-muted/50 transition-colors ${isSelected ? "bg-muted/30" : ""}`}
                  >
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <Image
                            src={
                              u.profileUrl ||
                              `https://api.dicebear.com/7.x/avataaars/svg?seed=${u.email}`
                            }
                            alt={u.name}
                            className="h-10 w-10 rounded-full object-cover border border-border shadow-sm"
                            width={40}
                            height={40}
                            unoptimized
                          />
                          <span
                            className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-card ${u.online ? "bg-green shadow-[0_0_8px_rgba(34,197,94,0.5)]" : "bg-muted-foreground/40"}`}
                          />
                        </div>
                        <div className="flex flex-col">
                          <span className="font-semibold text-foreground">
                            {u.name}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {u.email}
                          </span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-foreground">
                      {formatUserDate(u.createdAt)}
                    </TableCell>
                    <TableCell className="text-foreground">
                      {u.country || "N/A"}
                    </TableCell>

                    <TableCell className="text-foreground">
                      {formatUserDate(u.dob)}
                    </TableCell>

                    <TableCell className="capitalize text-foreground">
                      {u.gender || "N/A"}
                    </TableCell>

                    <TableCell>
                      <span
                        className={`inline-flex items-center rounded-full text-xs ${u.isBlink
                          ? "border border-green"
                          : "border border-destructive"
                          }`}
                      >
                        {u.isBlink ? (
                          <Badge variant="green">Active</Badge>
                        ) : (
                          <Badge variant="destructive">Inactive</Badge>
                        )}
                      </span>
                    </TableCell>

                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Switch
                          checked={u.isBan}
                          disabled={specificuserId === u._id}
                          onCheckedChange={(checked) =>
                            handleStatusToggle(u._id, checked)
                          }
                          className="data-[state=checked]:bg-primary cursor-pointer"
                        />
                        <span
                          className={`text-xs font-medium ${u.isBan ? "text-destructive" : "text-green-500"}`}
                        >
                          {u.isBan ? "Banned" : "Active"}
                        </span>
                      </div>
                    </TableCell>

                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors cursor-pointer"
                          onClick={() =>
                            router.push(`/user/profile?id=${userId}`)
                          }
                        >
                          <Eye className="h-4 w-4 text-primary" />
                        </Button>
                        {/* <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors cursor-pointer"
                        onClick={() => onDeleteClick(userId)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button> */}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell
                  colSpan={10}
                  className="h-32 text-center text-muted-foreground"
                >
                  <div className="flex flex-col items-center justify-center gap-2">
                    <span className="text-lg font-medium">No users found</span>
                    <p className="text-sm">
                      Try adjusting your filters or search terms.
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
          
        </Table>
      </div>

      <div className="flex items-center justify-between px-2 py-4">
        <CustomPagination
          buttonBgColor="bg-info-gradient"
          totalPages={totalPages ?? 1}
          onPageChange={onPageChange}
          page={currentPage ?? 1}
        />
      </div>
    </div>
  )
}
