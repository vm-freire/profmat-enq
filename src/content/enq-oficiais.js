// Provas oficiais do ENQ, publicadas pela SBM/PROFMAT.
// Links conferidos na página oficial https://profmat-sbm.org.br/exame-nacional-de-qualificacao/ (dez/2026).
// A SBM publica cada edição como um PDF com as questões seguidas da solução e da pauta de correção.
const N = 'https://profmat-sbm.org.br/wp-content/uploads/sites/4/sites/4/';
const A = 'http://sbm.org.br/profmat/wp-content/uploads/sites/4/sites/4/2021/10/';

export const PAGINA_OFICIAL = 'https://profmat-sbm.org.br/exame-nacional-de-qualificacao/';

// prova: só as questões (quando a SBM publicou separado); correcao: questões + solução e pauta oficiais.
export const ENQ_OFICIAIS = [
  { ed: '2026.2', correcao: N + '2026/08/ENQ-20262-Gabarito-com-Pautas.pdf' },
  { ed: '2026.1', correcao: N + '2026/03/ENQ-%E2%80%93-2026.1.pdf' },
  { ed: '2025.2', correcao: N + '2025/08/ENQ-20252-Gabarito-com-Pautas.pdf' },
  { ed: '2025.1', correcao: N + '2025/04/ENQ-20251-Gabarito-com-Pautas.pdf' },
  { ed: '2024.2', correcao: N + '2024/09/ENQ20242-Gabarito-com-Pautas.pdf' },
  { ed: '2024.1', correcao: N + '2024/03/ENQ20241-Gabarito-com-Pautas.pdf' },
  { ed: '2023.2', correcao: N + '2023/08/ENQ20232-Gabarito-com-Pautas.pdf' },
  { ed: '2023.1', correcao: N + '2023/03/ENQ-20231-Gabarito-com-Pautas.pdf' },
  { ed: '2022.2', correcao: N + '2022/08/ENQ-2022.2_Gabarito_com_Pautas.pdf' },
  { ed: '2022.1', correcao: N + '2022/03/ENQ-20221-Gabarito-com-Pautas.pdf' },
  { ed: '2021.2', correcao: N + '2021/11/ENQ-2021.2.pdf' },
  { ed: '2021.1', correcao: N + '2021/11/ENQ-2021.1.pdf' },
  { ed: '2020.2', correcao: N + '2021/11/ENQ-2020.2.pdf' },
  { ed: '2020.1', correcao: N + '2021/11/ENQ-2020.1.pdf' },
  { ed: '2019.2', correcao: N + '2021/10/ENQ-20192-Gabarito.pdf' },
  { ed: '2019.1', correcao: N + '2021/10/ENQ-20191-Gabarito-1-1.pdf' },
  { ed: '2018.2', correcao: N + '2021/10/ENQ-20182-gabarito.pdf' },
  { ed: '2018.1', correcao: A + 'ENQ-2018-1-gabarito.pdf' },
  { ed: '2017.2', correcao: A + 'Gabarito_ENQ_20172.pdf' },
  { ed: '2017.1', correcao: A + 'ENQ20171_Gabarito.pdf' },
  { ed: '2016.2', correcao: A + 'Gabarito_ENQ_2016_2.pdf' },
  { ed: '2016.1', correcao: A + 'Gabarito_ENQ_2016_1.pdf' },
  { ed: '2015.2', correcao: A + 'ENQ_2015_2_Gabarito_para_correo.pdf' },
  { ed: '2015.1', correcao: A + 'ENQ-20151_Gabarito_e_Pauta_OFICIAL.pdf' },
  { ed: '2014.2', correcao: A + 'Gabarito_Pauta_EQ2014_2.pdf' },
  { ed: '2014.1', correcao: A + 'Gabarito_Pauta_EQ2014_1.pdf' },
  { ed: '2013.2', prova: A + 'ENQ_2013_2_enunciados.pdf', correcao: A + 'Gabarito_ENQ_2013_2_revisado.pdf' },
  { ed: '2013.1', correcao: A + 'QUALIF_MARO_2013_COM_GABARITO_1.pdf' },
  { ed: '2012.3', correcao: A + 'Gabarito_qualif_2012_3.pdf' },
  { ed: '2012.2', prova: A + 'QUALIF_2012_2_1.pdf', correcao: A + 'QUALIF_2012_2_GABARITO.pdf' },
  { ed: '2012.1', prova: A + 'Exame_Qualificacao_2012_1_Prova.pdf', correcao: 'https://web.archive.org/web/20200927143552/http://www.profmat-sbm.org.br/wp-content/uploads/sites/23/2018/06/Exame_Qualificao_2012-1_Gabarito.pdf' },
];
