import { Control, Controller, FieldValues, Path } from "react-hook-form";
import ReactTagInput from "@pathofdev/react-tag-input";
import "@pathofdev/react-tag-input/build/index.css";
import "@/styles/tag-input-override.css";

interface RHFTagInputProps<T extends FieldValues> {
  label: string;
  name: Path<T>;
  control: Control<T>;
  isRequired: boolean;
  className?: string;
}

function RHFTagInput<T extends FieldValues>({
  label,
  name,
  control,
  isRequired,
  className = "",
}: RHFTagInputProps<T>) {
  return (
    <div className={`textField relative ${className} `}>
      <label htmlFor={name} className="block text-secondary-700">
        {label}
        {isRequired && <span className="text-error">*</span>}
      </label>

      <Controller
        name={name}
        control={control}
        render={({ field, fieldState }) => (
          <div
            className={fieldState.error ? "textField--invalid rounded-xl" : ""}
          >
            <ReactTagInput
              tags={field.value || []}
              onChange={(newTags) => field.onChange(newTags)}
              placeholder="برچسب‌ها را وارد کنید و Enter بزنید"
              removeOnBackspace={true}
            />

            {fieldState.error && (
              <span className="text-xs text-red-500">
                {fieldState.error.message}
              </span>
            )}
          </div>
        )}
      />
    </div>
  );
}

export default RHFTagInput;
