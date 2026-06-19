import { useEffect, useState } from 'react'

/**
 * Custom hook to generate a typewriter text effect.
 * @param {string[]} words - List of strings to type out.
 * @param {number} typingSpeed - Delay in ms between character typings.
 * @param {number} deletingSpeed - Delay in ms between character deletions.
 * @param {number} pauseDuration - Pause in ms when word is fully typed.
 */
export default function useTypewriter(words, typingSpeed = 100, deletingSpeed = 60, pauseDuration = 1500) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    let timer
    const fullWord = words[currentWordIndex]

    if (isDeleting && currentText === '') {
      timer = setTimeout(() => {
        setIsDeleting(false)
        setCurrentWordIndex((prevIndex) => (prevIndex + 1) % words.length)
      }, deletingSpeed)
    } else if (isDeleting) {
      // Deleting characters
      timer = setTimeout(() => {
        setCurrentText(fullWord.substring(0, currentText.length - 1))
      }, deletingSpeed)
    } else {
      // Typing characters
      timer = setTimeout(() => {
        setCurrentText(fullWord.substring(0, currentText.length + 1))
      }, typingSpeed)
    }

    // Handle switching state (typing -> deleting, deleting -> next word)
    if (!isDeleting && currentText === fullWord) {
      timer = setTimeout(() => setIsDeleting(true), pauseDuration)
    }

    return () => clearTimeout(timer)
  }, [currentText, isDeleting, currentWordIndex, words, typingSpeed, deletingSpeed, pauseDuration])

  return currentText
}
