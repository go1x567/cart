export const applyReview = (card, correct) => {
  const ease = Math.max(1.3, card.ease + (correct ? 0.1 : -0.2))
  const interval = correct ? Math.max(1, Math.round(card.interval * ease)) : 1
  const streak = correct ? card.streak + 1 : 0
  const nextReview = new Date(Date.now() + interval * 24 * 60 * 60 * 1000).toISOString()

  return {
    ...card,
    ease,
    interval,
    streak,
    next_review: nextReview,
    review_count: card.review_count + 1
  }
}
