export const guides = [
  {
    slug: "active-vs-passive-vocabulary",
    title:
      "Active vs passive vocabulary: why you recognize words you can't use",
    description:
      "Why some words feel familiar but never come out when you speak or write, and four habits that move them across the gap.",
    date: "2026-12-12",
    minutes: 5,
    sections: [
      {
        heading: "The gap every learner notices",
        paragraphs: [
          "You read a word and instantly know what it means. Later, mid-conversation or halfway through an email, you reach for it and nothing comes. The word was never missing from your head. It just wasn't available in the direction you needed.",
          "Linguists describe this as the difference between passive and active vocabulary. It explains why a learner can follow a news article comfortably and still struggle to write a single paragraph of their own.",
        ],
      },
      {
        heading: "What passive and active vocabulary actually mean",
        paragraphs: [
          "Passive, or receptive, vocabulary is every word you understand when you meet it in reading or listening. Active, or productive, vocabulary is the smaller set you can pull up yourself when speaking or writing. Almost everyone, including native speakers, understands far more words than they use.",
          'Using a word takes more than knowing its meaning. You also need its spelling or sound, the right grammatical form, and a feel for the situations where it fits. The adjective "diligent" and the noun "diligence" share a meaning, but a sentence only works with the right one.',
        ],
      },
      {
        heading: "Why recognition feels like knowing",
        paragraphs: [
          "When you see a word on the page, the page supplies half the work. That familiar feeling is easy to mistake for mastery, which is why rereading a word list feels productive and so often isn't. Producing a word from memory is a harder task, and it is the one you face when you actually need the word.",
        ],
      },
      {
        heading: "Four habits that move words across the gap",
        list: [
          {
            lead: "Retrieve instead of rereading.",
            text: "Try to recall the word from its meaning before you check the answer. Research on retrieval practice, often called the testing effect, repeatedly finds that trying to remember strengthens memory more than reviewing does.",
          },
          {
            lead: "Space your reviews.",
            text: "Revisit a word just as it starts to fade, then wait longer each time you get it right. This is more efficient than cramming, and it is the idea behind spaced repetition.",
          },
          {
            lead: "Produce the word yourself.",
            text: "Writing your own sentence forces you to choose the form, the surrounding words and the meaning. Researchers call the benefit of generating material yourself the generation effect, and a sentence about your own life is easier to remember than a dictionary example.",
          },
          {
            lead: "Learn the word family together.",
            text: 'When you save "diligent", note its noun and adverb forms too, and practice choosing between them. This is where many learners lose points: they know the word but reach for the wrong form.',
          },
        ],
      },
      {
        heading: "A simple weekly routine",
        list: [
          "Collect 5 to 10 new words from things you really read or hear. Write the meaning in your own words, plus one example sentence.",
          "Review for ten minutes a day, always attempting recall before you look at the answer.",
          "Once a week, write a short paragraph that uses at least five of your recent words.",
          "Retire words you have produced correctly several times over a few weeks, and spend that time on newer ones.",
        ],
      },
      {
        heading: "Where LexiMind fits",
        paragraphs: [
          "LexiMind is built around this progression. New words start as multiple choice, then become fill-in-the-blank and typed recall, and the words you know best are tested through word forms and sentences you write yourself. You can follow the same method with paper flashcards. The method matters more than the tool.",
        ],
      },
    ],
  },
];

export function getGuide(slug) {
  return guides.find((guide) => guide.slug === slug);
}
