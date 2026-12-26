import { useState } from "react";
import { Droplets } from "lucide-react";

const COPY = {
  English: [
    "100% Filtered Fresh Water",
    "Safe on Skin & Hair — No Salty Well Water",
    "Seashore maintains a 52-cubic underground storage tank filled with paid, filtered fresh water—plus complimentary drinking water and quality meals throughout your stay.",
  ],
  മലയാളം: [
    "100% ഫിൽട്ടർ ചെയ്ത ശുദ്ധജലം",
    "ചർമ്മത്തിനും മുടിക്കും സുരക്ഷിതം — ഉപ്പുവെള്ളമില്ല",
    "സീഷോറിൽ 52 ക്യുബിക് ഭൂഗർഭ ടാങ്കിൽ സംഭരിക്കുന്ന ശുദ്ധമായ ഫിൽട്ടർ ചെയ്ത വെള്ളമാണ് നൽകുന്നത്. കൂടാതെ സൗജന്യ കുടിവെള്ളവും ഗുണമേന്മയുള്ള ഭക്ഷണവും പാക്കേജിൽ ഉൾപ്പെടുന്നു.",
  ],
  हिन्दी: [
    "100% फ़िल्टर्ड ताज़ा पानी",
    "त्वचा और बालों के लिए सुरक्षित — खारा पानी नहीं",
    "सीशोर में 52-क्यूबिक अंडरग्राउंड टैंक से खरीदा हुआ, फ़िल्टर्ड मीठा पानी दिया जाता है—साथ ही पूरे स्टे के दौरान मुफ़्त पीने का पानी और बेहतरीन खाना भी शामिल है।",
  ],
} as const;
const ASK = [
  [
    "Water & meals / पानी और खाना",
    "52-cubic filtered fresh water, complimentary drinking water and three meals.",
    "पानी और खाने की जानकारी चाहिए।",
  ],
  ["Children / बच्चे", "Below 7 stay free. 7 साल से कम उम्र के बच्चे मुफ़्त।", "बच्चों के शुल्क के बारे में बताइए।"],
  [
    "Bangaram / बंगारम",
    "Restricted now; trips are not promised. फिलहाल प्रतिबंधित।",
    "क्या बंगारम जा सकते हैं?",
  ],
  ["Permit / C-Form", "C-Form उपलब्ध है; एंट्री परमिट और फ़ीस अलग है।", "परमिट और C-Form के बारे में बताइए।"],
  ["Scuba / स्कूबा", "Extra charge. अतिरिक्त शुल्क।", "स्कूबा के बारे में बताइए।"],
] as const;

export function FreshWater() {
  const [lang, setLang] = useState<keyof typeof COPY>("English");
  const [badge, head, text] = COPY[lang];
  return (
    <div className="mt-5 rounded-3xl border-2 border-lagoon bg-white/90 p-6">
      <div className="flex flex-wrap gap-2">
        {(Object.keys(COPY) as (keyof typeof COPY)[]).map((l) => (
          <button
            key={l}
            aria-pressed={l === lang}
            onClick={() => setLang(l)}
            className={`rounded-full border border-lagoon px-4 py-2 text-sm font-semibold ${l === lang ? "bg-obsidian text-white" : ""}`}
          >
            {l}
          </button>
        ))}
      </div>
      <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-lagoon-deep">
        <Droplets className="size-5" aria-hidden />
        {badge}
      </p>
      <h3 className="mt-2 font-display text-2xl">{head}</h3>
      <p className="mt-2 text-sm">{text}</p>
    </div>
  );
}

export function QuickAnswers() {
  return (
    <div className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {ASK.map(([t, d, q]) => (
        <div key={t} className="rounded-3xl border border-border bg-white/90 p-5">
          <h3 className="font-semibold">{t}</h3>
          <p className="mt-1 text-sm">{d}</p>
          <a
            className="mt-3 inline-block rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
            target="_blank"
            rel="noopener noreferrer"
            href={`https://wa.me/918368540965?text=${encodeURIComponent(q)}`}
          >
            Ask on WhatsApp
          </a>
        </div>
      ))}
    </div>
  );
}
