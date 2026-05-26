import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Leaf } from "lucide-react";

export default function Login() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-custom-canvas px-4 py-12">
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <Leaf className="h-10 w-10 text-brand-green mx-auto mb-4" />
          <h1 className="text-3xl font-medium tracking-tight mb-2">Masuk ke AgriMarket</h1>
          <p className="text-muted-foreground text-sm">Masuk untuk mulai berbelanja atau mengelola toko Anda.</p>
        </div>

        <div className="bg-white border border-custom-hairline rounded-xl p-8 shadow-sm">
          <form className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-1.5 text-foreground">Email atau No. Handphone</label>
              <Input type="text" placeholder="budi@petani.com" className="h-11 rounded-md border-custom-hairline-strong focus-visible:ring-brand-green-dark" />
            </div>
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-sm font-medium text-foreground">Password</label>
                <Link to="#" className="text-xs font-medium text-brand-green-dark hover:underline">Lupa Password?</Link>
              </div>
              <Input type="password" placeholder="••••••••" className="h-11 rounded-md border-custom-hairline-strong focus-visible:ring-brand-green-dark" />
            </div>
            
            <Button className="w-full bg-brand-green hover:bg-brand-green-dark text-brand-teal-deep font-semibold rounded-full h-11">
              Masuk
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
