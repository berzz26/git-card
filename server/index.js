import express from 'express';
import fetch from 'node-fetch';
import cors from 'cors';

const app = express();
app.use(cors());

app.get('/api/heatmap/:username', async (req, res) => {
    const { username } = req.params;
    try {
        const ghRes = await fetch(`https://github.com/users/${username}/contributions`);
        const svg = await ghRes.text();

        res.setHeader('Content-Type', 'image/svg+xml');
        res.send(svg); // Send the raw SVG string
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch heatmap',err });
    }
});


const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
