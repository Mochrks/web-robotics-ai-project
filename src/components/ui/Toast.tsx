import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Info, X } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { hideToast } from "../../store/slices/uiSlice";

const Toast = () => {
  const dispatch = useAppDispatch();
  const { visible, message, type } = useAppSelector((state) => state.ui.toast);

  useEffect(() => {
    if (!visible) return;
    const timeout = window.setTimeout(() => {
      dispatch(hideToast());
    }, 3800);
    return () => window.clearTimeout(timeout);
  }, [visible, message, dispatch]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-5 right-5 z-[110] flex max-w-sm items-start gap-3 rounded-2xl border border-secondary/35 bg-[#161927]/95 px-4 py-3.5 text-white shadow-2xl backdrop-blur-xl"
        >
          {type === "info" ? (
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
          ) : (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
          )}
          <p className="text-sm leading-snug text-white/95">{message}</p>
          <button
            type="button"
            onClick={() => dispatch(hideToast())}
            aria-label="Dismiss notification"
            className="ml-1 text-white/60 transition hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;
