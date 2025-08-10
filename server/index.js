import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import { JSDOM } from "jsdom";

const app = express();
app.use(cors());

app.get("/api/heatmap/:username", async (req, res) => {
    const { username } = req.params;
    try {
        const ghRes = await fetch(`https://github.com/users/${username}/contributions`);
        const svgText = await ghRes.text();
        console.log('Fetched SVG (first 500 chars):', svgText.slice(0, 500));

        const dom = new JSDOM(svgText);
        const calendarGraphDiv = dom.window.document.querySelector('.js-calendar-graph');
        if (calendarGraphDiv) {
            console.log('js-calendar-graph innerHTML (first 500 chars):', calendarGraphDiv.innerHTML.slice(0, 500));
        } else {
            console.log('js-calendar-graph not found');
        }
        let rects = [];
        const calendarGraph = calendarGraphDiv ? calendarGraphDiv.querySelector('svg') : null;
        if (calendarGraph) {
            rects = calendarGraph.querySelectorAll('rect[data-date]');
        }
        console.log('rect[data-date] count:', rects.length);

        const contributions = Array.from(rects).map(rect => ({
            date: rect.getAttribute("data-date"),
            count: parseInt(rect.getAttribute("data-count"), 10),
            level: parseInt(rect.getAttribute("data-level"), 10)
        }));
        console.log(contributions);

        res.json(contributions);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to fetch contributions" });
    }
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
