import {HOME_FAQ_ITEMS} from "@/widgets/home/home-faq/constants"

/** The FAQ section's questions, word for word, as `FAQPage` entries: the markup cannot drift from the page. */
export const getHomeFaqJsonLdEntries = () =>
	HOME_FAQ_ITEMS.map((item) => ({
		"@type": "Question",
		name: item.question,
		acceptedAnswer: {"@type": "Answer", text: item.answer},
	}))
