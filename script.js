(() => {
  'use strict';

  /* =========================================================
     أرقام التواصل (سعودية افتراضية) — غيّرها من هنا فقط
     ⚠️ استبدل الأرقام دي برقمك الحقيقي قبل نشر الإعلان
     ========================================================= */
  const CONTACT = {
    main:   { display: '056 123 4567', tel: '+966561234567', wa: '966561234567' },
    riyadh: { display: '050 123 4567', tel: '+966501234567' },
    jeddah: { display: '055 123 4567', tel: '+966551234567' },
    dammam: { display: '053 123 4567', tel: '+966531234567' }
  };
  const WHATSAPP_NUMBER = CONTACT.main.wa;

  // يطبّق الأرقام على كل الروابط والنصوص تلقائياً
  const applyContacts = () => {
    document.querySelectorAll('[data-contact-tel]').forEach(el => {
      const c = CONTACT[el.dataset.contactTel]; if (c) el.setAttribute('href', 'tel:' + c.tel);
    });
    document.querySelectorAll('[data-contact-text]').forEach(el => {
      const c = CONTACT[el.dataset.contactText]; if (c) el.textContent = c.display;
    });
    document.querySelectorAll('[data-contact-wa]').forEach(el => {
      const c = CONTACT[el.dataset.contactWa]; if (c && c.wa) el.setAttribute('href', 'https://wa.me/' + c.wa);
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', applyContacts);
  else applyContacts();
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let prefersReduced = motionQuery.matches;
  let currentLang = 'ar';

  /* =========================================================
     1. Translations & Domain Data (AR / EN)
     ========================================================= */
  const I18N = {
    ar: {
      brand_name: 'رعاية للصيانة',
      brand_sub: 'للصيانة والخدمات المنزلية',
      brand_cities: 'الرياض • جدة • الدمام',
      nav_services: 'الخدمات',
      nav_booking: 'اطلب خدمة',
      nav_coverage: 'التغطية',
      nav_calculator: 'حاسبة السعر',
      nav_offers: 'العروض',
      nav_faq: 'الأسئلة',
      nav_order_now: 'اطلب الآن',
      hero_pill: 'استجابة فورية في الرياض وجدة والدمام',
      hero_title_prefix: 'حلول احترافية في',
      hero_subtitle: 'فنيون معتمدون يصلون لباب منزلك خلال 60 دقيقة، بأحدث المعدات وأسعار شفافة تدفعها بعد إتمام الخدمة ورضاك التام.',
      trust_1: 'ضمان حقيقي 30 يوماً',
      trust_2: 'وصول خلال 60 دقيقة',
      trust_3: 'الدفع بعد انتهاء الخدمة',
      hero_btn_full: 'احجز خدمة الآن',
      hero_btn_calc: 'احسب التكلفة',
      quick_title: 'طلب سريع في 30 ثانية',
      quick_sub: 'اختر خدمتك وسيتواصل معك المنسق فوراً',
      label_service: 'الخدمة المطلوبة',
      label_city: 'المدينة',
      label_district: 'الحي',
      label_time: 'الموعد المفضل',
      label_name: 'الاسم الكريم',
      label_phone: 'رقم الجوال',
      label_notes: 'ملاحظات إضافية (اختياري)',
      quick_submit: 'إرسال الطلب الفوري',
      quick_done_title: 'تم استلام طلبك بنجاح!',
      quick_wa_open: 'تأكيد مباشر عبر واتساب',
      srv_ac: 'صيانة وتنظيف تكييف',
      srv_plumbing: 'سباكة',
      srv_electricity: 'كهرباء',
      srv_cleaning: 'تنظيف منازل',
      srv_pest: 'مكافحة حشرات',
      srv_moving: 'نقل أثاث',
      srv_painting: 'دهانات',
      srv_insulation: 'عزل أسطح',
      city_riyadh: 'الرياض',
      city_jeddah: 'جدة',
      city_dammam: 'الدمام',
      mq_1: 'ضمان 30 يوماً',
      mq_2: 'فنيون معتمدون',
      mq_3: 'دفع بعد الخدمة',
      mq_4: 'وصول خلال 60 دقيقة',
      mq_5: 'أسعار واضحة بدون رسوم خفية',
      mq_6: 'خدمة 24 ساعة في الرياض وجدة والدمام',
      services_tag: 'خدماتنا المتكاملة',
      services_title: 'كل ما يحتاجه منزلك تحت سقف واحد',
      services_desc: 'اختر الخدمة المطلوبة ليتم تعبئتها مباشرة في نموذج الطلب، بأسعار تبدأ من أرقام واضحة.',
      starts_from: 'يبدأ من',
      choose_btn: 'اختر الخدمة ←',
      price_99: '99 ريال',
      price_89: '89 ريال',
      price_149: '149 ريال',
      price_179: '179 ريال',
      price_349: '349 ريال',
      price_299: '299 ريال',
      price_399: '399 ريال',
      srv_ac_title: 'صيانة وتنظيف تكييف',
      srv_ac_desc: 'تركيب، غسيل سبليت ومركزي، شحن فريون، وفحص شامل بأعلى كفاءة تبريد.',
      srv_plumbing_title: 'أعمال السباكة',
      srv_plumbing_desc: 'كشف التسربات إلكترونياً، تسليك المجاري، وتركيب السخانات والأدوات الصحية.',
      srv_elec_title: 'الصيانة الكهربائية',
      srv_elec_desc: 'إصلاح الأعطال والالتماس، فحص القواطع، وتركيب الإنارة الذكية والمفاتيح.',
      srv_clean_title: 'تنظيف المنازل والفلل',
      srv_clean_desc: 'تنظيف عميق بالبخار، غسيل المجالس والكنب، وتعقيم شامل بمواد آمنة.',
      srv_pest_title: 'مكافحة الحشرات',
      srv_pest_desc: 'رش آمن بدون رائحة مصرح من هيئة الدواء والغذاء مع ضمان عدم العودة.',
      srv_moving_title: 'نقل الأثاث',
      srv_moving_desc: 'فك وتركيب وتغليف احترافي بسيارات مجهزة مع حماية كاملة للمقتنيات.',
      srv_paint_title: 'أعمال الدهانات',
      srv_paint_desc: 'دهانات داخلية وخارجية بأرقى التشطيبات الحديثة ومعالجة الرطوبة والتشققات.',
      srv_insul_title: 'عزل الأسطح والخزانات',
      srv_insul_desc: 'عزل مائي وحراري بالفوم والإيبوكسي لحماية المبنى وتقليل استهلاك الكهرباء.',
      book_tag: 'حجز فوري',
      book_title: 'اطلب خدمتك في 3 خطوات بسيطة',
      book_desc: 'خطوات واضحة وسريعة تنتهي برسالة واتساب جاهزة ومؤكدة لفريق العمليات.',
      step_1_label: 'اختيار الخدمة',
      step_2_label: 'الموقع والموعد',
      step_3_label: 'بيانات التواصل',
      step_1_head: 'ما الخدمة التي تحتاجها اليوم؟',
      step_2_head: 'حدد المدينة والحي والوقت المناسب',
      step_3_head: 'أدخل بياناتك لإتمام الطلب',
      time_urgent: 'طارئ - خلال 60 دقيقة',
      time_today_pm: 'اليوم - الفترة المسائية (4م - 10م)',
      time_tmrw_am: 'غداً - الفترة الصباحية (8ص - 2م)',
      time_tmrw_pm: 'غداً - الفترة المسائية (4م - 10م)',
      btn_next: 'التالي: الموقع والموعد',
      btn_next_details: 'التالي: بيانات التواصل',
      btn_prev: 'السابق',
      btn_review: 'مراجعة الملخص والإرسال',
      btn_edit: 'تعديل البيانات',
      btn_send_wa: 'إرسال الطلب عبر واتساب',
      summary_badge: 'ملخص الطلب الجاهز',
      summary_title: 'تأكد من بيانات طلبك قبل الإرسال',
      cov_tag: 'نطاق الخدمة',
      cov_title: 'فرق ميدانية تغطي أحياء ثلاث مدن كبرى',
      cov_desc: 'توزيع جغرافي ذكي يضمن وصول أقرب فني معتمد إلى حيّك في وقت قياسي.',
      how_tag: 'آلية العمل',
      how_title: 'كيف نخدمك من الطلب حتى الضمان',
      how_desc: 'مسار منظم يضمن الجودة والالتزام بالموعد من أول دقيقة.',
      how_1_title: 'اختر الخدمة والمدينة',
      how_1_desc: 'حدد نوع الصيانة المطلوبة والحي والموعد في ثوانٍ بدون تعقيد أو تسجيل دخول.',
      how_2_title: 'توجيه أقرب فريق فني',
      how_2_desc: 'يتواصل معك المنسق فوراً لتأكيد التكلفة المبدئية وتحديد مسار الفني إلى موقعك.',
      how_3_title: 'تنفيذ احترافي ونظافة تامة',
      how_3_desc: 'ينجز الفني العمل بزي موحد ومعدات حديثة مع الحفاظ على نظافة المكان بالكامل.',
      how_4_title: 'الدفع بعد الرضا + ضمان 30 يوماً',
      how_4_desc: 'لا تدفع إلا بعد فحص العمل والتأكد من جودته، مع فاتورة وضمان ممتد لـ 30 يوماً.',
      calc_tag: 'شفافية الأسعار',
      calc_title: 'حاسبة تقدير السعر الفورية',
      calc_desc: 'احسب التكلفة التقريبية قبل الحجز باختيار نوع الخدمة والكمية المطلوبة.',
      calc_note_1: 'الأسعار شاملة الفحص المبدئي وضمان 30 يوماً.',
      calc_note_2: 'يتم تأكيد السعر النهائي قبل بدء التنفيذ.',
      calc_note_3: 'خصم تلقائي 10% عند طلب 4 وحدات أو أكثر.',
      calc_qty_label: 'الكمية / الوحدات',
      calc_urgent_label: 'زيارة طارئة خلال 60 دقيقة (+40 ريال)',
      calc_est_label: 'التكلفة التقديرية',
      currency_sar: 'ريال',
      calc_book_cta: 'احجز بهذا التقدير',
      why_tag: 'لماذا رعاية',
      why_title: 'معايير صارمة تضع راحتك أولاً',
      why_1_t: 'ضمان 30 يوماً',
      why_1_d: 'إعادة فحص ومعالجة مجانية لأي ملاحظة خلال 30 يوماً من تاريخ الخدمة.',
      why_2_t: 'فنيون بزي موحد',
      why_2_d: 'طاقم مدرب بهوية واضحة، التزام تام بخصوصية المنزل، وتعقيم قبل الدخول.',
      why_3_t: 'دفع بعد الخدمة',
      why_3_d: 'معاينة النتيجة أولاً ثم الدفع نقداً أو شبكة مدى أو تحويل بنكي بكل يسر.',
      why_4_t: 'دعم 24 ساعة',
      why_4_d: 'فريق خدمة عملاء وطوارئ جاهز لاستقبال طلباتك طوال أيام الأسبوع.',
      stat_clients: 'عميل سعيد',
      stat_jobs: 'خدمة منفذة',
      stat_years: 'سنة خبرة',
      stat_rating: 'تقييم العملاء',
      ba_tag: 'نتائج ملموسة',
      ba_title: 'اسحب الشريط لمشاهدة الفرق قبل وبعد',
      ba_desc: 'نحول الأعطال والأتربة إلى كفاءة ونظافة كالجديد تماماً.',
      ba_before: 'قبل الصيانة',
      ba_after: 'بعد الصيانة',
      offer_tag: 'عرض اليوم المحدود',
      offer_title: 'خصم 20% على باقة غسيل وفحص المكيفات الشاملة',
      offer_desc: 'يشمل تنظيف الوحدة الداخلية والخارجية بالضغط العالي وفحص الفريون مجاناً عند حجز مكيفين أو أكثر اليوم.',
      offer_cta: 'احجز العرض قبل انتهاء الوقت',
      cd_hours: 'ساعة',
      cd_minutes: 'دقيقة',
      cd_seconds: 'ثانية',
      rev_tag: 'تجارب العملاء',
      rev_title: 'ماذا قال عملاؤنا',
      faq_tag: 'إجابات سريعة',
      faq_title: 'الأسئلة الشائعة',
      footer_about: 'شريكك الموثوق لصيانة ونظافة المنازل في المملكة العربية السعودية بمعايير جودة عالية وضمان 30 يوماً.',
      demo_badge: 'موقع تجريبي للعرض',
      footer_links_title: 'روابط سريعة',
      footer_cities_title: 'أرقام التواصل حسب المدينة',
      footer_copy: '© 2026 رعاية للصيانة — جميع الحقوق محفوظة',
      footer_demo_note: 'نموذج عرض تفاعلي • الرياض • جدة • الدمام',
      mob_call: 'اتصل الآن',
      mob_wa: 'واتساب',
      err_phone: 'يرجى إدخال رقم جوال سعودي صحيح (مثال: 05XXXXXXXX)',
      err_name: 'يرجى كتابة الاسم (حرفين على الأقل)',
      err_district: 'يرجى اختيار الحي',
      discount_applied: 'تم تطبيق خصم الكميات 10% تلقائياً',
      ph_name: 'مثال: خالد العتيبي',
      ph_notes: 'عدد المكيفات، وصف المشكلة، أو رقم الدور...'
    },
    en: {
      brand_name: 'Reaya Maintenance',
      brand_sub: 'Home Maintenance & Care',
      brand_cities: 'Riyadh • Jeddah • Dammam',
      nav_services: 'Services',
      nav_booking: 'Book Service',
      nav_coverage: 'Coverage',
      nav_calculator: 'Price Estimator',
      nav_offers: 'Offers',
      nav_faq: 'FAQ',
      nav_order_now: 'Order Now',
      hero_pill: 'Rapid Response in Riyadh, Jeddah & Dammam',
      hero_title_prefix: 'Expert Home Care in',
      hero_subtitle: 'Certified technicians at your doorstep within 60 minutes, transparent pricing, and pay only after full satisfaction.',
      trust_1: 'Real 30-Day Warranty',
      trust_2: 'Arrival Within 60 Min',
      trust_3: 'Pay After Service',
      hero_btn_full: 'Book a Service',
      hero_btn_calc: 'Estimate Price',
      quick_title: '30-Second Quick Request',
      quick_sub: 'Pick your service and our coordinator will call immediately',
      label_service: 'Service Needed',
      label_city: 'City',
      label_district: 'District',
      label_time: 'Preferred Time',
      label_name: 'Full Name',
      label_phone: 'Mobile Number',
      label_notes: 'Additional Notes (Optional)',
      quick_submit: 'Send Instant Request',
      quick_done_title: 'Request Received!',
      quick_wa_open: 'Confirm via WhatsApp',
      srv_ac: 'AC Maintenance & Cleaning',
      srv_plumbing: 'Plumbing',
      srv_electricity: 'Electrical',
      srv_cleaning: 'Home Cleaning',
      srv_pest: 'Pest Control',
      srv_moving: 'Furniture Moving',
      srv_painting: 'Painting',
      srv_insulation: 'Roof Insulation',
      city_riyadh: 'Riyadh',
      city_jeddah: 'Jeddah',
      city_dammam: 'Dammam',
      mq_1: '30-Day Warranty',
      mq_2: 'Certified Technicians',
      mq_3: 'Pay After Service',
      mq_4: '60-Min Arrival',
      mq_5: 'Transparent Pricing',
      mq_6: '24/7 Support in Riyadh, Jeddah & Dammam',
      services_tag: 'Our Services',
      services_title: 'Everything Your Home Needs Under One Roof',
      services_desc: 'Tap any service to pre-fill your booking form with clear starting prices.',
      starts_from: 'Starts at',
      choose_btn: 'Select →',
      price_99: '99 SAR',
      price_89: '89 SAR',
      price_149: '149 SAR',
      price_179: '179 SAR',
      price_349: '349 SAR',
      price_299: '299 SAR',
      price_399: '399 SAR',
      srv_ac_title: 'AC Maintenance & Cleaning',
      srv_ac_desc: 'Installation, split & central deep wash, Freon refill, and full cooling diagnostics.',
      srv_plumbing_title: 'Plumbing Services',
      srv_plumbing_desc: 'Electronic leak detection, drain unclogging, water heaters & sanitary fixtures.',
      srv_elec_title: 'Electrical Maintenance',
      srv_elec_desc: 'Short-circuit repair, breaker inspection, smart lighting & switch installation.',
      srv_clean_title: 'Home & Villa Cleaning',
      srv_clean_desc: 'Deep steam cleaning, sofa & majlis wash, and safe eco-friendly sanitization.',
      srv_pest_title: 'Pest Control',
      srv_pest_desc: 'Odorless SFDA-approved safe treatments with guaranteed long-lasting protection.',
      srv_moving_title: 'Furniture Moving',
      srv_moving_desc: 'Professional disassembly, protective wrapping, and equipped moving trucks.',
      srv_paint_title: 'Interior & Exterior Painting',
      srv_paint_desc: 'Modern luxury finishes with crack and humidity surface preparation.',
      srv_insul_title: 'Roof & Tank Insulation',
      srv_insul_desc: 'Waterproof & thermal foam/epoxy insulation to protect your property and save energy.',
      book_tag: 'Instant Booking',
      book_title: 'Book Your Service in 3 Simple Steps',
      book_desc: 'Fast guided steps ending with a pre-filled WhatsApp confirmation.',
      step_1_label: 'Service',
      step_2_label: 'Location & Time',
      step_3_label: 'Contact Info',
      step_1_head: 'Which service do you need today?',
      step_2_head: 'Choose your city, district & preferred slot',
      step_3_head: 'Enter your contact details',
      time_urgent: 'Urgent - Within 60 Minutes',
      time_today_pm: 'Today - Evening (4 PM - 10 PM)',
      time_tmrw_am: 'Tomorrow - Morning (8 AM - 2 PM)',
      time_tmrw_pm: 'Tomorrow - Evening (4 PM - 10 PM)',
      btn_next: 'Next: Location & Time',
      btn_next_details: 'Next: Contact Info',
      btn_prev: 'Back',
      btn_review: 'Review Summary',
      btn_edit: 'Edit Details',
      btn_send_wa: 'Send Order via WhatsApp',
      summary_badge: 'Ready Order Summary',
      summary_title: 'Confirm your booking details before sending',
      cov_tag: 'Coverage Areas',
      cov_title: 'Field Teams Covering Three Major Cities',
      cov_desc: 'Smart local dispatch ensures the nearest certified technician reaches you fast.',
      how_tag: 'How We Work',
      how_title: 'From Request to 30-Day Warranty',
      how_desc: 'A structured workflow built for punctuality and spotless execution.',
      how_1_title: 'Pick Service & City',
      how_1_desc: 'Choose your maintenance category, neighborhood, and time slot in seconds.',
      how_2_title: 'Nearest Team Dispatched',
      how_2_desc: 'Our coordinator confirms the upfront estimate and routes the closest technician.',
      how_3_title: 'Clean Professional Execution',
      how_3_desc: 'Uniformed experts complete the work cleanly using modern tools.',
      how_4_title: 'Pay After Satisfaction + Warranty',
      how_4_desc: 'Inspect the result first, pay conveniently, and enjoy a 30-day warranty.',
      calc_tag: 'Transparent Pricing',
      calc_title: 'Instant Price Estimator',
      calc_desc: 'Select your service and quantity to preview the estimated cost in real time.',
      calc_note_1: 'Includes initial inspection and 30-day warranty.',
      calc_note_2: 'Final cost is confirmed before work begins.',
      calc_note_3: 'Automatic 10% multi-unit discount for 4+ units.',
      calc_qty_label: 'Quantity / Units',
      calc_urgent_label: 'Urgent 60-min visit (+40 SAR)',
      calc_est_label: 'Estimated Cost',
      currency_sar: 'SAR',
      calc_book_cta: 'Book With This Estimate',
      why_tag: 'Why Reaya',
      why_title: 'Strict Standards Built Around Your Peace of Mind',
      why_1_t: '30-Day Warranty',
      why_1_d: 'Free follow-up inspection and resolution within 30 days of service.',
      why_2_t: 'Uniformed Experts',
      why_2_d: 'Verified ID, full home privacy respect, and sanitized gear on entry.',
      why_3_t: 'Pay After Service',
      why_3_d: 'Inspect the finished work first, then pay via cash, Mada, or transfer.',
      why_4_t: '24/7 Support',
      why_4_d: 'Dedicated customer care and emergency dispatch every day of the week.',
      stat_clients: 'Happy Clients',
      stat_jobs: 'Completed Jobs',
      stat_years: 'Years Experience',
      stat_rating: 'Client Rating',
      ba_tag: 'Visible Results',
      ba_title: 'Drag the Slider to Compare Before & After',
      ba_desc: 'Restoring peak cooling performance and spotless cleanliness.',
      ba_before: 'Before Service',
      ba_after: 'After Service',
      offer_tag: 'Today’s Limited Offer',
      offer_title: '20% Off Full AC Deep Wash & Inspection Package',
      offer_desc: 'Includes high-pressure indoor/outdoor unit wash and complimentary Freon check for 2+ AC units booked today.',
      offer_cta: 'Claim Offer Now',
      cd_hours: 'Hours',
      cd_minutes: 'Min',
      cd_seconds: 'Sec',
      rev_tag: 'Client Stories',
      rev_title: 'What Our Customers Say',
      faq_tag: 'Quick Answers',
      faq_title: 'Frequently Asked Questions',
      footer_about: 'Your trusted home maintenance and cleaning partner across Saudi Arabia with high quality standards and a 30-day warranty.',
      demo_badge: 'Demo Showcase Website',
      footer_links_title: 'Quick Links',
      footer_cities_title: 'City Contact Numbers',
      footer_copy: '© 2026 Reaya Maintenance — All Rights Reserved',
      footer_demo_note: 'Interactive Showcase • Riyadh • Jeddah • Dammam',
      mob_call: 'Call Now',
      mob_wa: 'WhatsApp',
      err_phone: 'Please enter a valid Saudi mobile number (e.g. 05XXXXXXXX)',
      err_name: 'Please enter your name (at least 2 characters)',
      err_district: 'Please select a district',
      discount_applied: '10% multi-unit discount applied automatically',
      ph_name: 'e.g. Khalid Al-Otaibi',
      ph_notes: 'Number of AC units, issue description, floor...'
    }
  };

  const TYPEWRITER_WORDS = {
    ar: ['صيانة تكييف', 'سباكة', 'كهرباء', 'تنظيف منازل'],
    en: ['AC Maintenance', 'Plumbing', 'Electrical Care', 'Home Cleaning']
  };

  const SERVICE_DATA = {
    ac: { base: 99, unitAr: 'عدد المكيفات', unitEn: 'AC Units' },
    plumbing: { base: 89, unitAr: 'عدد نقاط السباكة', unitEn: 'Plumbing Points' },
    electricity: { base: 89, unitAr: 'عدد الأعطال / النقاط', unitEn: 'Electrical Points' },
    cleaning: { base: 149, unitAr: 'عدد الغرف', unitEn: 'Rooms' },
    pest: { base: 179, unitAr: 'عدد الغرف / الأدوار', unitEn: 'Areas / Rooms' },
    moving: { base: 349, unitAr: 'عدد الغرف المنقولة', unitEn: 'Rooms to Move' },
    painting: { base: 299, unitAr: 'عدد الغرف', unitEn: 'Rooms' },
    insulation: { base: 399, unitAr: 'المساحة (× 20 م²)', unitEn: 'Area (× 20 m²)' }
  };

  const CITY_DATA = {
    riyadh: {
      phone: CONTACT.riyadh.display,
      etaAr: '45 - 60 دقيقة',
      etaEn: '45 - 60 min',
      teams: 18,
      districtsAr: ['الياسمين', 'النرجس', 'الملقا', 'العليا', 'حطين', 'الروضة', 'قرطبة', 'السويدي', 'لبن', 'الربوة'],
      districtsEn: ['Al Yasmin', 'Al Narjis', 'Al Malqa', 'Al Olaya', 'Hittin', 'Al Rawdah', 'Qurtubah', 'Al Suwaidi', 'Laban', 'Al Rabwah']
    },
    jeddah: {
      phone: CONTACT.jeddah.display,
      etaAr: '40 - 60 دقيقة',
      etaEn: '40 - 60 min',
      teams: 14,
      districtsAr: ['أبحر الشمالية', 'الروضة', 'السلامة', 'الشاطئ', 'المحمدية', 'الحمراء', 'الفيصلية', 'الصفا', 'المرجان'],
      districtsEn: ['Obhur North', 'Al Rawdah', 'Al Salamah', 'Al Shati', 'Al Mohammadiyah', 'Al Hamra', 'Al Faisaliyah', 'Al Safa', 'Al Marjan']
    },
    dammam: {
      phone: CONTACT.dammam.display,
      etaAr: '35 - 55 دقيقة',
      etaEn: '35 - 55 min',
      teams: 11,
      districtsAr: ['الشاطئ الغربي', 'الفيصلية', 'الندى', 'الجامعيين', 'المزروعية', 'أحد', 'بدر', 'الزهور', 'الضاحية'],
      districtsEn: ['Al Shati West', 'Al Faisaliyah', 'Al Nada', 'Al Jamiyin', 'Al Mazruiyah', 'Uhud', 'Badr', 'Al Zuhur', 'Al Dahiyah']
    }
  };

  const REVIEWS_DATA = [
    {
      nameAr: 'خالد العتيبي', nameEn: 'Khalid Al-Otaibi',
      cityAr: 'الرياض — حي الملقا', cityEn: 'Riyadh — Al Malqa',
      textAr: 'طلبت تنظيف 4 مكيفات سبليت ووصل الفني خلال 40 دقيقة بزي موحد ومعدات نظيفة. التبريد اختلف تماماً وغطوا الأرضيات قبل البدء.',
      textEn: 'Booked cleaning for 4 split AC units. The uniformed technician arrived in 40 minutes with clean tools and covered the floors first.'
    },
    {
      nameAr: 'سارة الغامدي', nameEn: 'Sarah Al-Ghamdi',
      cityAr: 'جدة — حي السلامة', cityEn: 'Jeddah — Al Salamah',
      textAr: 'تجربة ممتازة في كشف تسرب المياه بدون تكسير، السعر كان واضحاً قبل العمل والدفع بعد التأكد من الحل.',
      textEn: 'Excellent non-invasive water leak detection. Transparent pricing upfront and I paid only after the issue was resolved.'
    },
    {
      nameAr: 'فهد الدوسري', nameEn: 'Fahad Al-Dosari',
      cityAr: 'الدمام — حي الشاطئ', cityEn: 'Dammam — Al Shati',
      textAr: 'تعاملت معهم في صيانة كهرباء وتنظيف شامل قبل السكن، التزام دقيق بالموعد وفاتورة بضمان 30 يوماً.',
      textEn: 'Used their electrical maintenance and deep cleaning before moving in. Punctual arrival and a 30-day warranty invoice.'
    },
    {
      nameAr: 'نورة القحطاني', nameEn: 'Noura Al-Qahtani',
      cityAr: 'الرياض — حي الياسمين', cityEn: 'Riyadh — Al Yasmin',
      textAr: 'أكثر ما أعجبني سهولة الطلب عبر الموقع بدون مكالمات طويلة، خلال ثوانٍ تأكد الموعد عبر واتساب.',
      textEn: 'Loved how easy the online booking flow was—confirmed on WhatsApp in seconds without lengthy phone calls.'
    }
  ];

  const FAQ_DATA = [
    {
      qAr: 'كم مدة الضمان على أعمال الصيانة؟',
      aAr: 'نقدم ضماناً حقيقياً لمدة 30 يوماً على جميع أعمال الصيانة والتركيب، وتشمل الزيارة المجانية في حال تكرار نفس العطل.',
      qEn: 'How long is the maintenance warranty?',
      aEn: 'We provide a genuine 30-day warranty on all maintenance and installation work, including free follow-up visits if the issue recurs.'
    },
    {
      qAr: 'متى يتم دفع تكلفة الخدمة؟',
      aAr: 'الدفع يتم بعد انتهاء الفني من العمل ومعاينتك للنتيجة بنفسك، نقداً أو عبر شبكة مدى أو التحويل البنكي.',
      qEn: 'When do I pay for the service?',
      aEn: 'You pay only after the work is completed and you inspect the result—via cash, Mada card, or bank transfer.'
    },
    {
      qAr: 'كم يستغرق وصول الفني بعد الطلب؟',
      aAr: 'للطلبات الطارئة يصل أقرب فني خلال 45 إلى 60 دقيقة داخل الرياض وجدة والدمام، أو في الموعد المجدول الذي تختاره.',
      qEn: 'How fast does a technician arrive?',
      aEn: 'For urgent requests, our nearest technician arrives within 45–60 minutes across Riyadh, Jeddah, and Dammam, or at your scheduled slot.'
    },
    {
      qAr: 'هل السعر في الحاسبة نهائي أم تقريبي؟',
      aAr: 'السعر يوضح التكلفة التقديرية الأساسية، ويقوم الفني بتأكيد السعر النهائي أمامك قبل البدء في حال الحاجة لقطع غيار إضافية.',
      qEn: 'Is the calculator price final or an estimate?',
      aEn: 'The calculator gives a clear upfront estimate. If extra spare parts are needed, the technician confirms the final total before starting.'
    }
  ];

  /* =========================================================
     2. Preloader
     ========================================================= */
  const preloader = document.getElementById('preloader');
  function hidePreloader() {
    if (!preloader || preloader.classList.contains('is-hidden')) return;
    preloader.classList.add('is-hidden');
    setTimeout(() => { preloader.style.display = 'none'; }, 600);
  }
  window.addEventListener('load', () => setTimeout(hidePreloader, prefersReduced ? 50 : 450));
  setTimeout(hidePreloader, 1600);

  /* =========================================================
     3. Mobile Navigation Drawer
     ========================================================= */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = !mobileDrawer.hidden;
      mobileDrawer.hidden = isOpen;
      mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.hidden = true;
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* =========================================================
     4. Hero Canvas Particles (Silver Slow Drift)
     ========================================================= */
  const heroCanvas = document.getElementById('hero-canvas');
  const heroSection = document.getElementById('hero');
  if (heroCanvas && heroSection) {
    const ctx = heroCanvas.getContext('2d');
    let particles = [];
    let animId = null;
    let heroVisible = true;

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = heroSection.clientWidth;
      const h = heroSection.clientHeight;
      heroCanvas.width = w * dpr;
      heroCanvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(48, Math.max(20, Math.floor((w * h) / 26000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.6 + 0.6,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28 - 0.08,
        a: Math.random() * 0.45 + 0.2
      }));
    }

    function drawFrame(animate) {
      const w = heroSection.clientWidth;
      const h = heroSection.clientHeight;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (animate) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = w;
          if (p.x > w) p.x = 0;
          if (p.y < 0) p.y = h;
          if (p.y > h) p.y = 0;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(230, 232, 236, ${p.a})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = dx * dx + dy * dy;
          if (dist < 14000) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(192, 196, 204, ${(1 - dist / 14000) * 0.12})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      if (animate && heroVisible && !prefersReduced) {
        animId = requestAnimationFrame(() => drawFrame(true));
      }
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    if ('IntersectionObserver' in window) {
      const heroObs = new IntersectionObserver((entries) => {
        heroVisible = entries[0].isIntersecting;
        if (heroVisible && !prefersReduced && !animId) {
          drawFrame(true);
        } else if (!heroVisible && animId) {
          cancelAnimationFrame(animId);
          animId = null;
        }
      });
      heroObs.observe(heroSection);
    }

    drawFrame(!prefersReduced);
  }

  /* =========================================================
     5. Hero Typewriter
     ========================================================= */
  const typeEl = document.getElementById('typewriter-text');
  let typeTimer = null;
  let wordIdx = 0;
  let charIdx = 0;
  let deleting = false;

  function runTypewriter() {
    if (!typeEl) return;
    const words = TYPEWRITER_WORDS[currentLang];
    if (prefersReduced) {
      typeEl.textContent = words[0];
      return;
    }

    const currentWord = words[wordIdx % words.length];
    if (!deleting) {
      charIdx++;
      typeEl.textContent = currentWord.slice(0, charIdx);
      if (charIdx === currentWord.length) {
        deleting = true;
        typeTimer = setTimeout(runTypewriter, 1600);
        return;
      }
      typeTimer = setTimeout(runTypewriter, 75);
    } else {
      charIdx--;
      typeEl.textContent = currentWord.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        wordIdx = (wordIdx + 1) % words.length;
        typeTimer = setTimeout(runTypewriter, 300);
        return;
      }
      typeTimer = setTimeout(runTypewriter, 42);
    }
  }
  runTypewriter();

  /* =========================================================
     6. Scroll Progress, Parallax, Header & Timeline Draw
     ========================================================= */
  const progressBar = document.getElementById('scroll-progress');
  const siteHeader = document.getElementById('site-header');
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  const timelineEl = document.getElementById('work-timeline');
  const timelineFill = document.getElementById('timeline-fill');
  const timelineSteps = document.querySelectorAll('.timeline-step');

  let scrollTicking = false;
  function onScrollUpdate() {
    scrollTicking = false;
    const scrollTop = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;

    if (progressBar) {
      progressBar.style.transform = `scaleX(${ratio})`;
    }
    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', scrollTop > 24);
    }

    if (!prefersReduced) {
      parallaxEls.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || '0.15');
        el.style.transform = `translate3d(0, ${Math.round(scrollTop * speed)}px, 0)`;
      });
    }

    if (timelineEl && timelineFill) {
      const rect = timelineEl.getBoundingClientRect();
      const triggerY = window.innerHeight * 0.65;
      const progress = Math.min(1, Math.max(0, (triggerY - rect.top) / rect.height));
      timelineFill.style.transform = `scaleY(${prefersReduced ? 1 : progress})`;

      timelineSteps.forEach((step) => {
        const sRect = step.getBoundingClientRect();
        step.classList.toggle('is-lit', sRect.top <= triggerY + 20 || prefersReduced);
      });
    }
  }

  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(onScrollUpdate);
    }
  }, { passive: true });
  onScrollUpdate();

  /* =========================================================
     7. Scroll Reveal & Animated Counters
     ========================================================= */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReduced) {
    const revObs = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const delay = entry.target.dataset.delay || '0';
        entry.target.style.transitionDelay = `${delay}ms`;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.14 });
    revealEls.forEach((el) => revObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  function animateValue(el, start, end, duration, decimals = 0, prefix = '', suffix = '') {
    if (prefersReduced) {
      el.textContent = `${prefix}${end.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;
      return;
    }
    const startTime = performance.now();
    function tick(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = start + (end - start) * eased;
      const formatted = decimals > 0
        ? current.toFixed(decimals)
        : Math.round(current).toLocaleString('en-US');
      el.textContent = `${prefix}${formatted}${suffix}`;
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  const counterEls = document.querySelectorAll('.counter');
  if ('IntersectionObserver' in window) {
    const cntObs = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.dataset.target || '0');
        const decimals = parseInt(el.dataset.decimals || '0', 10);
        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        animateValue(el, 0, target, 1400, decimals, prefix, suffix);
        obs.unobserve(el);
      });
    }, { threshold: 0.3 });
    counterEls.forEach((c) => cntObs.observe(c));
  }

  /* =========================================================
     8. Service Cards: 3D Tilt, Cursor Glow & Pre-fill Booking
     ========================================================= */
  const serviceCards = document.querySelectorAll('.service-card');
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  serviceCards.forEach((card) => {
    const glow = card.querySelector('.card-glow');

    if (canHover && !prefersReduced) {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rx = ((y / rect.height) - 0.5) * -9;
        const ry = ((x / rect.width) - 0.5) * 9;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
        if (glow) {
          glow.style.setProperty('--gx', `${x - 120}px`);
          glow.style.setProperty('--gy', `${y - 120}px`);
        }
      });

      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    }

    function selectAndJump() {
      const srv = card.dataset.service;
      if (srv) selectBookingService(srv);
      document.getElementById('booking')?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }

    card.addEventListener('click', selectAndJump);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectAndJump();
      }
    });
  });

  /* =========================================================
     9. Custom Mouse Cursor (Desktop Only)
     ========================================================= */
  const cursorWrap = document.getElementById('custom-cursor');
  if (cursorWrap && canHover && !prefersReduced && window.innerWidth >= 1024) {
    const ring = cursorWrap.querySelector('.cursor-ring');
    const dot = cursorWrap.querySelector('.cursor-dot');
    let mx = -100, my = -100, rx = -100, ry = -100;
    let cursorStarted = false;

    window.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!cursorStarted) {
        cursorStarted = true;
        cursorWrap.classList.add('is-visible');
      }
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
    }, { passive: true });

    document.addEventListener('mouseover', (e) => {
      const interactive = e.target.closest('a, button, input, select, textarea, .service-card, .ba-divider');
      cursorWrap.classList.toggle('is-hover', Boolean(interactive));
    });

    function loopCursor() {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      requestAnimationFrame(loopCursor);
    }
    loopCursor();
  }

  /* =========================================================
     10. Validation Helpers & Quick Hero Form
     ========================================================= */
  function isValidSaudiPhone(val) {
    const digits = val.replace(/[\s\-()]/g, '');
    return /^(05\d{8}|5\d{8}|\+?9665\d{8})$/.test(digits);
  }

  function triggerShake(el) {
    if (!el || prefersReduced) return;
    el.classList.remove('is-shaking');
    void el.offsetWidth;
    el.classList.add('is-shaking');
  }

  function buildWhatsAppUrl(text) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  }

  const quickForm = document.getElementById('quick-form');
  const quickSuccess = document.getElementById('quick-success');
  if (quickForm && quickSuccess) {
    quickForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const srvKey = document.getElementById('quick-service').value;
      const cityKey = document.getElementById('quick-city').value;
      const phoneInput = document.getElementById('quick-phone');
      const errEl = document.getElementById('quick-phone-error');

      if (!isValidSaudiPhone(phoneInput.value)) {
        errEl.textContent = I18N[currentLang].err_phone;
        triggerShake(phoneInput);
        phoneInput.focus();
        return;
      }

      errEl.textContent = '';
      const srvLabel = I18N[currentLang][`srv_${srvKey}`];
      const cityLabel = I18N[currentLang][`city_${cityKey}`];
      const phone = phoneInput.value.trim();

      const msg = currentLang === 'ar'
        ? `مرحباً رعاية للصيانة، أرغب في طلب خدمة سريع:\n• الخدمة: ${srvLabel}\n• المدينة: ${cityLabel}\n• الجوال: ${phone}`
        : `Hello Reaya Maintenance, quick service request:\n• Service: ${srvLabel}\n• City: ${cityLabel}\n• Mobile: ${phone}`;

      document.getElementById('quick-done-text').textContent = currentLang === 'ar'
        ? `تم تسجيل طلب (${srvLabel} - ${cityLabel}) وسيتواصل معك فريقنا على ${phone}.`
        : `Logged (${srvLabel} - ${cityLabel}). Our coordinator will reach out at ${phone}.`;

      document.getElementById('quick-wa-link').href = buildWhatsAppUrl(msg);
      quickForm.hidden = true;
      quickSuccess.hidden = false;
    });
  }

  /* =========================================================
     11. 3-Step Booking Stepper
     ========================================================= */
  const bookingForm = document.getElementById('booking-form');
  const bookServiceInput = document.getElementById('book-service');
  const pickCards = document.querySelectorAll('#stepper-service-grid .pick-card');
  const bookCitySelect = document.getElementById('book-city');
  const bookDistrictSelect = document.getElementById('book-district');
  const stepperProgressFill = document.getElementById('stepper-progress-fill');
  const stepPanes = document.querySelectorAll('.step-pane');
  const stepPills = document.querySelectorAll('.step-pill');

  function populateDistricts(cityKey) {
    if (!bookDistrictSelect) return;
    const list = currentLang === 'ar' ? CITY_DATA[cityKey].districtsAr : CITY_DATA[cityKey].districtsEn;
    bookDistrictSelect.innerHTML = '';
    list.forEach((d) => {
      const opt = document.createElement('option');
      opt.value = d;
      opt.textContent = d;
      bookDistrictSelect.appendChild(opt);
    });
  }

  function selectBookingService(srvKey) {
    if (bookServiceInput) bookServiceInput.value = srvKey;
    pickCards.forEach((btn) => {
      btn.classList.toggle('is-selected', btn.dataset.value === srvKey);
    });
  }

  pickCards.forEach((btn) => {
    btn.addEventListener('click', () => selectBookingService(btn.dataset.value));
  });

  if (bookCitySelect) {
    populateDistricts(bookCitySelect.value);
    bookCitySelect.addEventListener('change', () => populateDistricts(bookCitySelect.value));
  }

  function goToStep(stepId) {
    stepPanes.forEach((pane) => {
      const match = pane.dataset.step === String(stepId);
      pane.hidden = !match;
      pane.classList.toggle('is-active', match);
    });

    const numStep = stepId === 'summary' ? 3 : Number(stepId);
    stepPills.forEach((pill) => {
      const idx = Number(pill.dataset.stepIndicator);
      pill.classList.toggle('is-active', idx === numStep);
      pill.classList.toggle('is-done', idx < numStep || stepId === 'summary');
    });

    if (stepperProgressFill) {
      const ratio = stepId === 'summary' ? 1 : numStep / 3;
      stepperProgressFill.style.transform = `scaleX(${ratio})`;
    }
  }

  function validateStep(stepNum) {
    if (stepNum === 1) {
      return Boolean(bookServiceInput?.value);
    }
    if (stepNum === 2) {
      const distErr = document.getElementById('district-error');
      if (!bookDistrictSelect.value) {
        distErr.textContent = I18N[currentLang].err_district;
        triggerShake(bookDistrictSelect);
        return false;
      }
      distErr.textContent = '';
      return true;
    }
    if (stepNum === 3) {
      const nameInput = document.getElementById('book-name');
      const phoneInput = document.getElementById('book-phone');
      const nameErr = document.getElementById('name-error');
      const phoneErr = document.getElementById('phone-error');
      let valid = true;

      if (nameInput.value.trim().length < 2) {
        nameErr.textContent = I18N[currentLang].err_name;
        triggerShake(nameInput);
        valid = false;
      } else {
        nameErr.textContent = '';
      }

      if (!isValidSaudiPhone(phoneInput.value)) {
        phoneErr.textContent = I18N[currentLang].err_phone;
        triggerShake(phoneInput);
        valid = false;
      } else {
        phoneErr.textContent = '';
      }
      return valid;
    }
    return true;
  }

  if (bookingForm) {
    bookingForm.querySelectorAll('[data-next-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = Number(btn.dataset.nextStep);
        if (validateStep(next - 1)) goToStep(next);
      });
    });

    bookingForm.querySelectorAll('[data-prev-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        goToStep(btn.dataset.prevStep);
      });
    });

    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateStep(3)) return;

      const srvKey = bookServiceInput.value;
      const cityKey = bookCitySelect.value;
      const district = bookDistrictSelect.value;
      const timeSelect = document.getElementById('book-time');
      const timeText = timeSelect.options[timeSelect.selectedIndex].textContent;
      const name = document.getElementById('book-name').value.trim();
      const phone = document.getElementById('book-phone').value.trim();
      const notes = document.getElementById('book-notes').value.trim();

      const srvLabel = I18N[currentLang][`srv_${srvKey}`];
      const cityLabel = I18N[currentLang][`city_${cityKey}`];

      const rows = [
        [I18N[currentLang].label_service, srvLabel],
        [I18N[currentLang].label_city, `${cityLabel} — ${district}`],
        [I18N[currentLang].label_time, timeText],
        [I18N[currentLang].label_name, name],
        [I18N[currentLang].label_phone, phone]
      ];
      if (notes) rows.push([I18N[currentLang].label_notes, notes]);

      const summaryList = document.getElementById('booking-summary-list');
      summaryList.innerHTML = '';
      rows.forEach(([k, v]) => {
        const row = document.createElement('div');
        row.className = 'summary-row';
        const dt = document.createElement('dt');
        dt.textContent = k;
        const dd = document.createElement('dd');
        dd.textContent = v;
        row.append(dt, dd);
        summaryList.appendChild(row);
      });

      const waMsg = currentLang === 'ar'
        ? `مرحباً رعاية للصيانة، أرغب بتأكيد الطلب التالي:\n• الخدمة: ${srvLabel}\n• المدينة والحي: ${cityLabel} - ${district}\n• الموعد: ${timeText}\n• الاسم: ${name}\n• الجوال: ${phone}${notes ? `\n• ملاحظات: ${notes}` : ''}`
        : `Hello Reaya Maintenance, I would like to confirm my order:\n• Service: ${srvLabel}\n• Location: ${cityLabel} - ${district}\n• Preferred Time: ${timeText}\n• Name: ${name}\n• Mobile: ${phone}${notes ? `\n• Notes: ${notes}` : ''}`;

      document.getElementById('booking-whatsapp-btn').href = buildWhatsAppUrl(waMsg);
      goToStep('summary');
    });
  }

  /* =========================================================
     12. Coverage Tabs
     ========================================================= */
  const covTabs = document.querySelectorAll('.cov-tab');
  const covPanel = document.getElementById('coverage-panel');
  let activeCityTab = 'riyadh';

  function renderCoverage(cityKey) {
    if (!covPanel) return;
    activeCityTab = cityKey;
    const data = CITY_DATA[cityKey];
    const cityName = I18N[currentLang][`city_${cityKey}`];
    const districts = currentLang === 'ar' ? data.districtsAr : data.districtsEn;
    const eta = currentLang === 'ar' ? data.etaAr : data.etaEn;

    const heading = currentLang === 'ar' ? `الأحياء المخدومة في ${cityName}` : `Covered Neighborhoods in ${cityName}`;
    const etaLabel = currentLang === 'ar' ? 'متوسط وقت الوصول' : 'Average Arrival Time';
    const teamsLabel = currentLang === 'ar' ? 'الفرق الميدانية النشطة' : 'Active Field Teams';
    const phoneLabel = currentLang === 'ar' ? 'الرقم المباشر للمدينة' : 'City Direct Hotline';
    const ctaLabel = currentLang === 'ar' ? `اطلب فني في ${cityName}` : `Request Technician in ${cityName}`;

    covPanel.innerHTML = '';
    const grid = document.createElement('div');
    grid.className = 'cov-grid';

    const left = document.createElement('div');
    const h3 = document.createElement('h3');
    h3.style.margin = '0';
    h3.style.color = '#FFFFFF';
    h3.textContent = heading;
    const chips = document.createElement('div');
    chips.className = 'cov-districts';
    districts.forEach((d) => {
      const span = document.createElement('span');
      span.className = 'district-chip';
      span.textContent = d;
      chips.appendChild(span);
    });
    left.append(h3, chips);

    const right = document.createElement('div');
    right.className = 'cov-meta-box';
    right.innerHTML = `
      <div class="cov-meta-item"><small>${etaLabel}</small><strong>${eta}</strong></div>
      <div class="cov-meta-item"><small>${teamsLabel}</small><strong>${data.teams}</strong></div>
      <div class="cov-meta-item"><small>${phoneLabel}</small><strong dir="ltr">${data.phone}</strong></div>
    `;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-primary btn-shine btn-block';
    btn.textContent = ctaLabel;
    btn.addEventListener('click', () => {
      if (bookCitySelect) {
        bookCitySelect.value = cityKey;
        populateDistricts(cityKey);
      }
      goToStep(2);
      document.getElementById('booking')?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    });
    right.appendChild(btn);

    grid.append(left, right);
    covPanel.appendChild(grid);
  }

  covTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      covTabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      renderCoverage(tab.dataset.cityTab);
    });
  });
  renderCoverage(activeCityTab);

  /* =========================================================
     13. Price Estimator Calculator (Fast Count-Up)
     ========================================================= */
  const calcService = document.getElementById('calc-service');
  const calcRange = document.getElementById('calc-qty-range');
  const calcQtyDisplay = document.getElementById('calc-qty-display');
  const calcUnitLabel = document.getElementById('calc-unit-label');
  const calcUrgent = document.getElementById('calc-urgent');
  const calcPriceEl = document.getElementById('calc-price');
  const calcDiscountNote = document.getElementById('calc-discount-note');
  const qtyMinus = document.getElementById('qty-minus');
  const qtyPlus = document.getElementById('qty-plus');
  const calcBookBtn = document.getElementById('calc-book-btn');

  let lastCalcPrice = 0;

  function updateCalculator() {
    if (!calcService || !calcRange || !calcPriceEl) return;
    const srv = calcService.value;
    const qty = Number(calcRange.value);
    const meta = SERVICE_DATA[srv];

    calcQtyDisplay.textContent = String(qty);
    calcUnitLabel.textContent = currentLang === 'ar' ? meta.unitAr : meta.unitEn;

    let total = meta.base * qty;
    if (qty >= 4) {
      total = Math.round(total * 0.9);
      calcDiscountNote.textContent = I18N[currentLang].discount_applied;
    } else {
      calcDiscountNote.textContent = '';
    }
    if (calcUrgent?.checked) total += 40;

    animateValue(calcPriceEl, lastCalcPrice, total, 280, 0);
    lastCalcPrice = total;
  }

  if (calcService && calcRange) {
    calcService.addEventListener('change', updateCalculator);
    calcRange.addEventListener('input', updateCalculator);
    calcUrgent?.addEventListener('change', updateCalculator);

    qtyMinus?.addEventListener('click', () => {
      calcRange.value = String(Math.max(1, Number(calcRange.value) - 1));
      updateCalculator();
    });
    qtyPlus?.addEventListener('click', () => {
      calcRange.value = String(Math.min(12, Number(calcRange.value) + 1));
      updateCalculator();
    });

    calcBookBtn?.addEventListener('click', () => {
      selectBookingService(calcService.value);
      const notesEl = document.getElementById('book-notes');
      if (notesEl) {
        notesEl.value = currentLang === 'ar'
          ? `الكمية المطلوبة: ${calcRange.value} (${lastCalcPrice} ريال تقديرياً)`
          : `Requested quantity: ${calcRange.value} (~${lastCalcPrice} SAR estimate)`;
      }
      goToStep(2);
      document.getElementById('booking')?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    });

    updateCalculator();
  }

  /* =========================================================
     14. Before & After Comparison Slider
     ========================================================= */
  const baCompare = document.getElementById('ba-compare');
  const baDivider = document.getElementById('ba-divider');
  if (baCompare && baDivider) {
    let dragging = false;

    function setSliderPos(percent) {
      const clamped = Math.min(95, Math.max(5, percent));
      baCompare.style.setProperty('--pos', `${clamped}%`);
      baDivider.setAttribute('aria-valuenow', String(Math.round(clamped)));
    }

    function updateFromClientX(clientX) {
      const rect = baCompare.getBoundingClientRect();
      const pct = ((clientX - rect.left) / rect.width) * 100;
      setSliderPos(pct);
    }

    baCompare.addEventListener('pointerdown', (e) => {
      dragging = true;
      baCompare.setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
    });

    baCompare.addEventListener('pointermove', (e) => {
      if (dragging) updateFromClientX(e.clientX);
    });

    baCompare.addEventListener('pointerup', () => { dragging = false; });
    baCompare.addEventListener('pointercancel', () => { dragging = false; });

    baDivider.addEventListener('keydown', (e) => {
      const cur = parseFloat(baCompare.style.getPropertyValue('--pos')) || 50;
      if (e.key === 'ArrowLeft') setSliderPos(cur - 5);
      if (e.key === 'ArrowRight') setSliderPos(cur + 5);
    });
  }

  /* =========================================================
     15. Daily Flip Countdown Timer
     ========================================================= */
  const flipH = document.getElementById('flip-hours');
  const flipM = document.getElementById('flip-minutes');
  const flipS = document.getElementById('flip-seconds');
  let prevTime = { h: '', m: '', s: '' };

  function updateFlipCard(card, val, key) {
    if (!card || prevTime[key] === val) return;
    prevTime[key] = val;
    const span = card.querySelector('.flip-num');
    if (span) span.textContent = val;
    if (!prefersReduced) {
      card.classList.remove('is-flipping');
      void card.offsetWidth;
      card.classList.add('is-flipping');
    }
  }

  function tickCountdown() {
    const now = new Date();
    const midnight = new Date(now);
    midnight.setHours(23, 59, 59, 999);
    const diffSec = Math.max(0, Math.floor((midnight - now) / 1000));

    const h = String(Math.floor(diffSec / 3600)).padStart(2, '0');
    const m = String(Math.floor((diffSec % 3600) / 60)).padStart(2, '0');
    const s = String(diffSec % 60).padStart(2, '0');

    updateFlipCard(flipH, h, 'h');
    updateFlipCard(flipM, m, 'm');
    updateFlipCard(flipS, s, 's');
  }
  tickCountdown();
  setInterval(tickCountdown, 1000);

  document.getElementById('claim-offer-btn')?.addEventListener('click', () => {
    selectBookingService('ac');
    const notesEl = document.getElementById('book-notes');
    if (notesEl) {
      notesEl.value = currentLang === 'ar'
        ? 'طلب الاستفادة من عرض خصم 20% على باقة غسيل وفحص المكيفات'
        : 'Claiming 20% Off Full AC Wash & Inspection Package';
    }
  });

  /* =========================================================
     16. Reviews Auto-Slider & FAQ Accordion
     ========================================================= */
  const revTrack = document.getElementById('reviews-track');
  const revDots = document.getElementById('reviews-dots');
  const revViewport = document.getElementById('reviews-viewport');
  let revIndex = 0;
  let revAutoTimer = null;

  function renderReviews() {
    if (!revTrack || !revDots) return;
    revTrack.innerHTML = '';
    revDots.innerHTML = '';

    REVIEWS_DATA.forEach((r, idx) => {
      const slide = document.createElement('article');
      slide.className = 'review-card';
      slide.innerHTML = `
        <div class="review-stars" aria-label="5 stars">★★★★★</div>
        <p class="review-quote">“${currentLang === 'ar' ? r.textAr : r.textEn}”</p>
        <div class="review-author">
          <strong>${currentLang === 'ar' ? r.nameAr : r.nameEn}</strong>
          <span>${currentLang === 'ar' ? r.cityAr : r.cityEn}</span>
        </div>
      `;
      revTrack.appendChild(slide);

      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `slider-dot ${idx === revIndex ? 'is-active' : ''}`;
      dot.setAttribute('aria-label', `Slide ${idx + 1}`);
      dot.addEventListener('click', () => goReview(idx));
      revDots.appendChild(dot);
    });
    goReview(revIndex);
  }

  function goReview(idx) {
    revIndex = (idx + REVIEWS_DATA.length) % REVIEWS_DATA.length;
    if (revTrack) {
      revTrack.style.transform = `translate3d(-${revIndex * 100}%, 0, 0)`;
    }
    revDots?.querySelectorAll('.slider-dot').forEach((d, i) => {
      d.classList.toggle('is-active', i === revIndex);
    });
  }

  document.getElementById('rev-prev')?.addEventListener('click', () => goReview(revIndex - 1));
  document.getElementById('rev-next')?.addEventListener('click', () => goReview(revIndex + 1));

  function startReviewsAuto() {
    if (prefersReduced) return;
    clearInterval(revAutoTimer);
    revAutoTimer = setInterval(() => goReview(revIndex + 1), 5000);
  }

  if (revViewport) {
    revViewport.addEventListener('mouseenter', () => clearInterval(revAutoTimer));
    revViewport.addEventListener('mouseleave', startReviewsAuto);

    let touchX = 0;
    revViewport.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
    revViewport.addEventListener('touchend', (e) => {
      const diff = e.changedTouches[0].clientX - touchX;
      if (Math.abs(diff) > 40) goReview(diff < 0 ? revIndex + 1 : revIndex - 1);
    });
  }

  renderReviews();
  startReviewsAuto();

  // FAQ Accordion
  const faqList = document.getElementById('faq-list');
  function renderFAQ() {
    if (!faqList) return;
    faqList.innerHTML = '';
    FAQ_DATA.forEach((item, idx) => {
      const wrap = document.createElement('div');
      wrap.className = `faq-item ${idx === 0 ? 'is-open' : ''}`;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'faq-trigger';
      btn.setAttribute('aria-expanded', idx === 0 ? 'true' : 'false');
      btn.innerHTML = `<span>${currentLang === 'ar' ? item.qAr : item.qEn}</span><span class="faq-plus">+</span>`;

      const panel = document.createElement('div');
      panel.className = 'faq-panel';
      panel.innerHTML = `<div class="faq-panel-inner"><p>${currentLang === 'ar' ? item.aAr : item.aEn}</p></div>`;

      btn.addEventListener('click', () => {
        const wasOpen = wrap.classList.contains('is-open');
        faqList.querySelectorAll('.faq-item').forEach((other) => {
          other.classList.remove('is-open');
          other.querySelector('.faq-trigger')?.setAttribute('aria-expanded', 'false');
        });
        if (!wasOpen) {
          wrap.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });

      wrap.append(btn, panel);
      faqList.appendChild(wrap);
    });
  }
  renderFAQ();

  /* =========================================================
     17. Language Switcher (AR RTL <-> EN LTR)
     ========================================================= */
  const langBtn = document.getElementById('lang-toggle');
  function applyLanguage(lang) {
    currentLang = lang;
    const isAr = lang === 'ar';
    document.documentElement.lang = lang;
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    document.title = isAr
      ? 'رعاية للصيانة | خدمات منزلية احترافية في الرياض وجدة والدمام'
      : 'Reaya Maintenance | Home Care in Riyadh, Jeddah & Dammam';

    if (langBtn) langBtn.textContent = isAr ? 'EN' : 'عربي';

    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.textContent = dict[key];
    });

    const nameField = document.getElementById('book-name');
    const notesField = document.getElementById('book-notes');
    if (nameField) nameField.placeholder = dict.ph_name;
    if (notesField) notesField.placeholder = dict.ph_notes;

    if (bookCitySelect) populateDistricts(bookCitySelect.value);
    renderCoverage(activeCityTab);
    updateCalculator();
    renderReviews();
    renderFAQ();

    // Reset typewriter cleanly
    clearTimeout(typeTimer);
    wordIdx = 0;
    charIdx = 0;
    deleting = false;
    runTypewriter();
  }

  langBtn?.addEventListener('click', () => {
    applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
  });

  motionQuery.addEventListener('change', (e) => {
    prefersReduced = e.matches;
    onScrollUpdate();
  });
})();
