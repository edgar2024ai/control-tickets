import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, ShieldCheck, Mail, Lock, User, ArrowRight } from "lucide-react";
import { Button } from "@/shared/components/ui/Button";
import { Input } from "@/shared/components/ui/Input";
import { Card } from "@/shared/components/ui/Card";
import { AuroraBackground } from "@/shared/components/ui/AuroraBackground";
import { authService } from "@/shared/services/authService";
import { userService } from "@/shared/services/userService";
import { useRouter } from "next/navigation";

const RegisterSchema = z.object({
  name: z.string().min(2, "Nombre debe tener al menos 2 caracteres"),
  email: z.string().email("Correo electrónico inválido"),
  password: z.string().min(8, "La contraseña debe tener al menos 8 caracteres"),
  role: z.enum(["attendee", "organizer"], {
    errorMap: () => ({ message: "Selecciona un rol" }),
  }),
  organizationName: z.string().optional(),
});

type RegisterFormData = z.infer<typeof RegisterSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const [isRegistering, setIsRegistering] = useState(false);
  const [status, setStatus] = useState<{ success: boolean; message: string } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<RegisterFormData>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      role: "attendee",
      organizationName: "",
    },
  });

  const onRegister = async (data: RegisterFormData) => {
    setIsRegistering(true);
    setStatus(null);
    try {
      // 1. Registrar en Firebase Auth
      const authSession = await authService.login(data.email, data.password);
      
      if (authSession.user) {
        // 2. Crear documento de usuario en Firestore
        const newUser = {
          id: authSession.user.id,
          name: data.name,
          email: data.email,
          role: data.role as any,
          createdAt: new Date().toISOString(),
          preferences: {
            notifications: true,
            theme: "dark",
            language: "es",
          },
        };

        if (data.role === "organizer" && data.organizationName) {
          // Si es organizador, podrías crear también el doc en la colección 'organizers'
          // Por ahora, guardamos la info básica en el perfil
        }

        await userService.updatePreferences(authSession.user.id, newUser.preferences);
        
        setStatus({ success: true, message: "¡Registro exitoso! Bienvenido a Control Tickets." });
        
        // Redirigir según el rol
        setTimeout(() => {
          if (data.role === "organizer") {
            router.push("/admin/dashboard");
          } else {
            router.push("/dashboard");
          }
        }, 2000);
      }
    } catch (error: any) {
      setStatus({ success: false, message: error.message || "Hubo un error durante el registro." });
    } finally {
      setIsRegistering(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-black text-white">
      <AuroraBackground />
      <div className="relative z-10 max-w-md mx-auto py-24 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-10">
            <h1 className="text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">
              Únete a la red
            </h1>
            <p className="text-white/60">Crea tu cuenta para gestionar o disfrutar de experiencias únicas.</p>
          </div>

          <Card className="p-8 bg-neutral-900/50 backdrop-blur-xl border-neutral-800 shadow-2xl">
            <form onSubmit={handleSubmit(onRegister)} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm text-white/40">Nombre Completo</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
                  <Input
                    {...register("name")}
                    placeholder="Juan Pérez"
                    className="pl-10 bg-neutral-900 border-neutral-800"
                  />
                </div>
                {errors.name && <p className="text-red-500 text-xs">{errors.name.message}</p>}
              </div>

              <div className="space-y-2">
                <label className="text-sm text-white/40">Correo Electrónico</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
                  <Input
                    {...register("email")}
                    placeholder="correo@ejemplo.com"
                    className="pl-10 bg-neutral-900 border-neutral-800"
                  />
                </div>
                {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
              </div>

              <div className="space-y-2">
                <label className="text-sm text-white/40">Contraseña</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
                  <Input
                    type="password"
                    {...register("password")}
                    placeholder="••••••••"
                    className="pl-10 bg-neutral-900 border-neutral-800"
                  />
                </div>
                {errors.password && <p className="text-red-500 text-xs">{errors.password.message}</p>}
              </div>

              <div className="space-y-2">
                <label className="text-sm text-white/40">¿Cuál es tu rol?</label>
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative">
                    <input
                      type="radio"
                      {...register("role")}
                      value="attendee"
                      id="attendee"
                      className="hidden"
                      onChange={() => {
                        // Lógica opcional para mostrar/ocultar campos de organizador
                      }}
                    />
                    <label 
                      htmlFor="attendee"
                      className={`flex items-center justify-center p-3 rounded-xl border transition-all cursor-pointer ${
                        errors.role ? "border-red-500" : "border-neutral-800 hover:border-apple-green bg-neutral-900/50"
                      }`}
                    >
                      Asistente
                    </label>
                  </div>
                  <div className="relative">
                    <input
                      type="radio"
                      {...register("role")}
                      value="organizer"
                      id="organizer"
                      className="hidden"
                    />
                    <label 
                      htmlFor="organizer"
                      className={`flex items-center justify-center p-3 rounded-xl border transition-all cursor-pointer ${
                        errors.role ? "border-red-500" : "border-neutral-800 hover:border-apple-green bg-neutral-900/50"
                      }`}
                    >
                      Organizador
                    </label>
                  </div>
                </div>
              </div>

              {errors.role && <p className="text-red-500 text-xs">{errors.role.message}</p>}

              {/* Campo Condicional para Organizadores */}
              {register("role").value === "organizer" && (
                <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
                  <label className="text-sm text-white/40">Nombre de la Organización</label>
                  <Input
                    {...register("organizationName")}
                    placeholder="Ej: Aurora Music Group"
                    className="bg-neutral-900 border-neutral-800"
                  />
                </div>
              )}

              {status && (
                <div className={`p-4 rounded-xl text-sm mb-4 ${status.success ? "bg-green-500/10 text-green-500 border border-green-500/20" : "bg-red-500/10 text-red-500 border border-red-500/20"}`}>
                  {status.message}
                </div>
              )}

              <Button
                type="submit"
                disabled={isRegistering}
                className="w-full bg-apple-green hover:bg-green-600 text-black font-bold py-6 text-lg"
              >
                {isRegistering ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Creando cuenta...
                  </>
                ) : (
                  <>Crear cuenta <ArrowRight className="ml-2 h-5 w-5" /></>
                )}
              </Button>
            </form>
          </Card>

          <div className="mt-8 text-center text-white/40">
            <p>¿Ya tienes cuenta? <Button variant="ghost" className="text-apple-green" onClick={() => router.push('/login')}>Inicia sesión</Button></p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
