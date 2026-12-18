import React from "react";

const InputLabel = ({
  icon,
  title,
  value,
  onChange,
  handleFunc,
  placeholder,
  type = "text",
  className,
  options = [],
}) => {
  return (
    <>
      <div className="flex items-start flex-col w-full">
        <div className="flex items-center gap-2">
          <span className="text-sm text-black">{icon}</span>
          <span className="text-sm text-black">{title}</span>
        </div>
        {type === "text" ? (
          <input
            className={`w-full mt-1 ${className} border-2 border-border outline-none rounded-lg px-4 py-2 focus:border-primary`}
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
          />
        ) : (
          <select
            className={`w-full mt-1 ${className} border-2 border-border outline-none rounded-lg px-4 py-2 focus:border-primary`}
            value={value}
            onChange={(e) => {
              onChange;
              handleFunc(e.target.value)
            }}
          >
            <option value="" disabled>
              انتخاب دسته بندی
            </option>
            {options.map((option) => {
              return <option value={option._id} key={option._id}>{option.title}</option>;
            })}
          </select>
        )}
      </div>
    </>
  );
};

export default InputLabel;
