export default function PriceNote({ className = '' }: { className?: string }) {
  return (
    <p className={`text-xs leading-relaxed text-text-dark/55 ${className}`}>
      המחירים עשויים להתעדכן מעת לעת. המחיר המחייב יאושר בהצעת המחיר או באישור ההזמנה, ולאחר אישור ההזמנה לא ישתנה.
    </p>
  )
}
