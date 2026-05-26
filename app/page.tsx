import Image from "next/image";
import Link from "next/link";
export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 gap-4 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Link href="/collab" className="p-2 rounded-2xl bg-amber-50 text-black">
          Collaborative cursor
        </Link>
        <Link href="/iphone" className="p-2 rounded-2xl bg-amber-50 text-black">
          Iphone Illustration
        </Link>
        <Link
          href="/macbook"
          className="p-2 rounded-2xl bg-amber-50 text-black"
        >
          Macbook with icons
        </Link>
        <Link href="/uptime" className="p-2 rounded-2xl bg-amber-50 text-black">
          Uptime
        </Link>
        <Link
          href="/production"
          className="p-2 rounded-2xl bg-amber-50 text-black"
        >
          Production
        </Link>
      </main>
    </div>
  );
}
