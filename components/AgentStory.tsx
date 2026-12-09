"use client";

import ChatLog from "./ChatLog";
import ScrollStory, { type StoryStep } from "./ScrollStory";

export default function AgentStory({ steps }: { steps: StoryStep[] }) {
  return <ScrollStory steps={steps} mobilePanel="end" panel={(active) => <ChatLog upTo={active} />} />;
}
