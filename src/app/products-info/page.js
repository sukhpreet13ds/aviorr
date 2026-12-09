"use client";

import PolicyPageLayout from "@/components/PolicyPageLayout";
import { useLanguage } from "@/context/LanguageContext";

export default function ProductsInfoPage() {
  const { lang } = useLanguage();

  if (lang === "AR") {
    return (
      <PolicyPageLayout
        title="معلومات المنتجات"
        updatedAt="علامة عطور السيارات · الإمارات · الأسعار بالدرهم الإماراتي · توصيل خلال 24 ساعة في الإمارات"
      >
        <h2>1. فئات المنتجات</h2>
        <ul>
          <li>
            <strong>أجهزة التعطير</strong> — Nexo و Onyx (4 معطرات سيارات ذكية إجمالاً)
          </li>
          <li>
            <strong>عبوات العطور</strong> — عطور مميزة، زيت عطري 20 مل، صُنع في دبي
          </li>
        </ul>

        <h2>2. أجهزة التعطير</h2>
        <div className="admin-table-wrap" style={{ marginBottom: 16 }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>المنتج</th>
                <th>اللون</th>
                <th>العطر المرفق</th>
                <th>الضمان</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>Nexo Black</strong></td><td>أسود</td><td>Tuscan Smoke</td><td>12 شهراً</td></tr>
              <tr><td><strong>Nexo White</strong></td><td>أبيض</td><td>White Haven</td><td>12 شهراً</td></tr>
              <tr><td><strong>Onyx Black</strong></td><td>أسود</td><td>Apex Prime</td><td>12 شهراً</td></tr>
              <tr><td><strong>Onyx Silver</strong></td><td>فضي</td><td>Midnight Ember</td><td>12 شهراً</td></tr>
            </tbody>
          </table>
        </div>
        <p>يشمل كل جهاز عطراً واحداً. وتُباع العطور السبعة الأخرى بشكل منفصل كعبوات إعادة تعبئة.</p>

        <h2>3. المواصفات التقنية</h2>
        <div className="admin-table-wrap" style={{ marginBottom: 16 }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>المواصفة</th>
                <th>Nexo</th>
                <th>Onyx</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>الأبعاد</strong></td><td>73 × 73 × 151 مم</td><td>73 × 73 × 151 مم</td></tr>
              <tr><td><strong>الوزن</strong></td><td>0.3 كجم</td><td>0.33 كجم</td></tr>
              <tr><td><strong>الطاقة</strong></td><td>5 واط</td><td>5 واط</td></tr>
              <tr><td><strong>المدخل</strong></td><td>Type-C، 5 فولت</td><td>Type-C، 5 فولت</td></tr>
              <tr><td><strong>سعة الزيت</strong></td><td>زجاجة 20 مل</td><td>زجاجة 20 مل</td></tr>
              <tr><td><strong>التغطية</strong></td><td>10–50 م²</td><td>10–50 م²</td></tr>
              <tr><td><strong>التحكم</strong></td><td>أزرار على الجهاز وتطبيق Scent Lab (iOS و Android، بلوتوث)</td><td>أزرار على الجهاز وتطبيق Scent Lab (iOS و Android، بلوتوث)</td></tr>
            </tbody>
          </table>
        </div>

        <h2>4. محتويات الصندوق</h2>
        <ul>
          <li>معطر سيارة مع زجاجة (يتضمن العطر المختار)</li>
          <li>كابل Type-C USB × 1</li>
          <li>بطاقة ما بعد البيع × 1</li>
          <li>دليل المستخدم × 1</li>
        </ul>

        <h2>5. الميزات ومستويات التركيز</h2>
        <ul>
          <li><strong>تحكم ذكي عبر التطبيق</strong> — يتيح تطبيق Scent Lab التشغيل والوضع الاحتياطي بلمسة واحدة، وتغيير لون الإضاءة المحيطية، والجدول المخصص، وضبط وقت التشغيل (5–60 ثانية) ووقت التوقف (90–600 ثانية)، وإعادة تسمية جهازك.</li>
          <li><strong>ثلاثة مستويات لتركيز العطر</strong> — منخفض، متوسط، وعالي، يتم التبديل بينها بزر واحد.</li>
          <li><strong>إضاءة محيطية</strong> — تتنقل بين الأبيض والأصفر والأزرق مع تأثيرات تنفس، أو يتم إطفاؤها.</li>
          <li><strong>وضعان للتشغيل</strong> — وضع السيارة (إضاءة زرقاء قيد التشغيل) ووضع المنزل (مؤقت إيقاف تلقائي لمدة ساعة أو ساعتين أو 4 ساعات أو تشغيل مستمر).</li>
          <li><strong>إعادة تعبئة سهلة</strong> — اسحب رأس البخاخ لأعلى، وفك الزجاجة، واملأها بالزيت، وأعد تركيبها.</li>
          <li><strong>استهلاك منخفض جداً للزيت</strong> — حوالي 0.02 جم/ساعة على المنخفض، و0.05 جم/ساعة على المتوسط، و0.13 جم/ساعة على العالي.</li>
          <li><strong>يعمل بالزيوت العطرية/الأساسية النقية فقط</strong> — ليس للترطيب؛ لا تضف الماء.</li>
          <li><strong>يعمل بمنفذ Type-C</strong> — مع تنبيهات صوتية وخيار إعادة ضبط المصنع.</li>
        </ul>

        <div className="admin-table-wrap" style={{ marginBottom: 16 }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>المستوى</th>
                <th>مدة الرذاذ</th>
                <th>التوقف</th>
                <th>استهلاك الزيت (جم/ساعة)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>منخفض</strong></td><td>5 ثوانٍ</td><td>300 ثانية</td><td>0.02</td></tr>
              <tr><td><strong>متوسط</strong></td><td>10 ثوانٍ</td><td>260 ثانية</td><td>0.05</td></tr>
              <tr><td><strong>عالي</strong></td><td>20 ثانية</td><td>180 ثانية</td><td>0.13</td></tr>
            </tbody>
          </table>
        </div>

        <h2>6. تجربة العطور</h2>
        <p>
          صُممت كل عبوة إعادة تعبئة بحجم 20 مل من Aviorr في دبي لتقديم تجربة عطرية متوازنة وثابتة داخل سيارتك أو مساحتك الخاصة. بفضل تقنية الرذاذ الدقيق، ينتشر العطر بنعومة وانتظام دون إثقال الحواس، ليمنح كل رحلة طابعاً فاخراً يدوم طويلاً.
        </p>

        <h2>7. التوصيل والضمان</h2>
        <ul>
          <li><strong>التوصيل:</strong> توصيل خلال 24 ساعة في جميع أنحاء الإمارات.</li>
          <li><strong>الضمان:</strong> 12 شهراً على أجهزة Nexo و Onyx من تاريخ الشراء. ينطبق على الأجهزة الجديدة فقط ويشمل الإصلاح وقطع الغيار المجانية (لا يشمل الزيوت العطرية).</li>
          <li>مطلوب بطاقة الضمان والفاتورة لطلبات الصيانة.</li>
          <li><strong>ما لا يشمله الضمان:</strong> الحوادث، سوء الاستخدام، الإصلاحات أو التعديلات غير المصرح بها، أضرار الشحن، فقدان بطاقة الضمان، وعدم التنظيف المنتظم.</li>
        </ul>

        <h2>8. العناية والسلامة</h2>
        <ul>
          <li>أبقِ الجهاز في وضع مستقيم بعد التعبئة. لا تقم بإمالته أو قلبه.</li>
          <li>أفرغ زجاجة الزيت قبل النقل لمنع التسرب.</li>
          <li>لا تقم بتغطية الجهاز أثناء التشغيل. أبعد مقابس الطاقة والمحولات عن مخرج الرذاذ.</li>
          <li>يُحفظ بعيداً عن متناول الأطفال والحيوانات الأليفة. يُخزن في مكان بارد وجاف.</li>
          <li>لا تبتلع الزيت. إذا لامس العينين، اشطفهما بالماء واطلب المساعدة الطبية إذا استمر التهيج.</li>
          <li><strong>التنظيف:</strong> إذا لم يُستخدم لفترة طويلة، ضع كحولاً صناعياً بنسبة 95% في الزجاجة الفارغة وشغّل الجهاز لمدة 10–15 دقيقة، ثم أطفئه واسكب الكحول. كرر ذلك كل 1–2 شهر.</li>
        </ul>
      </PolicyPageLayout>
    );
  }

  return (
    <PolicyPageLayout
      title="Products Info"
      updatedAt="Automotive fragrance brand · UAE · Prices in AED · 24-Hour UAE Delivery"
    >
      <h2>1. Product Categories</h2>
      <ul>
        <li>
          <strong>Diffuser Machines</strong> — Nexo and Onyx (4 smart car scent diffusers in total)
        </li>
        <li>
          <strong>Fragrance Refills</strong> — Signature fragrances, 20ml aroma oil, made in Dubai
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

      <h2>6. Fragrance Experience</h2>
      <p>
        Each 20ml Aviorr aroma oil refill is crafted in Dubai to deliver a balanced, long-lasting scent experience inside your vehicle or personal space. Paired with precision micro-mist diffusion, the fragrance disperses smoothly and evenly without overwhelming the senses - turning every drive into an effortless moment of luxury.
      </p>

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
