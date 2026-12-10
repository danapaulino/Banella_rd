import { Artwork } from "../../components/Artwork";
import { ProductCard } from "../../components/ProductCard";
import { Sprig } from "../../components/Sprig";
import { useDB } from "../../lib/store";

export function Home() {
  const db = useDB();
  const featured = db.products
    .filter((product) => product.featured && product.available)
    .slice(0, 3);

  return (
    <>
      <section class="hero">
        <Sprig className="hero-sprig" />
        <div class="container hero-inner">
          <p class="eyebrow eyebrow-light">Sourdough bread and more</p>
          <h1>
            Baked slowly.
            <br />
            Shared warmly.
          </h1>
          <p class="hero-lead">
            A small-batch bakery in Willow Creek. Long ferments, honest
            ingredients, and bread worth the wait.
          </p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="#/menu">
              Explore the menu
            </a>
            <a class="btn btn-secondary btn-on-dark" href="#/pickup">
              How pickup works
            </a>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-head">
            <div>
              <p class="eyebrow">This week</p>
              <h2>Featured bakes</h2>
            </div>
            <a class="link-arrow" href="#/menu">
              See the full menu →
            </a>
          </div>
          <div class="product-grid">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section class="section section-sage">
        <div class="container split">
          <div class="split-art">
            <Artwork tint="wheat" label="A fresh sourdough loaf" />
          </div>
          <div>
            <p class="eyebrow">Our story</p>
            <h2>Patience is an ingredient.</h2>
            <p>
              Every loaf starts the day before. We feed the starter, mix by
              hand, and let time do the work. Nothing is rushed, and nothing is
              wasted.
            </p>
            <a class="btn btn-secondary" href="#/story">
              Read our story
            </a>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-head">
            <div>
              <p class="eyebrow">Good to know</p>
              <h2>Ordering and pickup</h2>
            </div>
          </div>
          <div class="info-grid">
            <article class="info-card">
              <h3>Order online</h3>
              <p>Choose your bakes and a pickup window. Pay at the door.</p>
              <a href="#/menu">Start an order →</a>
            </article>
            <article class="info-card">
              <h3>Pickup</h3>
              <p>{db.settings.pickupNote}</p>
              <a href="#/pickup">Pickup details →</a>
            </article>
            <article class="info-card">
              <h3>Say hello</h3>
              <p>
                {db.settings.phone}
                <br />
                {db.settings.email}
              </p>
              <a href="#/contact">Contact us →</a>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
