export const FORM = document.querySelector('#analyse-list-form') // форма
export const TEXT_AREA = document.querySelector('#analyze-title') // textarea
export const USER_TEXT = document.querySelector('#userText') // исходный текст
export const CLEAR_BUTTON = document.querySelector('#clearButton') // исходный текст
export const ANSWERS = {
  FIRST_CHARACTER: document.querySelector('#answer1'), // первый символ
  WORDS_COUNT: document.querySelector('#answer2'), // кол-во слов
  NUMBER_OF_CHARACTERS: document.querySelector('#answer3'), // кол-во символов
  MAX_LENGTH_WORD: document.querySelector('#answer4'), // самое длинное слово
  REVERSE_WORD: document.querySelector('#answer5'), // переворот слова
  SENTENCES_COUNT: document.querySelector('#answer6'), // кол-во предложений
  UNIQUE_WORD_COUNT: document.querySelector('#answer7'), // кол-во уникальных слов
  WORDS_IN_ALPHABETICAL_ORDER: document.querySelector('#answer8'), // слова в алфавитном порядке
}
