const Button = ({
  text,
  onClick,
  className = "",
  type = "button",
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`bg-amber-600 hover:bg-amber-500 text-white px-6 py-3 rounded-full font-semibold transition duration-300 ${className}`}
    >
      {text}
    </button>
  );
};

export default Button;