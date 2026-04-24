const Message = ({ variant, children }) => {
  const getVariantClass = () => {
    switch (variant) {
      case "succcess":
        return "border-emerald-400/20 bg-emerald-500/10 text-emerald-100";
      case "error":
        return "border-red-400/20 bg-red-500/10 text-red-100";
      default:
        return "border-blue-400/20 bg-blue-500/10 text-blue-100";
    }
  };

  return (
    <div className={`rounded-2xl border px-4 py-3 text-sm ${getVariantClass()}`}>
      {children}
    </div>
  );
};

export default Message;
