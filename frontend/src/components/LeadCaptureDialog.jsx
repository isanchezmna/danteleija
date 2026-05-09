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
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { submitLead } from "@/lib/api";
import { Download, CheckCircle2 } from "lucide-react";

const PDF_URL =
  "https://customer-assets.emergentagent.com/job_bienestar-laboral/artifacts/subx3h4e_MANUAL%20PARA%20JUNTAS%20EFECTIVAS.pdf";
const PDF_FILENAME = "Manual-para-Juntas-Efectivas-Dante-Leija.pdf";

export default function LeadCaptureDialog({ trigger }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", role: "" });

  const update = (k) => (e) => setForm((s) => ({ ...s, [k]: e.target.value }));

  const triggerDownload = () => {
    const a = document.createElement("a");
    a.href = PDF_URL;
    a.download = PDF_FILENAME;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const resetAndClose = () => {
    setForm({ name: "", email: "", company: "", role: "" });
    setSubmitted(false);
    setOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      toast.error("Por favor completa nombre y correo.");
      return;
    }
    setLoading(true);
    try {
      await submitLead({
        name: form.name.trim(),
        email: form.email.trim(),
        company: form.company.trim() || null,
        role: form.role.trim() || null,
      });
      // Auto-trigger download
      triggerDownload();
      setSubmitted(true);
      toast.success("¡Listo! Tu PDF se está descargando", {
        description: "Si no inició la descarga, usa el botón en el modal.",
      });
    } catch (err) {
      toast.error("No se pudo registrar", {
        description: "Por favor intenta de nuevo o escribe a contacto@ceolearning.mx",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        if (!v) resetAndClose();
        else setOpen(v);
      }}
    >
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent
        data-testid="lead-dialog"
        className="sm:max-w-[500px] bg-white border border-silver/60"
      >
        {submitted ? (
          <div className="text-center py-4" data-testid="lead-success-state">
            <span className="inline-flex w-14 h-14 rounded-full bg-rose/40 text-deep items-center justify-center mb-2">
              <CheckCircle2 size={28} />
            </span>
            <DialogHeader>
              <DialogTitle className="text-deep font-display text-2xl text-center">
                ¡Listo, {form.name.split(" ")[0] || "amigo"}!
              </DialogTitle>
              <DialogDescription className="text-ink/70 text-center mt-2">
                Tu descarga debió iniciar automáticamente. Si no, usa el botón
                de abajo.
              </DialogDescription>
            </DialogHeader>
            <div className="mt-6 flex flex-col gap-3">
              <Button
                onClick={triggerDownload}
                data-testid="lead-redownload"
                className="bg-deep hover:bg-steel text-cream rounded-md px-6 py-3 transition-colors w-full"
              >
                <Download size={16} className="mr-2" />
                Descargar PDF
              </Button>
              <button
                onClick={resetAndClose}
                className="text-sm text-ink/60 hover:text-steel transition-colors"
              >
                Cerrar
              </button>
            </div>
          </div>
        ) : (
          <>
        <DialogHeader>
          <DialogTitle className="text-deep font-display text-2xl">
            Recibe el libro de Juntas Efectivas
          </DialogTitle>
          <DialogDescription className="text-ink/70">
            Déjame tus datos y descarga el PDF de inmediato.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div>
            <Label htmlFor="lead-name" className="text-ink">Nombre</Label>
            <Input
              id="lead-name"
              data-testid="lead-input-name"
              value={form.name}
              onChange={update("name")}
              placeholder="Tu nombre completo"
              className="mt-1.5 border-silver focus-visible:border-steel focus-visible:ring-steel/40"
              required
            />
          </div>
          <div>
            <Label htmlFor="lead-email" className="text-ink">Correo electrónico</Label>
            <Input
              id="lead-email"
              data-testid="lead-input-email"
              type="email"
              value={form.email}
              onChange={update("email")}
              placeholder="tu@correo.com"
              className="mt-1.5 border-silver focus-visible:border-steel focus-visible:ring-steel/40"
              required
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="lead-company" className="text-ink">Empresa <span className="text-ink/40">(opcional)</span></Label>
              <Input
                id="lead-company"
                data-testid="lead-input-company"
                value={form.company}
                onChange={update("company")}
                className="mt-1.5 border-silver focus-visible:border-steel focus-visible:ring-steel/40"
              />
            </div>
            <div>
              <Label htmlFor="lead-role" className="text-ink">Puesto <span className="text-ink/40">(opcional)</span></Label>
              <Input
                id="lead-role"
                data-testid="lead-input-role"
                value={form.role}
                onChange={update("role")}
                className="mt-1.5 border-silver focus-visible:border-steel focus-visible:ring-steel/40"
              />
            </div>
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="submit"
              data-testid="lead-submit"
              disabled={loading}
              className="bg-deep hover:bg-steel text-cream rounded-md px-6 py-3 transition-colors"
            >
              <Download size={16} className="mr-2" />
              {loading ? "Procesando..." : "Descargar PDF"}
            </Button>
          </DialogFooter>
        </form>
        </>
        )}
      </DialogContent>
    </Dialog>
  );
}
