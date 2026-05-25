import UserList from '@/components/UserList';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {'{{PROJECT_NAME}}'}
        </h1>
        <p className="text-gray-500 mb-8">Next.js · Express · PostgreSQL · Prisma</p>
        <UserList />
      </div>
    </main>
  );
}
