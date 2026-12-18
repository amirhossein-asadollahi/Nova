import { Plus, Trash } from "lucide-react";
import React from "react";
import InputLabel from "../../../../../components/common/InputLabel";

const ProductMinorDetailForm = ({ title, onAdd, onRemove, onUpdate, form }) => {
  return (
    <div className="flex flex-col items-start space-y-4 w-full bg-white border-2 border-border rounded-lg px-4 py-2">
      <h2 className="text-xl font-bold">{title}</h2>
      <div className="grid grid-cols-2 w-full gap-8">
        <div className="flex flex-col items-start">
          <h3 className="text-sm">ویژگی های فیلتری:</h3>
          {form?.filterValues?.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-start w-full gap-2 border-b-2 border-border pb-2"
            >
              <InputLabel
                value={item.key}
                onChange={(e) =>
                  onUpdate("filterValues", index, "key", e.target.value)
                }
                placeholder={"کلید: (مثال: رم)"}
              />
              <InputLabel
                value={item.value}
                onChange={(e) =>
                  onUpdate("filterValues", index, "value", e.target.value)
                }
                placeholder={"مقدار: (مثال: 8 گیگابایت)"}
              />
              {form.filterValues.length > 1 && (
                <button
                  onClick={() => onRemove("filterValues", index)}
                  className="bg-white w-full flex items-center justify-center gap-2 text-black px-4 py-2 border-2 border-border rounded-lg cursor-pointer hover:bg-red-100"
                >
                  حذف این ویژگی
                </button>
              )}
            </div>
          ))}
        </div>
        <div className="flex flex-col items-start">
          <h3 className="text-sm">ویژگی های سفارشی:</h3>
          {form?.customFields?.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-start w-full gap-2 border-b-2 border-border pb-2"
            >
              <InputLabel
                value={item.key}
                onChange={(e) =>
                  onUpdate("customFields", index, "key", e.target.value)
                }
                placeholder={"کلید: (مثال: رم)"}
              />
              <InputLabel
                value={item.value}
                onChange={(e) =>
                  onUpdate("customFields", index, "value", e.target.value)
                }
                placeholder={"مقدار: (مثال: 8 گیگابایت)"}
              />
              {form.customFields.length > 1 && (
                <button
                  onClick={() => onRemove("customFields", index)}
                  className="bg-white w-full flex items-center justify-center gap-2 text-black px-4 py-2 border-2 border-border rounded-lg cursor-pointer hover:bg-red-100"
                >
                  حذف این ویژگی
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center w-full gap-8">
        <button
          onClick={() => onAdd("filterValues")}
          className="bg-white w-full flex items-center gap-2 text-black px-4 py-2 border-2 border-border rounded-lg cursor-pointer hover:bg-slate-100"
        >
          <Plus />
          <span>افزودن ویژگی فیلتری</span>
        </button>
        <button
          onClick={() => onAdd("customFields")}
          className="bg-white w-full flex items-center gap-2 text-black px-4 py-2 border-2 border-border rounded-lg cursor-pointer hover:bg-slate-100"
        >
          <Plus />
          <span>افزودن ویژگی سفارشی</span>
        </button>
      </div>
    </div>
  );
};

export default ProductMinorDetailForm;
