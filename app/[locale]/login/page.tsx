import { LoginForm } from './login-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary">Fixbourg</h1>
          <p className="text-gray-600 mt-2">Connexion au système</p>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>Connexion</CardTitle>
            <CardDescription>Entrez vos identifiants pour accéder au système</CardDescription>
          </CardHeader>
          <CardContent>
            <LoginForm />
          </CardContent>
        </Card>

        <div className="mt-6 text-center text-sm text-gray-600">
          <p>Comptes de test:</p>
          <p>Admin: admin@fixbourg.ch / admin123</p>
          <p>Technicien: tech@fixbourg.ch / tech123</p>
          <p>Client: client@example.com / client123</p>
        </div>
      </div>
    </div>
  );
}
