import { motion } from 'motion/react';

export function AIGenerating() {
  return (
    <div className="flex flex-col items-center justify-center h-full bg-background px-4">
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="w-20 h-20 bg-gradient-to-br from-primary to-primary/60 rounded-2xl mb-6 flex items-center justify-center"
      >
        <span className="text-4xl">✨</span>
      </motion.div>

      <h2 className="text-2xl font-semibold mb-2 text-center">Creating Your Meal Plan</h2>
      <p className="text-muted-foreground text-center mb-8 max-w-[280px]">
        AI is analyzing your preferences and generating personalized meals...
      </p>

      <div className="w-full max-w-[280px] space-y-3">
        {[
          { label: 'Analyzing preferences', delay: 0 },
          { label: 'Selecting recipes', delay: 0.2 },
          { label: 'Calculating nutrition', delay: 0.4 },
          { label: 'Optimizing budget', delay: 0.6 },
        ].map((step, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: step.delay }}
            className="flex items-center gap-3"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity, delay: step.delay }}
              className="w-2 h-2 bg-primary rounded-full"
            />
            <span className="text-sm text-muted-foreground">{step.label}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
