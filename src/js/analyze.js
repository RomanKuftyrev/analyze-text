import { USER_TEXT, ANSWERS } from './constants'
/**
 * Функция для получения первого символа текста
 * @param {string[]} words - исходный текст
 * @returns {string} первый символ текста
 */
export const firstCharacter = (words) => words?.at(0)?.at(0)

/**
 * Функция для получения количества слов в тексте
 * @param {string[]} words - исходный текст
 * @returns {number} колл-во слов в тексте
 */
export const wordsCount = (words) => words?.length

/**
 * Функция для получения количества символов в тексте
 * @param {string[]} words - исходный текст
 * @returns {number} колл-во символов в тексте без учета пробелов
 */
export const numberOfCharacters = (words) => {
  return words?.reduce((acc, word) => acc + word.length, 0)
}

/**
 * Функция для получения самого длинного слова в тексте
 * @param {string[]} words - исходный текст
 * @returns {string} самое длинное слово в тексте
 */
export const maxLengthWord = (words) => {
  const sortedWords = words?.sort((a, b) => b.length - a.length)
  return sortedWords?.at(0)
}

/**
 * Функция для анализа текста
 * @param {string[]} userData - данные пользователя
 */
export function analyzeText(userData) {
  USER_TEXT.textContent = userData?.join(', ')
  ANSWERS.FIRST_CHARACTER.textContent = firstCharacter(userData)
  ANSWERS.WORDS_COUNT.textContent = wordsCount(userData)
  ANSWERS.NUMBER_OF_CHARACTERS.textContent = numberOfCharacters(userData)
  ANSWERS.MAX_LENGTH_WORD.textContent = maxLengthWord(userData)
}
