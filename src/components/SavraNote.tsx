import Image from "next/image";

// Sitenin Google Ads hesabı Savra Security'ye bağlanınca true yapın; cümle o zaman görünür.
const SAVRA_ACTIVE = false;

type Props = { className?: string; linkClassName?: string };

export default function SavraNote({ className = "", linkClassName = "" }: Props) {
  const link = (
    <a href="https://savrasecurity.com/" target="_blank" rel="noopener" className={`whitespace-nowrap ${linkClassName}`}>
      Savra Security
    </a>
  );

  return (
    <p className={`flex items-center gap-2 ${className}`}>
      <Image src="/savra.svg" alt="" width={22} height={22} unoptimized className="shrink-0" />
      {SAVRA_ACTIVE ? (
        <span>Bu sitenin Google reklamları {link} tarafından korunuyor</span>
      ) : (
        <span>{link}: Google Ads koruması</span>
      )}
    </p>
  );
}
