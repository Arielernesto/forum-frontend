import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";

export default function Page() {
    return (
        <div className="flex flex-col gap-y-4 py-15 px-10 ">
            <h1 className="text-white bg-bold text-3xl">Iniciar Sesion</h1>
            <p className="text-white/60 font-light">You can login with your registered account or quick login with your Google account.</p>

            <div className="flex items-center gap-2.5 text-lg text-white pt-5">
                <hr className="flex-1 border-0 border-t-1 border-gray-600"/>
                <span className="text-md">or</span>
                <hr className="flex-1 border-0 border-t-1 border-gray-600"/>
            </div>

            <div className="mb-5">
                <Label htmlFor="email" className="text-white">Email</Label>
                <Input id="email" placeholder="email@email.com" className="p-7 border-0 mt-2 bg-[#33394F] text-white"></Input>
            </div>

            <div>
                <div className="flex justify-between">
                    <Label htmlFor="password" className="text-white">Contraseña</Label>
                    <Link href={"/#"} className="text-primary">Olvidaste la Contraseña</Link>
                </div>

                <Input type="password" id="password" placeholder="••••••••••••••••••••••" className="p-7 border-0 mt-2 bg-[#33394F] text-white"></Input>
            </div>

            <div className="flex gap-x-4">
                <Checkbox id="remember" className="bg-[#33394F] w-7 h-7"></Checkbox>
                <Label htmlFor="remember">Recordar Credenciales</Label>
            </div>

            <Button type="submit" className="bg-primary text-white p-8 mt-5 hover:bg-primary/80 transition-colors rounded-sm">
                Iniciar Sesion
            </Button>

            <p className="text-center">No tienes Cuenta? <Link href={"/register"} className="text-primary">Registrate</Link></p>
        </div>
    )
}