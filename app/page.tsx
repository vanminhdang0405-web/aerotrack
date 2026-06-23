import { prisma } from "@/lib/prisma";

export default async function Home() {
  const aircraft = await prisma.aircraft.findMany();

  return (
    <main>
      <h1>AeroTrack</h1>
      <p>Aircraft Maintenance Management System</p>

      <h2>Fleet</h2>
      <ul>
        {aircraft.map((a) => (
          <li key={a.id}>
            {a.registration} — {a.manufacturer} {a.model} ({a.status})
          </li>
        ))}
      </ul>
    </main>
  );
}