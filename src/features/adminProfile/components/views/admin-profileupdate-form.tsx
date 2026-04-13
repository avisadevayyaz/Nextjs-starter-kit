import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SpinnerLoader } from "@/components/ui/spinnerloader";
import { AdminProfileFormValues } from "../../utils/schemas";
import { UseFormReturn } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Edit2, User } from "lucide-react";

interface ProfileUpdateFormProps {
  onImageSelect: (e: React.ChangeEvent<HTMLInputElement>) => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  onSubmit: (values: AdminProfileFormValues) => void;
  form: UseFormReturn<AdminProfileFormValues>;
  triggerFileInput: () => void;
  imagePreview: string | null;
  loader: boolean
}

export default function ProfileUpdateForm({
  triggerFileInput,
  onImageSelect,
  fileInputRef,
  imagePreview,
  onSubmit,
  loader,
  form,
}: ProfileUpdateFormProps) {
  const { register, handleSubmit, watch, formState: { errors, isDirty } } = form;
  const isImageChanged = !!watch("profileImage");
  const isFormDisabled = loader || (!isDirty && !isImageChanged);


  return (
    <div className="w-full">
      <Card className="w-full border shadow-sm">
        <CardHeader className="pt-2 px-4 sm:px-6 pb-4">
          <CardTitle className="text-xl md:text-2xl font-bold border-b pb-4">
            Profile Update
            <p className="mt-2 text-sm font-normal text-muted-foreground">
              Update your profile information and profile picture. Changes will be reflected across your account.
            </p>
          </CardTitle>
        </CardHeader>
        <CardContent className="px-4 sm:px-6 py-2">
          <div className="flex flex-col lg:flex-row gap-6 md:gap-8">
            <div className="flex justify-center lg:justify-start">
              <div className="relative w-24 h-24">

                <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center shadow-sm overflow-hidden">
                  {imagePreview ? (
                    <img src={imagePreview} alt="Profile Preview" className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-12 h-12 text-primary opacity-60" />
                  )}
                </div>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={onImageSelect}
                  className="hidden"
                  accept="image/*"
                />
                <Button
                  type="button"
                  onClick={triggerFileInput}
                  className="cursor-pointer absolute bottom-0 right-0 w-8 h-8 bg-primary hover:bg-primary/90 rounded-full flex items-center justify-center shadow-md transition-colors"
                >
                  <Edit2 className="w-4 h-4 text-white cursor-pointer" />
                </Button>
              </div>
            </div>
            <div className="flex-1">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

                <div>
                  <Label className="block text-sm font-semibold text-gray-900 mb-2">
                    Full Name
                  </Label>
                  <input
                    type="text"
                    {...register("fullName")}
                    className={`w-full px-4 py-2 border ${errors.fullName ? "border-red-500" : "border"} rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-gray-700`}
                  />
                  {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>}
                </div>

                <Button type="submit"
                  disabled={isFormDisabled}
                  className={`${isFormDisabled
                    || loader ? "cursor-pointer rounded-full disabled:bg-[#F8F8FF] disabled:text-[#9e9e9e] disabled:opacity-100 border disabled:border-primary" : "w-full lg:w-auto bg-primary hover:bg-primary/90 text-white font-semibold cursor-pointer rounded-full  "}`}
                >

                  {loader ? <SpinnerLoader text="Processing..." /> : "Save Changes"}
                </Button>
              </form>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}