function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 via-amber-50 to-stone-100">
      {/* Hero Section */}
      <section className="relative bg-white/80 backdrop-blur-sm">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-100/50 to-stone-100/50"></div>
        <div className="relative max-w-5xl mx-auto px-6 py-20">
          <div className="text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-light text-amber-900 tracking-tight">
              Indian Art Forms
            </h1>
            <div className="w-24 h-px bg-amber-600 mx-auto"></div>
            <p className="text-xl text-stone-600 max-w-2xl mx-auto font-light leading-relaxed">
              Journey through five millennia of artistic heritage, from ancient
              Indus Valley craftsmanship to the refined elegance of Mughal
              miniatures
            </p>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <main className="max-w-7xl mx-auto px-6 py-16">
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-stone-200/50 overflow-hidden">
          <div className="bg-gradient-to-r from-amber-100 to-stone-100 px-8 py-6 border-b border-stone-200/50">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-light text-amber-900 tracking-wide">
                Interactive Timeline
              </h2>
              <div className="flex space-x-2">
                <div className="w-3 h-3 rounded-full bg-amber-300"></div>
                <div className="w-3 h-3 rounded-full bg-stone-300"></div>
                <div className="w-3 h-3 rounded-full bg-amber-400"></div>
              </div>
            </div>
          </div>

          <div className="p-8">
            <iframe
              src="https://cdn.knightlab.com/libs/timeline3/latest/embed/index.html?source=v2%3A2PACX-1vQ0Fo2hpCMRBDh6kAm3PUV9ZskeiaV2Nh79Ej2ifniDdwDANzszzbffRTIVgCsese_pP49tB7EpNSxh&font=Default&lang=en&initial_zoom=2&width=100%25&height=650"
              width="100%"
              height="650"
              className="rounded-lg border border-stone-200/50 shadow-sm"
              title="Indian Art Forms Timeline"
              loading="lazy"
              style={{
                border: "1px solid rgba(214, 211, 209, 0.5)",
                transition: "all 0.3s ease",
              }}
              allowFullScreen
            />
          </div>
        </div>

        {/* Modern accent element */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center space-x-4 px-6 py-3 bg-white/60 backdrop-blur-sm rounded-full border border-stone-200/50">
            <span className="text-sm text-stone-500 font-light tracking-wide">
              2500 BCE
            </span>
            <div className="w-px h-4 bg-stone-300"></div>
            <span className="text-sm text-amber-700 font-medium">
              5 Key Artifacts
            </span>
            <div className="w-px h-4 bg-stone-300"></div>
            <span className="text-sm text-stone-500 font-light tracking-wide">
              17th Century CE
            </span>
          </div>
        </div>
      </main>

      {/* Artifacts Detail Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-light text-amber-900 tracking-tight mb-4">
            Featured Artifacts
          </h2>
          <div className="w-24 h-px bg-amber-600 mx-auto"></div>
        </div>

        <div className="space-y-12">
          {/* Dancing Girl of Mohenjo-Daro */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-stone-200/50 overflow-hidden">
            <div className="grid lg:grid-cols-3 gap-0">
              <div className="lg:col-span-1 bg-gradient-to-br from-amber-100 to-stone-100 p-8 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-48 h-64 mx-auto rounded-lg shadow-md bg-gradient-to-br from-amber-200 to-stone-300 flex items-center justify-center relative overflow-hidden">
                    <img
                      src="https://commons.wikimedia.org/wiki/Special:FilePath/Dancing_girl_of_Mohenjo-daro.jpg?width=300"
                      alt="Dancing Girl of Mohenjo-Daro"
                      className="absolute inset-0 w-full h-full object-cover rounded-lg"
                      onLoad={(e) => {
                        const container = e.currentTarget.parentElement;
                        const fallback = container?.querySelector(
                          ".fallback-content"
                        ) as HTMLElement;
                        if (fallback) fallback.style.display = "none";
                      }}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                    <div className="fallback-content text-center p-4 z-10">
                      <div className="text-4xl mb-2">🏺</div>
                      <div className="text-sm font-medium text-stone-700">
                        Dancing Girl
                      </div>
                      <div className="text-xs text-stone-600">Mohenjo-Daro</div>
                      <div className="text-xs text-stone-500">~2500 BCE</div>
                    </div>
                  </div>
                  <p className="text-xs text-stone-500 mt-2 font-light">
                    Wikimedia Commons
                  </p>
                </div>
              </div>
              <div className="lg:col-span-2 p-8">
                <div className="flex items-center mb-4">
                  <span className="bg-amber-200 text-amber-800 px-3 py-1 rounded-full text-sm font-medium">
                    ~2500 BCE
                  </span>
                  <span className="ml-4 text-stone-600 font-light">
                    Indus Valley Civilization
                  </span>
                </div>
                <h3 className="text-3xl font-light text-amber-900 mb-4">
                  Dancing Girl of Mohenjo-Daro
                </h3>
                <div className="space-y-4 text-stone-700">
                  <p className="leading-relaxed">
                    This remarkable bronze figurine, standing just 10.5 cm tall,
                    represents one of the most sophisticated examples of early
                    metallurgy and artistic expression. The figure depicts a
                    young woman in a confident pose with her left hand on her
                    hip and right arm adorned with numerous bangles.
                  </p>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium text-amber-800 mb-2">
                        Technical Details
                      </h4>
                      <ul className="text-sm space-y-1">
                        <li>
                          <span className="font-medium">Material:</span> Bronze
                          (copper, tin, lead)
                        </li>
                        <li>
                          <span className="font-medium">Height:</span> 10.5 cm
                        </li>
                        <li>
                          <span className="font-medium">Technique:</span>{" "}
                          Lost-wax casting
                        </li>
                        <li>
                          <span className="font-medium">Location:</span>{" "}
                          Mohenjo-Daro, Pakistan
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium text-amber-800 mb-2">
                        Historical Significance
                      </h4>
                      <p className="text-sm leading-relaxed">
                        Demonstrates the advanced metallurgical skills of the
                        Harappan civilization and provides insight into their
                        artistic sensibilities, social structure, and possibly
                        religious or cultural practices over 4,500 years ago.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Ashoka Lion Capital */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-stone-200/50 overflow-hidden">
            <div className="grid lg:grid-cols-3 gap-0">
              <div className="lg:col-span-1 bg-gradient-to-br from-stone-100 to-amber-100 p-8 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-48 h-64 mx-auto rounded-lg shadow-md bg-gradient-to-br from-blue-200 to-stone-300 flex items-center justify-center relative overflow-hidden">
                    <img
                      src="https://commons.wikimedia.org/wiki/Special:FilePath/Sarnath_Lion_Capital.jpg?width=300"
                      alt="Ashoka Lion Capital at Sarnath"
                      className="absolute inset-0 w-full h-full object-cover rounded-lg"
                      onLoad={(e) => {
                        const container = e.currentTarget.parentElement;
                        const fallback = container?.querySelector(
                          ".fallback-content"
                        ) as HTMLElement;
                        if (fallback) fallback.style.display = "none";
                      }}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                    <div className="fallback-content text-center p-4 z-10">
                      <div className="text-4xl mb-2">🦁</div>
                      <div className="text-sm font-medium text-stone-700">
                        Lion Capital
                      </div>
                      <div className="text-xs text-stone-600">
                        Ashoka, Sarnath
                      </div>
                      <div className="text-xs text-stone-500">~250 BCE</div>
                    </div>
                  </div>
                  <p className="text-xs text-stone-500 mt-2 font-light">
                    Sarnath Museum, India
                  </p>
                </div>
              </div>
              <div className="lg:col-span-2 p-8">
                <div className="flex items-center mb-4">
                  <span className="bg-blue-200 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                    ~250 BCE
                  </span>
                  <span className="ml-4 text-stone-600 font-light">
                    Mauryan Empire
                  </span>
                </div>
                <h3 className="text-3xl font-light text-amber-900 mb-4">
                  Ashoka Lion Capital
                </h3>
                <div className="space-y-4 text-stone-700">
                  <p className="leading-relaxed">
                    The Lion Capital of Ashoka is a masterpiece of Mauryan art
                    featuring four Asiatic lions standing back-to-back on a
                    circular abacus. The abacus is decorated with sculptures of
                    a horse, an ox, an elephant, and a lion, separated by
                    intervening wheels (dharma chakras).
                  </p>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium text-amber-800 mb-2">
                        Technical Details
                      </h4>
                      <ul className="text-sm space-y-1">
                        <li>
                          <span className="font-medium">Material:</span> Chunar
                          sandstone
                        </li>
                        <li>
                          <span className="font-medium">Height:</span> 2.15
                          meters
                        </li>
                        <li>
                          <span className="font-medium">Style:</span>{" "}
                          Greco-Buddhist influence
                        </li>
                        <li>
                          <span className="font-medium">Location:</span>{" "}
                          Sarnath, Uttar Pradesh
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium text-amber-800 mb-2">
                        Historical Significance
                      </h4>
                      <p className="text-sm leading-relaxed">
                        Serves as India's national emblem and represents Emperor
                        Ashoka's Buddhist philosophy. The lions symbolize power
                        and courage, while the dharma chakra represents the
                        eternal wheel of law and Buddhist teachings.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Seated Buddha of Sarnath */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-stone-200/50 overflow-hidden">
            <div className="grid lg:grid-cols-3 gap-0">
              <div className="lg:col-span-1 bg-gradient-to-br from-amber-100 to-stone-100 p-8 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-48 h-64 mx-auto rounded-lg shadow-md bg-gradient-to-br from-green-200 to-stone-300 flex items-center justify-center relative overflow-hidden">
                    <img
                      src="https://commons.wikimedia.org/wiki/Special:FilePath/Buddha_in_Sarnath_Museum_(Dhammajak_Mutra).jpg?width=300"
                      alt="Gupta Period Buddha from Sarnath"
                      className="absolute inset-0 w-full h-full object-cover rounded-lg"
                      onLoad={(e) => {
                        const container = e.currentTarget.parentElement;
                        const fallback = container?.querySelector(
                          ".fallback-content"
                        ) as HTMLElement;
                        if (fallback) fallback.style.display = "none";
                      }}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                    <div className="fallback-content text-center p-4 z-10">
                      <div className="text-4xl mb-2">🧘</div>
                      <div className="text-sm font-medium text-stone-700">
                        Seated Buddha
                      </div>
                      <div className="text-xs text-stone-600">Sarnath</div>
                      <div className="text-xs text-stone-500">
                        ~5th Century CE
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-stone-500 mt-2 font-light">
                    Sarnath Museum, India
                  </p>
                </div>
              </div>
              <div className="lg:col-span-2 p-8">
                <div className="flex items-center mb-4">
                  <span className="bg-green-200 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                    ~5th Century CE
                  </span>
                  <span className="ml-4 text-stone-600 font-light">
                    Gupta Period
                  </span>
                </div>
                <h3 className="text-3xl font-light text-amber-900 mb-4">
                  Seated Buddha of Sarnath
                </h3>
                <div className="space-y-4 text-stone-700">
                  <p className="leading-relaxed">
                    This serene Buddha statue exemplifies the classical Gupta
                    style with its perfect proportions, spiritual serenity, and
                    artistic excellence. The figure is shown in meditation pose
                    (dhyana mudra) with flowing robes and a peaceful expression
                    that became the standard for Buddhist art.
                  </p>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium text-amber-800 mb-2">
                        Technical Details
                      </h4>
                      <ul className="text-sm space-y-1">
                        <li>
                          <span className="font-medium">Material:</span> Chunar
                          sandstone
                        </li>
                        <li>
                          <span className="font-medium">Height:</span> 1.6
                          meters
                        </li>
                        <li>
                          <span className="font-medium">Mudra:</span>{" "}
                          Dharmachakra (teaching)
                        </li>
                        <li>
                          <span className="font-medium">Style:</span> Classical
                          Gupta
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium text-amber-800 mb-2">
                        Historical Significance
                      </h4>
                      <p className="text-sm leading-relaxed">
                        Represents the golden age of Indian art and became the
                        template for Buddhist sculpture across Asia. The perfect
                        balance of spiritual expression and artistic technique
                        influenced Buddhist art for over a millennium.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Nataraja Bronze */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-stone-200/50 overflow-hidden">
            <div className="grid lg:grid-cols-3 gap-0">
              <div className="lg:col-span-1 bg-gradient-to-br from-stone-100 to-amber-100 p-8 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-48 h-64 mx-auto rounded-lg shadow-md bg-gradient-to-br from-purple-200 to-stone-300 flex items-center justify-center relative overflow-hidden">
                    <img
                      src="https://commons.wikimedia.org/wiki/Special:FilePath/Shiva_as_the_Lord_of_Dance_LACMA_edit.jpg?width=300"
                      alt="Chola Nataraja Bronze Sculpture"
                      className="absolute inset-0 w-full h-full object-cover rounded-lg"
                      onLoad={(e) => {
                        const container = e.currentTarget.parentElement;
                        const fallback = container?.querySelector(
                          ".fallback-content"
                        ) as HTMLElement;
                        if (fallback) fallback.style.display = "none";
                      }}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                    <div className="fallback-content text-center p-4 z-10">
                      <div className="text-4xl mb-2">💃</div>
                      <div className="text-sm font-medium text-stone-700">
                        Nataraja
                      </div>
                      <div className="text-xs text-stone-600">Chola Bronze</div>
                      <div className="text-xs text-stone-500">
                        ~11th Century CE
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-stone-500 mt-2 font-light">
                    Government Museum, Chennai
                  </p>
                </div>
              </div>
              <div className="lg:col-span-2 p-8">
                <div className="flex items-center mb-4">
                  <span className="bg-purple-200 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                    ~11th Century CE
                  </span>
                  <span className="ml-4 text-stone-600 font-light">
                    Chola Dynasty
                  </span>
                </div>
                <h3 className="text-3xl font-light text-amber-900 mb-4">
                  Nataraja - Lord of Dance
                </h3>
                <div className="space-y-4 text-stone-700">
                  <p className="leading-relaxed">
                    This iconic bronze depicts Shiva in his cosmic dance form
                    within a ring of fire. With four arms displaying various
                    mudras, one leg raised in dance, and the other crushing the
                    demon of ignorance, it represents the eternal cycle of
                    creation, preservation, and destruction.
                  </p>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium text-amber-800 mb-2">
                        Technical Details
                      </h4>
                      <ul className="text-sm space-y-1">
                        <li>
                          <span className="font-medium">Material:</span> Bronze
                          (lost-wax casting)
                        </li>
                        <li>
                          <span className="font-medium">Height:</span> 68.3 cm
                        </li>
                        <li>
                          <span className="font-medium">Origin:</span> Tamil
                          Nadu
                        </li>
                        <li>
                          <span className="font-medium">Style:</span> Classical
                          Chola
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium text-amber-800 mb-2">
                        Historical Significance
                      </h4>
                      <p className="text-sm leading-relaxed">
                        Represents the pinnacle of Chola bronze casting and
                        Hindu philosophical concepts. The cosmic dance
                        symbolizes the universe's rhythm and has become an
                        internationally recognized symbol of Indian culture and
                        spirituality.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mughal Miniature Painting */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-stone-200/50 overflow-hidden">
            <div className="grid lg:grid-cols-3 gap-0">
              <div className="lg:col-span-1 bg-gradient-to-br from-amber-100 to-stone-100 p-8 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-48 h-64 mx-auto rounded-lg shadow-md bg-gradient-to-br from-rose-200 to-stone-300 flex items-center justify-center relative overflow-hidden">
                    <img
                      src="https://d7hftxdivxxvm.cloudfront.net/?quality=80&resize_to=width&src=https%3A%2F%2Fd32dm0rphc51dk.cloudfront.net%2FKj5yyyO7FxiJ9ObwJFSXSQ%2Fnormalized.jpg&width=450"
                      alt="Mughal Miniature Painting"
                      className="absolute inset-0 w-full h-full object-cover rounded-lg"
                      onLoad={(e: React.SyntheticEvent<HTMLImageElement>) => {
                        const target = e.currentTarget;
                        const container = target.parentElement;
                        if (container) {
                          const fallback = container.querySelector(
                            ".fallback-content"
                          ) as HTMLElement;
                          if (fallback) fallback.style.display = "none";
                        }
                      }}
                      onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                    <div className="fallback-content text-center p-4 z-10">
                      <div className="text-4xl mb-2">🎨</div>
                      <div className="text-sm font-medium text-stone-700">
                        Mughal Miniature
                      </div>
                      <div className="text-xs text-stone-600">17th Century</div>
                      <div className="text-xs text-stone-500">
                        Cloudfront CDN
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-stone-500 mt-2 font-light">
                    Artistic Representation
                  </p>
                </div>
              </div>
              <div className="lg:col-span-2 p-8">
                <div className="flex items-center mb-4">
                  <span className="bg-rose-200 text-rose-800 px-3 py-1 rounded-full text-sm font-medium">
                    ~17th Century CE
                  </span>
                  <span className="ml-4 text-stone-600 font-light">
                    Mughal Empire
                  </span>
                </div>
                <h3 className="text-3xl font-light text-amber-900 mb-4">
                  Mughal Miniature Painting
                </h3>
                <div className="space-y-4 text-stone-700">
                  <p className="leading-relaxed">
                    Mughal miniature paintings represent the synthesis of
                    Persian, Indian, and European artistic traditions. These
                    exquisitely detailed works feature rich colors, intricate
                    patterns, and sophisticated techniques that documented court
                    life, historical events, and literary works with
                    unprecedented detail.
                  </p>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium text-amber-800 mb-2">
                        Technical Details
                      </h4>
                      <ul className="text-sm space-y-1">
                        <li>
                          <span className="font-medium">Material:</span>{" "}
                          Watercolor on paper
                        </li>
                        <li>
                          <span className="font-medium">Techniques:</span>{" "}
                          Multiple glazing layers
                        </li>
                        <li>
                          <span className="font-medium">Colors:</span> Natural
                          pigments, gold leaf
                        </li>
                        <li>
                          <span className="font-medium">Style:</span>{" "}
                          Indo-Persian synthesis
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium text-amber-800 mb-2">
                        Historical Significance
                      </h4>
                      <p className="text-sm leading-relaxed">
                        Represents the cultural fusion under Mughal patronage
                        and influenced Indian painting traditions for centuries.
                        These works provide detailed documentation of Mughal
                        court culture, fashion, architecture, and social
                        customs.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
