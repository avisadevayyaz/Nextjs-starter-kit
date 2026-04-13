import { SpinnerCustom } from "./spinner";

interface SpinnerLoaderProps {
  text?: string;
}
export function SpinnerLoader({ text = "Loader...." }: SpinnerLoaderProps) {
  return (
    <div className="flex items-center gap-2 text-primary">
      <SpinnerCustom className="text-primary" />
      <span className="text-sm font-semibold">{text}</span>





    </div>
  );
}
