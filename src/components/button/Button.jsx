const Button = ({
  children,
  type = "button",
  onClick,
  disabled = false,
  isLoading = false,
  variant = "primary",
  className = "",
}) => {

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`${
        disabled && "opacity-50 cursor-not-allowed bg-button-inactive"
      } ${className} cursor-pointer`}
    >
      {isLoading ? "Loading..." : children}
    </button>
  );
};

export default Button;
