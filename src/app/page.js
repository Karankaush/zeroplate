import { connectDB } from "@/lib/mongodb";
export default function Home() {
  connectDB()
  return (
    <>
    <div >Hello</div>
    </>
  );
}
