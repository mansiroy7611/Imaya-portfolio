import React from 'react'

const FloatingFlowers = ({ count = 15, section = 'default' }) => {
  const flowers = Array.from({ length: count }, (_, i) => ({
    id: i,
    size: Math.random() * 25 + 8, // 8-33px for more variety
    delay: Math.random() * 25, // 0-25s delay for better distribution
    duration: Math.random() * 15 + 12, // 12-27s duration for varied timing
    left: Math.random() * 100, // 0-100% horizontal position
    rotation: Math.random() * 360, // 0-360 degrees
    opacity: Math.random() * 0.7 + 0.2, // 0.2-0.9 opacity for more range
    flowerType: Math.floor(Math.random() * 6) // 0-5 for more flower types
  }))

  const getFlowerEmoji = (type) => {
    const flowers = ['🌸', '🌺', '🌼', '🌻', '🌷', '🌹']
    return flowers[type] || flowers[0] // fallback to first flower if type is out of range
  }

  return (
    <div className="floating-flowers-container absolute inset-0 pointer-events-none overflow-hidden">
      {flowers.map((flower) => (
        <div
          key={`${section}-${flower.id}`}
          className="floating-flower absolute"
          style={{
            left: `${flower.left}%`,
            fontSize: `${flower.size}px`,
            animationDelay: `${flower.delay}s`,
            animationDuration: `${flower.duration}s`,
            transform: `rotate(${flower.rotation}deg)`,
            opacity: flower.opacity,
            top: '-50px' // Start above viewport
          }}
        >
          {getFlowerEmoji(flower.flowerType)}
        </div>
      ))}
    </div>
  )
}

export default FloatingFlowers
