import { Artwork } from "../../components/Artwork";
import { Sprig } from "../../components/Sprig";

export function Story() {
  return (
    <>
      <section class="page-head">
        <div class="container narrow">
          <p class="eyebrow">Our story</p>
          <h1>A quiet bakery on Mill Lane</h1>
          <p class="lead">
            BANELLA began in 2026 with one starter, one oven, and a simple idea:
            make bread slowly enough that it tastes like something.
          </p>
        </div>
      </section>

      <section class="section-tight">
        <div class="container split split-top">
          <div class="split-art">
            <Artwork tint="rye" label="A seeded rye loaf cooling on a rack" />
          </div>
          <div class="prose">
            <h2>The starter</h2>
            <p>
              Our starter lives in a ceramic jar by the window. We feed it every
              morning and let it work overnight. That long ferment is what gives
              the bread its gentle tang, open crumb, and crust that crackles as
              it cools.
            </p>

            <h2>The ingredients</h2>
            <p>
              Stone-milled flour, water, sea salt, and time. Sweet bakes use
              cultured butter, real vanilla, and fruit from the market. We keep
              the list short on purpose.
            </p>

            <h2>The shop</h2>
            <p>
              We bake Thursday through Sunday and sell until the shelves are
              empty. Orders are collected online and picked up at the bakery
              door, where the brass bell is waiting.
            </p>
          </div>
        </div>
      </section>

      <section class="section section-sage section-quiet">
        <Sprig className="quiet-sprig" />
        <div class="container narrow center">
          <p class="eyebrow">Sourdough bread and more</p>
          <h2>
            Good bread is mostly patience. We are happy to wait.
          </h2>
          <a class="btn btn-secondary btn-on-dark" href="#/menu">
            Explore the menu
          </a>
        </div>
      </section>
    </>
  );
}
