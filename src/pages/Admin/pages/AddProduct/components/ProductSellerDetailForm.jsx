import React from "react";
import InputLabel from "../../../../../components/common/InputLabel";
import { Plus, Trash } from "lucide-react";
import AsyncSelect from "react-select/async";
import { searchSellers } from "../../../../../services/seller.service";

const ProductSellerDetailForm = ({
  addSeller,
  removeSeller,
  updateSeller,
  form,
}) => {
  const addSellerHandler = () => {
    addSeller();
  };
  const removeSellerHadnler = (index) => {
    removeSeller(index);
  };
  const loadSellersOption = async (inputValue) => {
    const getSellers = await searchSellers(inputValue);
    const sellersData = getSellers.data.data.sellers;
    return sellersData.map((seller) => ({
      value: seller._id,
      label: seller.name,
    }));
  };
  return (
    <div className="flex flex-col items-start space-y-4 w-full bg-white border-2 border-border rounded-lg px-4 py-2">
      <h2 className="text-xl font-bold">فروشندگان</h2>
      {form.sellers.map((seller, index) => {
        return (
          <div
            key={index}
            className="border-b-2 border-border p-2 flex items-center justify-center gap-4"
          >
            <div className="flex items-center w-full gap-4">
              <AsyncSelect
                cacheOptions
                defaultOptions
                className="w-full"
                loadOptions={loadSellersOption}
                value={seller?.info}
                onChange={(option) => {
                  updateSeller(index, "id", option?.value);
                  updateSeller(index, "info", option);
                }}
                loadingMessage={() => "درحال جستجو"}
                noOptionsMessage={() => "فروشنده ایی یافت نشد"}
                placeholder={"جستجوی فروشنده"}
              />
              <InputLabel
                title={"موجودی در انبار"}
                placeholder={"مثال: 50 عدد"}
                value={seller.stock}
                onChange={(e) => updateSeller(index, "stock", e.target.value)}
              />
              <InputLabel
                title={"قیمت"}
                value={seller.price}
                onChange={(e) => updateSeller(index, "price", e.target.value)}
              />
            </div>
            {form.sellers.length > 1 ? (
              <Trash
                onClick={() => removeSellerHadnler(index)}
                className="cursor-pointer hover:text-red-600"
              />
            ) : null}
          </div>
        );
      })}
      <button
        onClick={addSellerHandler}
        className="bg-white w-full flex items-center gap-2 text-black px-4 py-2 border-2 border-border rounded-lg cursor-pointer hover:bg-slate-100"
      >
        <Plus />
        <span>افزودن فروشنده های بیشتر</span>
      </button>
    </div>
  );
};

export default ProductSellerDetailForm;
