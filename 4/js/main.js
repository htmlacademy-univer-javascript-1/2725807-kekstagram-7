const NAMES = ['Артём', 'Илья', 'Иван', 'Даша', 'Маша', 'Лена', 'Кекс', 'Пётр'];
const MESSAGES = [
  'Всё отлично!',
  'В целом всё неплохо. Но не всё.',
  'Когда вы делаете фотографию, хорошо бы убирать палец из кадра. В конце концов это просто непрофессионально.',
  'Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.',
  'Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.',
  'Лица у людей на фотке перекошены, как будто их избивают. Как можно было поймать такой неудачный момент?!'
];
const DESCRIPTIONS = [
  'Красивый закат над морем',
  'Отличный день для прогулки',
  'Мой любимый кот',
  'Вкусный ужин',
  'Путешествие в горы'
];

const getRandomInteger = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const getRandomElement = (array) => array[getRandomInteger(0, array.length - 1)];

const createComment = (id) => ({
  id,
  avatar: 'img/avatar-' + getRandomInteger(1, 6) + '.svg',
  message: getRandomElement(MESSAGES),
  name: getRandomElement(NAMES)
});

const createComments = () => {
  const count = getRandomInteger(0, 30);
  const comments = [];
  for (let i = 0; i < count; i++) {
    comments.push(createComment(i + 1));
  }
  return comments;
};

const createPhoto = (id) => ({
  id,
  url: 'photos/' + id + '.jpg',
  description: getRandomElement(DESCRIPTIONS),
  likes: getRandomInteger(15, 200),
  comments: createComments()
});

const createPhotos = () => {
  const photos = [];
  for (let i = 1; i <= 25; i++) {
    photos.push(createPhoto(i));
  }
  return photos;
};

const photos = createPhotos();
