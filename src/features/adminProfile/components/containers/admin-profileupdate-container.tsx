"use client";
import { showErrorToast, showPrimarySuccessToast, getErrorMessage } from "@/config/tosterUtils";
import { AdminProfileFormValues, AdminProfileSchema } from "../../utils/schemas";
import ProfileUpdateForm from "../views/admin-profileupdate-form";
import { selectAuthAdmin } from "@/store/auth/auth-selectors";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useRef, useState } from "react";
import authApi from "@/features/auth/api/api";
import { useForm } from "react-hook-form";
import {
    selectAdminProfileIsLoading,
    selectUpdateAdminProfile
} from "@/store/auth/auth-selectors";

export default function ProfileUpdateContainer() {
    const admin = selectAuthAdmin();
    const [imagePreview, setImagePreview] = useState<string | null>(admin?.profileUrl || null);
    const isProfileLoading = selectAdminProfileIsLoading();
    const updateAdminProfile = selectUpdateAdminProfile();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const form = useForm<AdminProfileFormValues>({
        resolver: zodResolver(AdminProfileSchema),
        defaultValues: {
            fullName: admin?.name || "",
        }
    });

    // useEffect(() => {
    //     if (admin) {
    //         form.reset({
    //             fullName: admin.name || "",
    //         });
    //         if (admin.profileUrl) {
    //             setImagePreview(admin.profileUrl);
    //         }
    //     }
    // }, [admin?.name, admin?.profileUrl, form]);


    const onImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            form.setValue("profileImage", file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const triggerFileInput = () => {
        fileInputRef.current?.click();
    };

    const onSubmit = async (values: AdminProfileFormValues) => {
        const adminId = admin?._id
        if (!adminId) return;
        try {
            let profileUrl = admin?.profileUrl || "";

            if (values.profileImage instanceof File) {
                const uploadRes = await authApi.uploadImage(values.profileImage);
                profileUrl = uploadRes.data;

            }
            const payload = {
                adminId: adminId,
                name: values.fullName,
                profileUrl: profileUrl
            };
            await updateAdminProfile(payload);
            showPrimarySuccessToast("Profile updated successfully!");
            form.reset({ fullName: values.fullName, profileImage: undefined });
        } catch (error) {
            showErrorToast(getErrorMessage(error));
        }
    };

    return (
        <ProfileUpdateForm
            triggerFileInput={triggerFileInput}
            onImageSelect={onImageSelect}
            imagePreview={imagePreview}
            fileInputRef={fileInputRef}
            loader={isProfileLoading}
            onSubmit={onSubmit}
            form={form}
        />
    )
}