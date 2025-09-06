import check from "../../assets/icons/checkVector.png";
import Button from "../button/Button";
import { motion } from "framer-motion";
export const SuccessModal = ({
  isOpen,
  onClose,
  title = "Success",
  description = "",
  buttonText = "Close",
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 50 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="relative bg-white rounded-[16px] w-[547px] h-[480px] flex flex-col items-center justify-center shadow-lg"
      >
        {/* Icon  */}
        <div className="mb-4">
          <div className="size-[33.33px] rounded-3xl flex items-center justify-center">
            <img
              src={check}
              alt="Status Icon"
              width={38}
              height={40}
              className="object-contain"
            />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-[20px] font-semibold text-[#1E1E1E] mb-4">
          {title}
        </h2>

        {/* Description */}
        <p className="text-sm text-[#667085] text-center max-w-[379px] mb-10">
          {description}
        </p>

        {/* Button */}
        <Button
          onClick={onClose}
          className="bg-primary hover:bg-primary/80 transition-colors cursor-pointer text-white rounded-[24px] w-[313px] h-[64px] text-sm font-medium"
        >
          {buttonText}
        </Button>
      </motion.div>
    </div>
  );
};
