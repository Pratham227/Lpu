import { MessageCircle } from "lucide-react";

const FloatingCTA = () => {
  const message = encodeURIComponent(
    "Hi, I am interested in LPU Online. Please guide me."
  );

  return (
    <a
      href={`https://wa.me/917400489387?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-green-500 px-5 py-3 text-sm font-semibold text-white shadow-xl animate-bounce hover:bg-green-600"
    >
      <MessageCircle className="h-5 w-5" />
      WhatsApp
    </a>
  );
};

export default FloatingCTA;