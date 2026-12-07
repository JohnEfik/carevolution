/**
 * Every illustration on the site is listed here, one slot per spot on the page.
 * Illustrations only (no photographs), all on the theme of children and youth.
 *
 * Source: Magnific (Freepik) stock vector "Children in kindergarten having lessons,
 * breakfast, playing, doing sport, planting trees flat set" by macrovector.
 * Each scene was cut from that one set so the style stays consistent.
 * Free-licence Freepik content: keep the credit line in the footer.
 *
 * To change a slot: save the new file in src/assets/illustrations/, import it
 * here, and set it as that slot's `src`.
 */

import togetherWalk from "@/assets/illustrations/together-walk.webp";
import caregiverListening from "@/assets/illustrations/caregiver-listening.webp";
import breakfastTable from "@/assets/illustrations/breakfast-table.webp";
import buildingBlocks from "@/assets/illustrations/building-blocks.webp";
import washingHands from "@/assets/illustrations/washing-hands.webp";
import plantingTree from "@/assets/illustrations/planting-tree.webp";
import storyCircle from "@/assets/illustrations/story-circle.webp";
import exerciseTime from "@/assets/illustrations/exercise-time.webp";
import playground from "@/assets/illustrations/playground.webp";

export type IllustrationKey =
  | "hero"
  | "belong"
  | "residence"
  | "approach"
  | "values"
  | "people"
  | "community"
  | "stories"
  | "partners";

export interface IllustrationSlot {
  /** Imported image URL. Leave undefined to show a labelled placeholder. */
  src?: string;
  /** Alt text describing the illustration for screen readers. */
  alt: string;
  /** What the illustration shows (also shown in the placeholder). */
  brief: string;
}

export const illustrations: Record<IllustrationKey, IllustrationSlot> = {
  hero: {
    src: togetherWalk,
    alt: "Illustration of three young children holding hands as a caregiver leads them on a walk",
    brief: "Children holding hands, walking together with a caregiver",
  },
  belong: {
    src: caregiverListening,
    alt: "Illustration of a caregiver walking beside a young girl who is pointing at something",
    brief: "A caregiver paying attention to a child",
  },
  residence: {
    src: breakfastTable,
    alt: "Illustration of three children eating breakfast together at a table",
    brief: "Children sharing a meal at home",
  },
  approach: {
    src: washingHands,
    alt: "Illustration of two children washing their hands at a row of sinks",
    brief: "Children practising everyday living skills",
  },
  values: {
    src: plantingTree,
    alt: "Illustration of children and a caregiver planting and watering a young tree",
    brief: "Planting a tree together: growth and care",
  },
  stories: {
    src: storyCircle,
    alt: "Illustration of a caregiver sitting with a circle of children, holding up picture cards",
    brief: "Story and learning time in a circle",
  },
  people: {
    src: exerciseTime,
    alt: "Illustration of a care worker leading two children in stretching exercises",
    brief: "A care worker leading an activity with children",
  },
  community: {
    src: playground,
    alt: "Illustration of two children running and jumping on a playground",
    brief: "Children playing at a community playground",
  },
  partners: {
    src: buildingBlocks,
    alt: "Illustration of a caregiver building a block house with two children",
    brief: "Building something together: working in partnership",
  },
};
