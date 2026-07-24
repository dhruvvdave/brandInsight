/** FGF brand mark: green tile with a clipped bottom-right corner. */
export default function FgfLogo({ size = 92 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label="FGF"
    >
      <path
        d="M6 6 H94 V72 L72 94 H6 Z"
        fill="#7ac142"
      />
      <text
        x="50"
        y="56"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontWeight="700"
        fontSize="34"
        fill="#ffffff"
      >
        FGF
      </text>
    </svg>
  );
}
