const TRAM_DOI = ''; // После публикации вставьте сюда URL https://doi.org/... или сам DOI.

const doiUrl = value => value ? 'https://doi.org/' + value.trim().replace(/^https?:\/\/doi\.org\//i, '') : '';

export const research = [
  {
    title: 'Мониторинг парковок с борта трамвая',
    status: TRAM_DOI ? 'Статья' : 'Статья в работе',
    summary: 'Исследую, как оценить занятость парковок вдоль маршрута. Алгоритм отслеживает машины на видео, связывает наблюдения с GPS и наносит их на карту.',
    animation: 5,
    url: doiUrl(TRAM_DOI),
    link: 'DOI'
  },
  {
    title: 'Идентификация листов по оттиску маркировки',
    publication: 'Identification of Metal Sheets in the Flow, Based on the Marking Imprint, Using Neural Networks',
    status: 'Springer · 2025',
    summary: 'При прокатке маркировка стирается, и символы трудно прочитать. Мы научили нейросеть сравнивать оттиск с эталоном и узнавать тот же лист на разных участках линии.',
    animation: 6,
    url: doiUrl('10.1007/978-3-031-82494-4_9'),
    link: 'DOI'
  }
];
