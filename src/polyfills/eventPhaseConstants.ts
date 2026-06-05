/**
 * React Native defines Event phase constants as read-only. Libraries such as
 * event-target-shim (pulled in by fetch / Supabase) expect to assign them.
 * Normalize the constants once React Native has loaded Event.
 */
import 'react-native';

type EventWithPhases = typeof Event & {
  NONE: number;
  CAPTURING_PHASE: number;
  AT_TARGET: number;
  BUBBLING_PHASE: number;
};

const EVENT_PHASES: ReadonlyArray<readonly [string, number]> = [
  ['NONE', 0],
  ['CAPTURING_PHASE', 1],
  ['AT_TARGET', 2],
  ['BUBBLING_PHASE', 3],
];

function defineWritablePhaseConstant(
  target: EventWithPhases | EventWithPhases['prototype'],
  name: string,
  value: number,
): void {
  try {
    Object.defineProperty(target, name, {
      writable: true,
      configurable: true,
      enumerable: true,
      value,
    });
  } catch {
    // Ignore if the runtime already patched or disallows redefinition.
  }
}

export function fixEventPhaseConstants(): void {
  if (typeof Event === 'undefined') {
    return;
  }

  const EventConstructor = Event as EventWithPhases;

  for (const [name, value] of EVENT_PHASES) {
    defineWritablePhaseConstant(EventConstructor, name, value);
    defineWritablePhaseConstant(EventConstructor.prototype, name, value);
  }
}

fixEventPhaseConstants();
