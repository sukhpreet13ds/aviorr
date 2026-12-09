"use client";

import PolicyPageLayout from "@/components/PolicyPageLayout";
import { useWebsiteSettings } from "@/lib/useWebsiteSettings";
import { useLanguage } from "@/context/LanguageContext";

export default function ReturnRefundPolicyPage() {
  const siteSettings = useWebsiteSettings();
  const { lang } = useLanguage();

  if (lang === "AR") {
    return (
      <PolicyPageLayout title="سياسة الاسترجاع والاسترداد" updatedAt="آخر تحديث: 27 نوفمبر 2026">
        <p>
          في Aviorr، رضا العملاء مهم جداً لنا. نحرص على وصول منتجات عطور السيارات والزيوت العطرية والإكسسوارات إليك بحالة ممتازة.
        </p>
        <p>إذا واجهت أي مشكلة في طلبك، توضح هذه السياسة كيفية التعامل مع الاسترجاع والاستبدال واسترداد المبالغ.</p>

        <h2>1. أهلية الاسترجاع</h2>
        <p>قد يكون المنتج مؤهلاً للاسترجاع أو الاستبدال في الحالات التالية:</p>
        <ul>
          <li>استلام منتج تالف.</li>
          <li>استلام منتج معيب أو لا يعمل.</li>
          <li>استلام منتج غير صحيح لا يطابق طلبك.</li>
          <li>نقص عنصر من طلبك.</li>
        </ul>
        <p>لمساعدتنا في حل المشكلة، يرجى الإبلاغ عنها خلال 48 ساعة من استلام طلبك.</p>

        <h2>2. المنتجات غير القابلة للاسترجاع</h2>
        <p>
          نظراً لطبيعة منتجات العطور والروائح، قد لا تكون بعض العناصر مؤهلة للاسترجاع أو الاستبدال بمجرد فتحها أو استخدامها. المنتجات التالية غير مؤهلة عموماً للاسترجاع ما لم تكن تالفة أو معيبة أو غير صحيحة أو مشمولة بقوانين حماية المستهلك المعمول بها:
        </p>
        <ul>
          <li>عطور السيارات المفتوحة أو المستخدمة.</li>
          <li>زجاجات العطور والزيوت العطرية المفتوحة.</li>
          <li>المنتجات ذات الأختام التالفة أو المزالة أو التي تم العبث بها.</li>
          <li>المنتجات التالفة بسبب سوء التعامل أو الاستخدام من قبل العميل.</li>
          <li>المنتجات المرتجعة بدون عبوتها الأصلية أو ملحقاتها المرفقة.</li>
        </ul>
        <p>
          قد يُنظر في استرجاع المنتجات غير المفتوحة وفقاً للموافقة وشروط الاسترجاع الخاصة بكل منتج. لا يحد أي شيء في هذه السياسة من حقوقك القانونية كمستهلك.
        </p>

        <h2>3. كيفية طلب الاسترجاع</h2>
        <ul>
          <li>تواصل مع فريق دعم العملاء عبر البريد الإلكتروني أو الهاتف.</li>
          <li>قدّم رقم طلبك وبيانات الاتصال المسجلة.</li>
          <li>اشرح سبب طلب الاسترجاع.</li>
          <li>شارك صوراً أو مقاطع فيديو واضحة توضح المشكلة، إن أمكن.</li>
        </ul>
        <p>سيراجع فريقنا طلبك ويقدم لك التعليمات التالية. يرجى عدم إرسال المنتجات قبل استلام تعليمات الاسترجاع من فريق الدعم.</p>

        <h2>4. المنتجات التالفة أو غير الصحيحة</h2>
        <p>
          إذا استلمت منتجاً تالفاً أو معيباً أو غير صحيح، يرجى إخطارنا خلال 48 ساعة من التوصيل. بعد مراجعة طلبك، قد نقدم منتجاً بديلاً أو استرداداً للمبلغ إلى وسيلة الدفع الأصلية أو حلاً مناسباً آخر حسب الظروف.
        </p>

        <h2>5. سياسة الاسترداد</h2>
        <p>
          بمجرد الموافقة على طلب الاسترجاع أو الاسترداد، سيتم بدء عملية رد المبلغ عبر وسيلة الدفع المستخدمة. قد تستغرق معالجة الاسترداد حوالي 5–10 أيام عمل بعد الموافقة، حسب بوابة الدفع والبنك.
        </p>

        <h2>6. سياسة الإلغاء</h2>
        <p>
          يمكن للعملاء طلب الإلغاء قبل شحن الطلب. وبمجرد شحن الطلب، قد لا يكون الإلغاء ممكناً؛ وفي هذه الحالة يمكنك التواصل مع فريق الدعم للمساعدة وفق سياسة الاسترجاع. إذا تم إلغاء الطلب بنجاح بعد الدفع، فسيُرد المبلغ المستحق عبر وسيلة الدفع الأصلية.
        </p>

        <h2>7. رسوم شحن الاسترجاع</h2>
        <p>
          إذا كان الاسترجاع بسبب منتج تالف أو معيب أو غير صحيح، فستنسق Aviorr ترتيب الاسترجاع أو الاستبدال المناسب. بالنسبة لطلبات الاسترجاع الأخرى المعتمدة، سيتم إبلاغ العميل برسوم شحن الاسترجاع (إن وجدت) قبل المعالجة.
        </p>

        <h2>8. استثناءات الاسترداد</h2>
        <ul>
          <li>تم استخدام المنتج أو تعديله من قبل العميل.</li>
          <li>حدث التلف بسبب سوء التعامل بعد التوصيل.</li>
          <li>لم يستوفِ طلب الاسترجاع شروط الأهلية المطبقة.</li>
          <li>المنتج المرتجع غير مكتمل أو تنقصه ملحقاته الأصلية.</li>
        </ul>
        <p>لا تنطبق هذه الاستثناءات في الحالات التي يفرض فيها القانون المعمول به رد المبلغ أو تعويضاً آخر.</p>

        <h2>9. تواصل مع فريق الدعم</h2>
        <p>
          العلامة التجارية: Aviorr
          <br />
          البريد الإلكتروني: {siteSettings.email}
          <br />
          الهاتف: {siteSettings.phone}
        </p>
        <p>يرجى تضمين رقم طلبك في جميع استفسارات الاسترجاع والاسترداد ليتمكن فريقنا من مساعدتك بكفاءة.</p>
      </PolicyPageLayout>
    );
  }

  return (
    <PolicyPageLayout
      title="Return and Refund Policy"
      updatedAt="Last Updated: November 27, 2026"
    >
      <p>
        At Aviorr, customer satisfaction is important to us. We take care to
        ensure that our automotive fragrance products, car perfumes, aroma oils,
        and accessories reach you in good condition.
      </p>
      <p>
        If you experience any issue with your order, this policy explains how
        returns, replacements, and refunds are handled.
      </p>

      <h2>1. Return Eligibility</h2>
      <p>
        A product may be eligible for return or replacement under the following
        circumstances:
      </p>
      <ul>
        <li>You received a damaged product.</li>
        <li>You received a defective or non-functional product.</li>
        <li>You received an incorrect product that does not match your order.</li>
        <li>Your order is missing an item.</li>
      </ul>
      <p>
        To help us resolve the issue, please report it within 48 hours of
        receiving your order.
      </p>

      <h2>2. Non-Returnable Products</h2>
      <p>
        Due to the nature of fragrance and aroma products, certain items may not
        be eligible for return or exchange once opened or used. The following
        products are generally not eligible for return unless they are damaged,
        defective, incorrect, or otherwise covered by applicable consumer
        protection laws:
      </p>
      <ul>
        <li>Opened or used car perfumes.</li>
        <li>Opened fragrance bottles and aroma oils.</li>
        <li>Products with damaged, removed, or tampered seals.</li>
        <li>Products damaged due to improper handling or usage by the customer.</li>
        <li>Products returned without their original packaging or included accessories.</li>
      </ul>
      <p>
        Unopened products may be considered for return subject to approval and
        the applicable product-specific return conditions. Nothing in this policy
        limits your statutory consumer rights.
      </p>

      <h2>3. How to Request a Return</h2>
      <ul>
        <li>Contact our customer support team through email or phone.</li>
        <li>Provide your order number and registered contact details.</li>
        <li>Explain the reason for your return request.</li>
        <li>Share clear photographs or videos showing the issue, if applicable.</li>
      </ul>
      <p>
        Our team will review your request and provide further instructions. Please
        do not send products back without receiving return instructions from our
        support team.
      </p>

      <h2>4. Damaged or Incorrect Products</h2>
      <p>
        If you receive a damaged, defective, or incorrect product, please notify
        us within 48 hours of delivery. After reviewing your request, we may offer
        a replacement product, a refund to your original payment method, or
        another appropriate resolution depending on the circumstances.
      </p>

      <h2>5. Refund Policy</h2>
      <p>
        Once a return or refund request has been approved, the refund will be
        initiated through the applicable payment method. Refund processing may
        take approximately 5–10 business days after approval, depending on the
        payment gateway, bank, and payment provider.
      </p>

      <h2>6. Cancellation Policy</h2>
      <p>
        Customers may request cancellation before their order has been
        dispatched. Once an order has been shipped, cancellation may no longer be
        possible. In such cases, customers can contact our support team for
        assistance under the applicable return policy. If an order is
        successfully cancelled after payment, the eligible refund will be
        processed through the original payment method.
      </p>

      <h2>7. Return Shipping Charges</h2>
      <p>
        If the return is due to a damaged, defective, or incorrect product,
        Aviorr will coordinate an appropriate return or replacement arrangement.
        For other approved return requests, return shipping charges, if
        applicable, will be communicated to the customer before the return is
        processed.
      </p>

      <h2>8. Refund Exceptions</h2>
      <ul>
        <li>The product has been used or altered by the customer.</li>
        <li>The damage occurred due to improper handling after delivery.</li>
        <li>The return request does not meet the applicable eligibility conditions.</li>
        <li>The returned product is incomplete or missing its original accessories.</li>
      </ul>
      <p>
        These exceptions do not apply where a refund or other remedy is required
        under applicable law.
      </p>

      <h2>9. Contact Our Support Team</h2>
      <p>
        Brand: Aviorr
        <br />
        Email: {siteSettings.email}
        <br />
        Phone: {siteSettings.phone}
      </p>
      <p>
        Please include your order number in all return and refund inquiries so
        our team can assist you efficiently.
      </p>
    </PolicyPageLayout>
  );
}
