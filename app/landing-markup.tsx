export default function LandingMarkup() {
  return (
    <>
      <div className="cursor-glow" aria-hidden="true"></div>
      <section className="relative min-h-screen flex flex-col justify-between p-6 md:p-12 overflow-hidden text-zinc-50">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            alt="A serene, light-filled interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-zinc-950/40 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/60 via-transparent to-zinc-950/80"></div>
        </div>
        <header className="relative z-10 flex items-start justify-between gap-4 w-full">
          <a
            href="#top"
            className="text-xl md:text-2xl font-medium tracking-tight uppercase"
          >
            {"The Stillwell"}
            <span className="text-zinc-300">{"."}</span>
          </a>
          <div className="hidden lg:flex gap-12 text-sm text-zinc-200">
            <div className="flex flex-col gap-1">
              <span>{"A place to pause"}</span>
              <span className="text-zinc-400">{"Somewhere extraordinary"}</span>
            </div>
            <nav className="flex gap-6" aria-label="Main navigation">
              <a className="hover:text-white" href="#stays">
                {"Stays"}
              </a>
              <a className="hover:text-white" href="#experience">
                {"Experience"}
              </a>
              <a className="hover:text-white" href="#faq">
                {"FAQ"}
              </a>
            </nav>
          </div>
          <div className="flex items-center gap-3 md:gap-5">
            <a
              href="/portal"
              className="rounded-full border border-white/50 px-4 py-3 text-sm hover:bg-white hover:text-zinc-950 transition-colors"
            >
              Sign in
            </a>
            <button
              id="theme-toggle"
              className="border border-white/50 rounded-full p-3 hover:bg-white hover:text-zinc-950 transition-colors"
              aria-label="Switch color theme"
              aria-pressed="false"
            >
              <i data-lucide="moon" className="w-5 h-5"></i>
            </button>
            <button
              data-open-modal
              className="bg-white text-zinc-950 rounded-full px-5 py-3 text-sm font-medium hover:scale-105 transition-transform"
            >
              {"Inquire "}
              <span className="hidden sm:inline">{"about a stay"}</span>
            </button>
          </div>
        </header>
        <div
          id="top"
          className="relative z-10 flex flex-col justify-end pb-8 md:pb-12 w-full max-w-7xl mx-auto pt-40"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-9 flex flex-col gap-7">
              <div className="flex items-center gap-4 text-sm text-zinc-300">
                <i data-lucide="sparkles" className="w-5 h-5"></i>
                <span>
                  {"Room to breathe."}
                  <br />
                  {"Space to belong."}
                </span>
              </div>
              <h1 className="text-6xl md:text-8xl lg:text-[7rem] font-medium tracking-tight leading-[0.9]">
                {"A quieter kind"}
                <br />
                {"of "}
                <span className="text-zinc-300 italic">{"stay."}</span>
              </h1>
            </div>
            <div className="lg:col-span-3 flex flex-col gap-4 lg:pb-3 text-sm text-zinc-300">
              <p className="border-l border-zinc-400/50 pl-4 leading-relaxed">
                {
                  "Thoughtfully considered spaces, unhurried moments, and the pleasure of feeling right at home."
                }
              </p>
              <a
                href="#stays"
                className="text-white underline underline-offset-8 hover:text-zinc-300"
              >
                {"Explore the hotel"}
              </a>
            </div>
          </div>
        </div>
        <div className="relative z-10 flex justify-between text-xs uppercase tracking-[.2em] text-zinc-300">
          <span>{"Stay a little longer"}</span>
          <span>{"Scroll to discover"}</span>
        </div>
      </section>
      <main>
        <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
          <div className="reveal flex flex-col gap-16 md:gap-24">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-tight max-w-3xl">
                {"A little more space to be exactly where you are."}
              </h2>
              <span className="text-sm font-medium uppercase tracking-widest text-zinc-500 pb-2 border-b border-zinc-900 dark:border-zinc-300">
                {"The Stillwell way"}
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 divide-y-0 md:divide-x divide-zinc-200 dark:divide-zinc-800 border-y border-zinc-200 dark:border-zinc-800">
              <div className="py-8 md:py-12 md:pr-8">
                <span className="text-4xl md:text-6xl tracking-tight">
                  {"01"}
                </span>
                <p className="text-sm uppercase tracking-widest mt-5">
                  {"Rest deeply"}
                </p>
                <p className="text-sm text-zinc-500 mt-2">
                  {"Considered rooms"}
                </p>
              </div>
              <div className="py-8 md:py-12 md:px-8">
                <span className="text-4xl md:text-6xl tracking-tight">
                  {"02"}
                </span>
                <p className="text-sm uppercase tracking-widest mt-5">
                  {"Eat slowly"}
                </p>
                <p className="text-sm text-zinc-500 mt-2">
                  {"Seasonal pleasures"}
                </p>
              </div>
              <div className="py-8 md:py-12 md:px-8 border-t md:border-t-0 border-zinc-200 dark:border-zinc-800">
                <span className="text-4xl md:text-6xl tracking-tight">
                  {"03"}
                </span>
                <p className="text-sm uppercase tracking-widest mt-5">
                  {"Unwind fully"}
                </p>
                <p className="text-sm text-zinc-500 mt-2">
                  {"Space to recharge"}
                </p>
              </div>
              <div className="py-8 md:py-12 md:pl-8 border-t md:border-t-0 border-zinc-200 dark:border-zinc-800">
                <span className="text-4xl md:text-6xl tracking-tight">
                  {"04"}
                </span>
                <p className="text-sm uppercase tracking-widest mt-5">
                  {"Feel at home"}
                </p>
                <p className="text-sm text-zinc-500 mt-2">
                  {"Thoughtful service"}
                </p>
              </div>
            </div>
          </div>
        </section>
        <section
          id="stays"
          className="py-24 md:py-32 bg-white dark:bg-zinc-900 transition-colors"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-16 md:gap-24">
            <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-zinc-200 dark:border-zinc-700 pb-8">
              <div>
                <p className="text-sm uppercase tracking-widest text-zinc-500 mb-4">
                  {"Make yourself at home"}
                </p>
                <h2 className="text-5xl md:text-7xl font-medium tracking-tight">
                  {"Spaces to stay."}
                </h2>
              </div>
              <span className="text-sm uppercase tracking-widest text-zinc-500">
                {"Rooms & suites"}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-y-16 md:gap-x-12 items-center">
              <article className="reveal md:col-span-7 flex flex-col gap-6 group">
                <div className="overflow-hidden bg-zinc-100 aspect-[4/3] rounded-sm">
                  <img
                    src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                    alt="Airy contemporary suite interior"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                </div>
                <div className="flex justify-between gap-4 border-t border-zinc-200 dark:border-zinc-700 pt-4">
                  <div>
                    <h3 className="text-2xl font-medium tracking-tight">
                      {"The Stillwell Suite"}
                    </h3>
                    <p className="text-sm text-zinc-500 mt-1">
                      {"A little room for everything"}
                    </p>
                  </div>
                  <span className="text-sm uppercase tracking-widest">
                    {"From $420 / night*"}
                  </span>
                </div>
              </article>
              <article className="reveal md:col-span-4 md:col-start-9 flex flex-col gap-6 group md:mt-48">
                <div className="overflow-hidden bg-zinc-100 aspect-[3/4] rounded-sm">
                  <img
                    src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80"
                    alt="A calming guest bedroom"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                </div>
                <div className="flex justify-between gap-4 border-t border-zinc-200 dark:border-zinc-700 pt-4">
                  <div>
                    <h3 className="text-xl font-medium tracking-tight">
                      {"The Haven Room"}
                    </h3>
                    <p className="text-sm text-zinc-500 mt-1">
                      {"A peaceful place to land"}
                    </p>
                  </div>
                  <span className="text-sm uppercase tracking-widest">
                    {"From $240*"}
                  </span>
                </div>
              </article>
              <article className="reveal md:col-span-8 md:col-start-3 flex flex-col gap-6 group md:mt-24">
                <div className="overflow-hidden bg-zinc-100 aspect-video rounded-sm">
                  <img
                    src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                    alt="Spacious apartment living area"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                </div>
                <div className="flex justify-between gap-4 border-t border-zinc-200 dark:border-zinc-700 pt-4">
                  <div>
                    <h3 className="text-3xl font-medium tracking-tight">
                      {"The Residence"}
                    </h3>
                    <p className="text-sm text-zinc-500 mt-1">
                      {"For a longer kind of escape"}
                    </p>
                  </div>
                  <span className="text-sm uppercase tracking-widest">
                    {"From $580*"}
                  </span>
                </div>
              </article>
            </div>
            <p className="text-sm text-zinc-500">
              {
                "*Illustrative nightly rates for this fictional property; availability and bookings are not live."
              }
            </p>
            <div className="flex justify-center">
              <a
                href="#estimate"
                className="border border-zinc-900 dark:border-zinc-300 hover:bg-zinc-900 hover:text-white dark:hover:bg-zinc-100 dark:hover:text-zinc-900 transition-colors px-8 py-4 rounded-full text-sm font-medium uppercase tracking-widest"
              >
                {"Estimate your stay"}
              </a>
            </div>
          </div>
        </section>
        <section
          id="experience"
          className="py-24 md:py-32 border-y border-zinc-200 dark:border-zinc-800"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="reveal flex flex-col gap-4 mb-20 max-w-3xl">
              <span className="text-sm uppercase tracking-widest text-zinc-500">
                {"The experience"}
              </span>
              <h2 className="text-5xl md:text-7xl font-medium tracking-tight">
                {"The art of doing a little less."}
              </h2>
            </div>
            <div className="flex flex-col divide-y divide-zinc-200 dark:divide-zinc-800 border-t border-zinc-200 dark:border-zinc-800">
              <div className="reveal py-10 md:py-12 flex flex-col md:flex-row gap-5 md:gap-24 group hover:bg-white dark:hover:bg-zinc-900 transition-colors -mx-6 px-6 md:-mx-12 md:px-12">
                <span className="text-4xl md:text-5xl text-zinc-300 group-hover:text-zinc-900 dark:group-hover:text-white w-24">
                  {"01"}
                </span>
                <div className="flex-1">
                  <h3 className="text-3xl md:text-4xl font-medium tracking-tight">
                    {"Arrive, and exhale."}
                  </h3>
                  <p className="text-lg text-zinc-500 max-w-2xl mt-4">
                    {
                      "A warm welcome and a seamless arrival set the tone for a stay entirely at your own pace."
                    }
                  </p>
                </div>
                <img
                  src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=400&q=80"
                  alt=""
                  className="hidden md:block w-48 h-32 object-cover opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </div>
              <div className="reveal py-10 md:py-12 flex flex-col md:flex-row gap-5 md:gap-24 group hover:bg-white dark:hover:bg-zinc-900 transition-colors -mx-6 px-6 md:-mx-12 md:px-12">
                <span className="text-4xl md:text-5xl text-zinc-300 group-hover:text-zinc-900 dark:group-hover:text-white w-24">
                  {"02"}
                </span>
                <div className="flex-1">
                  <h3 className="text-3xl md:text-4xl font-medium tracking-tight">
                    {"Stay beautifully."}
                  </h3>
                  <p className="text-lg text-zinc-500 max-w-2xl mt-4">
                    {
                      "Natural textures, soft light, and considered details make every room a place to settle in."
                    }
                  </p>
                </div>
                <img
                  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=400&q=80"
                  alt=""
                  className="hidden md:block w-48 h-32 object-cover opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </div>
              <div className="reveal py-10 md:py-12 flex flex-col md:flex-row gap-5 md:gap-24 group hover:bg-white dark:hover:bg-zinc-900 transition-colors -mx-6 px-6 md:-mx-12 md:px-12">
                <span className="text-4xl md:text-5xl text-zinc-300 group-hover:text-zinc-900 dark:group-hover:text-white w-24">
                  {"03"}
                </span>
                <div className="flex-1">
                  <h3 className="text-3xl md:text-4xl font-medium tracking-tight">
                    {"Find your rhythm."}
                  </h3>
                  <p className="text-lg text-zinc-500 max-w-2xl mt-4">
                    {
                      "A slow morning, a long lunch, or an afternoon to yourself. The day is yours to shape."
                    }
                  </p>
                </div>
                <img
                  src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=400&q=80"
                  alt=""
                  className="hidden md:block w-48 h-32 object-cover opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </div>
            </div>
          </div>
        </section>
        <section className="py-24 max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            <div className="reveal lg:col-span-1 flex flex-col gap-6">
              <span className="text-sm uppercase tracking-widest text-zinc-500">
                {"A considered escape"}
              </span>
              <h2 className="text-4xl md:text-5xl font-medium tracking-tight">
                {"Made for the moments in between."}
              </h2>
              <p className="text-lg text-zinc-500">
                {
                  "A collection of spaces and small pleasures designed to make the everyday feel exceptional."
                }
              </p>
            </div>
            <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[200px]">
              <div className="col-span-2 row-span-2 relative rounded-xl overflow-hidden group">
                <img
                  src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80"
                  alt="An inviting lounge"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-xl font-medium">{"The Lounge"}</h3>
                  <p className="text-sm text-zinc-300">{"A space to linger"}</p>
                </div>
              </div>
              <div className="relative rounded-xl overflow-hidden group">
                <img
                  src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=500&q=80"
                  alt="Spa treatment"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 to-transparent"></div>
                <span className="absolute bottom-4 left-4 text-white">
                  {"Wellness"}
                </span>
              </div>
              <div className="relative rounded-xl overflow-hidden group">
                <img
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=500&q=80"
                  alt="A dining table"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 to-transparent"></div>
                <span className="absolute bottom-4 left-4 text-white">
                  {"Dining"}
                </span>
              </div>
              <div className="relative rounded-xl overflow-hidden group">
                <img
                  src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=500&q=80"
                  alt="An open landscape"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 to-transparent"></div>
                <span className="absolute bottom-4 left-4 text-white">
                  {"Explore"}
                </span>
              </div>
              <div className="rounded-xl bg-zinc-900 text-white flex flex-col items-center justify-center p-6 text-center">
                <i data-lucide="sparkles" className="w-8 h-8 mb-4"></i>
                <span className="text-lg">{"Time, beautifully spent."}</span>
              </div>
            </div>
          </div>
        </section>
        <section
          id="estimate"
          className="py-24 bg-zinc-100 dark:bg-zinc-900 border-y border-zinc-200 dark:border-zinc-800"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-12">
            <div className="md:col-span-4">
              <span className="text-sm uppercase tracking-widest text-zinc-500">
                {"Plan a little escape"}
              </span>
              <h2 className="text-5xl md:text-7xl font-medium tracking-tight mt-4">
                {"Stay"}
                <br />
                {"awhile."}
              </h2>
              <p className="text-zinc-500 mt-6 max-w-xs">
                {
                  "Explore an illustrative estimate for your time at The Stillwell."
                }
              </p>
            </div>
            <form
              id="estimate-form"
              className="md:col-span-8 grid sm:grid-cols-2 gap-5"
              noValidate
            >
              <label className="text-sm font-medium">
                {"Your room"}
                <select id="room" className="field mt-2">
                  <option value="240">{"The Haven Room — $240 / night"}</option>
                  <option value="420">
                    {"The Stillwell Suite — $420 / night"}
                  </option>
                  <option value="580">{"The Residence — $580 / night"}</option>
                </select>
              </label>
              <label className="text-sm font-medium">
                {"Guests"}
                <select
                  defaultValue="2 guests"
                  id="guests"
                  className="field mt-2"
                >
                  <option>{"1 guest"}</option>
                  <option>{"2 guests"}</option>
                  <option>{"3 guests"}</option>
                  <option>{"4 guests"}</option>
                </select>
              </label>
              <label className="text-sm font-medium">
                {"Check in"}
                <input
                  id="checkin"
                  className="field mt-2"
                  type="date"
                  required
                />
              </label>
              <label className="text-sm font-medium">
                {"Check out"}
                <input
                  id="checkout"
                  className="field mt-2"
                  type="date"
                  required
                />
              </label>
              <div className="sm:col-span-2 flex flex-wrap items-center gap-5">
                <button className="bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900 rounded-full px-8 py-4 text-sm font-medium hover:scale-105 transition-transform">
                  {"Calculate estimate"}
                </button>
                <p
                  id="estimate-result"
                  role="status"
                  className="text-sm text-zinc-600 dark:text-zinc-300"
                ></p>
              </div>
              <p className="sm:col-span-2 text-sm text-zinc-500">
                {
                  "For illustration only. This estimate excludes taxes and fees and does not check availability or create a booking."
                }
              </p>
            </form>
          </div>
        </section>
        <section id="faq" className="py-24 bg-white dark:bg-zinc-950">
          <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-12 gap-12">
            <div className="md:col-span-4">
              <span className="text-sm uppercase tracking-widest text-zinc-500">
                {"Good to know"}
              </span>
              <h2 className="text-5xl md:text-7xl font-medium tracking-tight mt-4">
                {"A few"}
                <br />
                {"questions."}
              </h2>
            </div>
            <div className="md:col-span-8 divide-y divide-zinc-300 dark:divide-zinc-700 border-t border-zinc-300 dark:border-zinc-700">
              <details className="group py-6" open>
                <summary className="flex justify-between items-center gap-4 font-medium text-xl cursor-pointer list-none">
                  {"What makes The Stillwell different?"}
                  <span className="transition-transform duration-300 group-open:rotate-45">
                    <i data-lucide="plus" className="w-6 h-6 text-zinc-400"></i>
                  </span>
                </summary>
                <p className="text-lg text-zinc-500 mt-4 pr-8">
                  {
                    "This concept celebrates thoughtful spaces and unhurried hospitality, with room to make each stay your own."
                  }
                </p>
              </details>
              <details className="group py-6">
                <summary className="flex justify-between items-center gap-4 font-medium text-xl cursor-pointer list-none">
                  {"Can I stay for longer?"}
                  <span className="transition-transform duration-300 group-open:rotate-45">
                    <i data-lucide="plus" className="w-6 h-6 text-zinc-400"></i>
                  </span>
                </summary>
                <p className="text-lg text-zinc-500 mt-4 pr-8">
                  {
                    "The Residence is imagined for longer visits, with generous space to settle in."
                  }
                </p>
              </details>
              <details className="group py-6">
                <summary className="flex justify-between items-center gap-4 font-medium text-xl cursor-pointer list-none">
                  {"Can I book through this page?"}
                  <span className="transition-transform duration-300 group-open:rotate-45">
                    <i data-lucide="plus" className="w-6 h-6 text-zinc-400"></i>
                  </span>
                </summary>
                <p className="text-lg text-zinc-500 mt-4 pr-8">
                  {
                    "This is a demonstration website. The estimator and inquiry form are interactive, but no booking or message is sent."
                  }
                </p>
              </details>
              <div className="pt-8 flex justify-between gap-4 items-center text-zinc-500 text-sm">
                <span>{"Have something else in mind?"}</span>
                <button
                  data-open-modal
                  className="font-medium text-zinc-900 dark:text-zinc-100 underline underline-offset-4"
                >
                  {"Ask a question"}
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-zinc-950 pt-12 overflow-hidden">
          <div className="flex overflow-hidden whitespace-nowrap text-zinc-400 text-2xl font-medium tracking-tight py-6 border-y border-zinc-800">
            <div className="animate-marquee shrink-0">
              {
                "A LITTLE MORE ROOM TO BREATHE   ++   STAY A LITTLE LONGER   ++   THE ART OF SLOWING DOWN   ++  "
              }
            </div>
            <div className="animate-marquee shrink-0" aria-hidden="true">
              {
                "A LITTLE MORE ROOM TO BREATHE   ++   STAY A LITTLE LONGER   ++   THE ART OF SLOWING DOWN   ++  "
              }
            </div>
          </div>
          <div className="relative h-[60vh] md:h-[80vh] w-full mt-12">
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
              alt="Warm, refined interior"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-zinc-950/40"></div>
            <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-6 text-white">
              <span className="text-sm uppercase tracking-widest text-zinc-300 mb-6">
                {"A place to be present"}
              </span>
              <h2 className="text-5xl md:text-8xl lg:text-[7rem] font-medium tracking-tight leading-[0.9]">
                {"Stay for the"}
                <br />
                <span className="italic text-zinc-300">{"feeling."}</span>
              </h2>
            </div>
          </div>
        </section>
        <section className="py-24 bg-zinc-100 dark:bg-zinc-900">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <h2 className="text-4xl md:text-6xl font-medium tracking-tight mb-12">
              {"The little things."}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-3 gap-4 md:h-[800px]">
              <div className="md:col-span-2 bg-white dark:bg-zinc-800 rounded-2xl p-8 flex items-center justify-center border border-zinc-200 dark:border-zinc-700">
                <span className="text-3xl md:text-4xl font-medium tracking-tight uppercase">
                  {"The Stillwell."}
                </span>
              </div>
              <div className="md:col-span-2 md:row-span-2 min-h-[300px] bg-zinc-200 rounded-2xl relative overflow-hidden group">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80"
                  alt="An airy interior"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-2xl font-medium">
                    {"Space to settle in"}
                  </h3>
                  <p className="text-sm text-zinc-300 mt-1">
                    {"Comfort in every detail."}
                  </p>
                </div>
              </div>
              <div className="md:row-span-2 min-h-[240px] bg-zinc-900 rounded-2xl p-6 relative overflow-hidden text-white flex flex-col justify-between">
                <i data-lucide="sparkles" className="w-6 h-6 text-zinc-400"></i>
                <div>
                  <span className="text-5xl block mb-2">
                    {"Slow"}
                    <br />
                    {"down."}
                  </span>
                  <span className="text-zinc-400">
                    {"The best moments are never rushed."}
                  </span>
                </div>
                <div className="absolute -bottom-10 -right-10 flex gap-2 opacity-40">
                  <img
                    src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=150&q=80"
                    alt=""
                    className="w-24 h-32 object-cover rounded -rotate-6"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=150&q=80"
                    alt=""
                    className="w-24 h-32 object-cover rounded rotate-3 mt-4"
                  />
                </div>
              </div>
              <div className="bg-white dark:bg-zinc-800 rounded-2xl p-6 flex flex-col justify-center border border-zinc-200 dark:border-zinc-700">
                <i data-lucide="sun" className="w-6 h-6 text-zinc-400 mb-4"></i>
                <h3 className="text-xl font-medium">
                  {"A softer start"}
                  <br />
                  {"to the day."}
                </h3>
              </div>
              <div className="md:col-span-2 min-h-[200px] rounded-2xl relative overflow-hidden group">
                <img
                  src="https://images.unsplash.com/photo-1588854337115-1c67d9247e4d?auto=format&fit=crop&w=800&q=80"
                  alt="Natural materials"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/70 to-transparent"></div>
                <h3 className="absolute bottom-6 left-6 text-white text-xl">
                  {"Thoughtful details"}
                </h3>
              </div>
              <div className="min-h-[200px] bg-zinc-800 rounded-2xl relative overflow-hidden flex items-center justify-center text-white p-6 text-center">
                <h3 className="text-xl font-medium">
                  {"Always room"}
                  <br />
                  {"for you."}
                </h3>
              </div>
            </div>
          </div>
        </section>
        <section className="py-24 md:py-32 bg-white dark:bg-zinc-950 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="mb-16">
              <span className="text-sm uppercase tracking-widest text-zinc-500">
                {"The Stillwell state of mind"}
              </span>
              <h2 className="text-5xl md:text-7xl font-medium tracking-tight mt-4">
                {"Stay curious."}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-5 flex flex-col gap-8">
                <img
                  src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80"
                  alt="Light-filled interior"
                  className="rounded-lg w-full aspect-[4/3] object-cover"
                />
                <p className="pl-8 md:pl-16 border-l border-zinc-200 dark:border-zinc-700 text-lg text-zinc-500">
                  {
                    "The most memorable places leave room for the unexpected. Here, every corner invites you to find your own pace."
                  }
                </p>
              </div>
              <div className="md:col-span-3 flex flex-col gap-12">
                <p className="px-6 text-zinc-500">
                  {
                    "From the first coffee to the last light, make a little more of every moment."
                  }
                </p>
                <img
                  src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80"
                  alt="Modern architecture"
                  className="rounded-lg w-full aspect-square object-cover md:-mr-12 relative z-10 shadow-xl"
                />
              </div>
              <div className="md:col-span-4 flex flex-col gap-8">
                <img
                  src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80"
                  alt="A quiet interior detail"
                  className="rounded-lg w-full aspect-[3/4] object-cover md:mt-24"
                />
                <p className="text-zinc-500">
                  {
                    "Come for a change of scene. Leave with a little more space to think."
                  }
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="py-24 md:py-32 bg-white dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="flex justify-between items-end mb-16 border-b border-zinc-200 dark:border-zinc-700 pb-8">
              <div>
                <span className="text-sm uppercase tracking-widest text-zinc-500">
                  {"Notes from The Stillwell"}
                </span>
                <h2 className="text-5xl md:text-7xl font-medium tracking-tight mt-4">
                  {"The journal."}
                </h2>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-10">
              <article className="group">
                <div className="overflow-hidden aspect-[4/3]">
                  <img
                    src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80"
                    alt="A thoughtfully designed room"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <p className="text-sm uppercase tracking-widest text-zinc-500 mt-6">
                  {"Design notes"}
                </p>
                <h3 className="text-2xl font-medium mt-3">
                  {"The beauty of making space."}
                </h3>
              </article>
              <article className="group">
                <div className="overflow-hidden aspect-[4/3]">
                  <img
                    src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80"
                    alt="Landscape in gentle light"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <p className="text-sm uppercase tracking-widest text-zinc-500 mt-6">
                  {"A slower pace"}
                </p>
                <h3 className="text-2xl font-medium mt-3">
                  {"A little guide to doing less."}
                </h3>
              </article>
              <article className="group">
                <div className="overflow-hidden aspect-[4/3]">
                  <img
                    src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80"
                    alt="A calming bathroom"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <p className="text-sm uppercase tracking-widest text-zinc-500 mt-6">
                  {"Everyday rituals"}
                </p>
                <h3 className="text-2xl font-medium mt-3">
                  {"The pleasure of a quiet morning."}
                </h3>
              </article>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-zinc-950 text-white py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between gap-10 border-b border-zinc-800 pb-16">
            <div>
              <p className="text-sm uppercase tracking-widest text-zinc-400">
                {"Whenever you're ready"}
              </p>
              <h2 className="text-5xl md:text-7xl font-medium tracking-tight mt-5">
                {"Stay a little longer."}
              </h2>
            </div>
            <button
              data-open-modal
              className="self-start md:self-end border border-white rounded-full px-8 py-4 hover:bg-white hover:text-zinc-900 transition-colors"
            >
              {"Inquire about a stay"}
            </button>
          </div>
          <div className="flex flex-col md:flex-row justify-between gap-4 pt-8 text-sm text-zinc-400">
            <span className="text-xl uppercase text-white tracking-tight">
              {"The Stillwell."}
            </span>
            <p>{"Fictional hotel concept · Demo experience"}</p>
            <a href="#top" className="hover:text-white">
              {"Back to top"}
            </a>
          </div>
        </div>
      </footer>
      <dialog
        id="inquiry"
        aria-labelledby="modal-title"
        className="w-[min(92vw,560px)] max-h-[90vh] overflow-auto bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white p-7 md:p-10 rounded-xl shadow-2xl"
      >
        <div className="w-full">
          <div className="flex justify-between items-start gap-4">
            <div>
              <p className="text-sm uppercase tracking-widest text-zinc-500">
                {"A little hello"}
              </p>
              <h2
                id="modal-title"
                className="text-4xl font-medium tracking-tight mt-3"
              >
                {"Let’s plan your stay."}
              </h2>
            </div>
            <button
              id="close-modal"
              aria-label="Close inquiry"
              className="p-2 rounded-full border border-zinc-300 dark:border-zinc-600"
            >
              <i data-lucide="x" className="w-5 h-5"></i>
            </button>
          </div>
          <p className="text-sm text-zinc-500 mt-4">
            {"This is a demo form. Your details will not be sent or stored."}
          </p>
          <form id="inquiry-form" className="grid gap-4 mt-8">
            <label className="text-sm font-medium">
              {"Name"}
              <input
                className="field mt-2"
                name="name"
                autoComplete="name"
                required
              />
            </label>
            <label className="text-sm font-medium">
              {"Email"}
              <input
                className="field mt-2"
                name="email"
                type="email"
                autoComplete="email"
                required
              />
            </label>
            <label className="text-sm font-medium">
              {"What do you have in mind?"}
              <textarea
                className="field mt-2"
                name="message"
                rows={3}
                required
              ></textarea>
            </label>
            <button className="bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-full px-8 py-4 mt-2 hover:scale-105 transition-transform">
              {"Send demo inquiry"}
            </button>
          </form>
          <p
            id="inquiry-result"
            role="status"
            className="hidden mt-6 p-4 bg-zinc-100 dark:bg-zinc-800"
          >
            {"Demo complete. No inquiry was sent or stored."}
          </p>
        </div>
      </dialog>
    </>
  );
}
