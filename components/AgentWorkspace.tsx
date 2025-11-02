"use client";

import { useEffect, useMemo, useState } from "react";
import { clsx } from "clsx";

import type { AgentStage, SoraJob, StageStatus } from "@/lib/types";

const defaultScript = `In 2042, coastal cities glow with neon reflections as oceans reclaim the night. Our story follows Naia, an acoustic engineer who turns massive tide barriers into resonant instruments. She invites the world to listen beyond fear, weaving sonar data into symphonies that forecast storms and heal anxious communities. As a super-typhoon forms, Naia races to remix the ocean's pulse into a signal the city can feel—a choreography of light, vibration, and collective calm that keeps millions grounded when the waves arrive.`;

const stageAccent: Record<StageStatus, string> = {
  pending: "border-slate-700 bg-slate-900/60",
  running: "border-sky-400/70 bg-sky-400/10 shadow-card",
  completed: "border-emerald-400/70 bg-emerald-400/10",
  failed: "border-rose-400/60 bg-rose-400/10"
};

const stagePill: Record<StageStatus, string> = {
  pending: "bg-slate-800 text-slate-400",
  running: "bg-sky-500/20 text-sky-100",
  completed: "bg-emerald-500/20 text-emerald-100",
  failed: "bg-rose-500/20 text-rose-100"
};

const statusCopy: Record<StageStatus, string> = {
  pending: "Queued",
  running: "In Flight",
  completed: "Done",
  failed: "Issue"
};

function StageCard({ stage }: { stage: AgentStage }) {
  return (
    <div className={clsx("card border px-6 py-5 transition", stageAccent[stage.status])}>
      <div className="flex items-center justify-between">
        <div className="font-semibold text-slate-200">{stage.label}</div>
        <span className={clsx("badge text-xs", stagePill[stage.status])}>{statusCopy[stage.status]}</span>
      </div>
      <p className="mt-3 text-sm text-slate-400">{stage.description}</p>
      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-500">
        {stage.startedAt && <span>Started · {new Date(stage.startedAt).toLocaleTimeString()}</span>}
        {stage.completedAt && <span>Done · {new Date(stage.completedAt).toLocaleTimeString()}</span>}
        <span>ETA ~ {stage.etaSeconds}s</span>
      </div>
    </div>
  );
}

function TimelineTrack({ job }: { job: SoraJob }) {
  const duration = useMemo(() => job.segments.reduce((acc, segment) => acc + segment.durationSeconds, 0), [job.segments]);
  return (
    <div className="card border px-6 py-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-slate-100">Storyboard Timeline</h2>
          <p className="mt-1 text-sm text-slate-400">
            {job.segments.length} segments · {Math.round(duration / 60)} min runtime target · pacing {job.pacing}
          </p>
        </div>
        <div className="badge text-xs text-slate-200">Tone: {job.tone}</div>
      </div>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {job.segments.map((segment, index) => (
          <div
            key={segment.id}
            className="border border-slate-800/80 bg-slate-950/60 p-5"
            style={{
              borderRadius: "18px",
              backgroundImage: "linear-gradient(135deg, rgba(120, 113, 198, 0.08), rgba(14, 165, 233, 0.05))"
            }}
          >
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-500">
              <span>Beat {index + 1}</span>
              <span>{segment.durationSeconds}s</span>
            </div>
            <h3 className="mt-3 text-lg font-semibold text-slate-100">{segment.title}</h3>
            <p className="mt-2 text-sm text-slate-300">{segment.summary}</p>
            <div className="mt-3 rounded-lg border border-slate-800 bg-slate-900/40 p-3 text-xs text-slate-400">
              <strong className="text-slate-200">Sora2 Prompt:</strong>
              <p className="mt-1 leading-relaxed">{segment.visualPrompt}</p>
            </div>
            <div className="mt-3 rounded-lg border border-slate-800 bg-slate-900/40 p-3 text-xs text-slate-400">
              <strong className="text-slate-200">Voiceover:</strong>
              <p className="mt-1 leading-relaxed">{segment.voiceoverPrompt}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RenderGallery({ job }: { job: SoraJob }) {
  return (
    <div className="card border px-6 py-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-slate-100">Sora2 Render Queue</h2>
          <p className="mt-1 text-sm text-slate-400">Generated shots with live statuses and prompts</p>
        </div>
        <span className="badge text-xs text-slate-200">
          {job.renders.filter((render) => render.status === "completed").length} / {job.renders.length} shots ready
        </span>
      </div>
      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {job.renders.map((render) => (
          <div key={render.id} className="overflow-hidden rounded-xl border border-slate-800/70 bg-slate-950/70">
            <div className="relative aspect-video w-full">
              <video
                className="h-full w-full object-cover"
                controls
                preload="none"
                poster={render.posterUrl}
                src={render.videoUrl}
              />
            </div>
            <div className="space-y-3 px-4 py-4">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Duration: {render.durationSeconds}s</span>
                <span className={clsx("badge", stagePill[render.status])}>{statusCopy[render.status]}</span>
              </div>
              <p className="text-xs leading-relaxed text-slate-300">{render.soraPrompt}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DeliveryStrip({ job }: { job: SoraJob }) {
  return (
    <div className="card border px-6 py-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-slate-100">Delivery Formats</h2>
          <p className="mt-1 text-sm text-slate-400">Per-platform exports orchestrated by the agent</p>
        </div>
        <div className="badge text-xs text-slate-200">Voice model: {job.voice}</div>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {job.deliveries.map((delivery) => (
          <div key={delivery.id} className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="uppercase tracking-[0.3em] text-slate-500">{delivery.format}</span>
              <span>{delivery.resolution}</span>
            </div>
            <div className="mt-3 text-sm text-slate-300">{Math.round(delivery.durationSeconds / 60)} min</div>
            <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
              <span>Status</span>
              <span className={clsx("badge", stagePill[delivery.status])}>{statusCopy[delivery.status]}</span>
            </div>
            {delivery.url && (
              <a
                className="mt-4 block text-xs text-sky-300 underline-offset-2 hover:underline"
                href={delivery.url}
                target="_blank"
              >
                View CDN Delivery
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AgentWorkspace() {
  const [script, setScript] = useState(defaultScript);
  const [targetLengthMinutes, setTargetLengthMinutes] = useState(8);
  const [tone, setTone] = useState<SoraJob["tone"]>("cinematic");
  const [pacing, setPacing] = useState<SoraJob["pacing"]>("dynamic");
  const [voice, setVoice] = useState<SoraJob["voice"]>("warm");
  const [activeJob, setActiveJob] = useState<SoraJob | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!activeJob) return;
    if (activeJob.status === "completed") return;
    const jobId = activeJob.id;
    const interval = setInterval(async () => {
      const response = await fetch(`/api/jobs/${jobId}`, { cache: "no-store" });
      if (!response.ok) return;
      const payload = (await response.json()) as { job: SoraJob };
      setActiveJob(payload.job);
    }, 2500);
    return () => clearInterval(interval);
  }, [activeJob]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          script,
          targetLengthMinutes,
          tone,
          pacing,
          voice
        })
      });
      if (!response.ok) {
        const errorPayload = await response.json();
        throw new Error(errorPayload.error?.message ?? "Failed to launch agent workflow");
      }
      const payload = (await response.json()) as { job: SoraJob };
      setActiveJob(payload.job);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const isCompleted = activeJob?.status === "completed";

  return (
    <main className="flex flex-1 flex-col gap-10 pb-16">
      <section className="card border px-7 py-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-3xl space-y-4">
            <span className="badge text-xs text-slate-200">Sora2 Orchestrated</span>
            <h1 className="text-slate-50">
              Script-to-Longform Video Agent
              <span className="block text-lg font-normal text-slate-400">
                Generate cinematic timelines from raw narrative input with Sora2 multi-stage automation.
              </span>
            </h1>
          </div>
          <div className="flex items-center gap-3 text-sm text-slate-400">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-500/20 text-sky-200">
              {activeJob ? `${activeJob.progress}%` : "0%"}
            </div>
            <div>
              <div className="font-semibold text-slate-200">Pipeline Status</div>
              <div className="text-xs text-slate-400">
                {activeJob ? (isCompleted ? "Delivery ready" : "Generation in progress") : "Awaiting launch"}
              </div>
            </div>
          </div>
        </div>
        <form className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,3fr),minmax(0,2fr)]" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-4">
            <label className="text-sm font-semibold text-slate-200" htmlFor="script">
              Narrative Script
            </label>
            <textarea
              id="script"
              className="h-64 w-full resize-y rounded-2xl border border-slate-800/80 bg-slate-950/70 p-5 text-sm leading-6 text-slate-200 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/40"
              value={script}
              onChange={(event) => setScript(event.target.value)}
              required
              minLength={120}
            />
            <p className="text-xs text-slate-500">Minimum 120 characters for reliable long-form planning.</p>
          </div>
          <div className="flex flex-col gap-6">
            <div className="rounded-2xl border border-slate-800/70 bg-slate-950/60 p-5">
              <h3 className="text-sm font-semibold text-slate-200">Format Controls</h3>
              <div className="mt-4 space-y-4 text-sm text-slate-300">
                <label className="flex flex-col gap-2">
                  <span>Target Length (minutes)</span>
                  <input
                    type="range"
                    min={3}
                    max={30}
                    value={targetLengthMinutes}
                    onChange={(event) => setTargetLengthMinutes(Number(event.target.value))}
                    className="accent-sky-400"
                  />
                  <span className="text-xs text-slate-500">{targetLengthMinutes} minute run-time objective</span>
                </label>
                <label className="flex flex-col gap-2">
                  <span>Tonality</span>
                  <select
                    value={tone}
                    onChange={(event) => setTone(event.target.value as SoraJob["tone"])}
                    className="rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-2 text-sm text-slate-200"
                  >
                    <option value="cinematic">Cinematic</option>
                    <option value="documentary">Documentary</option>
                    <option value="playful">Playful</option>
                  </select>
                </label>
                <label className="flex flex-col gap-2">
                  <span>Pacing</span>
                  <select
                    value={pacing}
                    onChange={(event) => setPacing(event.target.value as SoraJob["pacing"])}
                    className="rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-2 text-sm text-slate-200"
                  >
                    <option value="dynamic">Dynamic</option>
                    <option value="steady">Steady</option>
                    <option value="documentary">Documentary</option>
                  </select>
                </label>
                <label className="flex flex-col gap-2">
                  <span>Voice Archetype</span>
                  <select
                    value={voice}
                    onChange={(event) => setVoice(event.target.value as SoraJob["voice"])}
                    className="rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-2 text-sm text-slate-200"
                  >
                    <option value="warm">Warm & cinematic</option>
                    <option value="authoritative">Authoritative</option>
                    <option value="conversational">Conversational</option>
                  </select>
                </label>
              </div>
            </div>
            <button className="button-primary" disabled={isSubmitting} type="submit">
              {isSubmitting ? "Launching Agent..." : activeJob ? "Regenerate" : "Generate with Sora2"}
            </button>
            {error && <span className="text-sm text-rose-400">{error}</span>}
          </div>
        </form>
      </section>

      {activeJob && (
        <section className="grid gap-7 lg:grid-cols-[minmax(0,2fr),minmax(0,3fr)]">
          <div className="space-y-5">
            <div className="card border px-6 py-6">
              <h2 className="text-slate-100">Agent Orchestration</h2>
              <p className="mt-1 text-sm text-slate-400">
                Multi-stage automation with live status transitions, surfaced directly from the orchestration graph.
              </p>
              <div className="mt-5 grid gap-4">
                {activeJob.stages.map((stage) => (
                  <StageCard key={stage.id} stage={stage} />
                ))}
              </div>
            </div>
            <div className="card border px-6 py-6">
              <h2 className="text-slate-100">Timeline Assembly</h2>
              <p className="mt-1 text-sm text-slate-400">
                Consolidated track with stitched shot references, managed by the agent&apos;s compositor.
              </p>
              <div className="mt-5 space-y-4">
                {activeJob.assembly.length ? (
                  activeJob.assembly.map((slot) => {
                    const segment = activeJob.segments.find((item) => item.id === slot.segmentId);
                    const render = activeJob.renders.find((item) => item.id === slot.shotId);
                    if (!segment || !render) return null;
                    return (
                      <div key={slot.id} className="flex flex-col gap-3 rounded-xl border border-slate-800 bg-slate-950/50 p-4">
                        <div className="flex items-center justify-between text-xs text-slate-400">
                          <span>
                            {slot.inPoint}s → {slot.outPoint}s
                          </span>
                          <span className="badge text-xs text-slate-200">{segment.title}</span>
                        </div>
                        <p className="text-sm text-slate-300">{segment.summary}</p>
                        <div className="text-xs text-slate-500">Shot: {render.videoUrl}</div>
                      </div>
                    );
                  })
                ) : (
                  <div className="progress-linear h-2 w-full rounded-full bg-slate-800/80" />
                )}
              </div>
            </div>
          </div>
          <div className="space-y-5">
            <TimelineTrack job={activeJob} />
            <RenderGallery job={activeJob} />
            <DeliveryStrip job={activeJob} />
          </div>
        </section>
      )}
    </main>
  );
}
