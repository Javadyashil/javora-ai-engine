const JavoraEngine = {
  version: "0.1.0",

  validatePrompt(text) {
    return typeof text === "string" && text.trim().length >= 5;
  },

  createProject(prompt) {
    if (!this.validatePrompt(prompt)) {
      throw new Error("Invalid prompt");
    }

    return {
      prompt: prompt.trim(),
      status: "queued",
      createdAt: new Date().toISOString()
    };
  }
};

window.JavoraEngine = JavoraEngine;
