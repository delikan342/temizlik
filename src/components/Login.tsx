import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Shield, Lock } from 'lucide-react';
import { Layout } from './Layout';

export const Login: React.FC = () => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(password)) {
      setError('');
    } else {
      setError('Yanlış şifre!');
    }
  };

  return (
    <Layout title="Temizlik Rapor Sistemi">
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
          <div className="text-center mb-8">
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 mb-4">
              <Lock className="h-8 w-8 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Admin Girişi</h2>
            <p className="text-gray-600 mt-2">Devam etmek için şifrenizi girin</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Şifre
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Şifrenizi girin"
                required
              />
              {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
            </div>
            
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors font-medium"
            >
              Giriş Yap
            </button>
          </form>
          
          <div className="mt-6 text-center text-sm text-gray-500">
            Demo şifre: <code className="bg-gray-100 px-2 py-1 rounded">admin123</code>
          </div>
        </div>
      </div>
    </Layout>
  );
};