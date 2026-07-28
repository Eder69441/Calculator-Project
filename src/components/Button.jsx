const Button = ({ value, onClick }) => {
  return (
    <button
      className="bg-gray-200 hover:bg-gray-300 rounded p-4 text-xl font-bold"
      onClick={() => onClick(value)}
    >
      {value}
    </button>
  );
};

export default Button;
