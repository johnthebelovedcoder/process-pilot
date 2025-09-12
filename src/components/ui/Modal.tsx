"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { X } from "lucide-react"
import { trapFocus, announceToScreenReader } from "@/lib/accessibility"

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
  className?: string
  size?: "sm" | "md" | "lg" | "xl" | "full"
}

const Modal = React.forwardRef<HTMLDivElement, ModalProps>(
  ({ isOpen, onClose, title, children, className, size = "md" }, ref) => {
    const modalRef = React.useRef<HTMLDivElement>(null)
    const closeButtonRef = React.useRef<HTMLButtonElement>(null)
    
    const sizeClasses = {
      sm: "max-w-sm",
      md: "max-w-md",
      lg: "max-w-lg",
      xl: "max-w-xl",
      full: "max-w-full w-full"
    }

    React.useEffect(() => {
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose()
      }
      
      if (isOpen) {
        document.addEventListener("keydown", handleEscape)
        document.body.style.overflow = "hidden"
        
        // Trap focus within modal
        if (modalRef.current) {
          const cleanup = trapFocus(modalRef.current)
          
          // Focus close button when modal opens
          setTimeout(() => {
            closeButtonRef.current?.focus()
          }, 0)
          
          return () => {
            cleanup()
            document.removeEventListener("keydown", handleEscape)
            document.body.style.overflow = "unset"
          }
        }
      }
      
      return () => {
        document.removeEventListener("keydown", handleEscape)
        document.body.style.overflow = "unset"
      }
    }, [isOpen, onClose])

    React.useEffect(() => {
      if (isOpen && title) {
        announceToScreenReader(`Dialog opened: ${title}`)
      }
    }, [isOpen, title])

    if (!isOpen) return null

    return (
      <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? "modal-title" : undefined}
        aria-describedby="modal-description"
      >
        <div
          ref={modalRef}
          className={cn(
            "relative bg-card rounded-lg border border-border shadow-lg w-full max-h-[90vh] overflow-y-auto",
            sizeClasses[size],
            className
          )}
          onClick={(e) => e.stopPropagation()}
          tabIndex={-1}
        >
          {title && (
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h2 id="modal-title" className="text-lg font-semibold">
                {title}
              </h2>
              <button
                ref={closeButtonRef}
                onClick={onClose}
                className="p-1 rounded-md hover:bg-accent"
                aria-label="Close dialog"
              >
                <X size={20} />
              </button>
            </div>
          )}
          <div id="modal-description" className="p-4">
            {children}
          </div>
        </div>
      </div>
    )
  }
)

Modal.displayName = "Modal"

export { Modal }