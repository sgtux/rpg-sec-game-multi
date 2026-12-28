/** Um caminho que resolve cada tarefa de terminal com a habilidade mínima. */
export const SOLUTIONS: Record<string, string[]> = {
  wifi: ['ip a', 'nmap -sn 192.168.0.0/24', 'nmap -sV 192.168.0.52'],
  plantao: ['sudo ss -tnp', 'ps aux | grep /tmp', 'sudo kill 4821'],
  exfunc: ['who', 'cat rh.txt', 'sudo usermod -L rafael.souza', 'sudo kill 3390'],
};
