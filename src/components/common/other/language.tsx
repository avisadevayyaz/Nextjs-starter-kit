"use client";

import { useI18n } from "@/i18n/i18n-provider";
import { LANGUAGES } from "@/i18n/i18n-utils";
import { Globe, Check } from "lucide-react";
import {
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenu,
} from "@/components/ui/dropdown-menu";

interface LanguageDropdownProps {
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
}

export function LanguageDropdown({ isOpen, onOpenChange }: LanguageDropdownProps) {
    const { locale, setLocale } = useI18n();

    return (
        <DropdownMenu open={isOpen} onOpenChange={onOpenChange}>
            <DropdownMenuTrigger asChild>
                <div className="border flex items-center  p-2 text-sm cursor-pointer rounded-sm">
                    <Globe className="h-4 w-4" />
                </div>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end">
                {LANGUAGES.map((lang) => (
                    <DropdownMenuItem
                        key={lang.code}
                        onSelect={() => setLocale(lang.code as any)}
                        className={`flex items-center justify-between cursor-pointer text-muted-foreground  ${locale === lang.code ? "text-primary font-medium" : ""
                            }`}
                    >
                        <span>{lang.label}</span>
                        {locale === lang.code && (
                            <div className="rounded-full p-1 ">
                                <Check className="w-1.5" />
                            </div>
                        )}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}