/** Component props plus the string args Storybook uses for slots and CSS parts. */
export type StoryArgs<T> = Partial<T> & Record<string, unknown>;
