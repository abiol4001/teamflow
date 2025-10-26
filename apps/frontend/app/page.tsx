import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      {/* Sign In Button - Top Right Corner */}
      <div className="absolute top-6 right-6">
        <Button>Sign In</Button>
      </div>

      {/* Centered Content */}
      <div className="flex items-center justify-center min-h-screen p-8">
        <div className="z-10 max-w-5xl w-full">
          <h1 className="text-4xl font-bold mb-8 text-center">
            Welcome to TeamFlow
          </h1>
          <p className="text-lg text-center mb-8">
            Your comprehensive project management solution
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-gray-300 rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4">Manage Projects</h2>
              <p>Organize your projects and track progress in real-time</p>
            </div>
            <div className="border border-gray-300 rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4">Collaborate</h2>
              <p>Work together seamlessly with your team members</p>
            </div>
            <div className="border border-gray-300 rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4">Stay Organized</h2>
              <p>Keep track of tasks, deadlines, and team goals</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
