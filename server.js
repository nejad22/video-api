const express = require("express");
const { exec } = require("child_process");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/download", (req, res) => {
  const url = req.body.url;

  if (!url) return res.json({ status: false });

  const cmd = `yt-dlp -f best -g "${url}"`;

  exec(cmd, (err, stdout) => {
    if (err || !stdout) {
      return res.json({ status: false });
    }

    res.json({
      status: true,
      video_url: stdout.trim()
    });
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running"));
