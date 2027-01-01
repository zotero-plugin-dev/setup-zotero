import type { Channel } from "./constants";

export const DEFAULT_CHANNEL: Channel = "release";

/**
 * Infers the download channel from a Zotero version string.
 *
 * Zotero publishes installers under a channel-specific path, so the channel
 * must match the version: stable versions live under `release`, beta versions
 * under `beta`, and dev (or other prerelease) versions under `dev`.
 */
export function inferChannel(version: string): Channel {
  const prerelease = version
    .split("+", 1)[0]
    .match(/-([^-]+)/)?.[1]
    ?.toLowerCase();
  if (!prerelease) return "release";

  const name = prerelease.split(".")[0];
  if (name === "beta") return "beta";
  return "dev";
}

/** Uses the explicit channel when given, otherwise infers it from a pinned version. */
export function resolveChannel(channelInput: string, version?: string): Channel {
  if (channelInput) return channelInput as Channel;
  if (version) return inferChannel(version);
  return DEFAULT_CHANNEL;
}
