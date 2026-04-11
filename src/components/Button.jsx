const Button = ({ variant = "gold", children, className = "", ...props }) => {
  const base = "rounded-2xl px-6 py-2 text-sm font-semibold transition-all duration-300 shadow-soft focus:outline-none";

  if (variant === "outline") {
    return (
      <button
        className={`${base} ${className} border border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-black`}
        {...props}
      >
        {children}
      </button>
    );
  }

  if (variant === "whatsapp") {
    return (
      <button
        className={`${base} ${className} bg-gradient-to-r from-[#00C853] via-[#00E676] to-[#D4AF37] text-black hover:shadow-[0_0_20px_rgba(0,200,83,0.4)]`}
        {...props}
      >
        {children}
      </button>
    );
  }

  return (
    <button
      className={`${base} ${className} bg-gradient-to-r from-[#D4AF37] to-[#cda843] text-black hover:shadow-[0_0_20px_rgba(212,175,55,0.55)]`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
