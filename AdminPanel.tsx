"use client";

import { useEffect, useMemo, useState } from "react";
import { EyeOff, Plus, RotateCcw, Save, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { adminSeeds } from "@/data/content";
import { featureFlags } from "@/data/feature-flags";
import type { AdminRecord, AuditEntry } from "@/types";

type ResourceKey = keyof typeof adminSeeds;

const storageKey = "curso-mestre-admin-records";
const auditKey = "curso-mestre-admin-audit";

const resources: Array<{ key: ResourceKey; label: string }> = [
  { key: "cursos", label: "Cursos" },
  { key: "cifras", label: "Cifras" },
  { key: "usuarios", label: "Usuarios" },
  { key: "planos", label: "Planos" },
  { key: "configuracoes", label: "Configuracoes" },
  { key: "featureFlags", label: "Feature flags" }
];

function readRecords() {
  if (typeof window === "undefined") {
    return adminSeeds;
  }

  const raw = window.localStorage.getItem(storageKey);
  if (!raw) {
    return adminSeeds;
  }

  try {
    return JSON.parse(raw) as typeof adminSeeds;
  } catch {
    window.localStorage.removeItem(storageKey);
    return adminSeeds;
  }
}

function readAudit() {
  if (typeof window === "undefined") {
    return [];
  }

  const raw = window.localStorage.getItem(auditKey);
  if (!raw) {
    return [];
  }

  try {
    return JSON.parse(raw) as AuditEntry[];
  } catch {
    window.localStorage.removeItem(auditKey);
    return [];
  }
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

export function AdminPanel() {
  const [selected, setSelected] = useState<ResourceKey>("cursos");
  const [records, setRecords] = useState(adminSeeds);
  const [audit, setAudit] = useState<AuditEntry[]>([]);
  const [draftTitle, setDraftTitle] = useState("");

  useEffect(() => {
    setRecords(readRecords());
    setAudit(readAudit());
  }, []);

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(records));
  }, [records]);

  useEffect(() => {
    window.localStorage.setItem(auditKey, JSON.stringify(audit));
  }, [audit]);

  const currentRecords = records[selected];
  const activeRecords = useMemo(
    () => currentRecords.filter((record) => !record.deletedAt),
    [currentRecords]
  );

  function log(action: AuditEntry["action"], record: AdminRecord, message: string) {
    setAudit((current) => [
      {
        id: crypto.randomUUID(),
        action,
        entity: selected,
        entityId: record.id,
        message,
        createdAt: new Date().toISOString()
      },
      ...current
    ]);
  }

  function updateRecord(id: string, patch: Partial<AdminRecord>, action: AuditEntry["action"], message: string) {
    setRecords((current) => {
      const next = {
        ...current,
        [selected]: current[selected].map((record) =>
          record.id === id ? { ...record, ...patch, updatedAt: today() } : record
        )
      };
      const changed = next[selected].find((record) => record.id === id);
      if (changed) {
        log(action, changed, message);
      }
      return next;
    });
  }

  function addRecord() {
    const title = draftTitle.trim();
    if (!title) {
      return;
    }

    const record: AdminRecord = {
      id: crypto.randomUUID(),
      title,
      status: "draft",
      updatedAt: today()
    };

    setRecords((current) => ({
      ...current,
      [selected]: [record, ...current[selected]]
    }));
    log("create", record, `Criou ${title}`);
    setDraftTitle("");
  }

  return (
    <div className="container py-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <Badge className="border-orange/30 bg-orange/10 text-orange">Rota oculta</Badge>
          <h1 className="mt-4 font-display text-4xl font-black text-white">Painel Admin START</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-400">
            CRUD inicial com ocultar, restaurar e exclusao logica. O schema Supabase inclui RLS,
            auditoria e `deleted_at` para persistencia real.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[240px_1fr]">
        <Card className="p-3">
          <nav className="grid gap-1" aria-label="Recursos admin">
            {resources.map((resource) => (
              <button
                key={resource.key}
                className={`rounded-md px-3 py-2 text-left text-sm font-bold transition ${
                  selected === resource.key
                    ? "bg-orange text-white"
                    : "text-zinc-300 hover:bg-white/[0.08]"
                }`}
                onClick={() => setSelected(resource.key)}
              >
                {resource.label}
              </button>
            ))}
          </nav>
        </Card>

        <div className="space-y-6">
          <Card className="p-5">
            <div className="flex flex-col gap-3 md:flex-row">
              <Input
                placeholder={`Novo item em ${resources.find((item) => item.key === selected)?.label}`}
                value={draftTitle}
                onChange={(event) => setDraftTitle(event.target.value)}
              />
              <Button onClick={addRecord}>
                <Plus size={18} />
                Criar
              </Button>
            </div>
          </Card>

          <Card className="overflow-hidden">
            <div className="border-b border-white/10 p-5">
              <h2 className="font-display text-2xl font-black text-white">
                {resources.find((resource) => resource.key === selected)?.label}
              </h2>
            </div>
            <div className="divide-y divide-white/10">
              {activeRecords.map((record) => (
                <div key={record.id} className="grid gap-4 p-5 lg:grid-cols-[1fr_auto] lg:items-center">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-bold text-white">{record.title}</p>
                      <Badge>{record.status}</Badge>
                    </div>
                    <p className="mt-1 text-xs text-zinc-500">Atualizado em {record.updatedAt}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => updateRecord(record.id, { status: "published" }, "update", "Publicou item")}
                    >
                      <Save size={16} />
                      Salvar
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => updateRecord(record.id, { status: "hidden" }, "hide", "Ocultou item")}
                    >
                      <EyeOff size={16} />
                      Ocultar
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => {
                        const confirmed = window.confirm(
                          "Confirmar exclusao logica? O registro ficara auditado e podera ser restaurado."
                        );
                        if (confirmed) {
                          updateRecord(
                            record.id,
                            { deletedAt: new Date().toISOString(), status: "hidden" },
                            "soft_delete",
                            "Exclusao logica confirmada"
                          );
                        }
                      }}
                    >
                      <Trash2 size={16} />
                      Excluir
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="font-display text-2xl font-black text-white">Lixeira logica</h2>
            <div className="mt-4 grid gap-3">
              {currentRecords.filter((record) => record.deletedAt).length === 0 ? (
                <p className="text-sm text-zinc-500">Nenhum item excluido logicamente.</p>
              ) : (
                currentRecords
                  .filter((record) => record.deletedAt)
                  .map((record) => (
                    <div key={record.id} className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-black/25 p-3">
                      <div>
                        <p className="font-bold text-white">{record.title}</p>
                        <p className="text-xs text-zinc-500">Excluido em {record.deletedAt}</p>
                      </div>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() =>
                          updateRecord(record.id, { deletedAt: undefined, status: "draft" }, "restore", "Restaurou item")
                        }
                      >
                        <RotateCcw size={16} />
                        Restaurar
                      </Button>
                    </div>
                  ))
              )}
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="font-display text-2xl font-black text-white">Feature flags futuras</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {featureFlags.map((flag) => (
                <div key={flag.key} className="rounded-lg border border-white/10 bg-black/25 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-bold text-white">{flag.label}</p>
                      <p className="mt-1 text-sm leading-6 text-zinc-400">{flag.description}</p>
                    </div>
                    <Badge className="border-red-300/20 bg-red-400/10 text-red-200">Oculto</Badge>
                  </div>
                  <p className="mt-3 text-xs text-zinc-500">Fase {flag.phase}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="font-display text-2xl font-black text-white">Auditoria local</h2>
            <div className="mt-4 grid gap-3">
              {audit.slice(0, 8).map((entry) => (
                <div key={entry.id} className="rounded-lg border border-white/10 bg-black/25 p-3">
                  <p className="text-sm font-bold text-white">
                    {entry.action} · {entry.entity}
                  </p>
                  <p className="mt-1 text-sm text-zinc-400">{entry.message}</p>
                  <p className="mt-1 text-xs text-zinc-500">{new Date(entry.createdAt).toLocaleString("pt-BR")}</p>
                </div>
              ))}
              {audit.length === 0 ? <p className="text-sm text-zinc-500">Nenhuma acao auditada ainda.</p> : null}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
