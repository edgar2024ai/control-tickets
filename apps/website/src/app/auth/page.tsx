import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { Input } from "@/shared/components/ui/Input";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-white/5 via-transparent to-transparent p-4">
      <Card className="max-w-md w-full p-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">Welcome Back</h1>
          <p className="text-muted">Access the premium ticketing platform</p>
        </div>
        <form className="space-y-4">
          <Input label="Email Address" placeholder="name@company.com" />
          <Input label="Password" type="password" placeholder="••••••••" />
          <div className="flex justify-between text-sm text-muted mb-4">
            <label><input type="checkbox" className="mr-2" /> Remember me</label>
            <a href="#" className="hover:text-white">Forgot password?</a>
          </div>
          <Button className="w-full">Sign In</Button>
          <div className="mt-6 text-center text-sm text-muted">
            Don't have an account? <a href="#" className="text-primary hover:underline">Sign up</a>
          </div>
        </form>
      </Card>
    </div>
  );
}
