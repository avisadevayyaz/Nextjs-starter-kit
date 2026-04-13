"use client";
import PasswordUpdateContainer from "./admin-passwordupdate-container";
import ProfileUpdateContainer from "./admin-profileupdate-container";
import EmailUpdateContainer from "./admin-emailupdate-container";
import ProfileView from "../views/admin-profile-views";
import { useState } from "react";
export default function ProfileContainer() {
  const [activeTab, setActiveTab] = useState<"profile" | "email" | "password">("profile");
  return (
    <div className="w-full space-y-8">
      <div className="px-4">
        <h1 className="text-2xl font-bold ">Account Settings</h1>
        <p className="">
          Manage your profile information and security preferences.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-4 lg:gap-10 items-start w-full">
        <div className="w-full lg:w-1/3">
          <ProfileView
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />
        </div>

        <div className="w-full lg:flex-1 rounded-xl">
          {activeTab === "password" && <PasswordUpdateContainer />}
          {activeTab === "profile" && <ProfileUpdateContainer />}
          {activeTab === "email" && <EmailUpdateContainer />}
        </div>
      </div>
    </div>
  );
}