// الوصول لشاشة العرض
const screen = document.getElementById('screen');

// إضافة رقم أو عملية للشاشة
function appendCharacter(character) {
    screen.value += character;
}

// مسح الشاشة بالكامل
function clearScreen() {
    screen.value = '';
}

// حساب النتيجة
function calculateResult() {
    try {
        // التأكد من أن الشاشة ليست فارغة
        if (screen.value.trim() !== '') {
            // استخدام eval لحساب التعبير الرياضي الموجود على الشاشة
            screen.value = eval(screen.value);
        }
    } catch (error) {
        // في حال وجود خطأ في المعادلة (مثل كتابة ++ أو ÷×)
        screen.value = 'خطأ';
        setTimeout(() => {
            clearScreen();
        }, 1500);
    }
}
