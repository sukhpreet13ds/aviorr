"use client";

import PolicyPageLayout from "@/components/PolicyPageLayout";
import { useWebsiteSettings } from "@/lib/useWebsiteSettings";
import { useLanguage } from "@/context/LanguageContext";

export default function TermsConditionsPage() {
  const siteSettings = useWebsiteSettings();
  const { lang } = useLanguage();

  if (lang === "AR") {
    return (
      <PolicyPageLayout title="الشروط والأحكام" updatedAt="آخر تحديث: 27 نوفمبر 2026">
        <p>
          مرحباً بك في Aviorr. تحكم هذه الشروط والأحكام وصولك إلى موقعنا الإلكتروني واستخدامه وشراء المنتجات المعروضة من خلاله.
        </p>
        <p>من خلال الوصول إلى موقعنا الإلكتروني أو تقديم طلب، فإنك توافق على الالتزام بهذه الشروط.</p>

        <h2>1. معلومات عامة</h2>
        <p>تدير Aviorr متجراً إلكترونياً يقدم منتجات عطور السيارات والزيوت العطرية والملحقات ذات الصلة.</p>
        <p>نحتفظ بالحق في تعديل أو تحديث أو إيقاف أي منتج أو خدمة أو ميزة في الموقع دون إشعار مسبق.</p>

        <h2>2. معلومات المنتجات</h2>
        <p>نبذل قصارى جهدنا لعرض أوصاف وصور ومواصفات وأسعار دقيقة للمنتجات. ومع ذلك:</p>
        <ul>
          <li>قد تختلف ألوان المنتجات الفعلية وتغليفها قليلاً بسبب التصوير وإعدادات الشاشة.</li>
          <li>قد تختلف تجربة العطور والروائح حسب التفضيلات الشخصية والظروف البيئية.</li>
          <li>قد يتغير توفر المنتجات دون إشعار مسبق.</li>
          <li>نحتفظ بالحق في تصحيح أي أخطاء أو عدم دقة في معلومات المنتجات.</li>
        </ul>

        <h2>3. الأسعار والمدفوعات</h2>
        <p>
          تُعرض جميع أسعار المنتجات بالدرهم الإماراتي (AED)، ما لم يُنص على خلاف ذلك. وتُعرض الضرائب المطبقة ورسوم الشحن والرسوم الأخرى أثناء إتمام الطلب حيثما ينطبق ذلك.
        </p>
        <p>
          نحتفظ بالحق في تغيير أسعار المنتجات في أي وقت. السعر المطبق على طلبك هو السعر المعروض وقت الشراء. وتخضع الطلبات لتأكيد الدفع الناجح أو إجراءات الدفع عند الاستلام، إن توفرت.
        </p>

        <h2>4. الطلبات والقبول</h2>
        <p>
          بعد تقديم الطلب، قد تتلقى تأكيداً عبر البريد الإلكتروني أو الرسائل النصية أو قنوات التواصل الأخرى. لا يعني تأكيد الطلب بالضرورة القبول النهائي للطلب.
        </p>
        <p>تحتفظ Aviorr بالحق في إلغاء أو رفض الطلب في حالات مثل:</p>
        <ul>
          <li>عدم توفر المنتج.</li>
          <li>خطأ في التسعير أو معلومات العرض.</li>
          <li>الاشتباه في نشاط احتيالي.</li>
          <li>بيانات عميل غير مكتملة أو غير دقيقة.</li>
          <li>أسباب تشغيلية أو قانونية مشروعة أخرى.</li>
        </ul>
        <p>إذا تم استلام الدفع بالفعل لطلب ملغى، فسيتم رد المبلغ المستحق.</p>

        <h2>5. الشحن والتوصيل</h2>
        <p>
          تتم معالجة الطلبات وشحنها وفقاً لسياسة الشحن الخاصة بنا. مواعيد التوصيل تقديرية وقد تختلف حسب موقع التوصيل وتوفر شركة الشحن والظروف الجوية والظروف الخارجة عن إرادتنا.
        </p>

        <h2>6. الاسترجاع والاسترداد</h2>
        <p>
          يخضع الاسترجاع والاستبدال والاسترداد لسياسة الاسترجاع والاسترداد الخاصة بنا. يُطلب من العملاء مراجعة تلك السياسة قبل تقديم الطلب.
        </p>

        <h2>7. استخدام المنتج والسلامة</h2>
        <p>يجب على العملاء اتباع التعليمات والاحتياطات المرفقة مع كل منتج.</p>
        <p>بالنسبة لمنتجات عطور السيارات والزيوت العطرية:</p>
        <ul>
          <li>استخدم المنتجات للغرض المخصص لها فقط.</li>
          <li>أبقِ المنتجات بعيدة عن متناول الأطفال والحيوانات الأليفة.</li>
          <li>تجنب ملامسة العينين والجلد مباشرة ما لم يكن المنتج مخصصاً لذلك.</li>
          <li>أبقِ المنتجات بعيدة عن اللهب والحرارة الزائدة ومصادر الاشتعال حيثما ينطبق.</li>
          <li>لا تستهلك الزيوت العطرية أو أي منتجات غير صالحة للأكل.</li>
          <li>اتبع التعليمات الخاصة بكل منتج فيما يتعلق بالتركيب والاستخدام داخل المركبات.</li>
        </ul>
        <p>
          لا تتحمل Aviorr مسؤولية الأضرار الناتجة عن الاستخدام غير السليم أو سوء الاستخدام أو عدم اتباع تعليمات المنتج، مع مراعاة قوانين حماية المستهلك المعمول بها.
        </p>

        <h2>8. الملكية الفكرية</h2>
        <p>
          جميع محتويات الموقع، بما في ذلك العلامات التجارية والشعارات والصور والرسومات وأوصاف المنتجات والتصاميم والمواد الأخرى، مملوكة لـ Aviorr أو المرخصين لها ما لم يُذكر خلاف ذلك. لا يجوز لك نسخ أو توزيع أو تعديل أو استخدام أي محتوى تجارياً دون إذن كتابي مسبق.
        </p>

        <h2>9. تحديد المسؤولية</h2>
        <p>
          إلى الحد الذي يسمح به القانون المعمول به، لا تتحمل Aviorr مسؤولية الخسائر غير المباشرة أو التبعية الناشئة عن استخدام موقعنا أو منتجاتنا. لا يستثني أي بند في هذه الشروط أو يحد من أي حقوق مستهلك لا يمكن استثناؤها قانونياً.
        </p>

        <h2>10. مسؤوليات المستخدم</h2>
        <ul>
          <li>تقديم معلومات دقيقة وكاملة.</li>
          <li>استخدام الموقع لأغراض قانونية فقط.</li>
          <li>تجنب الطلبات الاحتيالية أو الأنشطة غير المصرح بها.</li>
          <li>عدم التدخل في أمان الموقع أو وظائفه.</li>
        </ul>

        <h2>11. التغييرات على الشروط</h2>
        <p>
          يجوز لـ Aviorr مراجعة هذه الشروط والأحكام من وقت لآخر. سيتم نشر الشروط المحدثة على هذه الصفحة. ويشكل استمرار استخدام الموقع بعد نشر التغييرات قبولاً للشروط المعدلة، إلى الحد الذي يسمح به القانون.
        </p>

        <h2>12. القانون الحاكم والاختصاص القضائي</h2>
        <p>
          تخضع هذه الشروط والأحكام لقوانين دولة الإمارات العربية المتحدة. وتخضع أي نزاعات لاختصاص المحاكم المختصة في الولاية القضائية المعمول بها وفقاً للقانون المعمول به.
        </p>

        <h2>13. معلومات التواصل</h2>
        <p>
          العلامة التجارية: Aviorr
          <br />
          البريد الإلكتروني: {siteSettings.email}
          <br />
          الهاتف: {siteSettings.phone}
        </p>
      </PolicyPageLayout>
    );
  }

  return (
    <PolicyPageLayout title="Terms & Conditions" updatedAt="Last Updated: November 27, 2026">
      <p>
        Welcome to Aviorr. These Terms &amp; Conditions govern your access to and
        use of our website and the purchase of products offered through it.
      </p>
      <p>
        By accessing our website or placing an order, you agree to comply with
        these terms.
      </p>

      <h2>1. General Information</h2>
      <p>
        Aviorr operates an online store offering automotive fragrance products,
        car perfumes, aroma oils, and related accessories.
      </p>
      <p>
        We reserve the right to modify, update, or discontinue any product,
        service, or website feature without prior notice.
      </p>

      <h2>2. Product Information</h2>
      <p>
        We make every effort to display accurate product descriptions, images,
        specifications, and pricing. However:
      </p>
      <ul>
        <li>
          Actual product colours and packaging may vary slightly due to
          photography and screen settings.
        </li>
        <li>
          Product fragrances and aroma experiences may differ depending on
          individual preferences and environmental conditions.
        </li>
        <li>Product availability may change without prior notice.</li>
        <li>We reserve the right to correct any errors or inaccuracies in product information.</li>
      </ul>

      <h2>3. Pricing and Payments</h2>
      <p>
        All product prices are displayed in UAE Dirhams (AED), unless otherwise
        specified. Applicable taxes, shipping charges, and other fees will be
        displayed during checkout wherever applicable.
      </p>
      <p>
        We reserve the right to change product prices at any time. The price
        applicable to your order will be the price displayed at the time of
        purchase. Orders are subject to successful payment confirmation or the
        applicable cash-on-delivery process, if available.
      </p>

      <h2>4. Orders and Acceptance</h2>
      <p>
        After placing an order, you may receive an order confirmation through
        email, SMS, or other communication channels. Order confirmation does not
        necessarily mean that the order has been finally accepted.
      </p>
      <p>Aviorr reserves the right to cancel or refuse an order in cases such as:</p>
      <ul>
        <li>Product unavailability.</li>
        <li>Incorrect pricing or listing information.</li>
        <li>Suspected fraudulent activity.</li>
        <li>Incomplete or inaccurate customer details.</li>
        <li>Other legitimate operational or legal reasons.</li>
      </ul>
      <p>
        If payment has already been received for a cancelled order, the
        applicable refund will be processed.
      </p>

      <h2>5. Shipping and Delivery</h2>
      <p>
        Orders will be processed and shipped according to our Shipping Policy.
        Delivery timelines are estimates and may vary depending on the delivery
        location, courier availability, weather conditions, and other
        circumstances beyond our control.
      </p>

      <h2>6. Returns and Refunds</h2>
      <p>
        Returns, replacements, and refunds are governed by our Return and Refund
        Policy. Customers are requested to review that policy before placing an
        order.
      </p>

      <h2>7. Product Usage and Safety</h2>
      <p>Customers must follow the instructions and precautions provided with each product.</p>
      <p>For automotive fragrance products and aroma oils:</p>
      <ul>
        <li>Use products only for their intended purpose.</li>
        <li>Keep products away from children and pets.</li>
        <li>Avoid direct contact with eyes and skin unless specifically intended for such use.</li>
        <li>Keep products away from flames, excessive heat, and ignition sources where applicable.</li>
        <li>Do not consume fragrance oils or other non-edible products.</li>
        <li>Follow the product-specific instructions regarding placement and usage inside vehicles.</li>
      </ul>
      <p>
        Aviorr shall not be responsible for damage resulting from improper use,
        misuse, or failure to follow product instructions, subject to applicable
        consumer protection laws.
      </p>

      <h2>8. Intellectual Property</h2>
      <p>
        All website content, including brand names, logos, images, graphics,
        product descriptions, designs, and other materials, belongs to Aviorr or
        its respective licensors unless otherwise stated. You may not reproduce,
        distribute, modify, or commercially use any website content without prior
        written permission.
      </p>

      <h2>9. Limitation of Liability</h2>
      <p>
        To the extent permitted by applicable law, Aviorr shall not be liable for
        indirect or consequential losses arising from the use of our website or
        products. Nothing in these Terms excludes or limits any consumer rights
        or liabilities that cannot legally be excluded under applicable law.
      </p>

      <h2>10. User Responsibilities</h2>
      <ul>
        <li>Provide accurate and complete information.</li>
        <li>Use the website only for lawful purposes.</li>
        <li>Avoid fraudulent orders or unauthorized activities.</li>
        <li>Not interfere with the security or functionality of the website.</li>
      </ul>

      <h2>11. Changes to Terms</h2>
      <p>
        Aviorr may revise these Terms &amp; Conditions from time to time. Updated
        terms will be published on this page. Continued use of the website after
        changes are published constitutes acceptance of the revised terms, to the
        extent permitted by law.
      </p>

      <h2>12. Governing Law and Jurisdiction</h2>
      <p>
        These Terms &amp; Conditions shall be governed by the laws of the United Arab Emirates. Any
        disputes shall be subject to the jurisdiction of the competent courts in
        the applicable jurisdiction, subject to applicable law.
      </p>

      <h2>13. Contact Information</h2>
      <p>
        Brand: Aviorr
        <br />
        Email: {siteSettings.email}
        <br />
        Phone: {siteSettings.phone}
      </p>
    </PolicyPageLayout>
  );
}
