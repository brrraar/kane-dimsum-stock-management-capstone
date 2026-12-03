import {
  FiAlertTriangle,
  FiCheckCircle,
  FiXCircle,
  FiInfo,
  FiX,
} from "react-icons/fi";

const modalConfig = {
  confirm: {
    icon: FiAlertTriangle,
    iconStyle: "bg-red-100 text-[#a00000]",
    title: "Konfirmasi",
    confirmText: "Ya, Lanjutkan",
    confirmStyle: "bg-[#a00000] hover:bg-red-900",
  },
  success: {
    icon: FiCheckCircle,
    iconStyle: "bg-green-100 text-green-700",
    title: "Berhasil!",
    confirmText: "Mengerti",
    confirmStyle: "bg-green-700 hover:bg-green-800",
  },
  error: {
    icon: FiXCircle,
    iconStyle: "bg-red-100 text-red-700",
    title: "Terjadi Kesalahan",
    confirmText: "Mengerti",
    confirmStyle: "bg-[#a00000] hover:bg-red-900",
  },
  info: {
    icon: FiInfo,
    iconStyle: "bg-blue-100 text-blue-700",
    title: "Informasi",
    confirmText: "Mengerti",
    confirmStyle: "bg-blue-700 hover:bg-blue-800",
  },
};

function ActionModal({
  isOpen,
  type = "info",
  title,
  message,
  confirmText,
  cancelText = "Batal",
  onConfirm,
  onCancel,
  showCancel = false,
}) {
  if (!isOpen) return null;

  const config = modalConfig[type] || modalConfig.info;
  const Icon = config.icon;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4 backdrop-blur-[2px]">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="action-modal-title"
        className="relative w-full max-w-[420px] animate-[fadeIn_0.2s_ease-out] rounded-xl bg-white px-6 py-7 text-center shadow-2xl"
      >
        <button
          type="button"
          onClick={onCancel}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
          aria-label="Tutup modal"
        >
          <FiX size={20} />
        </button>

        <div
          className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${config.iconStyle}`}
        >
          <Icon size={32} />
        </div>

        <h2
          id="action-modal-title"
          className="mt-5 text-lg font-bold text-gray-800"
        >
          {title || config.title}
        </h2>

        <p className="mx-auto mt-2 max-w-[320px] text-sm leading-relaxed text-gray-600">
          {message}
        </p>

        <div className="mt-7 flex justify-center gap-3">
          {showCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="min-w-24 rounded-lg bg-green-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800"
            >
              {cancelText}
            </button>
          )}

          <button
            type="button"
            onClick={onConfirm}
            className={`min-w-24 rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition ${config.confirmStyle}`}
          >
            {confirmText || config.confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ActionModal;
