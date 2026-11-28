import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x py-40 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 text-4xl font-light">الصفحة غير موجودة</h1>
      <Link href="/" className="btn-dark mt-8">العودة للرئيسية</Link>
    </div>
  );
}
