/**
 * Reusable Section wrapper component for consistent spacing across the site.
 * 
 * Spacing system:
 * - Vertical padding: py-20 (80px top/bottom)
 * - Horizontal padding: px-4 md:px-6
 * - Max width: max-w-7xl (1280px)
 * - Centered: mx-auto
 */
export function Section({ 
  id, 
  children, 
  className = "", 
  containerClassName = "",
  fullWidth = false,
  ...props 
}) {
  return (
    <section
      id={id}
      className={`py-20 ${className}`}
      {...props}
    >
      {fullWidth ? (
        children
      ) : (
        <div className={`max-w-7xl mx-auto px-4 md:px-6 ${containerClassName}`}>
          {children}
        </div>
      )}
    </section>
  );
}
