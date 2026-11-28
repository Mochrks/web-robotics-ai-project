import { CheckCircle2, Sparkles } from "lucide-react";
import { PRODUCTS, ROBOT_SERVICES } from "../../data";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { clearSelection } from "../../store/slices/catalogSlice";
import { openContactModal } from "../../store/slices/uiSlice";
import Button from "./Button";
import Modal from "./Modal";

const DetailModal = () => {
  const dispatch = useAppDispatch();
  const { selectedProductId, selectedServiceId } = useAppSelector((state) => state.catalog);

  const selectedProduct = selectedProductId
    ? (PRODUCTS.find((item) => item.id === selectedProductId) ?? null)
    : null;
  const selectedService = selectedServiceId
    ? (ROBOT_SERVICES.find((item) => item.id === selectedServiceId) ?? null)
    : null;

  const isOpen = Boolean(selectedProduct || selectedService);

  const title = selectedProduct
    ? `${selectedProduct.name} AI Module`
    : selectedService
      ? `${selectedService.name} (${selectedService.code})`
      : "";

  const subtitle = selectedProduct
    ? selectedProduct.tagline
    : selectedService
      ? selectedService.role
      : "";

  const handleClose = () => {
    dispatch(clearSelection());
  };

  const handleRequestDemo = () => {
    const topic = selectedProduct
      ? `Product — ${selectedProduct.name}`
      : selectedService
        ? `Service — ${selectedService.name}`
        : "Enterprise Robotics Demo";
    dispatch(clearSelection());
    dispatch(openContactModal({ mode: "demo", topic }));
  };

  const metrics = selectedProduct ? selectedProduct.metrics : (selectedService?.specs ?? []);
  const capabilities = selectedProduct
    ? selectedProduct.capabilities
    : (selectedService?.capabilities ?? []);
  const description = selectedProduct
    ? selectedProduct.description
    : (selectedService?.description ?? "");
  const visualSrc = selectedProduct ? selectedProduct.icon : (selectedService?.image ?? "");
  const visualAlt = selectedProduct
    ? `${selectedProduct.name} module icon`
    : (selectedService?.alt ?? "");

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title={title} subtitle={subtitle}>
      {(selectedProduct || selectedService) && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-[170px_1fr] items-center gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <div className="flex h-[150px] items-center justify-center rounded-xl bg-[#101424]/80 p-4">
              <img src={visualSrc} alt={visualAlt} className="max-h-full w-auto object-contain" />
            </div>

            <div>
              {selectedProduct?.highlight && (
                <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-secondary/40 bg-secondary/10 px-3 py-0.5 text-xs font-medium text-secondary">
                  <Sparkles className="h-3.5 w-3.5" /> Featured AI Core
                </span>
              )}
              <p className="text-sm sm:text-[15px] leading-relaxed text-dimWhite">{description}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5 text-center"
              >
                <p className="text-[11px] uppercase tracking-wider text-dimWhite">{metric.label}</p>
                <p className="mt-1 font-poppins text-base sm:text-lg font-semibold text-gradient">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>

          <div>
            <h4 className="font-poppins text-sm font-semibold uppercase tracking-wider text-white/90">
              Key Capabilities
            </h4>
            <ul className="mt-3 space-y-2.5">
              {capabilities.map((capability) => (
                <li key={capability} className="flex items-start gap-2.5 text-sm text-dimWhite">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                  <span>{capability}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col-reverse sm:flex-row items-center justify-end gap-3 border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={handleClose}
              className="w-full sm:w-auto sm:min-w-[140px] h-12 inline-flex items-center justify-center rounded-xl border border-white/15 px-6 text-sm font-semibold text-dimWhite transition hover:bg-white/10 hover:text-white cursor-pointer"
            >
              Close
            </button>
            <Button
              variant="explore"
              onClick={handleRequestDemo}
              className="w-full sm:w-auto sm:!min-w-[156px] !h-12 !px-6 !text-sm"
            >
              Request Demo
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
};

export default DetailModal;
