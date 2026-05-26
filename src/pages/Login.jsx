import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Leaf } from "lucide-react";
import api from "../api/axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await api.post('/auth/login', { email, password });
      
      if (res.success) {
        // Save to localStorage
        localStorage.setItem('userInfo', JSON.stringify(res.data));
        localStorage.setItem('token', res.data.accessToken);

        // Redirect based on role
        if (res.data.role === 'admin') {
          navigate('/admin/dashboard');
        } else if (res.data.role === 'seller') {
          navigate('/seller/dashboard');
        } else {
          navigate('/products');
        }
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || "Terjadi kesalahan saat login");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-custom-canvas px-4 py-12">
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <Leaf className="h-10 w-10 text-brand-green mx-auto mb-4" />
          <h1 className="text-3xl font-medium tracking-tight mb-2">Masuk ke AgriMarket</h1>
          <p className="text-muted-foreground text-sm">Masuk untuk mulai berbelanja atau mengelola toko Anda.</p>
        </div>

        <div className="bg-white border border-custom-hairline rounded-xl p-8 shadow-sm">
          {errorMsg && (
            <div className="bg-red-50 text-red-500 p-3 rounded-md mb-4 text-sm font-medium">
              {errorMsg}
            </div>
          )}
          <form className="space-y-5" onSubmit={handleLogin}>
            <div>
              <label className="block text-sm font-medium mb-1.5 text-foreground">Email</label>
              <Input 
                type="email" 
                placeholder="budi@petani.com" 
                className="h-11 rounded-md border-custom-hairline-strong focus-visible:ring-brand-green-dark" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-sm font-medium text-foreground">Password</label>
                <Link to="#" className="text-xs font-medium text-brand-green-dark hover:underline">Lupa Password?</Link>
              </div>
              <Input 
                type="password" 
                placeholder="••••••••" 
                className="h-11 rounded-md border-custom-hairline-strong focus-visible:ring-brand-green-dark"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            
            <Button disabled={loading} type="submit" className="w-full bg-brand-green hover:bg-brand-green-dark text-brand-teal-deep font-semibold rounded-full h-11">
              {loading ? "Memproses..." : "Masuk"}
            </Button>
            
            <div className="relative flex items-center py-2">
              <div className="flex-grow border-t border-custom-hairline"></div>
              <span className="flex-shrink-0 mx-4 text-xs text-muted-foreground">Atau masuk dengan</span>
              <div className="flex-grow border-t border-custom-hairline"></div>
            </div>

            <Button variant="outline" type="button" className="w-full rounded-full h-11 border-custom-hairline-strong font-medium">
              Masuk dengan OTP WhatsApp
            </Button>
          </form>
        </div>

        <p className="text-center mt-8 text-sm text-muted-foreground">
          Belum punya akun? <Link to="/register" className="font-medium text-brand-green-dark hover:underline">Daftar sekarang</Link>
        </p>
      </div>
    </div>
  );
}
