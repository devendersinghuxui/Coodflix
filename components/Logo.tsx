export default function LogoMark({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 22 22" aria-hidden="true">
      <rect width="22" height="22" rx="6" fill="#1F4BFF" />
      <path d="M9 7v8l6-4z" fill="#fff" />
    </svg>
  )
}
