import UserList from './components/UserList';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {'{{PROJECT_NAME}}'}
        </h1>
        <p className="text-gray-500 mb-8">React · Express · MongoDB · Mongoose</p>
        <UserList />
      </div>
    </div>
  );
}

export default App;
