import React from "react";
import { Box } from "lucide-react";
import ProductMajorDetailForm from "./components/ProductMajorDetailForm";
import ProductMinorDetailForm from "./components/ProductMinorDetailForm";
import ProductUploadImageForm from "./components/ProductUploadImageForm";
import ProductActionsFooter from "./components/ProductActionsFooter";
import SectionTitle from "../../../../components/common/SectionTitle";
import useCategories from "../../../../hooks/useCategories";
import useProductForm from "../../../../hooks/useProductForm";
import ProductSellerDetailForm from "./components/ProductSellerDetailForm";

const AddProduct = () => {
  // const { isLoading, categories } = useCategories();
  const {
    form,
    setField,
    selectedCategory,
    handleCategoryChange,
    addSeller,
    removeSeller,
    updateSeller,
    addPair,
    removePair,
    updatePair,
    setImages,
    buildFormData,
    resetForm,
  } = useProductForm();
  return (
    <>
      <div className="min-h-screen">
        <SectionTitle title={"افزودن محصول جدید"} icon={<Box />} />
        <div className="flex items-start justify-between space-x-8 my-8">
          <div className="flex flex-col flex-2 space-y-8">
            <ProductMajorDetailForm onField={setField} form={form} onCategoryId={handleCategoryChange} />
            <ProductMinorDetailForm
              title={"ویژگی ها"}
              onAdd={addPair}
              onRemove={removePair}
              onUpdate={updatePair}
              form={form}
            />
            <ProductSellerDetailForm
              addSeller={addSeller}
              removeSeller={removeSeller}
              updateSeller={updateSeller}
              form={form}
              title={"فروشندگان"}
            />
          </div>
          <div className="flex-1">
            <ProductUploadImageForm files={form.images} onChange={setImages} />
          </div>
        </div>
      </div>
      <ProductActionsFooter
        buildFormData={buildFormData}
        resetForm={resetForm}
      />
    </>
  );
};

export default AddProduct;
