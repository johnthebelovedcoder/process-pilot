import * as React from "react"
import { cn } from "@/lib/utils"

export interface SwitchProps extends React.InputHTMLAttributes<HTMLInputElement> {
  thumbClassName?: string
}

const Switch = React.forwardRef<HTMLInputElement, SwitchProps>(
  ({ className, thumbClassName, ...props }, ref) => {
    return (
      <label className="relative inline-flex items-center cursor-pointer">
        <input
          type="checkbox"
          className={cn(
            "sr-only peer",
            className
          )}
          ref={ref}
          {...props}
        />
        <div className={cn(
          "w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600",
          thumbClassName
        )} />
      </label>
    )
  }
)
Switch.displayName = "Switch"

export { Switch }