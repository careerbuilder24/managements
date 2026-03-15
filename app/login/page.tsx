
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/app/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { AlertCircle } from 'lucide-react';
import Image from 'next/image';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    const success = await login(email, password);

    if (success) {
      router.push('/dashboard');
    } else {
      setError('Invalid email or password');
    }

    setIsLoading(false);
  };

  const handleDemoLogin = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword(
      demoEmail.includes('admin')
        ? 'admin123'
        : demoEmail.includes('manager')
        ? 'manager123'
        : demoEmail.includes('agent')
        ? 'agent123'
        : 'customer123'
    );
  };

  return (
    <div className="min-h-screen bg-gray-200 p-6 relative">

      {/* TOP LEFT LOGO */}
      <div className="absolute top-6 left-6 flex items-center gap-2">
        <Image
          src="https://i.postimg.cc/tChXs8SX/Clip-path-group.png"
          alt="Overlay"
          width={36}
          height={36}
        />
        <span className="text-lg font-semibold text-gray-800">Overlay</span>
      </div>

      {/* MAIN LAYOUT */}
      <div className="min-h-screen flex items-center justify-center">

        <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 bg-white rounded-2xl shadow-xl overflow-hidden">

          {/* LEFT LOGIN */}
          <div className="flex items-center justify-center p-12 bg-gray-50">

            <Card className="w-full max-w-sm p-8 shadow-md">

              <div className="text-center mb-6">
                <h1 className="text-2xl font-bold">Login</h1>
                <p className="text-muted-foreground text-sm">
                  Enter your details to continue
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">

                {error && (
                  <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3 flex gap-2 text-sm">
                    <AlertCircle className="w-4 h-4 text-destructive flex-shrink-0 mt-0.5" />
                    <span className="text-destructive">{error}</span>
                  </div>
                )}

                <div>
                  <label className="text-sm font-medium block mb-2">
                    Email
                  </label>

                  <Input
                    type="email"
                    placeholder="example@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium block mb-2">
                    Password
                  </label>

                  <Input
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isLoading}
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white"
                  disabled={isLoading}
                >
                  {isLoading ? 'Signing in...' : 'Log in'}
                </Button>
              </form>

              {/* DEMO USERS */}
              <div className="mt-6">
                <p className="text-xs text-muted-foreground text-center mb-3">
                  Demo credentials
                </p>

                <div className="grid grid-cols-2 gap-2">

                  <button
                    onClick={() => handleDemoLogin('admin@overlay.com')}
                    className="text-xs bg-orange-100 hover:bg-orange-200 text-orange-600 py-2 rounded transition"
                  >
                    Admin
                  </button>

                  <button
                    onClick={() => handleDemoLogin('manager@overlay.com')}
                    className="text-xs bg-orange-100 hover:bg-orange-200 text-orange-600 py-2 rounded transition"
                  >
                    Manager
                  </button>

                  <button
                    onClick={() => handleDemoLogin('agent@overlay.com')}
                    className="text-xs bg-orange-100 hover:bg-orange-200 text-orange-600 py-2 rounded transition"
                  >
                    Agent
                  </button>

                  <button
                    onClick={() => handleDemoLogin('customer@overlay.com')}
                    className="text-xs bg-orange-100 hover:bg-orange-200 text-orange-600 py-2 rounded transition"
                  >
                    Customer
                  </button>

                </div>
              </div>

            </Card>

          </div>

          {/* RIGHT IMAGE PANEL */}
          <div className="relative hidden md:block bg-orange-50">

            <Image
              src="https://i.postimg.cc/DyYcbYSV/Frame.png"
              alt="Dashboard Preview"
              fill
              className="object-cover"
            />

          </div>

        </div>

      </div>
    </div>
  );
}