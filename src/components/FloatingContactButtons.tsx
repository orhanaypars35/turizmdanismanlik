"use client";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// WhatsApp SVG Icon Component
const WhatsAppIcon = () => (
  <svg
    viewBox="0 0 32 32"
    fill="currentColor"
    className="h-7 w-7"
    aria-hidden="true"
  >
    <path d="M16.002 0C7.164 0 0 7.164 0 16c0 2.831.744 5.484 2.043 7.791L.706 31.263l7.665-2.293A15.92 15.92 0 0016.002 32C24.838 32 32 24.836 32 16S24.838 0 16.002 0zm0 29.336c-2.59 0-5.006-.743-7.05-2.023l-.506-.299-5.242 1.57 1.594-5.133-.332-.527A13.273 13.273 0 012.664 16c0-7.364 5.975-13.336 13.338-13.336 7.362 0 13.334 5.972 13.334 13.336 0 7.363-5.972 13.336-13.334 13.336z" />
    <path d="M23.895 19.442c-.405-.203-2.395-1.183-2.766-1.318-.372-.135-.642-.203-.913.203-.27.405-1.047 1.318-1.284 1.589-.237.27-.473.304-.878.101-.405-.203-1.71-.631-3.256-2.009-1.204-1.073-2.017-2.399-2.253-2.804-.237-.405-.025-.624.177-.826.183-.182.405-.473.608-.71.203-.237.27-.405.405-.676.135-.27.068-.506-.034-.71-.101-.203-.912-2.199-1.25-3.011-.33-.792-.664-.684-.912-.698-.237-.014-.507-.017-.777-.017-.27 0-.71.101-1.081.506-.372.405-1.419 1.386-1.419 3.383 0 1.996 1.453 3.924 1.656 4.195.203.27 2.858 4.365 6.926 6.121.967.418 1.723.668 2.311.855.972.309 1.856.265 2.555.161.78-.117 2.395-.98 2.733-1.926.338-.946.338-1.757.237-1.926-.101-.169-.372-.27-.777-.473z" />
  </svg>
);

// Phone SVG Icon Component
const PhoneIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className="h-6 w-6"
    aria-hidden="true"
  >
    <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z" />
  </svg>
);

function FloatingContactButtons() {
  const phoneNumber = "+905551234567"; // Telefon numarasını buradan değiştirebilirsiniz
  const whatsappNumber = "+905551234567"; // WhatsApp numarasını buradan değiştirebilirsiniz

  const handlePhoneClick = () => {
    window.location.href = `tel:${phoneNumber}`;
  };

  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${whatsappNumber.replace(/\+/g, "")}`, "_blank");
  };

  return (
    <TooltipProvider>
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-4">
        {/* WhatsApp Button */}
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              onClick={handleWhatsAppClick}
              className="relative h-16 w-16 rounded-full bg-[#25D366] shadow-md hover:shadow-lg transition-all duration-300 hover:scale-110 group flex items-center justify-center"
              aria-label="WhatsApp ile iletişime geç"
            >
              {/* Pulse Animation Ring */}
              <span className="absolute inline-flex h-[85%] w-[85%] rounded-full bg-[#25D366] opacity-30 animate-ping group-hover:animate-none"></span>

              {/* Icon Container */}
              <span className="relative inline-flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-200">
                <WhatsAppIcon />
              </span>
            </button>
          </TooltipTrigger>
          <TooltipContent
            side="left"
            className="bg-slate-900 text-white font-medium px-4 py-2 text-sm"
            sideOffset={10}
          >
            <p>WhatsApp ile iletişime geç</p>
          </TooltipContent>
        </Tooltip>

        {/* Phone Button */}
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              onClick={handlePhoneClick}
              className="relative h-16 w-16 rounded-full bg-linear-to-br from-blue-600 to-blue-700 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-110 group flex items-center justify-center"
              aria-label="Telefon ile ara"
            >
              {/* Pulse Animation Ring */}
              <span className="absolute inline-flex h-[85%] w-[85%] rounded-full bg-blue-600 opacity-30 animate-ping group-hover:animate-none"></span>

              {/* Icon Container */}
              <span className="relative inline-flex items-center justify-center text-white group-hover:scale-110 group-hover:rotate-12 transition-all duration-200">
                <PhoneIcon />
              </span>
            </button>
          </TooltipTrigger>
          <TooltipContent
            side="left"
            className="bg-slate-900 text-white font-medium px-4 py-2 text-sm"
            sideOffset={10}
          >
            <p>Telefon ile ara</p>
          </TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
}

export default FloatingContactButtons;
