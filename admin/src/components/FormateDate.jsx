// src/components/FormatDate.jsx
const FormatDate = ({ date }) => {
  if (!date) return "N/A";

  const d = new Date(date);

  const dateOptions = { day: "2-digit", month: "short", year: "numeric" };
  const timeOptions = {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  };

  return (
    <span>
      {d.toLocaleDateString("en-US", dateOptions)}{" "}
      {d.toLocaleTimeString("en-US", timeOptions)}
    </span>
  );
};

export default FormatDate;
