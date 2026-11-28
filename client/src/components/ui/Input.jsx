import { cn } from "../../utils/clsx.js";

export const Input = ({
    placeholder,
    label,
    registerName, //...register("")
    type, //Input type: text, password, ...
    errors, //Variable containing the errors for this input
    register, //react-hook-form registry
    children,
    size = "md", // 'sm' | 'md' | 'lg'
    className = "",
    disabled,
    ...props
}) => {
    // Checking if the record exists so as not to break the app if it isn't passed
    const inputRegister = register && registerName ? register(registerName) : {};

    const sizes = {
        sm: "px-3 py-1.5 text-xs",
        md: "px-4 py-2.5 text-sm",
        lg: "px-6 py-3 text-base",
    };

    return (
        <div className="w-full flex flex-col gap-2 my-3">
            {label && (
                <label htmlFor={label} className="">
                    {label}
                </label>
            )}

            <input
                {...inputRegister} // {...register("input")}
                type={type}
                placeholder={placeholder}
                id={label}
                className={cn(
                    // Shared base styles
                    "w-full text-white placeholder-zinc-400 rounded-lg border outline-none transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed",
                    // Selected size
                    sizes[size],
                    // Validation status
                    errors
                        ? "border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500"
                        : "border-zinc-600 focus:border-sky-500 focus:ring-1 focus:ring-sky-500",
                    // External overrides
                    className
                )}
                disabled={disabled}
                {...props}
            />

            {errors?.message && (
                <p className="text-red-400 text-xs font-medium pl-1 mt-1">
                    {errors.message}
                </p>
            )}
        </div>
    );
};
