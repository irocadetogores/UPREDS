import { cn } from "@/lib/utils";

interface CalendarPost {
  id: string;
  content: string;
  scheduledAt: Date | null;
}

const WEEKDAYS = ["L", "M", "X", "J", "V", "S", "D"];

export function MonthCalendar({ posts }: { posts: CalendarPost[] }) {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();

  const firstOfMonth = new Date(year, month, 1);
  const startOffset = (firstOfMonth.getDay() + 6) % 7; // lunes = 0
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const postsByDay = new Map<number, CalendarPost[]>();
  for (const post of posts) {
    if (!post.scheduledAt) continue;
    const d = new Date(post.scheduledAt);
    if (d.getFullYear() === year && d.getMonth() === month) {
      const list = postsByDay.get(d.getDate()) ?? [];
      list.push(post);
      postsByDay.set(d.getDate(), list);
    }
  }

  const cells: (number | null)[] = [
    ...Array.from({ length: startOffset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  const monthLabel = new Intl.DateTimeFormat("es-ES", { month: "long", year: "numeric" }).format(now);

  return (
    <div>
      <p className="mb-3 text-sm font-semibold capitalize text-slate-700 dark:text-slate-300">{monthLabel}</p>
      <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-slate-400">
        {WEEKDAYS.map((d) => (
          <div key={d} className="py-1">
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((day, idx) => {
          const dayPosts = day ? postsByDay.get(day) ?? [] : [];
          const isToday = day === now.getDate();
          return (
            <div
              key={idx}
              className={cn(
                "flex h-16 flex-col rounded-lg border border-transparent p-1.5 text-xs",
                day !== null && "border-slate-100 dark:border-slate-800",
                isToday && "border-brand-300 bg-brand-50 dark:bg-brand-900/20"
              )}
            >
              {day && <span className="font-medium text-slate-500 dark:text-slate-400">{day}</span>}
              {dayPosts.length > 0 && (
                <span className="mt-auto self-start rounded-full bg-brand-500 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                  {dayPosts.length}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
