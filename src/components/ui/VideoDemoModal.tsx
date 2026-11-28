import { useEffect, useState } from "react";
import { Activity, Cpu, Pause, Play, RotateCcw, ShieldCheck } from "lucide-react";
import { robot, robot4, robot6 } from "../../assets";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { closeVideoModal, openContactModal } from "../../store/slices/uiSlice";
import Button from "./Button";
import Modal from "./Modal";

interface DemoChapter {
  id: string;
  title: string;
  duration: string;
  summary: string;
  image: string;
  telemetry: { label: string; value: string }[];
}

const DEMO_CHAPTERS: DemoChapter[] = [
  {
    id: "autonomous-nav",
    title: "Autonomous Spatial Navigation",
    duration: "01:15",
    summary:
      "Real-time 360° LiDAR SLAM and obstacle avoidance navigating dynamic enterprise production floors.",
    image: robot,
    telemetry: [
      { label: "Path Accuracy", value: "99.96%" },
      { label: "Inference", value: "11.2 ms" },
      { label: "Sensors Active", value: "16 LiDAR" },
    ],
  },
  {
    id: "precision-inspect",
    title: "Precision Industrial Inspection",
    duration: "01:40",
    summary:
      "Sentinel X4 executing sub-millimeter defect detection and encrypted telemetry streaming at 120 FPS.",
    image: robot4,
    telemetry: [
      { label: "Tolerance", value: "0.02 mm" },
      { label: "Throughput", value: "420/hr" },
      { label: "Cipher", value: "AES-256" },
    ],
  },
  {
    id: "human-collab",
    title: "Human-AI Collaborative Dexterity",
    duration: "02:05",
    summary:
      "Nexus V6 adapting tactile force control safely alongside human engineers with zero-latency intent prediction.",
    image: robot6,
    telemetry: [
      { label: "Safety Rating", value: "ISO 15066" },
      { label: "Compute", value: "240 TOPS" },
      { label: "Uptime", value: "99.97%" },
    ],
  },
];

const VideoDemoModal = () => {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.ui.isVideoModalOpen);
  const [chapterIndex, setChapterIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(18);

  const activeChapter = DEMO_CHAPTERS[chapterIndex];

  useEffect(() => {
    if (!isOpen || !isPlaying) return;

    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setChapterIndex((idx) => (idx + 1) % DEMO_CHAPTERS.length);
          return 0;
        }
        return prev + 2;
      });
    }, 240);

    return () => window.clearInterval(timer);
  }, [isOpen, isPlaying]);

  const handleSelectChapter = (index: number) => {
    setChapterIndex(index);
    setProgress(0);
    setIsPlaying(true);
  };

  const handleRestart = () => {
    setProgress(0);
    setIsPlaying(true);
  };

  const handleRequestDemo = () => {
    dispatch(
      openContactModal({
        mode: "demo",
        topic: `Live Demo — ${activeChapter.title}`,
      })
    );
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => dispatch(closeVideoModal())}
      title="Robotics AI Interactive Showcase"
      subtitle="Explore live autonomous robotics capabilities and real-time neural telemetry."
      maxWidthClass="max-w-3xl"
    >
      <div className="space-y-6">
        {/* Interactive Simulation Viewport */}
        <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#0f1322] via-[#172136] to-[#111827] p-5 sm:p-6">
          <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-secondary/20 blur-[80px]" />

          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
            <span className="inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary/10 px-3 py-1 text-xs font-medium text-secondary">
              <Activity className="h-3.5 w-3.5" />
              {isPlaying ? "SIMULATION ACTIVE" : "PAUSED"}
            </span>
            <span className="text-xs font-medium text-dimWhite">
              Chapter {chapterIndex + 1} of {DEMO_CHAPTERS.length} · {activeChapter.duration}
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-[200px_1fr] items-center gap-6">
            <div className="flex h-[200px] items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <img
                src={activeChapter.image}
                alt={activeChapter.title}
                className="max-h-full w-auto object-contain drop-shadow-[0_12px_28px_rgba(0,246,255,0.2)]"
              />
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-poppins text-lg sm:text-xl font-semibold text-white">
                  {activeChapter.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-dimWhite">
                  {activeChapter.summary}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                {activeChapter.telemetry.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-white/10 bg-white/[0.04] p-3"
                  >
                    <p className="text-[11px] uppercase tracking-wider text-dimWhite">
                      {metric.label}
                    </p>
                    <p className="mt-1 text-sm sm:text-base font-semibold text-secondary">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Player Controls & Progress */}
          <div className="mt-6 space-y-3">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#5ce1e6] to-[#E57949] transition-all duration-200"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  className="inline-flex items-center justify-center gap-2 h-9 min-w-[96px] rounded-lg border border-white/15 bg-white/10 px-3.5 text-xs font-medium text-white transition hover:bg-white/20 cursor-pointer"
                >
                  {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {isPlaying ? "Pause" : "Resume"}
                </button>
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center justify-center gap-1.5 h-9 min-w-[96px] rounded-lg border border-white/15 bg-white/5 px-3.5 text-xs font-medium text-dimWhite transition hover:bg-white/15 hover:text-white cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Replay
                </button>
              </div>

              <div className="flex items-center gap-3 text-xs text-dimWhite">
                <span className="inline-flex items-center gap-1">
                  <Cpu className="h-3.5 w-3.5 text-secondary" /> Neural Core v4.2
                </span>
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-secondary" /> Zero-Trust
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Chapter Switcher */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {DEMO_CHAPTERS.map((chapter, idx) => {
            const isActive = idx === chapterIndex;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => handleSelectChapter(idx)}
                className={`rounded-xl border p-3.5 text-left transition ${
                  isActive
                    ? "border-secondary/60 bg-secondary/10 text-white"
                    : "border-white/10 bg-white/[0.03] text-dimWhite hover:border-white/25 hover:text-white"
                }`}
              >
                <p className="text-[11px] font-medium uppercase tracking-wider text-secondary">
                  0{idx + 1} · {chapter.duration}
                </p>
                <p className="mt-1 text-sm font-medium leading-snug">{chapter.title}</p>
              </button>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-5">
          <p className="text-sm text-dimWhite text-center sm:text-left">
            Want to see Robotics AI tailored to your industry workflows?
          </p>
          <Button variant="explore" onClick={handleRequestDemo} className="w-full sm:w-auto">
            Request Live Demo
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default VideoDemoModal;
