"use client";
import { useTranslations } from "next-intl";

export default function Page() {
  const t = useTranslations();
    
    return (
        <div className="">
            <h1 className="text-2xl font-bold">Dashboard Page</h1>
          <p>{t("languageTest")}</p>
     
        </div>
    )
}