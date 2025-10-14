import type { Route } from "./+types/home";
import { json } from "@remix-run/node";

/* =========================================================
   META
========================================================= */
export function meta({}: Route.MetaArgs) {
  const title =
    "iLoveHabits | Build Consistency, Track Routines, and Stay Motivated Daily";
  const description =
    "iLoveHabits helps you create better habits, track your progress, and build mindful routines for productivity, focus, and well-being. Visual progress charts, streaks, and reminders keep you consistent.";
  const url = "https://ilovehabits.com/";

  return [
    { title },
    { name: "description", content: description },
    {
      name: "keywords",
      content: [
        "habit tracker",
        "daily habits app",
        "productivity planner",
        "routine builder",
        "streak tracker",
        "goal tracker",
        "self improvement",
        "focus timer",
        "mindfulness tracker",
        "motivational habit app",
      ].join(", "),
    },
    { name: "robots", content: "index,follow,max-image-preview:large" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: url },
    { property: "og:image", content: `${url}og-image.jpg` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { rel: "canonical", href: url },
    { name: "theme-color", content: "#2563EB" }, // blue focus tone
  ];
}

/* =========================================================
   LOADER
========================================================= */
export function loader() {
  return json({ nowISO: new Date().toISOString() });
}

/* =========================================================
   UTILS + UI
========================================================= */
const Card = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={`rounded-2xl border border-blue-200 bg-white p-5 shadow-sm ${className}`}
  >
    {children}
  </div>
);

/* =========================================================
   PAGE
========================================================= */
export default function Home({ loaderData: { nowISO } }: Route.ComponentProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "iLoveHabits",
        url: "https://ilovehabits.com/",
        description:
          "Build consistent routines, track goals, and stay motivated with iLoveHabits - a mindfulness-based habit tracker for focus, productivity, and calm growth.",
        potentialAction: {
          "@type": "SearchAction",
          target: "https://ilovehabits.com/?q={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Organization",
        name: "iLoveHabits",
        url: "https://ilovehabits.com/",
        logo: "https://ilovehabits.com/logo.png",
        sameAs: [
          "https://www.youtube.com/@iLoveHabits",
          "https://www.instagram.com/ilovehabits/",
          "https://www.pinterest.com/ilovehabits/",
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is iLoveHabits?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "iLoveHabits is a mindful habit tracker that helps you build consistent routines, monitor progress, and stay motivated with visual charts, streaks, and focus tools.",
            },
          },
          {
            "@type": "Question",
            name: "How does iLoveHabits work?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "You create habits, set reminders, and track progress using visual streaks and analytics. The system rewards consistency and mindfulness over perfection.",
            },
          },
          {
            "@type": "Question",
            name: "How does iLoveHabits help me stay consistent?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "It uses streaks, progress rings, and gentle reminders to keep you engaged. The system rewards consistency rather than perfection.",
            },
          },
          {
            "@type": "Question",
            name: "Can I track multiple habits?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Track unlimited daily, weekly, or monthly habits across categories like health, productivity, study, and mindfulness.",
            },
          },
          {
            "@type": "Question",
            name: "Does iLoveHabits support wellness tracking?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. You can log moods, focus quality, and sleep patterns to understand how lifestyle habits influence wellbeing.",
            },
          },
          {
            "@type": "Question",
            name: "Is there a focus timer or Pomodoro mode?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Focus Mode lets you time sessions, earn progress points, and connect focus with your real habit goals.",
            },
          },
          {
            "@type": "Question",
            name: "Can I visualize my progress?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. iLoveHabits includes streak counters, weekly overviews, and trend graphs to keep progress visible and motivating.",
            },
          },
          {
            "@type": "Question",
            name: "Does iLoveHabits work offline?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Your habit data is stored locally and syncs automatically when you reconnect online.",
            },
          },
          {
            "@type": "Question",
            name: "Can I set reminders or notifications?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Custom reminders can be scheduled per habit or grouped by time block (morning, afternoon, evening).",
            },
          },
          {
            "@type": "Question",
            name: "Is iLoveHabits free?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The core features are free. A premium version adds custom themes, data export, and cross-device sync.",
            },
          },
          {
            "@type": "Question",
            name: "Can I track mood and mental health?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. You can log daily mood and see how habits like exercise, rest, or journaling influence emotional balance.",
            },
          },
          {
            "@type": "Question",
            name: "Can it help improve sleep?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Sleep habits can be logged and analyzed to improve bedtime routines and overall rest quality.",
            },
          },
          {
            "@type": "Question",
            name: "When will the mobile app launch?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The PWA version launches in 2029, followed by iOS and Android apps for seamless sync and reminders.",
            },
          },
          {
            "@type": "Question",
            name: "How does iLoveHabits protect privacy?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "All personal data is encrypted locally, stored securely, and never sold or shared. The app uses no third-party trackers.",
            },
          },
        ],
      },
    ],
  } as const;

  return (
    <main className="bg-blue-50/40 text-blue-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* TOP BAR */}
      <div className="w-full border-b border-blue-100 bg-blue-50/70">
        <div className="mx-auto max-w-7xl px-4 py-2 text-sm text-blue-700">
          Build better habits • Last updated{" "}
          {new Date(nowISO).toLocaleDateString()}
        </div>
      </div>

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div className="space-y-5">
            <h1 className="text-4xl font-extrabold tracking-tight text-blue-900">
              Build Consistency, One Habit at a Time
            </h1>
            <p className="text-lg text-blue-800 leading-relaxed">
              <strong>iLoveHabits</strong> helps you form lasting routines,
              track daily goals, and stay motivated through calm progress
              visuals. Turn your intentions into effortless habits.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#features"
                className="rounded-lg border border-blue-300 bg-white px-4 py-2 text-blue-800 shadow-sm hover:bg-blue-100"
              >
                View Features
              </a>
              <a
                href="#tracking"
                className="rounded-lg border border-blue-300 bg-white px-4 py-2 text-blue-800 shadow-sm hover:bg-blue-100"
              >
                Explore Tracking
              </a>
              <a
                href="#focus"
                className="rounded-lg border border-blue-300 bg-white px-4 py-2 text-blue-800 shadow-sm hover:bg-blue-100"
              >
                Learn Focus Mode
              </a>
            </div>
          </div>
          <Card>
            <h2 className="text-base font-semibold text-blue-900">
              App Highlights
            </h2>
            <ul className="mt-3 grid gap-2 text-sm text-blue-800 sm:grid-cols-2">
              <li>📅 Daily, weekly, and monthly tracking</li>
              <li>🔥 Streaks and motivation rings</li>
              <li>🧘 Focus Mode with timers</li>
              <li>🌤️ Mood and wellness logging</li>
            </ul>
          </Card>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="mx-auto max-w-7xl px-4 py-8">
        <h2 className="text-2xl font-bold text-blue-900">Core Features</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Card>
            <h3 className="text-lg font-semibold text-blue-900">
              Habit Tracking
            </h3>
            <p className="text-sm text-blue-800">
              Track progress for each habit with daily check-ins, streaks, and
              visual completion rings.
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-blue-900">Focus Mode</h3>
            <p className="text-sm text-blue-800">
              Use built-in Pomodoro timers to connect real focus sessions with
              your productivity goals.
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-blue-900">
              Analytics Dashboard
            </h3>
            <p className="text-sm text-blue-800">
              Visualize growth trends with graphs, success rates, and
              correlation insights between habits.
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-blue-900">Reminders</h3>
            <p className="text-sm text-blue-800">
              Smart reminders appear at your chosen times or when patterns show
              you’re slipping.
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-blue-900">
              Mindful Insights
            </h3>
            <p className="text-sm text-blue-800">
              Reflect daily with optional journaling prompts to understand your
              motivations and mindset.
            </p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold text-blue-900">
              Cross-Platform Sync
            </h3>
            <p className="text-sm text-blue-800">
              Seamlessly switch between desktop, mobile, and tablet with secure
              cloud storage.
            </p>
          </Card>
        </div>
      </section>

      {/* BENEFITS */}
      <section
        id="benefits"
        className="mx-auto max-w-7xl px-4 py-10 space-y-6 leading-relaxed text-blue-800"
      >
        <h2 className="text-2xl font-bold text-blue-900">
          Why Choose iLoveHabits
        </h2>
        <p>
          iLoveHabits focuses on gentle accountability and positive feedback.
          Instead of punishment for missed days, it celebrates effort and
          momentum. Small steps compound into lifelong progress.
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>🌱 Encourages small daily wins over perfection</li>
          <li>📊 See your progress through motivating visuals</li>
          <li>🎯 Build routines for productivity, health, or creativity</li>
          <li>🧘 Combine focus timers with real habits</li>
        </ul>
      </section>

      {/* FOCUS */}
      <section
        id="focus"
        className="mx-auto max-w-7xl px-4 py-10 space-y-6 leading-relaxed text-blue-800"
      >
        <h2 className="text-2xl font-bold text-blue-900">
          Focus Mode & Mindful Productivity
        </h2>
        <p>
          The integrated Focus Mode links your real work sessions to habit
          streaks. Start a timer, stay on task, and watch your progress grow
          visually. Focus sessions can be logged automatically or manually.
        </p>
        <p>
          Each completed session strengthens your streak, giving tangible proof
          of progress that keeps motivation high.
        </p>
      </section>

      {/* SEO CONTENT: Deep Habits Overview */}
      <section
        id="habit-guide"
        className="mx-auto max-w-7xl px-4 py-10 space-y-8 leading-relaxed text-blue-800"
      >
        <h2 className="text-2xl font-bold text-blue-900">
          The Complete Guide to Building Better Habits
        </h2>
        <p>
          Every lasting change begins with a single habit. Whether it’s waking
          up early, exercising regularly, reading daily, or improving your
          sleep, habits form the foundation of a productive and balanced life.
          <strong> iLoveHabits</strong> was created to help you understand,
          track, and reinforce those daily actions that quietly shape your
          future. Instead of chasing motivation, the platform focuses on
          structure, awareness, and small steps that compound over time.
        </p>

        <h3 className="text-xl font-semibold text-blue-900">
          Why Habits Matter
        </h3>
        <p>
          Habits are automatic behaviors that reduce mental effort. Once a
          positive habit forms, you no longer rely on willpower to do the right
          thing, it becomes second nature. Neuroscience research shows that
          repeated actions strengthen neural pathways in the brain, allowing
          tasks to be performed with less resistance. By designing your routines
          intentionally, you can reprogram your day for success, well-being, and
          calm focus.
        </p>
        <p>
          That’s why <strong>habit tracking tools</strong> like iLoveHabits are
          so effective. When you see your progress visually, it reinforces
          consistency. Each checkmark, streak, or progress ring acts as positive
          feedback, teaching your brain that effort leads to satisfaction and
          growth.
        </p>

        <h3 className="text-xl font-semibold text-blue-900">
          How iLoveHabits Helps You Form Lasting Routines
        </h3>
        <p>
          The platform combines psychology and design. You can start by creating
          custom categories, like <strong>health habits</strong>,
          <strong>focus habits</strong>, <strong>mood habits</strong>,
          <strong>sleep habits</strong>, and <strong>study habits</strong>. Each
          category comes with tailored visuals, icons, and progress views that
          make daily tracking rewarding instead of stressful. Built-in
          <strong> reminders and smart streak logic</strong> encourage gentle
          consistency, while optional analytics show long-term trends in your
          performance.
        </p>
        <p>
          For example, a user building better sleep routines might track “Go to
          bed before 11 PM,” “No screens 30 minutes before sleep,” and “Journal
          before bed.” Over weeks, the app reveals patterns and correlations,
          helping you understand what strengthens your energy and focus the next
          day. Similarly, a user working on fitness might track hydration,
          stretching, and daily steps, all visualized in one cohesive dashboard.
        </p>

        <h3 className="text-xl font-semibold text-blue-900">
          Types of Habits You Can Track
        </h3>
        <p>iLoveHabits supports all types of personal growth goals:</p>
        <ul className="list-disc list-inside space-y-1">
          <li>
            🧘 <strong>Mindfulness Habits</strong> – Meditation, gratitude
            journaling, mindful breathing, or short breaks to reset focus.
          </li>
          <li>
            🏃 <strong>Exercise & Fitness Habits</strong> – Daily steps,
            workouts, yoga, or strength routines to maintain physical energy.
          </li>
          <li>
            😴 <strong>Sleep Habits</strong> – Consistent bedtime, wake-up
            schedules, and sleep hygiene tracking.
          </li>
          <li>
            📚 <strong>Study & Productivity Habits</strong> – Reading, Pomodoro
            focus sessions, note-taking, or time spent learning new skills.
          </li>
          <li>
            💬 <strong>Mood & Mental Health Habits</strong> – Daily mood
            check-ins, affirmations, or social connection goals.
          </li>
          <li>
            🧠 <strong>Focus & Discipline Habits</strong> – Task batching,
            minimizing distractions, and creating defined work blocks.
          </li>
          <li>
            💧 <strong>Wellness & Nutrition Habits</strong> – Drinking enough
            water, eating balanced meals, or limiting caffeine intake.
          </li>
        </ul>

        <h3 className="text-xl font-semibold text-blue-900">
          Habit Science: The Cue–Routine–Reward Loop
        </h3>
        <p>
          Every habit follows a three-part pattern: cue, routine, and reward.
          The cue triggers the behavior, the routine is the action itself, and
          the reward reinforces the loop. iLoveHabits allows you to visualize
          this cycle for each habit, so you can adjust the cues that make good
          routines easier to start. Over time, your brain begins to crave the
          reward of completion, turning self-improvement into a natural rhythm.
        </p>
        <p>
          You can also log your emotional responses, letting you track how
          certain behaviors influence mood and motivation. These data insights
          form the basis of better decision-making and improved mental clarity.
        </p>

        <h3 className="text-xl font-semibold text-blue-900">
          Connecting Habits with Focus and Mindfulness
        </h3>
        <p>
          What makes iLoveHabits unique is its built-in{" "}
          <strong>Focus Mode</strong>. You can start a Pomodoro session or timed
          block of deep work, and the system automatically ties your focus time
          to your active habits. For instance, spending 25 minutes on “Write
          daily journal” will update your streak while simultaneously
          reinforcing calm, mindful practice. The app encourages effort over
          intensity, promoting steady engagement rather than burnout.
        </p>

        <h3 className="text-xl font-semibold text-blue-900">
          Habit Tracking as a Mirror of Growth
        </h3>
        <p>
          Tracking your routines is not about perfection; it’s about awareness.
          iLoveHabits acts like a gentle mirror, showing how your daily actions
          shape your results. Instead of guilt for missed days, the app
          highlights return consistency, celebrating the moment you get back on
          track. The long-term effect is powerful: small improvements repeated
          daily create exponential transformation.
        </p>

        <h3 className="text-xl font-semibold text-blue-900">
          How iLoveHabits Supports Long-Term Well-Being
        </h3>
        <p>
          Building strong habits goes beyond productivity. It’s about emotional
          balance, mental clarity, and physical vitality. Regular exercise,
          mindful rest, proper nutrition, and sleep all interact to define how
          you feel and perform. iLoveHabits centralizes those interactions,
          helping you visualize how small adjustments ripple through your entire
          lifestyle.
        </p>
        <p>
          Over months, you’ll notice recurring correlations, how better sleep
          improves focus, how regular journaling reduces stress, or how daily
          stretching boosts mood stability. These insights create motivation
          that feels natural, not forced.
        </p>

        <h3 className="text-xl font-semibold text-blue-900">
          The Future of Habit Tracking
        </h3>
        <p>
          iLoveHabits is more than a tracker, it’s a growing ecosystem for
          mindful living. Future updates will include cross-device syncing,
          mood-based insights, and optional integrations with productivity
          tools, calendars, and smart wearables. You’ll be able to see how your
          digital behavior aligns with your real-life patterns, giving a full
          picture of progress and balance.
        </p>

        <p>
          Ultimately, the goal is to make habit-building feel rewarding, calm,
          and deeply personal. Whether you’re improving health, learning new
          skills, or managing mood and sleep, iLoveHabits adapts to your rhythm.
          Each small checkmark becomes a step toward a better version of
          yourself.
        </p>

        <h3 className="text-xl font-semibold text-blue-900">
          Start Building Habits That Last
        </h3>
        <p>
          It’s easy to begin. Choose one or two simple actions that align with
          your goals, such as meditating for five minutes or drinking an extra
          glass of water. Add them to your dashboard and mark your first win.
          That tiny sense of progress is the seed of transformation. With
          iLoveHabits, every day becomes an opportunity to grow, one mindful
          checkmark at a time.
        </p>
      </section>

      {/* SEO CONTENT: Habit Science */}
      <section
        id="habit-science"
        className="mx-auto max-w-7xl px-4 py-10 space-y-6 leading-relaxed text-blue-800"
      >
        <h2 className="text-2xl font-bold text-blue-900">
          The Science Behind Habit Formation
        </h2>
        <p>
          Every habit is a biological feedback loop built in your brain. When a
          cue triggers an action and that action leads to a reward, your brain
          releases dopamine ,  reinforcing the cycle and making it easier to
          repeat the behavior next time. Over weeks or months, this loop turns
          intentional effort into automatic behavior.
        </p>
        <p>
          iLoveHabits helps you design and strengthen this loop through visual
          tracking and gentle accountability. By combining behavioral psychology
          with calming design, the platform encourages small, repeatable wins
          that accumulate into long-term success. The focus is not intensity but
          consistency: progress one day at a time.
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>🔁 Recognize cues that trigger old habits</li>
          <li>🧩 Replace unhelpful routines with better alternatives</li>
          <li>🏆 Reinforce new behaviors with positive rewards</li>
          <li>📈 Visualize progress to strengthen neural pathways</li>
        </ul>
        <p>
          Modern neuroscience calls this process{" "}
          <strong>neuroplasticity</strong>,  the brain’s ability to rewire
          itself. By tracking daily actions in iLoveHabits, you’re literally
          shaping new neural connections that support better focus,
          self-discipline, and motivation.
        </p>
      </section>

      {/* SEO CONTENT: Lifestyle Integration */}
      <section
        id="habit-lifestyle"
        className="mx-auto max-w-7xl px-4 py-10 space-y-6 leading-relaxed text-blue-800"
      >
        <h2 className="text-2xl font-bold text-blue-900">
          Integrating Habits Into Everyday Life
        </h2>
        <p>
          Good habits thrive when they fit naturally into your lifestyle. With
          iLoveHabits, you can organize actions around your existing schedule
          rather than forcing unrealistic routines. Morning rituals, lunch-time
          focus sessions, and evening wind-downs can all be automated into a
          consistent rhythm that reflects your real life.
        </p>
        <p>
          For instance, pairing a <strong>hydration reminder</strong> with your
          coffee break or linking <strong>five-minute stretching</strong> to a
          calendar alert makes habit building seamless. This principle is known
          as <strong>habit stacking</strong>: attaching a new behavior to an
          existing anchor so the brain naturally associates the two.
        </p>
        <p>
          iLoveHabits turns this concept into a visual tool. You can create
          grouped routines like “Morning Focus,” “Midday Reset,” or “Evening
          Recharge,” each containing micro-habits that strengthen one another.
          Over time, your routine becomes a chain of positive actions rather
          than isolated goals.
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>
            🌞 Morning energy habits ,  hydration, light movement, intention
            setting
          </li>
          <li>
            💼 Workday focus habits ,  Pomodoro sessions, posture checks,
            breathing breaks
          </li>
          <li>
            🌙 Nighttime calm habits ,  journaling, stretching, screen-off time
          </li>
        </ul>
        <p>
          Lifestyle integration is what separates fleeting motivation from
          sustainable discipline. By designing habits around real contexts,
          iLoveHabits helps you stay consistent without feeling pressured.
        </p>
      </section>

      {/* SEO CONTENT: Motivation and Community */}
      <section
        id="habit-community"
        className="mx-auto max-w-7xl px-4 py-10 space-y-6 leading-relaxed text-blue-800"
      >
        <h2 className="text-2xl font-bold text-blue-900">
          Motivation Through Community and Reflection
        </h2>
        <p>
          Building habits is easier when you’re not alone. The upcoming
          iLoveHabits community features gentle accountability loops where users
          share progress, encouragement, and reflections. Instead of competing,
          the focus is on <strong>collective motivation</strong> ,  celebrating
          growth together.
        </p>
        <p>
          You can join themed groups like{" "}
          <strong>30-Day Focus Challenge</strong>
          or <strong>Sleep Reset Month</strong>, where participants log
          consistent check-ins and share strategies. Each milestone unlocks
          visual rewards that remind you that even small effort matters.
        </p>
        <p>
          Reflection tools help users evaluate habits weekly. A short journaling
          prompt asks: “What went well? What can I adjust?” These micro-reviews
          prevent burnout and build awareness. Over time, reflection transforms
          from a task into a natural practice of self-understanding.
        </p>
        <p>
          The goal of iLoveHabits is not perfection, but connection ,  to
          yourself, to your rhythm, and to others walking the same path of
          steady growth.
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>🤝 Join supportive challenges and themed habit groups</li>
          <li>🪞 Reflect weekly with guided journaling prompts</li>
          <li>🎯 Celebrate small milestones and streak achievements</li>
          <li>💬 Connect with others pursuing similar goals</li>
        </ul>
        <p>
          Motivation grows in community. Together, every small win becomes part
          of a shared culture of calm productivity ,  the heart of the
          iLoveHabits philosophy.
        </p>
      </section>

      {/* FAQ: Comprehensive Habit Questions */}
      <section
        id="faq"
        className="mx-auto max-w-7xl px-4 py-10 leading-relaxed text-blue-800"
      >
        <h2 className="text-2xl font-bold text-blue-900">
          Frequently Asked Questions about iLoveHabits
        </h2>
        <p className="mt-3 text-blue-700">
          Everything you need to know about forming good habits, tracking
          routines, and staying mindful with the iLoveHabits system.
        </p>

        <dl className="mt-10 space-y-8">
          <div>
            <dt className="font-semibold text-blue-900">
              What is iLoveHabits?
            </dt>
            <dd className="mt-1">
              iLoveHabits is a mindfulness-based habit tracker that helps you
              build consistent routines for health, focus, and happiness. You
              can log daily goals, visualize streaks, and see how your lifestyle
              habits affect mood, sleep, and productivity.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-blue-900">
              How does iLoveHabits work?
            </dt>
            <dd className="mt-1">
              You create habits you want to develop, assign custom schedules,
              and mark them as complete when finished. Over time, you’ll see
              visual progress rings, streak counters, and charts that track your
              improvement. Optional reminders and focus timers keep you
              accountable in a calm, supportive way.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-blue-900">
              What types of habits can I track?
            </dt>
            <dd className="mt-1">
              iLoveHabits supports all categories: physical fitness, healthy
              eating, mindfulness, mood journaling, learning, sleep hygiene,
              hydration, and focus habits for studying or work. You can also
              build custom categories like “creative projects” or “family
              routines.”
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-blue-900">
              Is iLoveHabits suitable for beginners?
            </dt>
            <dd className="mt-1">
              Absolutely. It’s designed with simplicity in mind. You can start
              with one or two small actions per day, such as “drink a glass of
              water” or “stretch for five minutes.” As consistency grows, you
              can expand your list and group habits into morning or evening
              routines.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-blue-900">
              What makes iLoveHabits different from other habit trackers?
            </dt>
            <dd className="mt-1">
              iLoveHabits integrates focus timers, mood reflection, and gentle
              design aesthetics to create a more mindful experience. It’s not
              just about hitting numbers , it’s about understanding your
              patterns and feeling rewarded for progress without stress or
              competition.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-blue-900">
              Can iLoveHabits help with mental health or mood tracking?
            </dt>
            <dd className="mt-1">
              Yes. You can record daily moods, journal reflections, and note
              triggers or energy levels. The system visualizes how certain
              habits , like exercise, sleep, or meditation , influence your
              mood, creating data-driven insights for emotional well-being.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-blue-900">
              Does it include reminders or notifications?
            </dt>
            <dd className="mt-1">
              You can set gentle reminders for each habit or schedule grouped
              notifications for morning, afternoon, or evening. The app avoids
              overwhelming alerts, using calm nudges instead.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-blue-900">What is Focus Mode?</dt>
            <dd className="mt-1">
              Focus Mode is an integrated Pomodoro-style timer that rewards you
              for staying on task. Each focused session contributes to your
              active habits, making real-world productivity part of your growth
              cycle.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-blue-900">
              Can I use iLoveHabits to improve sleep?
            </dt>
            <dd className="mt-1">
              Yes. You can create bedtime routines, set screen-free reminders,
              or pair the app with sleep habits from our connected projects like
              SleepingZoo. Tracking consistent sleep patterns leads to better
              rest and recovery.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-blue-900">
              How does streak tracking motivate users?
            </dt>
            <dd className="mt-1">
              Seeing a visual streak builds momentum. Each day you check off a
              habit strengthens your progress bar, creating a positive feedback
              loop. If you miss a day, iLoveHabits encourages gentle recovery
              instead of punishment , the focus is on long-term sustainability.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-blue-900">
              Does iLoveHabits work offline?
            </dt>
            <dd className="mt-1">
              Yes. You can track habits without an internet connection. Data
              automatically syncs once you’re back online, so progress is never
              lost.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-blue-900">
              Can I export or back up my data?
            </dt>
            <dd className="mt-1">
              The upcoming premium version will include secure cloud sync,
              export to CSV, and optional integrations with Google Calendar or
              Apple Health for full habit visibility.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-blue-900">
              Is iLoveHabits free to use?
            </dt>
            <dd className="mt-1">
              The core version will always remain free. Optional premium
              upgrades add custom themes, extended analytics, and multi-device
              syncing while maintaining an ad-free experience.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-blue-900">
              How do I reset or change my habits?
            </dt>
            <dd className="mt-1">
              You can edit, archive, or restart habits anytime. The history
              remains saved for reference, allowing you to see growth patterns
              over months or years.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-blue-900">
              When will the iLoveHabits mobile app be available?
            </dt>
            <dd className="mt-1">
              The web app launches first, with progressive web app (PWA)
              functionality for mobile users. Dedicated Android and iOS apps are
              planned for 2029 with sync and offline tracking.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-blue-900">
              How does iLoveHabits handle user privacy?
            </dt>
            <dd className="mt-1">
              Privacy and data security are core values. All analytics are
              anonymous, and personal data is encrypted locally before syncing.
              There are no third-party trackers or intrusive advertising
              scripts.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-blue-900">
              Can iLoveHabits integrate with other apps?
            </dt>
            <dd className="mt-1">
              Future versions will support integration with calendars, to-do
              apps, and wearables to unify productivity and wellness tracking in
              one ecosystem.
            </dd>
          </div>

          <div>
            <dt className="font-semibold text-blue-900">
              Who created iLoveHabits?
            </dt>
            <dd className="mt-1">
              iLoveHabits is an independent creative project focused on
              combining habit science, mindfulness, and calm technology to
              promote healthier, more sustainable living.
            </dd>
          </div>
        </dl>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-blue-200 bg-blue-50/50 py-8 text-blue-800">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 md:grid-cols-3">
          <div>
            <h3 className="text-sm font-semibold text-blue-900">About</h3>
            <p className="mt-2 text-sm">
              iLoveHabits helps you build mindful routines and sustain progress
              through focus, visualization, and calm motivation.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-blue-900">Community</h3>
            <ul className="mt-2 space-y-1 text-sm">
              <li>
                <a href="#" className="hover:underline">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  YouTube
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-blue-900">
              Stay Inspired
            </h3>
            <p className="mt-2 text-sm">
              Follow updates and get early access to the iLoveHabits mobile app.
            </p>
          </div>
        </div>
        <p className="mt-6 text-center text-xs text-blue-600">
          © {new Date().getFullYear()} iLoveHabits • Build consistency calmly
        </p>
      </footer>
    </main>
  );
}
