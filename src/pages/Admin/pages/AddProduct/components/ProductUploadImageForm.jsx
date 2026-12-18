import { CloudUpload } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { SwiperSlide, Swiper } from "swiper/react";

const MAX_IMAGES = 10;
const ProductUploadImageForm = ({ files, onChange }) => {
  const [previewUrls, setPreviewUrls] = useState([]);
  const uploadFileHandler = (e) => {
    const imageFiles = Array.from(e.target.files);
    const remaining = MAX_IMAGES - files.length;
    const imagesToAdd = imageFiles.slice(0, remaining);
    onChange([...files, ...imagesToAdd]);
    console.log(files);
  };
  const removeFile = (index) => {
    const removeImage = files.filter((_, i) => i !== index);
    onChange([...removeImage]);
  };
  useEffect(() => {
    const urls = files.map((file) => URL.createObjectURL(file));
    setPreviewUrls(urls);
    return () => {
      urls.map((url) => URL.revokeObjectURL(url));
    };
  }, [files]);
  return (
    <div className="bg-white px-4 py-2 border-2 flex flex-col items-start space-y-4 border-border rounded-lg">
      <div className="">
        <h2 className="text-xl font-bold">تصاویر محصول</h2>
        <p className="text-xs text-slate-600">
          اولین تصویر انتخابی در ابتدا نمایش داده خواهد شد
        </p>
      </div>
      {files.length < 10 && (
        <label
          htmlFor="product-images"
          className="w-full h-60 bg-slate-50 hover:bg-slate-100 flex flex-col items-center px-4 py-2 border-border rounded-lg cursor-pointer"
        >
          <CloudUpload className="text-primary mt-12 m-4" size={48} />
          <h3 className="text-lg font-bold">برای آپلود تصویر کلیک کنید</h3>
          <input
            id="product-images"
            type="file"
            onChange={uploadFileHandler}
            multiple
            accept="image/*"
            className="hidden group"
          />
        </label>
      )}
      <span className="text-xs text-slate-600">{files.length}/10</span>
      <Swiper
        modules={[Pagination]}
        spaceBetween={20}
        slidesPerView={2}
        loop={false}
        pagination={{ clickable: true }}
        dir="rtl"
        className="grid grid-cols-4 gap-4 w-84 h-42"
      >
        {previewUrls.map((image, index) => {
          return (
            <SwiperSlide className="relative group">
              <img
                key={index}
                src={image}
                alt={`Product ${index + 1}`}
                className="w-48 h-32 object-cover rounded-lg border-2 border-border group-hover:border-primary"
              />
              <button
                onClick={() => removeFile(index)}
                className="absolute w-6 h-6 p-1 rounded-lg top-2 text-white text-sm right-2 cursor-pointer hidden group-hover:block group-hover:bg-red-600"
              >
                ✖
              </button>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
};

export default ProductUploadImageForm;
