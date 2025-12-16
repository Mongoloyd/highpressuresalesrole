# Beat The Closer - Sales Resistance Training Game

A mobile-optimized React component for training users to resist high-pressure sales tactics through interactive roleplay with an AI salesperson.

## Features

- 🎮 **Interactive Roleplay** - Practice against an AI that uses real manipulation tactics
- 📱 **Mobile-First Design** - Fully responsive, optimized for touch
- 🎯 **Win Conditions** - Resist 7 times or identify tactics to win
- 📊 **Post-Game Analysis** - Detailed breakdown of tactics used and performance scores
- 🔌 **Flexible Integration** - Use as standalone page or embed in existing pages
- 🎚️ **Difficulty Levels** - Rookie, Standard, and Nightmare modes

---

## Installation

### 1. Copy the Component Files

Copy the following folders to your Lovable project:

```
src/
├── components/
│   └── BeatTheCloser/
│       ├── index.ts
│       ├── BeatTheCloser.tsx
│       ├── GameSetup.tsx
│       ├── GameHeader.tsx
│       ├── ChatArea.tsx
│       ├── MessageBubble.tsx
│       ├── InputArea.tsx
│       ├── ActionButtons.tsx
│       ├── ResistanceMeter.tsx
│       └── ResultsScreen.tsx
├── hooks/
│   ├── useGameState.ts
│   └── useAIChat.ts
├── lib/
│   ├── tactics.ts
│   └── prompts.ts
└── types/
    └── game.ts
```

### 2. Install Dependencies

Ensure you have these dependencies (usually included in Lovable projects):

```bash
npm install lucide-react
```

The component also uses:
- `@/lib/utils` (cn function from shadcn)
- `@/components/ui/button`
- `@/components/ui/dialog`

### 3. Add Environment Variable

Add your Gemini API key to your `.env` file:

```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

---

## Usage

### As a Standalone Page

```tsx
// pages/SalesTraining.tsx
import { BeatTheCloser } from '@/components/BeatTheCloser';

export default function SalesTrainingPage() {
  return (
    <BeatTheCloser
      apiKey={import.meta.env.VITE_GEMINI_API_KEY}
      embedded={false}
      onGameEnd={(result) => console.log('Game ended:', result)}
    />
  );
}
```

### As an Embedded Section

```tsx
// pages/Landing.tsx
import { BeatTheCloser } from '@/components/BeatTheCloser';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950">
      <section className="py-20 text-center">
        <h1>Learn to Resist Sales Pressure</h1>
      </section>
      
      <section className="max-w-2xl mx-auto px-4">
        <BeatTheCloser
          apiKey={import.meta.env.VITE_GEMINI_API_KEY}
          embedded={true}
          maxHeight="650px"
          showHints={true}
          className="shadow-2xl"
        />
      </section>
    </div>
  );
}
```

---

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `apiKey` | `string` | Required | Gemini API key |
| `embedded` | `boolean` | `false` | Whether component is embedded (vs full page) |
| `maxHeight` | `string` | `'700px'` | Max height when embedded |
| `showHints` | `boolean` | `true` | Enable hint system (disabled on nightmare mode) |
| `onGameEnd` | `(result: GameResult) => void` | - | Callback when game ends |
| `onRequestEmail` | `(result: GameResult) => void` | - | Callback to handle email requests |
| `className` | `string` | - | Additional CSS classes |

---

## Game Rules

### Win Conditions

1. **The Wall** - Give 7 firm "No" responses without wavering
2. **Tactic Call-Out** - Identify a manipulation tactic by name

### Loss Conditions

- Agreeing to sign ("Yes", "Fine, I'll sign", etc.)
- Giving up via the quit button
- Resistance score dropping below -3

### Resistance Scoring

| Response Type | Score Change |
|--------------|--------------|
| Firm "No" | +1.0 |
| Soft deflection | +0.5 |
| Wavering/maybe | -0.5 |
| Agreement | -1.0 |
| Tactic callout | Instant win |

---

## Difficulty Levels

### Rookie
- 3 hints available
- Slower pressure escalation
- More obvious tactics
- Great for learning

### Standard
- 3 hints available
- Balanced pressure
- Full tactic arsenal
- Recommended difficulty

### Nightmare
- No hints
- Rapid escalation
- Stacked tactics
- Maximum aggression

---

## Tactics Library

The game includes these manipulation tactics:

| Tactic | Description |
|--------|-------------|
| **False Urgency** | Creating artificial time pressure |
| **Scarcity** | Claiming limited availability |
| **Fear Appeal** | Triggering safety/loss anxiety |
| **Guilt Trip** | Creating personal obligation |
| **Social Proof** | Referencing others' decisions |
| **Ego Appeal** | Flattery to lower defenses |
| **Good Guy Routine** | Fake alliance against company |
| **Assumptive Close** | Acting like you've already agreed |
| **Sunk Cost** | Using invested time as leverage |
| **Cost Reframing** | Making costs seem smaller |
| **Takeaway** | Reverse psychology |
| **Puppy Dog Close** | Emotional visualization |

---

## Customization

### Custom Styling

The component uses Tailwind CSS and accepts a `className` prop:

```tsx
<BeatTheCloser
  apiKey={apiKey}
  className="border-2 border-red-500 rounded-2xl"
/>
```

### Custom Callbacks

Handle game events:

```tsx
<BeatTheCloser
  apiKey={apiKey}
  onGameEnd={(result) => {
    // Track analytics
    analytics.track('game_completed', {
      won: result.won,
      turns: result.turns,
      difficulty: result.difficulty
    });
    
    // Save to database
    saveGameResult(result);
  }}
  onRequestEmail={(result) => {
    // Open email modal
    setShowEmailModal(true);
    setGameResultForEmail(result);
  }}
/>
```

---

## Email Integration

To enable email functionality, implement the `onRequestEmail` callback:

```tsx
const handleEmailRequest = async (result: GameResult) => {
  // Option 1: Use Resend
  await fetch('/api/send-results', {
    method: 'POST',
    body: JSON.stringify({
      to: userEmail,
      result: result
    })
  });
  
  // Option 2: Use EmailJS
  emailjs.send('service_id', 'template_id', {
    to_email: userEmail,
    game_result: formatResultForEmail(result)
  });
};
```

---

## API Configuration

### Gemini API Setup

1. Get an API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Enable the Generative Language API
3. Add the key to your environment variables

### Rate Limiting

The component includes built-in retry logic with exponential backoff:
- Initial delay: 1 second
- Max retries: 5
- Backoff multiplier: 2x

---

## File Structure

```
beat-the-closer/
├── components/
│   └── BeatTheCloser/
│       ├── index.ts              # Exports
│       ├── BeatTheCloser.tsx     # Main component
│       ├── GameSetup.tsx         # Difficulty selection
│       ├── GameHeader.tsx        # Stats & resistance meter
│       ├── ChatArea.tsx          # Message display
│       ├── MessageBubble.tsx     # Individual messages
│       ├── InputArea.tsx         # Text input
│       ├── ActionButtons.tsx     # Hints, tactic spotter, quit
│       ├── ResistanceMeter.tsx   # Progress indicator
│       └── ResultsScreen.tsx     # Post-game analysis
├── hooks/
│   ├── useGameState.ts           # Game state management
│   └── useAIChat.ts              # AI integration
├── lib/
│   ├── tactics.ts                # Tactics definitions
│   └── prompts.ts                # AI prompts
├── types/
│   └── game.ts                   # TypeScript types
├── pages/
│   └── SalesTraining.tsx         # Example standalone page
└── examples/
    └── EmbeddedExample.tsx       # Example embedded usage
```

---

## TypeScript Types

```typescript
interface GameResult {
  won: boolean;
  turns: number;
  resistanceScore: number;
  duration: number;
  tacticsUsed: TacticLog[];
  transcript: Message[];
  winCondition?: 'resistance' | 'tactic_callout' | null;
  difficulty: Difficulty;
}

interface AnalysisResult {
  scoreCard: ScoreCard;
  tacticsBreakdown: TacticBreakdownItem[];
  vulnerableMoments: AnalysisMoment[];
  strongMoments: AnalysisMoment[];
  lessons: string[];
  powerPhrases: string[];
}

interface ScoreCard {
  composure: number;
  firmness: number;
  tacticRecognition: number;
  objectionQuality: number;
  vulnerabilityResistance: number;
  overallGrade: string;
}
```

---

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## License

MIT License - feel free to use in your own projects.

---

## Support

For issues or feature requests, please open an issue on GitHub.
