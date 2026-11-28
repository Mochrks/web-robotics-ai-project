import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Play } from "lucide-react";

export type ButtonVariant = "contact" | "explore" | "watch" | "lets-try";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children?: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  contact:
    "h-9 bg-transparent border border-white rounded-none px-5 text-sm font-medium text-white hover:bg-white hover:text-primary active:scale-[0.98]",
  explore:
    "h-[54px] min-w-[176px] bg-[#E57949] border border-transparent rounded-tl-[20px] rounded-br-[20px] px-7 text-[15px] font-semibold text-white shadow-lg shadow-[#E57949]/20 hover:brightness-110 active:scale-[0.98]",
  watch:
    "h-[54px] min-w-[176px] bg-[#1B1A1A] border border-white/15 rounded-tr-[20px] rounded-bl-[20px] px-7 text-[15px] font-semibold text-white shadow-md hover:bg-[#2a2929] active:scale-[0.98]",
  "lets-try":
    "h-[54px] min-w-[176px] bg-[#E57949] border border-transparent rounded-tl-[20px] rounded-tr-[20px] rounded-bl-[20px] px-8 text-[15px] font-semibold text-white shadow-lg shadow-[#E57949]/20 hover:brightness-110 active:scale-[0.98]",
};

const Button = ({
  variant = "explore",
  type = "button",
  className = "",
  children,
  ...props
}: ButtonProps) => {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-3 font-poppins cursor-pointer transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-primary disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {variant === "watch" && (
        <span
          aria-hidden="true"
          className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#1B1A1A] shrink-0"
        >
          <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
        </span>
      )}
      <span>{children}</span>
    </button>
  );
};

export default Button;
