import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hooked: photograph credits",
  description: "The photographers, licences and source pages of the photographs on the Hooked website.",
};

const BY2 = ["CC BY 2.0", "https://creativecommons.org/licenses/by/2.0"];
const BYSA4 = ["CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0"];
const CC0 = ["CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en"];
const FILE = "https://commons.wikimedia.org/wiki/File:";

const credits: { author: string; file: string; licence: string[] }[] = [
  { author: "Shixart1985", file: "A_person_is_chopping_bright_orange_carrots.jpg", licence: BY2 },
  { author: "Paul The Writer", file: "Chopped_Vegetables.jpg", licence: CC0 },
  { author: "8joKeaton", file: "Gimbal_8jo_WATANABEhachijo.jpg", licence: BYSA4 },
  { author: "Dalton Charles", file: "Light_photography.jpg", licence: BYSA4 },
  { author: "Nenad Stojkovic", file: "Senior_woman_in_a_business_uniform_near_the_window_makes_a_photo_on_smartphone._Back_view._(51589746489).jpg", licence: BY2 },
  { author: "Lewis Sharman from i dont live in a city :(, England", file: "Skateboarder_grinding_public_bench_2005.jpg", licence: BY2 },
  { author: "Shixart1985", file: "Woman_putting_on_makeup_powder_with_a_brush_and_smiling.jpg", licence: BY2 },
  { author: "Kritzolina", file: "Pottery_at_the_Chokhi_Dhani_Resort_Panchkula_25.jpg", licence: BYSA4 },
  { author: "Aqilla Rahmi", file: "Latte_Art_Coffee.jpg", licence: CC0 },
];

export default function CreditsPage() {
  return (
    <main className="section">
      <div className="wrap stack-4">
        <p><a className="link" href="/">Hooked</a></p>
        <section className="credits-list" id="credits" aria-labelledby="credits-h">
          <h1 id="credits-h">Photograph credits</h1>
          <ul>
            {credits.map((c) => (
              <li key={c.file}>
                <a href={FILE + c.file}>{c.author}</a>, <a href={c.licence[1]}>{c.licence[0]}</a>
              </li>
            ))}
          </ul>
        </section>
        <section className="credits-list" aria-labelledby="media-credits-h">
          <h2 id="media-credits-h">Video and music</h2>
          <ul>
            <li>
              <a href="https://www.pexels.com/video/woman-talking-and-looking-at-camera-8814493/">Woman talking and looking at camera</a>,
              {" "}ANTONI SHKRABA production, <a href="https://www.pexels.com/license/">Pexels licence</a>
            </li>
            <li>
              <a href="https://mixkit.co/free-stock-music/house/">Deep Urban</a>, Eugenio Mininni,
              {" "}<a href="https://mixkit.co/license/#musicFree">Mixkit licence</a>
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
