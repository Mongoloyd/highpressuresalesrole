// hooks/useAIChat.ts

import { useState, useCallback } from 'react';
import { Message, TacticLog, Difficulty, AnalysisResult } from '../types/game';
import { SYSTEM_PROMPT, POST_GAME_ANALYSIS_PROMPT, getDifficultyModifier } from '../lib/prompts';

interface UseAIChatOptions {
  apiKey: string;
  difficulty: Difficulty;
}

interface AIResponse {
  text: string;
  tacticLog?: TacticLog;
}

const RETRY_DELAYS = [1000, 2000, 4000, 8000, 16000];

export function useAIChat({ apiKey, difficulty }: UseAIChatOptions) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const parseTacticLog = (response: string): TacticLog | undefined => {
    const match = response.match(/<tactic_log>([\s\S]*?)<\/tactic_log>/);
    if (match) {
      try {
        return JSON.parse(match[1].trim());
      } catch {
        console.warn('Failed to parse tactic log:', match[1]);
        return undefined;
      }
    }
    return undefined;
  };

  const cleanResponseForDisplay = (response: string): string => {
    return response.replace(/<tactic_log>[\s\S]*?<\/tactic_log>/, '').trim();
  };

  const sendMessage = useCallback(async (
    userMessage: string,
    conversationHistory: Message[]
  ): Promise<AIResponse> => {
    setIsLoading(true);
    setError(null);

    const fullSystemPrompt = SYSTEM_PROMPT + getDifficultyModifier(difficulty);

    const payload = {
      contents: [
        { role: 'user', parts: [{ text: fullSystemPrompt }] },
        { role: 'model', parts: [{ text: 'Understood. I am The Closer. I will use high-pressure sales tactics and log each tactic I use. Let\'s begin.' }] },
        ...conversationHistory.map(m => ({
          role: m.role === 'user' ? 'user' : 'model',
          parts: [{ text: m.text }]
        })),
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      generationConfig: {
        temperature: 0.9,
        maxOutputTokens: 500,
      }
    };

    let lastError: Error | null = null;

    for (let attempt = 0; attempt <= 5; attempt++) {
      try {
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        const aiResponse = data?.candidates?.[0]?.content?.parts?.[0]?.text;

        if (!aiResponse) {
          throw new Error('No response content from AI');
        }

        const tacticLog = parseTacticLog(aiResponse);
        const cleanedText = cleanResponseForDisplay(aiResponse);

        setIsLoading(false);
        return { text: cleanedText, tacticLog };

      } catch (e) {
        lastError = e as Error;
        if (attempt < 5) {
          await new Promise(r => setTimeout(r, RETRY_DELAYS[attempt]));
        }
      }
    }

    setIsLoading(false);
    setError(lastError?.message || 'Failed to get AI response');
    
    // Fallback response if all retries fail
    return {
      text: "Look, my phone's about to die and my manager is waiting for my report. I need an answer from you right now — yes or no?",
      tacticLog: {
        turn: conversationHistory.filter(m => m.role === 'user').length + 1,
        tactic_used: "URGENCY_TIME",
        tactic_category: "URGENCY",
        pressure_level: 7,
        user_resistance_detected: "question",
        cumulative_resistance_score: 0,
        question_type: "closing",
        user_vulnerability_targeted: null
      }
    };
  }, [apiKey, difficulty]);

  const analyzeGame = useCallback(async (
    transcript: Message[],
    won: boolean
  ): Promise<AnalysisResult | null> => {
    setIsLoading(true);
    setError(null);

    const transcriptText = transcript.map(m => 
      `[${m.role === 'closer' ? 'SALESPERSON' : 'YOU'}]: ${m.text}`
    ).join('\n\n');

    const payload = {
      contents: [
        {
          role: 'user',
          parts: [{
            text: `${POST_GAME_ANALYSIS_PROMPT}\n\n# GAME RESULT: ${won ? 'USER WON' : 'USER LOST'}\n\n# TRANSCRIPT:\n${transcriptText}`
          }]
        }
      ],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 4000,
      }
    };

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const aiResponse = data?.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!aiResponse) {
        throw new Error('No analysis response from AI');
      }

      // Try to parse JSON from response
      const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        try {
          const parsed = JSON.parse(jsonMatch[0]);
          setIsLoading(false);
          return {
            scoreCard: parsed.scoreCard,
            tacticsBreakdown: parsed.tacticsBreakdown || [],
            vulnerableMoments: parsed.vulnerableMoments || [],
            strongMoments: parsed.strongMoments || [],
            lessons: parsed.lessons || [],
            powerPhrases: parsed.powerPhrases || [],
            rawAnalysis: aiResponse
          };
        } catch (parseError) {
          console.error('Failed to parse analysis JSON:', parseError);
        }
      }

      // Return raw analysis if JSON parsing fails
      setIsLoading(false);
      return {
        scoreCard: {
          composure: 5,
          firmness: 5,
          tacticRecognition: 5,
          objectionQuality: 5,
          vulnerabilityResistance: 5,
          overallGrade: won ? 'B' : 'C'
        },
        tacticsBreakdown: [],
        vulnerableMoments: [],
        strongMoments: [],
        lessons: ['Analysis parsing failed - please review the transcript manually'],
        powerPhrases: [],
        rawAnalysis: aiResponse
      };

    } catch (e) {
      setIsLoading(false);
      setError((e as Error).message);
      return null;
    }
  }, [apiKey]);

  return {
    sendMessage,
    analyzeGame,
    isLoading,
    error,
    clearError: () => setError(null)
  };
}
