type WindowFrameProps = {
  src: string
  srcSet?: string
  sizes?: string
  alt: string
  label: string
  width: number
  height: number
  className?: string
}

export function WindowFrame({
  src,
  srcSet,
  sizes,
  alt,
  label,
  width,
  height,
  className = '',
}: WindowFrameProps) {
  return (
    <div className={`window-frame ${className}`.trim()}>
      <div className="window-bar" aria-hidden="true">
        <span className="window-dots">
          <span />
          <span />
          <span />
        </span>
        <span className="window-label">{label}</span>
      </div>
      <div className="window-screen">
        <img
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  )
}
