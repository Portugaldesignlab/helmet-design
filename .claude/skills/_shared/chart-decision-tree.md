# Chart Decision Tree

Never randomly choose graphics. Identify what the insight *does*, then map it:

| The insight shows a… | Use |
|---|---|
| Trend over time | Line chart |
| Comparison between categories | Horizontal bar |
| Ranking | Ordered bar (sorted, top item first) |
| Distribution | Histogram |
| Relationship between two variables | Scatter plot |
| Network of connections | Network graph |
| Sequence of dated events | Timeline |
| Journey / experience | Process diagram |
| Hierarchy | Tree |
| Strategic positioning | 2×2 matrix |
| Risk exposure | Heat map |
| Portfolio (3 dimensions) | Bubble chart |
| Geographic pattern | Map |
| Workflow / system | Flow diagram |

## Rules

1. **One chart, one question.** Write the question the chart answers before drawing it. If you can't, don't draw it.
2. **The title is the answer**, not the topic. "EU adoption doubled since 2023", not "EU adoption rates".
3. Maximum two data colors (see `style-guide.md`); de-emphasize everything that isn't the message.
4. Sort bars by value unless the axis has natural order (time, ordinal scale).
5. Label data directly where possible; legends are a fallback.
6. Every chart carries a source line (muted, small): `Source: <name>, <year>`.
7. Prefer a big number over a chart when there is only one number. Prefer a table when the reader needs to look up exact values.
8. If a chart needs a paragraph to explain, the chart is wrong — go back to step 1.
