# QuizArena question bank — verification and QA

Version 0.1 | 200 authored records | Prototype review only

## Validation results

- 100 Liberian History and 100 General Knowledge records.
- 200 unique IDs and question stems; exactly four distinct choices per record; exactly one keyed answer.
- Answer positions balanced: 25 A, 25 B, 25 C, 25 D per category.
- 19 math questions checked against calculations or standard definitions.
- Structural validation passed. Structural validation does not certify historical accuracy.

## Evidence coverage

| Evidence type | Count | Meaning |
|---|---:|---|
| search_excerpt | 69 | Relevant indexed excerpt retrieved, not necessarily full page; verify full source. |
| reference_to_recheck | 32 | Reference identified, but complete item-level support not established. |
| page_text | 80 | Source page text was retrieved; reviewer must confirm item-level support. |
| mathematical_check | 19 | Answer directly recomputed or checked against a mathematical definition. |

All 200 items remain pending independent approval. No claim of 100% independently verified accuracy is made. For an internal prototype, use these records as a test bank only. Do not publish as verified or use for public competitive scores until each question is approved. Some source pages returned access errors; search excerpts were used where available. Historical narratives about early populations and colonial periods vary; verify wording against a Liberian historian or educator. The presidential chronology is an independent historical archive, not an official government register, and its present-tense entries are dated. The constitution questions specify the 1986 text, not a legal opinion about subsequent amendments. Difficulty labels are estimates for playtesting.

## Approval protocol

1. Open each reference and locate the supporting passage. Record section or paragraph in review notes; replace generic references with a specific source. For disputed or sensitive claims, find a second independent reliable source.
2. Independently solve the question, check all three distractors, and inspect the explanation for errors or ambiguity.
3. Set reviewStatus to approved only after recording reviewer name, review date and evidence. If a claim cannot be supported, revise or replace it, then review again.
4. Repeat structural checks; lock question version; keep a change log. Codex must not invent references, silently change answer keys, or auto-approve items.

## Source directory

- Minority Rights Group – Liberia: https://minorityrights.org/country/liberia/
- US Department of State – Liberia background (2005): https://2009-2017.state.gov/outofdate/bgn/liberia/52718.htm
- Library of Congress – Liberia resource guide: https://guides.loc.gov/liberia-country-guide
- US Office of the Historian – Founding of Liberia: https://history.state.gov/milestones/1830-1860/liberia
- Liberia Permanent Mission – About Liberia: https://www.liberia-unog.ch/about-liberia.html
- PBS Global Connections – Liberia timeline: https://www.pbs.org/wgbh/globalconnections/liberia/timeline/time2.html
- Library of Congress – Liberia map collection finding aid: https://findingaids.loc.gov/repositories/7/resources/633
- OHCHR-hosted report – Liberia background: https://docstore.ohchr.org/
- Library of Congress – Maryland in Liberia: https://blogs.loc.gov/law/2021/03/the-constitution-of-the-colony-of-maryland-in-liberia/
- Liberia Past and Present – Presidential chronology: https://archives.liberiapastandpresent.org/Presidents%204.htm
- United Nations – Founding members: https://research.un.org/en/unmembers/founders
- University of Liberia – History: https://ul.edu.lr/new/history/
- United Nations – Story of UNMIL: https://unmil.unmissions.org/en/node/1314
- United Nations Digital Library – Resolution 1509: https://digitallibrary.un.org/record/502506?ln=en
- Nobel Prize – Peace prize facts: https://www.nobelprize.org/prizes/facts/facts-on-the-nobel-peace-prize/
- Executive Mansion – 2024 inauguration: https://www.emansion.gov.lr/index.php/media/press-release/h-e-joseph-nyuma-boakai-sworn-liberias-26th-president
- Executive Mansion – President biography: https://www.emansion.gov.lr/senior-management/president
- Liberian Ministry of Foreign Affairs – Flag Day proclamation: https://www.mofa.gov.lr/node/6597
- Liberian Ministry of Education – National Flag Day: https://flagday.moe.gov.lr/flag-day
- Archived World Factbook – Liberia flag description, 2024: https://www.worldfactbook.co/edition.php?country=liberia&year=2024
- Constitute Project – Liberia 1986 Constitution: https://www.constituteproject.org/constitution/Liberia_1986?lang=en
- WIPO Lex – Liberia Constitution effective date: https://www.wipo.int/wipolex/en/legislation/details/8556
- Country Atlas – National capitals (Wikidata-based): https://thecountryatlas.com/capitals/
- NOAA – Largest ocean basin: https://oceanservice.noaa.gov/facts/biggestocean.html
- NOAA – How many oceans are there?: https://oceanservice.noaa.gov/facts/howmanyoceans.html
- NASA – About the planets: https://science.nasa.gov/solar-system/planets/
- NASA – Solar system facts: https://science.nasa.gov/solar-system/solar-system-facts/
- IUPAC – Periodic table of elements: https://iupac.org/what-we-do/periodic-table-of-elements/
- NIST – SI Units: https://www.nist.gov/pml/owm/metric-si/si-units
- OpenStax Biology 2e – Overview of photosynthesis: https://openstax.org/books/biology-2e/pages/8-1-overview-of-photosynthesis
- OpenStax Biology 2e – Chapter 4 summary: https://openstax.org/books/biology-2e/pages/4-chapter-summary
- OpenStax Biology 2e – Themes and concepts: https://openstax.org/books/biology-2e/pages/1-2-themes-and-concepts-of-biology
- OpenStax Biology 2e – Chapter 14 introduction: https://openstax.org/books/biology-2e/pages/14-introduction
- FIFA – World Cup champions 1930–1978: https://www.fifa.com/en/tournaments/mens/worldcup/articles/world-cup-champions-1930-1978-uruguay-italy-germany-brazil-england-argentina
- FIFA – World Cup archive: https://www.archives.fifa.com/fifa_world_cup
- United Nations – About us: https://www.un.org/en/about-us
- United Nations – Charter: https://www.un.org/en/about-us/un-charter/
- United Nations – History: https://www.un.org/about-us/history-of-the-un
- BCcampus Open Education – Computer terminology: https://opentextbc.ca/computerstudies/chapter/basic-computer-terminologies-and-acronyms/
- Emory University – Introduction to computers: https://math.oxford.emory.edu/site/cs170/intro/
- MDN – How the web works: https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works
- Direct calculation or mathematical definition: Direct mathematical check
