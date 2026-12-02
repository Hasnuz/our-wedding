import { weddingData } from "@/data/weddingData";
import { motion } from "framer-motion";

interface LeftPhotoComponentProps {
  videoUrl: string;
}

export function LeftPhotoComponent({ videoUrl }: LeftPhotoComponentProps) {
  return (
    <div className="w-full lg:w-1/2 relative lg:min-h-screen overflow-hidden flex items-center justify-center bg-white p-4 sm:p-6 lg:p-12">
      <div className="relative w-full max-w-lg">
        <div className="absolute inset-0 bg-black/10 z-10 rounded-lg" /> {/* Subtle overlay */}
        <motion.img
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src={weddingData.couple.photoUrl}
          alt="Hasanuzamaan and Shabanu Yasmin at a cafe with a December 20 date cube"
          className="w-full h-auto object-contain rounded-lg shadow-xl"
        />
      </div>
    </div>
  );
}
