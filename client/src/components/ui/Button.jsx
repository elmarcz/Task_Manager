import { Link } from "react-router-dom";
import { cn } from "../../utils/clsx.js";

export const Button = ({
    children,
    variant = "primary", // 'primary' | 'secondary' | 'danger' | 'ghost'
    size = "md", // 'sm' | 'md' | 'lg'
    to, // If “to” is passed, it acts as a React Router link
    href, // If ‘href’ is passed, it acts as a native <a> link
    isLoading = false,
    className = "",
    disabled,
    type="button",
    ...props
}) => {
    const isLinkVariant = variant === "link";

    // Base styles shared by ALL buttons
    const baseStyles =
        "font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 active:scale-[0.98] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-center";

    // Color/style options
    const variants = {
        primary:
            "bg-sky-600 hover:bg-sky-500 text-white shadow-md hover:shadow-sky-600/20",
        secondary:
            "bg-zinc-700 hover:bg-zinc-600 text-zinc-100 border border-zinc-600",
        danger: "bg-red-500 hover:bg-red-400 text-white shadow-md hover:shadow-red-600/20",
        ghost: "bg-transparent hover:bg-zinc-700/50 text-zinc-300 hover:text-white",
        link: "font-medium text-sky-400 hover:text-sky-300 hover:underline transition-colors p-0 inline bg-transparent shadow-none border-none",
    };

    const sizes = {
        sm: "px-3 py-1.5 text-xs",
        md: "px-4 py-2.5 text-sm",
        lg: "px-6 py-3 text-base",
    };

    //Using to cn(), when you pass className as a parameter, it will take precedence over the button's default styles.
    const combinedClasses = cn(
        !isLinkVariant && baseStyles, // Skip baseStyles if it's a link
        variants[variant],
        !isLinkVariant && sizes[size], // Omit padding/block size if it's a link
        className,
    );

    //If it receives ‘to’, it renders an internal SPA link
    if (to) {
        return (
            <Link to={to} className={combinedClasses} {...props}>
                {children}
            </Link>
        );
    }

    //If it receives ‘href’, it renders a native <a> tag (for external links)
    if (href) {
        return (
            <a href={href} className={combinedClasses} {...props}>
                {children}
            </a>
        );
    }

    return (
        <button
            disabled={isLoading || disabled}
            className={combinedClasses}
            type={type}
            {...props}
        >
            {isLoading ? (
                <>
                    <svg
                        className="animate-spin h-4 w-4 text-current"
                        viewBox="0 0 24 24"
                        fill="none"
                    >
                        <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                        />
                        <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                    </svg>
                    <span>Loading...</span>
                </>
            ) : (
                children
            )}
        </button>
    );
};
