"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { Star, StarHalf } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// Utility for class merging
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// 1. Glow Button
interface GlowButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary";
}

export const GlowButton = React.forwardRef<HTMLButtonElement, GlowButtonProps>(
  ({ className, variant = "primary", children, onClick, type = "button", ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        type={type}
        onClick={onClick} // onClick eklendi
        whileTap={{ scale: 0.98 }}
        className={cn(variant === "primary" ? "btn-primary" : "btn-secondary", className)}
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);
GlowButton.displayName = "GlowButton";

// 2. Glow Card
export const GlowCard = React.forwardRef<HTMLDivElement, HTMLMotionProps<"div">>(
  ({ className, children, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        whileHover={{ y: -5, borderColor: "var(--border-hover)" }}
        className={cn(
          "bg-card border border-border rounded-2xl p-8 transition-colors duration-300 relative overflow-hidden group",
          className
        )}
        {...props}
      >
        {/* Subtle hover glow effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        <div className="relative z-10">{children}</div>
      </motion.div>
    );
  }
);
GlowCard.displayName = "GlowCard";

// 3. Metric Card
interface MetricCardProps extends HTMLMotionProps<"div"> {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  accentColor?: "red" | "purple" | "green" | "blue";
}

export const MetricCard = ({ title, value, icon, accentColor = "red", className, ...props }: MetricCardProps) => {
  const borderColors = {
    red: "border-l-accent",
    purple: "border-l-purple",
    green: "border-l-emerald-500",
    blue: "border-l-blue-500",
  };

  return (
    <motion.div
      className={cn(
        "bg-card border border-border rounded-xl p-6 border-l-4 shadow-sm",
        borderColors[accentColor],
        className
      )}
      {...props}
    >
      <div className="flex justify-between items-start mb-2">
        <h4 className="text-text-secondary text-sm font-medium">{title}</h4>
        {icon && <div className="text-text-muted">{icon}</div>}
      </div>
      <div className="text-3xl font-bold text-text-primary">{value}</div>
    </motion.div>
  );
};

// 4. Badge
export const Badge = ({ children, variant = "default", className }: { children: React.ReactNode, variant?: "default" | "success" | "warning" | "danger", className?: string }) => {
  const variants = {
    default: "bg-elevated text-text-secondary border-border",
    success: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    warning: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    danger: "bg-accent/10 text-accent border-accent/20",
  };

  return (
    <span className={cn("px-3 py-1 text-xs font-medium rounded-full border", variants[variant], className)}>
      {children}
    </span>
  );
};

// 5. Rating Stars
export const RatingStars = ({ rating, count }: { rating: number; count?: number }) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center text-yellow-500">
        {[...Array(fullStars)].map((_, i) => <Star key={`full-${i}`} size={16} fill="currentColor" />)}
        {hasHalfStar && <StarHalf size={16} fill="currentColor" />}
        {[...Array(emptyStars)].map((_, i) => <Star key={`empty-${i}`} size={16} className="text-text-muted" />)}
      </div>
      {count !== undefined && <span className="text-text-secondary text-sm">({count})</span>}
    </div>
  );
};