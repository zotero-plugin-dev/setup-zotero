import { describe, expect, it } from "vite-plus/test";
import { DEFAULT_CHANNEL, inferChannel, resolveChannel } from "../src/channel";

describe("inferChannel", () => {
  it("returns release for stable versions", () => {
    expect(inferChannel("11.0.1")).toBe("release");
    expect(inferChannel("7.0.0")).toBe("release");
  });

  it("returns beta for beta versions", () => {
    expect(inferChannel("11.0.1-beta.2+68178eda5")).toBe("beta");
    expect(inferChannel("8.0-beta.4+03d94060b")).toBe("beta");
  });

  it("returns dev for dev versions", () => {
    expect(inferChannel("11.0-dev.5+dac1ad489")).toBe("dev");
  });

  it("returns dev for other prerelease versions", () => {
    expect(inferChannel("8.0-nightly.1")).toBe("dev");
  });
});

describe("resolveChannel", () => {
  it("prefers an explicit channel", () => {
    expect(resolveChannel("release", "11.0.1-beta.2+68178eda5")).toBe("release");
    expect(resolveChannel("beta", "11.0.1")).toBe("beta");
  });

  it("infers the channel from a pinned version", () => {
    expect(resolveChannel("", "11.0.1-beta.2+68178eda5")).toBe("beta");
    expect(resolveChannel("", "11.0.1")).toBe("release");
    expect(resolveChannel("", "11.0-dev.5+dac1ad489")).toBe("dev");
  });

  it("uses the default channel when neither input is given", () => {
    expect(DEFAULT_CHANNEL).toBe("release");
    expect(resolveChannel("")).toBe("release");
  });
});
