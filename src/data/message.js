// Message board page strings (12 languages). The board posts into the
// existing RFQ inbox (productName tagged), so the admin sees messages in
// the RFQ list. Keys mirror the form fields in App.vue's message view.
export const MSG = {
  zh: {
    title: '留言板', sub: '我们不在线时，请在这里留下您的需求和联系方式 — 看到后我们会第一时间回复您。',
    name: '您的姓名', company: '公司（选填）', country: '国家 / 地区', contact: '联系方式（邮箱或 WhatsApp）', message: '您的需求',
    namePh: '如：John Smith', contactPh: '邮箱或 WhatsApp 号码', messagePh: '请写下您需要的产品、颜色、数量，或任何问题…',
    submit: '提交留言', sending: '正在提交…',
    done: '留言已收到，谢谢您！', doneSub: '我们会尽快通过您留下的联系方式回复您。',
    error: '提交失败，请稍后再试，或直接通过 WhatsApp 联系我们。', again: '再写一条'
  },
  en: {
    title: 'Message Board', sub: 'Not online right now? Leave your needs and contact details here — we will reply as soon as we see it.',
    name: 'Your name', company: 'Company (optional)', country: 'Country / region', contact: 'Contact (email or WhatsApp)', message: 'Your message',
    namePh: 'e.g. John Smith', contactPh: 'Email or WhatsApp number', messagePh: 'Tell us what you need — products, colours, quantities, or any question…',
    submit: 'Send message', sending: 'Sending…',
    done: 'Thank you — your message has been received!', doneSub: 'We will get back to you as soon as possible using the contact you left.',
    error: 'Sending failed. Please try again later, or reach us on WhatsApp.', again: 'Write another'
  },
  es: {
    title: 'Tablero de mensajes', sub: '¿No estamos en línea? Deje aquí su consulta y sus datos de contacto — le responderemos en cuanto lo veamos.',
    name: 'Su nombre', company: 'Empresa (opcional)', country: 'País / región', contact: 'Contacto (correo o WhatsApp)', message: 'Su mensaje',
    namePh: 'Ej.: John Smith', contactPh: 'Correo o número de WhatsApp', messagePh: 'Cuéntenos qué necesita: productos, colores, cantidades o cualquier duda…',
    submit: 'Enviar mensaje', sending: 'Enviando…',
    done: '¡Gracias! Hemos recibido su mensaje.', doneSub: 'Le responderemos lo antes posible a través del contacto que dejó.',
    error: 'No se pudo enviar. Inténtelo más tarde o escríbanos por WhatsApp.', again: 'Escribir otro'
  },
  fr: {
    title: 'Laissez un message', sub: 'Nous ne sommes pas en ligne ? Laissez ici votre demande et vos coordonnées — nous vous répondrons dès que nous la verrons.',
    name: 'Votre nom', company: 'Société (facultatif)', country: 'Pays / région', contact: 'Contact (e-mail ou WhatsApp)', message: 'Votre message',
    namePh: 'Ex. : John Smith', contactPh: 'E-mail ou numéro WhatsApp', messagePh: 'Dites-nous ce qu’il vous faut : produits, couleurs, quantités ou toute question…',
    submit: 'Envoyer', sending: 'Envoi…',
    done: 'Merci ! Votre message a bien été reçu.', doneSub: 'Nous reviendrons vers vous au plus vite via le contact indiqué.',
    error: 'Échec de l’envoi. Réessayez plus tard ou contactez-nous sur WhatsApp.', again: 'Écrire un autre message'
  },
  pt: {
    title: 'Quadro de mensagens', sub: 'Não estamos online? Deixe aqui o seu pedido e os seus contactos — responderemos assim que o virmos.',
    name: 'O seu nome', company: 'Empresa (opcional)', country: 'País / região', contact: 'Contacto (e-mail ou WhatsApp)', message: 'A sua mensagem',
    namePh: 'Ex.: John Smith', contactPh: 'E-mail ou número de WhatsApp', messagePh: 'Diga-nos o que precisa — produtos, cores, quantidades ou qualquer dúvida…',
    submit: 'Enviar mensagem', sending: 'A enviar…',
    done: 'Obrigado! A sua mensagem foi recebida.', doneSub: 'Responderemos o mais rapidamente possível através do contacto que deixou.',
    error: 'Falha no envio. Tente mais tarde ou fale connosco no WhatsApp.', again: 'Escrever outra'
  },
  id: {
    title: 'Papan Pesan', sub: 'Kami sedang tidak online? Tinggalkan kebutuhan dan kontak Anda di sini — kami akan membalas segera setelah melihatnya.',
    name: 'Nama Anda', company: 'Perusahaan (opsional)', country: 'Negara / wilayah', contact: 'Kontak (email atau WhatsApp)', message: 'Pesan Anda',
    namePh: 'cth. John Smith', contactPh: 'Email atau nomor WhatsApp', messagePh: 'Tulis kebutuhan Anda — produk, warna, jumlah, atau pertanyaan apa pun…',
    submit: 'Kirim pesan', sending: 'Mengirim…',
    done: 'Terima kasih! Pesan Anda sudah kami terima.', doneSub: 'Kami akan menghubungi Anda secepatnya melalui kontak yang Anda tinggalkan.',
    error: 'Pengiriman gagal. Coba lagi nanti, atau hubungi kami lewat WhatsApp.', again: 'Tulis pesan lain'
  },
  ms: {
    title: 'Papan Mesej', sub: 'Kami tiada dalam talian? Tinggalkan keperluan dan maklumat hubungan anda di sini — kami akan membalas sebaik sahaja kami melihatnya.',
    name: 'Nama anda', company: 'Syarikat (pilihan)', country: 'Negara / wilayah', contact: 'Hubungan (e-mel atau WhatsApp)', message: 'Mesej anda',
    namePh: 'cth. John Smith', contactPh: 'E-mel atau nombor WhatsApp', messagePh: 'Nyatakan keperluan anda — produk, warna, kuantiti atau sebarang soalan…',
    submit: 'Hantar mesej', sending: 'Menghantar…',
    done: 'Terima kasih! Mesej anda telah diterima.', doneSub: 'Kami akan menghubungi anda secepat mungkin melalui maklumat yang anda tinggalkan.',
    error: 'Penghantaran gagal. Cuba lagi kemudian, atau hubungi kami melalui WhatsApp.', again: 'Tulis mesej lain'
  },
  vi: {
    title: 'Bảng tin nhắn', sub: 'Chúng tôi đang ngoại tuyến? Hãy để lại nhu cầu và thông tin liên hệ của bạn tại đây — chúng tôi sẽ trả lời ngay khi thấy tin nhắn.',
    name: 'Tên của bạn', company: 'Công ty (không bắt buộc)', country: 'Quốc gia / khu vực', contact: 'Liên hệ (email hoặc WhatsApp)', message: 'Tin nhắn của bạn',
    namePh: 'VD: John Smith', contactPh: 'Email hoặc số WhatsApp', messagePh: 'Cho chúng tôi biết bạn cần gì — sản phẩm, màu sắc, số lượng hoặc bất kỳ câu hỏi nào…',
    submit: 'Gửi tin nhắn', sending: 'Đang gửi…',
    done: 'Cảm ơn bạn! Chúng tôi đã nhận được tin nhắn.', doneSub: 'Chúng tôi sẽ liên hệ lại sớm nhất qua thông tin bạn để lại.',
    error: 'Gửi thất bại. Vui lòng thử lại sau, hoặc liên hệ qua WhatsApp.', again: 'Viết tin nhắn khác'
  },
  th: {
    title: 'กระดานข้อความ', sub: 'เราไม่ออนไลน์อยู่ใช่ไหม? ฝากความต้องการและช่องทางติดต่อของคุณไว้ที่นี่ — เราจะตอบกลับทันทีที่เห็นข้อความ',
    name: 'ชื่อของคุณ', company: 'บริษัท (ไม่บังคับ)', country: 'ประเทศ / ภูมิภาค', contact: 'ช่องทางติดต่อ (อีเมลหรือ WhatsApp)', message: 'ข้อความของคุณ',
    namePh: 'เช่น John Smith', contactPh: 'อีเมลหรือหมายเลข WhatsApp', messagePh: 'บอกเราว่าคุณต้องการอะไร — สินค้า สี ปริมาณ หรือคำถามใด ๆ…',
    submit: 'ส่งข้อความ', sending: 'กำลังส่ง…',
    done: 'ขอบคุณ! เราได้รับข้อความของคุณแล้ว', doneSub: 'เราจะติดต่อกลับโดยเร็วที่สุดผ่านช่องทางที่คุณให้ไว้',
    error: 'ส่งไม่สำเร็จ โปรดลองอีกครั้งภายหลัง หรือติดต่อเราทาง WhatsApp', again: 'เขียนข้อความใหม่'
  },
  ar: {
    title: 'لوحة الرسائل', sub: 'لسنا متصلين الآن؟ اترك احتياجاتك وبيانات التواصل هنا — سنرد عليك فور رؤيتنا للرسالة.',
    name: 'اسمك', company: 'الشركة (اختياري)', country: 'الدولة / المنطقة', contact: 'وسيلة التواصل (البريد الإلكتروني أو واتساب)', message: 'رسالتك',
    namePh: 'مثال: John Smith', contactPh: 'البريد الإلكتروني أو رقم واتساب', messagePh: 'أخبرنا بما تحتاجه — المنتجات أو الألوان أو الكميات أو أي سؤال…',
    submit: 'إرسال الرسالة', sending: 'جارٍ الإرسال…',
    done: 'شكراً لك! لقد استلمنا رسالتك.', doneSub: 'سنرد عليك في أقرب وقت ممكن عبر وسيلة التواصل التي تركتها.',
    error: 'فشل الإرسال. حاول مرة أخرى لاحقاً، أو تواصل معنا عبر واتساب.', again: 'اكتب رسالة أخرى'
  },
  ru: {
    title: 'Доска сообщений', sub: 'Мы сейчас не в сети? Оставьте здесь вашу заявку и контакт — мы ответим, как только увидим сообщение.',
    name: 'Ваше имя', company: 'Компания (необязательно)', country: 'Страна / регион', contact: 'Контакт (e-mail или WhatsApp)', message: 'Ваше сообщение',
    namePh: 'Напр.: John Smith', contactPh: 'E-mail или номер WhatsApp', messagePh: 'Расскажите, что вам нужно — продукты, цвета, количество или любой вопрос…',
    submit: 'Отправить сообщение', sending: 'Отправка…',
    done: 'Спасибо! Ваше сообщение получено.', doneSub: 'Мы свяжемся с вами как можно скорее по указанному контакту.',
    error: 'Не удалось отправить. Попробуйте позже или напишите нам в WhatsApp.', again: 'Написать ещё'
  },
  de: {
    title: 'Nachrichtenbrett', sub: 'Wir sind gerade nicht online? Hinterlassen Sie hier Ihren Bedarf und Ihre Kontaktdaten — wir antworten, sobald wir Ihre Nachricht sehen.',
    name: 'Ihr Name', company: 'Firma (optional)', country: 'Land / Region', contact: 'Kontakt (E-Mail oder WhatsApp)', message: 'Ihre Nachricht',
    namePh: 'z. B. John Smith', contactPh: 'E-Mail oder WhatsApp-Nummer', messagePh: 'Teilen Sie uns mit, was Sie brauchen — Produkte, Farben, Mengen oder Fragen…',
    submit: 'Nachricht senden', sending: 'Senden…',
    done: 'Vielen Dank! Ihre Nachricht ist bei uns eingegangen.', doneSub: 'Wir melden uns so schnell wie möglich über den angegebenen Kontakt.',
    error: 'Senden fehlgeschlagen. Bitte später erneut versuchen oder uns per WhatsApp kontaktieren.', again: 'Weitere Nachricht schreiben'
  }
}
