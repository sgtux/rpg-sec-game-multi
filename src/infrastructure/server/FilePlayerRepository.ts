import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { upgradeGame } from '@/domain/services/upgradeGame';
import type { PlayerRepository, SavedPlayer } from '@/application/ports/PlayerRepository';

/** Um arquivo JSON por personagem. Pode dar lugar a um banco sem mudar o resto do servidor. */
export class FilePlayerRepository implements PlayerRepository {
  /** Última gravação de cada conta, para que duas nunca se cruzem. */
  private readonly pending = new Map<string, Promise<void>>();

  constructor(private readonly folder: string) {}

  async load(accountId: string): Promise<SavedPlayer | null> {
    await this.pending.get(accountId);
    try {
      const saved = JSON.parse(await readFile(this.fileOf(accountId), 'utf8')) as SavedPlayer;
      return { ...saved, game: upgradeGame(saved.game) };
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') return null;
      throw error;
    }
  }

  save(accountId: string, player: SavedPlayer): Promise<void> {
    const content = JSON.stringify(player);
    const previous = this.pending.get(accountId) ?? Promise.resolve();
    const write = previous.then(async () => {
      try {
        await mkdir(this.folder, { recursive: true });
        const file = this.fileOf(accountId);
        // Troca atômica: uma queda no meio não deixa o arquivo pela metade.
        await writeFile(`${file}.tmp`, content);
        await rename(`${file}.tmp`, file);
      } catch (error) {
        console.error('Falha ao salvar personagem:', error);
      }
    });
    this.pending.set(accountId, write);
    void write.then(() => {
      if (this.pending.get(accountId) === write) this.pending.delete(accountId);
    });
    return write;
  }

  private fileOf(accountId: string) {
    return join(this.folder, `${accountId}.json`);
  }
}
