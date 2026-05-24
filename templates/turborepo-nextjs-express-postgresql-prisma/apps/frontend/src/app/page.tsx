import UserList from '@/components/UserList';

export default function Home() {
  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-2">{'{{PROJECT_NAME}}'}</h1>
      <p className="text-gray-600 mb-8">
        Full-stack monorepo powered by Next.js, Express, PostgreSQL &amp; Prisma
      </p>
      <UserList />
    </main>
  );
}
