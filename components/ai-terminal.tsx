"use client"

import { useState, useEffect, useRef } from "react"
import { Card } from "@/components/ui/card"

export function AITerminal() {
  const [lines, setLines] = useState<string[]>([])
  const [currentLine, setCurrentLine] = useState("")
  const terminalRef = useRef<HTMLDivElement>(null)

  const terminalCommands = [
    "$ initializing neural networks...",
    "✓ Loading AI models: 100%",
    "$ connecting to quantum processors...",
    "✓ Quantum entanglement established",
    "$ analyzing portfolio data...",
    "✓ Skills optimization complete",
    "$ deploying holographic interface...",
    "✓ Welcome to Yash Gupta's AI Portfolio",
    "$ ready for interaction_",
  ]

  useEffect(() => {
    let commandIndex = 0
    let charIndex = 0

    const typeCommand = () => {
      if (commandIndex < terminalCommands.length) {
        const command = terminalCommands[commandIndex]

        if (charIndex < command.length) {
          setCurrentLine(command.slice(0, charIndex + 1))
          charIndex++
          setTimeout(typeCommand, 50)
        } else {
          setLines((prev) => [...prev, command])
          setCurrentLine("")
          commandIndex++
          charIndex = 0
          setTimeout(typeCommand, 1000)
        }
      }
    }

    const timer = setTimeout(typeCommand, 1000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [lines, currentLine])

  return (
    <Card className="ai-glass-card p-4 font-mono text-sm max-w-md mx-auto">
      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-primary/20">
        <div className="flex gap-1">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <span className="text-primary">AI Terminal v2.0</span>
      </div>

      <div ref={terminalRef} className="h-48 overflow-y-auto space-y-1">
        {lines.map((line, index) => (
          <div key={index} className="text-green-400 text-xs">
            {line}
          </div>
        ))}
        {currentLine && (
          <div className="text-green-400 text-xs">
            {currentLine}
            <span className="animate-pulse">|</span>
          </div>
        )}
      </div>
    </Card>
  )
}
