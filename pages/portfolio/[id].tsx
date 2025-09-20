import { useRouter } from "next/router";
import { usePortfolioStore } from "../../store/portfolioStore";

export default function PortfolioDetail() {
  const router = useRouter();
  const { id } = router.query;
  const portfolio = usePortfolioStore((state) => state.getPortfolioById(id as string));

  if (!portfolio) {
    return <div className="max-w-xl mx-auto mt-8">ไม่พบข้อมูลนักเรียน</div>;
  }

  return (
    <div className="max-w-xl mx-auto mt-8 p-4 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">รายละเอียดนักเรียน</h2>
      {portfolio.imageUrl && (
        <div className="flex justify-center mb-4">
          <img src={portfolio.imageUrl} alt="student" className="w-40 h-40 object-cover rounded border-2 border-accent" />
        </div>
      )}
      <div className="mb-2"><b>ชื่อ:</b> {portfolio.firstName}</div>
      <div className="mb-2"><b>นามสกุล:</b> {portfolio.lastName}</div>
      <div className="mb-2"><b>ที่อยู่:</b> {portfolio.address}</div>
      <div className="mb-2"><b>หมายเลขโทรศัพท์:</b> {portfolio.phone}</div>
      <div className="mb-2"><b>โรงเรียน:</b> {portfolio.school}</div>
      <div className="mb-2"><b>GPA:</b> {portfolio.gpa}</div>
      <div className="mb-2"><b>ความสามารถพิเศษ:</b> {portfolio.talent}</div>
      <div className="mb-2"><b>เหตุผลในการสมัครเข้าเรียน:</b> {portfolio.reason}</div>
      <div className="mb-2"><b>คณะที่เลือก:</b> {portfolio.faculty}</div>
      <div className="mb-2"><b>สาขาที่เลือก:</b> {portfolio.major}</div>
      <div className="mb-2"><b>มหาวิทยาลัย:</b> {portfolio.university}</div>

      {portfolio.activities && portfolio.activities.length > 0 && (
        <div className="mb-4"><b>กิจกรรม:</b>
          <div className="flex flex-wrap gap-2 mt-2">
            {portfolio.activities.map((img, i) => <img key={i} src={img} alt="activity" className="w-24 h-24 object-cover rounded border-2 border-accent" />)}
          </div>
        </div>
      )}
      {portfolio.awards && portfolio.awards.length > 0 && (
        <div className="mb-4"><b>รางวัล:</b>
          <div className="flex flex-wrap gap-2 mt-2">
            {portfolio.awards.map((img, i) => <img key={i} src={img} alt="award" className="w-24 h-24 object-cover rounded border-2 border-accent" />)}
          </div>
        </div>
      )}
      {portfolio.works && portfolio.works.length > 0 && (
        <div className="mb-4"><b>ผลงาน:</b>
          <div className="flex flex-wrap gap-2 mt-2">
            {portfolio.works.map((img, i) => <img key={i} src={img} alt="work" className="w-24 h-24 object-cover rounded border-2 border-accent" />)}
          </div>
        </div>
      )}
    </div>
  );
}
