// script.js

document.addEventListener('DOMContentLoaded', function() {
    
    // دالة التعامل مع نموذج الحجز
    var bookingForm = document.getElementById('bookingForm');
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // جمع البيانات من النموذج
            var ownerName = document.getElementById('ownerName').value;
            var ownerPhone = document.getElementById('ownerPhone').value;
            var dogName = document.getElementById('dogName').value;
            var dogBreed = document.getElementById('dogBreed').value;
            var checkIn = document.getElementById('checkIn').value;
            var checkOut = document.getElementById('checkOut').value;
            var notes = document.getElementById('notes').value;

            // رقم الواتساب المستلم
            var whatsappNumber = "962796257912";

            // تنسيق الرسالة
            var message = "*حجز جديد - فندق الأرواح الملكية* 🐾\n" +
                          "---------------------------\n" +
                          "👤 *اسم المالك:* " + ownerName + "\n" +
                          "📞 *رقم الهاتف:* " + ownerPhone + "\n" +
                          "🐕 *اسم الكلب:* " + dogName + "\n" +
                          "🐩 *النوع:* " + dogBreed + "\n" +
                          "📅 *تاريخ الوصول:* " + checkIn + "\n" +
                          "📅 *تاريخ المغادرة:* " + checkOut + "\n" +
                          "📝 *ملاحظات:* " + notes + "\n" +
                          "---------------------------\n" +
                          "يرجى تأكيد الحجز.";

            // ترميز الرسالة للرابط
            var encodedMessage = encodeURIComponent(message);
            
            // فتح واتساب
            var whatsappURL = "https://wa.me/" + whatsappNumber + "?text=" + encodedMessage;
            
            // البريد الإلكتروني
            var emailURL = "mailto:malekmm379@gmail.com?subject=" + encodeURIComponent("حجز جديد") + "&body=" + encodedMessage;
            
            // فتح الواتساب في نافذة جديدة
            window.open(whatsappURL, '_blank');
            
            // فتح الإيميل وإظهار الإشعار
            setTimeout(function() {
                window.location.href = emailURL;
                setTimeout(function() {
                    alert('تم إرسال الرسالة عبر الواتساب والإيميل بنجاح!');
                }, 500);
            }, 500);
        });
    }

    // تأثير بسيط عند التمرير (Scroll Effect)
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.style.padding = '0.5rem 5%';
            header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
        } else {
            header.style.padding = '1rem 5%';
            header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.05)';
        }
    });
});

function toggleMenu() {
    var menu = document.getElementById("menu");
    if (menu) {
        menu.classList.toggle("show");
    }
}