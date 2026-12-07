import { useEffect, useState } from "react"

type ContributionDay = { date: string; count: number; level: number }

export default function ContributionCalendar() {
  const [days, setDays] = useState<ContributionDay[] | null>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const controller = new AbortController()
    const load = async () => {
      try {
        const response = await fetch(
          "https://github-contributions-api.jogruber.de/v4/AnujDubeyy?y=last",
          { signal: controller.signal },
        )
        if (!response.ok) throw new Error("Contribution request failed")
        const data = await response.json()
        if (!Array.isArray(data.contributions)) throw new Error("Invalid data")
        const valid = data.contributions
          .filter(
            (d: ContributionDay) =>
              /^\d{4}-\d{2}-\d{2}$/.test(d.date) &&
              Number.isInteger(d.count) &&
              d.count >= 0 &&
              Number.isInteger(d.level) &&
              d.level >= 0 &&
              d.level <= 4,
          )
          .sort((a: ContributionDay, b: ContributionDay) =>
            a.date.localeCompare(b.date),
          )
        if (!valid.length) throw new Error("Empty data")
        setDays(valid)
      } catch {
        if (!controller.signal.aborted) setFailed(true)
      }
    }
    void load()
    return () => controller.abort()
  }, [])
  const first = days?.[0] ? new Date(days[0].date + "T00:00:00Z") : null
  const start = first ? first.getTime() - first.getUTCDay() * 86400000 : 0
  const dated =
    days?.map((d) => {
      const date = new Date(d.date + "T00:00:00Z")
      const index = Math.round((date.getTime() - start) / 86400000)
      return {
        ...d,
        week: Math.floor(index / 7),
        weekday: index % 7,
        month: date.getUTCMonth(),
        dateObj: date,
      }
    }) ?? []
  const columns = dated.length ? dated[dated.length - 1].week + 1 : 53
  const labels = dated
    .filter((d, index) => index === 0 || d.month !== dated[index - 1].month)
    .filter((d, i, arr) => i === 0 || d.week > arr[i - 1].week + 1)
  return (
    <>
      {days ? (
        <div className="github-calendar-scroll">
          <svg
            className="github-calendar"
            viewBox={`0 0 ${columns * 13 + 35} 117`}
            role="img"
            aria-label="GitHub contribution calendar for the last year"
          >
            {labels.map((d) => (
              <text key={d.date} x={35 + d.week * 13} y="11">
                {d.dateObj.toLocaleString("en", {
                  month: "short",
                  timeZone: "UTC",
                })}
              </text>
            ))}
            {[
              ["Mon", 1],
              ["Wed", 3],
              ["Fri", 5],
            ].map(([label, row]) => (
              <text key={label} x="0" y={26 + Number(row) * 13}>
                {label}
              </text>
            ))}
            {dated.map((d) => (
              <rect
                key={d.date}
                className={`contribution-level-${d.level}`}
                x={35 + d.week * 13}
                y={18 + d.weekday * 13}
                width="10"
                height="10"
                rx="1"
              >
                <title>
                  {d.date}: {d.count} contributions
                </title>
              </rect>
            ))}
          </svg>
        </div>
      ) : (
        <p className="github-loading">
          {failed
            ? "Activity unavailable — view my GitHub profile."
            : "Loading contribution activity…"}
        </p>
      )}
      <div className="github-summary">
        <span>
          {days
            ? `> ${days.reduce((sum, d) => sum + d.count, 0).toLocaleString("en-IN")} CONTRIBUTIONS IN THE LAST YEAR.`
            : "PUBLIC GITHUB ACTIVITY"}
        </span>
        <span className="github-legend">
          LESS{" "}
          {Array.from({ length: 5 }, (_, i) => (
            <i key={i} className={`contribution-level-${i}`} />
          ))}{" "}
          MORE
        </span>
      </div>
    </>
  )
}
