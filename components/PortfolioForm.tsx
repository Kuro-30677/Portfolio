"use client";
import { useForm } from "react-hook-form";
import { usePortfolioStore, Portfolio } from "../store/portfolioStore";
import { v4 as uuidv4 } from "uuid";
import { useRef, useState } from "react";

export default function PortfolioForm() {
  const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm<Portfolio>();
  const addPortfolio = usePortfolioStore((state) => state.addPortfolio);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [activityImages, setActivityImages] = useState<string[]>([]);
  const [awardImages, setAwardImages] = useState<string[]>([]);
  const [workImages, setWorkImages] = useState<string[]>([]);

  const onSubmit = (data: Omit<Portfolio, "id">) => {
    addPortfolio({
      ...data,
      id: uuidv4(),
      gpa: Number(data.gpa),
      imageUrl: preview || undefined,
      activities: activityImages,
      awards: awardImages,
      works: workImages,
    });
    reset();
    setPreview(null);
    setActivityImages([]);
    setAwardImages([]);
    setWorkImages([]);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };
  // ฟังก์ชันอ่านไฟล์รูปหลายไฟล์และแปลงเป็น base64
  const handleMultiImageChange = (e: React.ChangeEvent<HTMLInputElement>, setImages: (imgs: string[]) => void) => {
    const files = e.target.files;
    if (!files) return;
    const arr = Array.from(files);
    Promise.all(arr.map(file => {
      return new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });
    })).then(setImages);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
        setValue("imageUrl", reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setPreview(null);
      setValue("imageUrl", undefined);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}
      className="max-w-lg mx-auto p-10 rounded-2xl shadow-2xl space-y-8 border-4 border-accent bg-gradient-to-br from-accent/40 via-white to-primary/10 relative overflow-hidden">
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/30 rounded-full blur-2xl z-0"></div>
      <h2 className="text-2xl font-bold text-primary text-center mb-6 drop-shadow-lg">เพิ่มข้อมูล Portfolio</h2>
      <div className="space-y-2 z-10 relative">
        <label className="block font-semibold text-primary mb-2">รูปภาพนักเรียน</label>
        <input type="file" accept="image/*" ref={fileInputRef} onChange={handleImageChange} className="w-full px-3 py-2 border-2 border-accent rounded focus:outline-none focus:ring-2 focus:ring-primary bg-white transition" />
        {preview && (
          <img src={preview} alt="student preview" className="mt-4 w-32 h-32 object-cover rounded-full border-4 border-accent mx-auto shadow-lg" />
        )}
      </div>
  <div className="space-y-2 z-10 relative">
        <label className="block font-semibold text-primary mb-2">ชื่อ</label>
        <input {...register("firstName", { required: "กรุณากรอกชื่อ" })} className="w-full px-4 py-3 border-2 border-primary rounded focus:outline-none focus:ring-2 focus:ring-accent bg-white" />
        {errors.firstName && <span className="text-accent text-sm">{errors.firstName.message}</span>}
      </div>
      <div className="space-y-2">
        <label className="block font-semibold text-primary mb-2">นามสกุล</label>
        <input {...register("lastName", { required: "กรุณากรอกนามสกุล" })} className="w-full px-4 py-3 border-2 border-primary rounded focus:outline-none focus:ring-2 focus:ring-accent bg-white" />
        {errors.lastName && <span className="text-accent text-sm">{errors.lastName.message}</span>}
      </div>
      <div className="space-y-2">
        <label className="block font-semibold text-primary mb-2">ที่อยู่</label>
        <input {...register("address", { required: "กรุณากรอกที่อยู่" })} className="w-full px-4 py-3 border-2 border-primary rounded focus:outline-none focus:ring-2 focus:ring-accent bg-white" />
        {errors.address && <span className="text-accent text-sm">{errors.address.message}</span>}
      </div>
      <div className="space-y-2">
        <label className="block font-semibold text-primary mb-2">หมายเลขโทรศัพท์</label>
        <input {...register("phone", { required: "กรุณากรอกเบอร์โทรศัพท์", pattern: { value: /^\d{9,10}$/, message: "เบอร์โทรศัพท์ไม่ถูกต้อง" } })} className="w-full px-4 py-3 border-2 border-primary rounded focus:outline-none focus:ring-2 focus:ring-accent bg-white" />
        {errors.phone && <span className="text-accent text-sm">{errors.phone.message}</span>}
      </div>
      <div className="space-y-2">
        <label className="block font-semibold text-primary mb-2">โรงเรียน</label>
        <input {...register("school", { required: "กรุณากรอกโรงเรียน" })} className="w-full px-4 py-3 border-2 border-primary rounded focus:outline-none focus:ring-2 focus:ring-accent bg-white" />
        {errors.school && <span className="text-accent text-sm">{errors.school.message}</span>}
      </div>
      <div className="space-y-2">
        <label className="block font-semibold text-primary mb-2">GPA</label>
        <input type="number" step="0.01" {...register("gpa", { required: "กรุณากรอก GPA", min: { value: 0, message: "GPA ต้องมากกว่าหรือเท่ากับ 0" }, max: { value: 4, message: "GPA ต้องไม่เกิน 4" } })} className="w-full px-4 py-3 border-2 border-primary rounded focus:outline-none focus:ring-2 focus:ring-accent bg-white" />
        {errors.gpa && <span className="text-accent text-sm">{errors.gpa.message}</span>}
      </div>
      <div className="space-y-2">
        <label className="block font-semibold text-primary mb-2">ความสามารถพิเศษ</label>
        <input {...register("talent")} className="w-full px-4 py-3 border-2 border-primary rounded focus:outline-none focus:ring-2 focus:ring-accent bg-white" />
      </div>
      <div className="space-y-2">
        <label className="block font-semibold text-primary mb-2">เหตุผลในการสมัครเข้าเรียน</label>
        <textarea {...register("reason", { required: "กรุณากรอกเหตุผล" })} className="w-full px-4 py-3 border-2 border-primary rounded focus:outline-none focus:ring-2 focus:ring-accent bg-white" />
        {errors.reason && <span className="text-accent text-sm">{errors.reason.message}</span>}
      </div>
      <div className="space-y-2">
        <label className="block font-semibold text-primary mb-2">คณะที่เลือก</label>
        <input {...register("faculty", { required: "กรุณากรอกคณะ" })} className="w-full px-4 py-3 border-2 border-primary rounded focus:outline-none focus:ring-2 focus:ring-accent bg-white" />
        {errors.faculty && <span className="text-accent text-sm">{errors.faculty.message}</span>}
      </div>
      <div className="space-y-2">
        <label className="block font-semibold text-primary mb-2">สาขาที่เลือก</label>
        <input {...register("major", { required: "กรุณากรอกสาขา" })} className="w-full px-4 py-3 border-2 border-primary rounded focus:outline-none focus:ring-2 focus:ring-accent bg-white" />
        {errors.major && <span className="text-accent text-sm">{errors.major.message}</span>}
      </div>
      <div className="space-y-2">
        <label className="block font-semibold text-primary mb-2">มหาวิทยาลัย</label>
        <input {...register("university", { required: "กรุณากรอกมหาวิทยาลัย" })} className="w-full px-4 py-3 border-2 border-primary rounded focus:outline-none focus:ring-2 focus:ring-accent bg-white" />
        {errors.university && <span className="text-accent text-sm">{errors.university.message}</span>}
      </div>
      <div className="space-y-2">
        <label className="block font-semibold text-primary mb-2">รูปกิจกรรมที่เคยเข้าร่วม </label>
        <input type="file" accept="image/*" multiple onChange={e => handleMultiImageChange(e, setActivityImages)} className="w-full px-3 py-2 border-2 border-accent rounded focus:outline-none focus:ring-2 focus:ring-primary bg-white" />
        {activityImages.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {activityImages.map((img, i) => <img key={i} src={img} alt="activity" className="w-20 h-20 object-cover rounded border-2 border-accent" />)}
          </div>
        )}
      </div>
      <div className="space-y-2">
        <label className="block font-semibold text-primary mb-2">รูปรางวัลที่เคยได้รับ </label>
        <input type="file" accept="image/*" multiple onChange={e => handleMultiImageChange(e, setAwardImages)} className="w-full px-3 py-2 border-2 border-accent rounded focus:outline-none focus:ring-2 focus:ring-primary bg-white" />
        {awardImages.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {awardImages.map((img, i) => <img key={i} src={img} alt="award" className="w-20 h-20 object-cover rounded border-2 border-accent" />)}
          </div>
        )}
      </div>
      <div className="space-y-2">
        <label className="block font-semibold text-primary mb-2">รูปผลงานที่เคยทำ </label>
        <input type="file" accept="image/*" multiple onChange={e => handleMultiImageChange(e, setWorkImages)} className="w-full px-3 py-2 border-2 border-accent rounded focus:outline-none focus:ring-2 focus:ring-primary bg-white" />
        {workImages.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {workImages.map((img, i) => <img key={i} src={img} alt="work" className="w-20 h-20 object-cover rounded border-2 border-accent" />)}
          </div>
        )}
      </div>
      <div className="flex justify-center mt-12">
        <button type="submit" className="bg-primary text-white font-bold px-4 py-2 rounded shadow hover:bg-blue-700 transition">บันทึก</button>
      </div>
    </form>
  );
}
