import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Button } from "@/shared/components/ui/Button";
import { Input } from "@/shared/components/ui/Input";
import { TextArea } from "@/shared/components/ui/TextArea";
import { Card } from "@/shared/components/ui/Card";
import { organizerService } from "@/shared/services/organizerService";
import { Loader2, AlertCircle } from "lucide-react";

const organizerSchema = z.object({
  organizationName: z.string().min(3, "Nombre debe tener al menos 3 caracteres"),
  description: z.string().min(10, "La descripción debe tener al menos 10 caracteres"),
  contactEmail: z.string().email("Correo electrónico inválido"),
  instagram: z.string().url("URL de Instagram inválida"),
  twitter: z.string().url("URL de Twitter inválida"),
});

type OrganizerFormData = z.infer<typeof organizerSchema>;

export const AddOrganizerForm: React.FC<{ onSuccess: () => void }> = ({ onSuccess }) => {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<OrganizerFormData>({
    resolver: zodResolver(organizerSchema),
    defaultValues: {
      organizationName: "",
      description: "",
      contactEmail: "",
      instagram: "",
      twitter: "",
    },
  });

  const onSubmit = async (data: OrganizerFormData) => {
    setIsSubmitting(true);
    setError(null);
    try {
      await organizerService.createOrganizer({
        ...data,
        verified: false,
        logoUrl: `https://api.dicebear.com/7.x/identicon/svg?seed=${data.organizationName}`,
      });
      onSuccess();
    } catch (err) {
      setError("Hubo un error al crear el organizador. Inténtalo de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto"
    >
      <Card className="p-8 bg-neutral-900/50 backdrop-blur-xl border-neutral-800 shadow-2xl">
        <h2 className="text-2xl font-bold mb-8 text-white">Registrar Nuevo Partner</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-white/70 flex items-center gap-2">
                <span className="w-1 h-4 bg-apple-green rounded-full"></span>
                Nombre de la Organización
              </label>
              <Input
                {...register("organizationName")}
                placeholder="e.g. Aurora Music Festival"
                className="bg-white/5 border-white/10 focus:border-apple-green/50"
              />
              {errors.organizationName && <p className="text-red-500 text-xs">{errors.organizationName.message}</p>}
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-white/70 flex items-center gap-2">
                <span className="w-1 h-4 bg-apple-green rounded-full"></span>
                Descripción
              </label>
              <TextArea
                {...register("description")}
                placeholder="Describe el propósito y alcance de tu organización..."
                className="bg-white/5 border-white/10 focus:border-apple-green/50"
              />
              {errors.description && <p className="text-red-500 text-xs">{errors.description.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-white/70 flex items-center gap-2">
                <span className="w-1 h-4 bg-apple-green rounded-full"></span>
                Email de Contacto
              </label>
              <Input
                {...register("contactEmail")}
                placeholder="contacto@tuempresa.com"
                className="bg-white/5 border-white/10 focus:border-apple-green/50"
              />
              {errors.contactEmail && <p className="text-red-500 text-xs">{errors.contactEmail.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-white/70 flex items-center gap-2">
                <span className="w-1 h-4 bg-apple-green rounded-full"></span>
                Instagram
              </label>
              <Input
                {...register("instagram")}
                placeholder="https://instagram.com/..."
                className="bg-white/5 border-white/10 focus:border-apple-green/50"
              />
              {errors.instagram && <p className="text-red-500 text-xs">{errors.instagram.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-white/70 flex items-center gap-2">
                <span className="w-1 h-4 bg-apple-green rounded-full"></span>
                Twitter (X)
              </label>
              <Input
                {...register("twitter")}
                placeholder="https://twitter.com/..."
                className="bg-white/5 border-white/10 focus:border-apple-green/50"
              />
              {errors.twitter && <p className="text-red-500 text-xs">{errors.twitter.message}</p>}
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 text-red-500 bg-red-500/10 p-4 rounded-xl border border-red-500/20">
              <AlertCircle className="h-4 w-4" />
              <p className="text-sm">{error}</p>
            </div>
          )}

          <div className="pt-4 flex justify-end">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-apple-green hover:bg-apple-green/90 text-black font-bold px-8 h-12 rounded-full"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Registrando...
                </>
              ) : (
                "Crear Partner"
              )}
            </Button>
          </div>
        </form>
      </Card>
    </motion.div>
  );
};
