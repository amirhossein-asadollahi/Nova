import React from "react";
import InputLabel from "../../../../../components/common/InputLabel";
import useCategories from "../../../../../hooks/useCategories";

const ProductMajorDetailForm = ({ onField, form, onCategoryId }) => {
  const { categories, isLoading } = useCategories();
  const handleCategory = (category) => {
    const findCategory = categories.find((cat) => cat._id === category);
    onCategoryId(category);
  };
  return (
    <div className="flex flex-col items-start space-y-4 w-full bg-white border-2 border-border rounded-lg px-4 py-2">
      <h2 className="text-xl font-bold">اطلاعات عمومی</h2>
      <InputLabel
        title={"نام محصول"}
        placeholder={"مثال: کفش ورزشی آدیداس مدل AIRFLEX100"}
        onChange={(e) => onField("name", e.target.value)}
        value={form.name}
      />
      <div className="flex items-center w-full gap-4">
        {/* <InputLabel title={"برند"} type="select" /> */}
        <InputLabel
          title={"توضیحات"}
          placeholder={"مثال: کفش ورزشی برند آدیداس"}
          onChange={(e) => onField("description", e.target.value)}
          value={form.description}
        />
        {isLoading ? (
          <span className="text-sm text-center block">
            درحال بارگزاری دسته بندی ها...
          </span>
        ) : (
          <InputLabel
            title={"دسته بندی"}
            handleFunc={handleCategory}
            options={categories}
            type="select"
          />
        )}
      </div>
      <div className="flex items-center w-full gap-4">
        {/* <InputLabel title={"زیر دسته بندی"} type="select" /> */}
        <InputLabel
          title={"slug"}
          placeholder={"مثال: Adidas-shoes-AIRFLEX100"}
          onChange={(e) => onField("slug", e.target.value)}
          value={form.slug}
        />
        {/* <InputLabel title={"قیمت"} placeholder={"مثال: 12,000"} /> */}
      </div>
    </div>
  );
};

export default ProductMajorDetailForm;
