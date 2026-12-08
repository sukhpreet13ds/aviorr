"use client";

import PolicyPageLayout from "@/components/PolicyPageLayout";

export default function ProductsInfoPage() {
  return (
    <PolicyPageLayout
      title="Products Info"
      updatedAt="Car Perfume Brand · UAE · Prices in AED · 24-Hour UAE Delivery"
    >
      <h2>1. Product Categories</h2>
      <ul>
        <li>
          <strong>Diffuser Machines</strong> — Nexo and Onyx (4 smart car scent diffusers in total)
        </li>
        <li>
          <strong>Fragrance Refills</strong> — 8 signature fragrances, 20ml aroma oil, made in Dubai
        </li>
      </ul>

      <h2>2. Diffuser Machines</h2>
      <div className="admin-table-wrap" style={{ marginBottom: 16 }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Finish</th>
              <th>Fragrance Included</th>
              <th>Warranty</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Nexo Black</strong></td><td>Black</td><td>Tuscan Smoke</td><td>12 months</td></tr>
            <tr><td><strong>Nexo White</strong></td><td>White</td><td>White Haven</td><td>12 months</td></tr>
            <tr><td><strong>Onyx Black</strong></td><td>Black</td><td>Apex Prime</td><td>12 months</td></tr>
            <tr><td><strong>Onyx Silver</strong></td><td>Silver</td><td>Midnight Ember</td><td>12 months</td></tr>
          </tbody>
        </table>
      </div>
      <p>Each machine includes one fragrance. The other 7 fragrances are sold separately as refills.</p>

      <h2>3. Technical Specifications</h2>
      <div className="admin-table-wrap" style={{ marginBottom: 16 }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Specification</th>
              <th>Nexo</th>
              <th>Onyx</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Size</strong></td><td>73 × 73 × 151 mm</td><td>73 × 73 × 151 mm</td></tr>
            <tr><td><strong>Weight</strong></td><td>0.3 kg</td><td>0.33 kg</td></tr>
            <tr><td><strong>Power</strong></td><td>5W</td><td>5W</td></tr>
            <tr><td><strong>Input</strong></td><td>Type-C, 5V</td><td>Type-C, 5V</td></tr>
            <tr><td><strong>Oil Capacity</strong></td><td>20ml bottle</td><td>20ml bottle</td></tr>
            <tr><td><strong>Coverage</strong></td><td>10–50 m²</td><td>10–50 m²</td></tr>
            <tr><td><strong>Control</strong></td><td>Buttons on unit &amp; Scent Lab app (iOS &amp; Android, Bluetooth)</td><td>Buttons on unit &amp; Scent Lab app (iOS &amp; Android, Bluetooth)</td></tr>
          </tbody>
        </table>
      </div>

      <h2>4. What&apos;s in the Box</h2>
      <ul>
        <li>Scent diffuser with bottle (includes the chosen fragrance)</li>
        <li>Type-C USB cable × 1</li>
        <li>After-sales card × 1</li>
        <li>User manual × 1</li>
      </ul>

      <h2>5. Features &amp; Intensity Levels</h2>
      <ul>
        <li><strong>Smart app control</strong> — The Scent Lab app handles one-tap start and standby, ambient light colour, a custom schedule, adjustable running time (5–60 s) and pause time (90–600 s), and renaming your device.</li>
        <li><strong>Three scent intensity levels</strong> — Low, Medium, and High, switched with one button.</li>
        <li><strong>Ambient light</strong> — Cycles through white, yellow, and blue with breathing effects, or turns off.</li>
        <li><strong>Two modes</strong> — Vehicle Mode (blue light on) and Home Mode (auto-off timer of 1 h, 2 h, 4 h, or continuous).</li>
        <li><strong>Easy refill</strong> — Pull up the atomizer head, unscrew the bottle, fill with oil, and reassemble.</li>
        <li><strong>Very low oil use</strong> — About 0.02 g/h at Low, 0.05 g/h at Medium, and 0.13 g/h at High.</li>
        <li><strong>Works with pure essential / aroma oil only</strong> — Not for humidification; do not add water.</li>
        <li><strong>Type-C powered</strong> — With sound prompts and a factory reset option.</li>
      </ul>

      <div className="admin-table-wrap" style={{ marginBottom: 16 }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Level</th>
              <th>Mist On</th>
              <th>Pause</th>
              <th>Oil Use (g/h)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Low</strong></td><td>5 s</td><td>300 s</td><td>0.02</td></tr>
            <tr><td><strong>Medium</strong></td><td>10 s</td><td>260 s</td><td>0.05</td></tr>
            <tr><td><strong>High</strong></td><td>20 s</td><td>180 s</td><td>0.13</td></tr>
          </tbody>
        </table>
      </div>

      <h2>6. Fragrances and Refill Pricing</h2>
      <p>Every refill is a 20ml aroma oil box, made in Dubai. Price: <strong>AED 99</strong> each.</p>
      <div className="admin-table-wrap" style={{ marginBottom: 16 }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Fragrance</th>
              <th>Top Notes</th>
              <th>Middle Notes</th>
              <th>Base Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>White Haven</strong></td><td>White tea, bergamot, crisp apple, cucumber</td><td>White rose, jasmine, aloe, fig</td><td>Cedarwood, sandalwood, musk</td></tr>
            <tr><td><strong>Tuscan Smoke</strong></td><td>Raspberry, saffron, thyme</td><td>Frankincense, jasmine</td><td>Leather, suede, woody notes</td></tr>
            <tr><td><strong>Midnight Ember</strong></td><td>Rose, apricot, patchouli</td><td>Frankincense, raspberry, leather</td><td>Amber, vanilla, musk, oud</td></tr>
            <tr><td><strong>Apex Prime</strong></td><td>Bergamot, black currant, apple, lemon, pink pepper</td><td>Pineapple, patchouli, Moroccan jasmine</td><td>Birch, musk, oak moss, cedarwood</td></tr>
            <tr><td><strong>Velvet Dawn</strong></td><td>Green apple, bergamot, mandarin, ivy</td><td>Jasmine sambac, magnolia, rose, hyacinth</td><td>Musk, vanilla, patchouli, vetiver</td></tr>
            <tr><td><strong>Spiced Silk</strong></td><td>Plum, neroli, star anise, cardamom, green notes</td><td>Jasmine, rose, orange blossom, cashmere, ylang</td><td>Amber, musk</td></tr>
            <tr><td><strong>Golden Noir</strong></td><td>Saffron, jasmine</td><td>Amberwood, ambergris, hedione</td><td>Fir resin, cedar, sugar, oakmoss</td></tr>
            <tr><td><strong>Desert Rain</strong></td><td>Bergamot, pink pepper, davana</td><td>Agarwood, rosemary, white amber</td><td>Leather, Haitian vetiver, musk</td></tr>
          </tbody>
        </table>
      </div>

      <h2>7. Delivery and Warranty</h2>
      <ul>
        <li><strong>Delivery:</strong> 24-hour delivery across the UAE.</li>
        <li><strong>Warranty:</strong> 12 months on Nexo and Onyx machines from the date of purchase. Applies to new machines only and covers repair and free replacement parts (excludes fragrance oils).</li>
        <li>A warranty card and invoice are required for service requests.</li>
        <li><strong>Not covered:</strong> Accidents, misuse, unauthorised repairs or modifications, shipping damage, a missing warranty card, and lack of regular cleaning.</li>
      </ul>

      <h2>8. Care and Safety</h2>
      <ul>
        <li>Keep the device upright after filling. Do not tilt or invert it.</li>
        <li>Empty the oil bottle before transport to prevent leakage.</li>
        <li>Do not cover the device while running. Keep power sockets and adapters away from the mist outlet.</li>
        <li>Keep out of reach of children and pets. Store in a dry, cool place.</li>
        <li>Do not ingest the oil. If it contacts eyes, rinse with water and seek medical help if irritation persists.</li>
        <li><strong>Cleaning:</strong> If unused for a long time, put 95% industrial alcohol in the empty bottle and run the device for 10–15 minutes, then turn off and pour the alcohol out. Repeat every 1–2 months.</li>
      </ul>
    </PolicyPageLayout>
  );
}
