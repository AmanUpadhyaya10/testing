import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { MapPin, Bus } from "lucide-react";

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [loadingProgress, setLoadingProgress] = useState(0);

  useEffect(() => {
    // Simulate loading progress - 10 seconds duration
    const interval = setInterval(() => {
      setLoadingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          // Add a small delay before calling onComplete for smoother transition
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 1; // Increment by 1
      });
    }, 100); // 100ms interval (100 steps * 100ms = 10 seconds)

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-blue-50 to-indigo-50" />
      
      {/* Animated Background Shapes */}
      <motion.div 
        className="absolute top-20 -left-20 w-80 h-80 bg-gradient-to-r from-emerald-200/20 to-blue-200/20 rounded-full blur-3xl"
        animate={{ 
          x: [0, 100, 0],
          y: [0, -50, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{ 
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div 
        className="absolute bottom-20 -right-20 w-96 h-96 bg-gradient-to-r from-blue-200/20 to-indigo-200/20 rounded-full blur-3xl"
        animate={{ 
          x: [0, -80, 0],
          y: [0, 60, 0],
          scale: [1, 0.9, 1]
        }}
        transition={{ 
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Road Animation */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-gray-800/10 to-transparent">
        <motion.div 
          className="absolute bottom-8 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-400/60 to-transparent"
          animate={{ x: [-100, window.innerWidth + 100] }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-8">
        {/* Logo and Bus Icon */}
        <motion.div 
          className="mb-8 relative"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ 
            duration: 1,
            ease: "easeOut",
            delay: 0.2
          }}
        >
          {/* Bus Icon Background Glow */}
          <motion.div 
            className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-blue-500 rounded-2xl blur-xl opacity-30"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          
          {/* Vector Bus Icon */}
          <div className="relative w-32 h-32 rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center">
            <motion.div
              animate={{ 
                x: [0, 10, 0],
                y: [0, -5, 0]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Bus className="w-16 h-16 text-white" strokeWidth={1.5} />
            </motion.div>
            
            {/* Animated elements - subtle wheel indicators */}
            <motion.div 
              className="absolute bottom-4 left-6 w-3 h-3 bg-white/80 rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            <motion.div 
              className="absolute bottom-4 right-6 w-3 h-3 bg-white/80 rounded-full"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear", delay: 0.5 }}
            />
          </div>
        </motion.div>

        {/* App Title with Unified Color Scheme */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <h1 className="text-5xl mb-4 bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
            Safar Saathi 🚍
          </h1>
          
          {/* Enhanced Tagline - Smaller and Refined */}
          <motion.div 
            className="flex items-center justify-center gap-2 text-gray-600 italic"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            style={{ fontSize: '16px' }}
          >
            <MapPin className="w-4 h-4 text-emerald-500" />
            <span>Smart Bus Tracking for Tier-2 Cities</span>
          </motion.div>
        </motion.div>

        {/* Enhanced Loading Animation */}
        <motion.div 
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
        >
          {/* Progress Bar */}
          <div className="w-64 h-2 bg-gray-200 rounded-full overflow-hidden mb-6">
            <motion.div 
              className="h-full bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full"
              style={{ width: `${loadingProgress}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
          
          {/* Bouncing Dots */}
          <div className="flex items-center justify-center gap-2 mb-4">
            {[0, 1, 2].map((index) => (
              <motion.div
                key={index}
                className="w-3 h-3 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full"
                animate={{ 
                  y: [0, -10, 0],
                  scale: [1, 1.2, 1]
                }}
                transition={{
                  duration: 0.6,
                  repeat: Infinity,
                  delay: index * 0.1,
                  ease: "easeInOut"
                }}
              />
            ))}
          </div>
          
          {/* Refined Loading Text */}
          <motion.p 
            className="text-gray-400 italic"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{ fontSize: '14px' }}
          >
            Starting your journey...
          </motion.p>
        </motion.div>
      </div>

      {/* Corner Branding with Consistent Colors */}
      <motion.div 
        className="absolute top-6 left-6 flex items-center gap-2 text-gray-600"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2 }}
      >
        <div className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-lg flex items-center justify-center">
          <Bus className="w-4 h-4 text-white" strokeWidth={2} />
        </div>
        <span className="text-sm">Travel Companion</span>
      </motion.div>
    </div>
  );
}