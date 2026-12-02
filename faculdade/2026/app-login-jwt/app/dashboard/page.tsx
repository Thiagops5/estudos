import publicApi from "@/lib/api";
import { cookies } from "next/headers";

export default async function Dashboard() {
  const cookieStore = await cookies();
  const res = await publicApi.get('/user', {
    headers: {
      Authorization: `Bearer ${cookieStore.get('token')?.value}`,
    },
  });
  return (
    <main style={{ maxWidth: 380, margin: '80px auto' }}>
      <h1>Dashboard</h1>
    </main>
  );
}