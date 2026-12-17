import "./AppLink.css";

export function AppLink({
  to,
  onNavigate,
  onClick,
  className,
  children,
  ...rest
}) {
  const handleClick = (e) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || rest.target === "_blank") {
      return;
    }
    e.preventDefault();
    onNavigate(to);
  };
  return <a href={to} onClick={handleClick} className={`app-link ${className ?? ""} `} {...rest}>
      {children}
    </a>;
}
