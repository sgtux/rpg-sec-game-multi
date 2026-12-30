import { CRISIS_ROLES, type CrisisMember, type CrisisPhase, type CrisisRole, type CrisisScenario, type CrisisView } from '@/domain/entities/Crisis';

const PHASE_MS: Record<CrisisPhase, number> = { lobby: 180_000, question: 75_000, feedback: 60_000, done: 90_000 };

interface Participant {
  id: string;
  name: string;
}

/** Uma simulação de crise em andamento. O relógio vem de fora, para as regras não dependerem dele. */
export class CrisisDrill {
  phase: CrisisPhase = 'lobby';
  members: CrisisMember[] = [];
  private stage = 0;
  private endsAt: number;

  constructor(private readonly scenario: CrisisScenario, host: Participant, role: CrisisRole, now: number) {
    this.endsAt = now + PHASE_MS.lobby;
    this.members.push({ ...host, role, answers: [] });
  }

  get isOver() {
    return this.members.length === 0;
  }

  private get hostId() {
    return this.members[0]?.id ?? '';
  }

  /** Entra, ou troca de papel, enquanto a simulação não começa. Cada papel é de uma pessoa. */
  join(person: Participant, role: CrisisRole): boolean {
    if (this.phase !== 'lobby' || this.members.some((member) => member.role === role)) return false;
    const current = this.members.find(({ id }) => id === person.id);
    if (current) current.role = role;
    else if (this.members.length < CRISIS_ROLES.length) this.members.push({ ...person, role, answers: [] });
    return true;
  }

  leave(id: string): boolean {
    const before = this.members.length;
    this.members = this.members.filter((member) => member.id !== id);
    return this.members.length !== before;
  }

  /** Quem abriu começa a simulação e pode adiantar a leitura das respostas. */
  next(id: string, now: number): boolean {
    if (id !== this.hostId || this.phase === 'question' || this.phase === 'done') return false;
    this.advance(now);
    return true;
  }

  answer(id: string, option: number, now: number): boolean {
    const member = this.members.find((m) => m.id === id);
    if (this.phase !== 'question' || !member || member.answers[this.stage] !== undefined) return false;
    if (!this.scenario.stages[this.stage].questions[member.role].options[option]) return false;
    member.answers[this.stage] = option;
    this.revealIfReady(now);
    return true;
  }

  /** Avança o que venceu ou não espera mais ninguém. Devolve se algo mudou. */
  tick(now: number): boolean {
    if (now >= this.endsAt) {
      if (this.phase === 'lobby' || this.phase === 'done') this.members = [];
      else this.advance(now);
      return true;
    }
    return this.revealIfReady(now);
  }

  view(now: number): CrisisView {
    const isAnswering = this.phase === 'question';
    return {
      phase: this.phase,
      hostId: this.hostId,
      stage: this.stage,
      secondsLeft: Math.max(0, Math.ceil((this.endsAt - now) / 1000)),
      members: this.members.map((member) => ({
        ...member,
        answers: isAnswering ? member.answers.slice(0, this.stage) : [...member.answers],
      })),
      answeredIds: this.members.filter(({ answers }) => answers[this.stage] !== undefined).map(({ id }) => id),
    };
  }

  private revealIfReady(now: number): boolean {
    const isReady = this.phase === 'question' && this.members.every(({ answers }) => answers[this.stage] !== undefined);
    if (isReady) this.advance(now);
    return isReady;
  }

  private advance(now: number) {
    switch (this.phase) {
      case 'lobby':
        this.phase = 'question';
        break;
      case 'question':
        for (const member of this.members) member.answers[this.stage] ??= null;
        this.phase = 'feedback';
        break;
      case 'feedback':
        if (this.stage + 1 < this.scenario.stages.length) {
          this.stage++;
          this.phase = 'question';
        } else this.phase = 'done';
    }
    this.endsAt = now + PHASE_MS[this.phase];
  }
}
