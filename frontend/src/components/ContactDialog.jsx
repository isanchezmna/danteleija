import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "sonner";
import { submitContact } from "@/lib/api";

export default function ContactDialog({
  audience = "persona",
  trigger,
  showModality = false,
  title = "Agenda una conversación",
  description = "Cuéntame brevemente lo que buscas. Te responderé personalmente en menos de 48 horas.",
}) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    modality: "online",
  });

  const update = (k) => (e) => setForm((s) => ({ ...s, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      toast.error("Por favor completa nombre y correo.");
      return;
    }
    setLoading(true);
    try {
      await submitContact({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || null,
        message: form.message.trim() || null,
        audience,
        modality: showModality ? form.modality : null,
      });
      toast.success("Solicitud enviada", {
        description: "Te contactaré pronto al correo proporcionado.",
      });
      setForm({ name: "", email: "", phone: "", message: "", modality: "online" });
      setOpen(false);
    } catch (err) {
      toast.error("No se pudo enviar la solicitud", {
        description: "Por favor intenta de nuevo o escribe a contacto@ceolearning.mx",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent
        data-testid={`contact-dialog-${audience}`}
        className="sm:max-w-[520px] bg-white border border-silver/60"
      >
        <DialogHeader>
          <DialogTitle className="text-deep font-display text-2xl">
            {title}
          </DialogTitle>
          <DialogDescription className="text-ink/70">
            {description}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="contact-name" className="text-ink">Nombre</Label>
              <Input
                id="contact-name"
                data-testid="contact-input-name"
                value={form.name}
                onChange={update("name")}
                placeholder="Tu nombre completo"
                className="mt-1.5 border-silver focus-visible:border-steel focus-visible:ring-steel/40"
                required
              />
            </div>
            <div>
              <Label htmlFor="contact-phone" className="text-ink">Teléfono <span className="text-ink/40">(opcional)</span></Label>
              <Input
                id="contact-phone"
                data-testid="contact-input-phone"
                value={form.phone}
                onChange={update("phone")}
                placeholder="+52 ..."
                className="mt-1.5 border-silver focus-visible:border-steel focus-visible:ring-steel/40"
              />
            </div>
          </div>
          <div>
            <Label htmlFor="contact-email" className="text-ink">Correo electrónico</Label>
            <Input
              id="contact-email"
              data-testid="contact-input-email"
              type="email"
              value={form.email}
              onChange={update("email")}
              placeholder="tu@correo.com"
              className="mt-1.5 border-silver focus-visible:border-steel focus-visible:ring-steel/40"
              required
            />
          </div>

          {showModality && (
            <div>
              <Label className="text-ink">Modalidad</Label>
              <RadioGroup
                value={form.modality}
                onValueChange={(v) => setForm((s) => ({ ...s, modality: v }))}
                className="grid grid-cols-2 gap-3 mt-2"
              >
                <label
                  htmlFor="mod-online"
                  className={`cursor-pointer rounded-md border px-4 py-3 text-sm transition-colors ${
                    form.modality === "online"
                      ? "border-steel bg-steel/5 text-deep"
                      : "border-silver text-ink/70"
                  }`}
                >
                  <RadioGroupItem id="mod-online" value="online" className="sr-only" />
                  En línea (videollamada)
                </label>
                <label
                  htmlFor="mod-presencial"
                  className={`cursor-pointer rounded-md border px-4 py-3 text-sm transition-colors ${
                    form.modality === "presencial"
                      ? "border-steel bg-steel/5 text-deep"
                      : "border-silver text-ink/70"
                  }`}
                >
                  <RadioGroupItem id="mod-presencial" value="presencial" className="sr-only" />
                  Presencial (Monterrey)
                </label>
              </RadioGroup>
            </div>
          )}

          <div>
            <Label htmlFor="contact-message" className="text-ink">Mensaje <span className="text-ink/40">(opcional)</span></Label>
            <Textarea
              id="contact-message"
              data-testid="contact-input-message"
              value={form.message}
              onChange={update("message")}
              placeholder={audience === "empresa" ? "Cuéntame brevemente sobre tu empresa y qué necesitas." : "Cuéntame brevemente qué te trae aquí."}
              className="mt-1.5 border-silver focus-visible:border-steel focus-visible:ring-steel/40 min-h-[110px]"
            />
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="submit"
              data-testid="contact-submit"
              disabled={loading}
              className="bg-steel hover:bg-deep text-cream rounded-md px-6 py-3 transition-colors"
            >
              {loading ? "Enviando..." : "Enviar solicitud"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
