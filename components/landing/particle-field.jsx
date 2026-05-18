import { useEffect, useState } from "react";
import { motion } from "framer-motion";
export function ParticleField() {
    const [particles, setParticles] = useState([]);
    useEffect(() => {
        const newParticles = Array.from({ length: 30 }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 3 + 1,
            delay: Math.random() * 5,
            duration: Math.random() * 10 + 10,
        }));
        setParticles(newParticles);
    }, []);
    return (<div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (<motion.div key={particle.id} className="absolute rounded-full bg-purple-500/30" style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                width: particle.size,
                height: particle.size,
            }} animate={{
                y: [0, -30, 0],
                x: [0, 15, 0],
                opacity: [0.2, 0.6, 0.2],
            }} transition={{
                duration: particle.duration,
                repeat: Infinity,
                delay: particle.delay,
                ease: "easeInOut",
            }}/>))}
    </div>);
}
