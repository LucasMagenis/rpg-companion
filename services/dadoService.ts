export function rolarDado(lados: number): number {

    const valorAleatorio =
        Math.floor(Math.random() * lados) + 1;

    return valorAleatorio;

}

export type ResultadoExpressao = {
  quantidade: number;
  lados: number;
  modificador: number;
  resultados: number[];
  total: number;
};

export function rolarExpressao(expressao: string): ResultadoExpressao | null {
  // Remover espaços
  const expr = expressao.trim().toUpperCase();
  
  // Regex para validar e extrair: XDY+Z ou XDY-Z ou XDY
  const regex = /^(\d+)D(\d+)(([+-])(\d+))?$/;
  const match = expr.match(regex);
  
  if (!match) {
    return null;
  }
  
  const quantidade = parseInt(match[1], 10);
  const lados = parseInt(match[2], 10);
  const modificadorSinal = match[4] === '-' ? -1 : 1;
  const modificadorValor = match[5] ? parseInt(match[5], 10) : 0;
  const modificador = modificadorSinal * modificadorValor;
  
  // Rolar os dados
  const resultados: number[] = [];
  for (let i = 0; i < quantidade; i++) {
    resultados.push(rolarDado(lados));
  }
  
  // Calcular total
  const somaResultados = resultados.reduce((acc, val) => acc + val, 0);
  const total = somaResultados + modificador;
  
  return {
    quantidade,
    lados,
    modificador,
    resultados,
    total,
  };
}