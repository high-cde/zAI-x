const fs = require("fs");
const { execFileSync } = require("child_process");

function getZaiXStatus() {
  let grok2Online = false;
  let grok2MemMb = null;
  try {
    const raw = execFileSync("pm2", ["jlist"], { timeout: 1500, encoding: "utf8" });
    const procs = JSON.parse(raw);
    const p = procs.find(x => x.name === "zdos-grok2");
    if (p) {
      grok2Online = p.pm2_env?.status === "online";
      grok2MemMb = p.monit?.memory ? Number((p.monit.memory / 1048576).toFixed(1)) : null;
    }
  } catch {}

  return {
    module: "zAI-x",
    repoPath: "/opt/zAI-x",
    serverPyExists: fs.existsSync("/opt/zAI-x/server.py"),
    hordeDirExists: fs.existsSync("/opt/zAI-x/horde"),
    hfBucketUrl: "https://huggingface.co/buckets/AsapKali/velvet-grok2",
    hfBucketId: "AsapKali/velvet-grok2",
    grok2Pm2: { online: grok2Online, memoryMb: grok2MemMb }
  };
}

module.exports = { getZaiXStatus };
