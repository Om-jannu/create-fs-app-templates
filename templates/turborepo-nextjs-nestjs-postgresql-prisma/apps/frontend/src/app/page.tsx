import UserList from "@/components/UserList";

export default function Home() {
  return (
    <main className="container mx-auto px-4 py-10 max-w-3xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          {"{{PROJECT_NAME}}"}
        </h1>
        <p className="text-gray-500 text-lg">
          Next.js · NestJS · PostgreSQL · Prisma · Turborepo
        </p>
      </div>
      <UserList />
    </main>
  );
}
