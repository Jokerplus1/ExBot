import requests
import telebot
import time

# تنظیمات ربات تلگرام خود را اینجا وارد کنید
TOKEN = "8884389204:AAFYzvi2Z39LFLrH-pl0ymlJKzA2N029LOU"
CHAT_ID = "1060678964"
# آدرس API شما که الان مطمئن هستیم درست است
API_URL = "http://localhost:4000/api/exams/"

bot = telebot.TeleBot(TOKEN)

def check_for_exams():
    try:
        response = requests.get(API_URL)
        exams = response.json()

        # اگر لیست خالی نبود، یعنی امتحانی وجود دارد
        if exams:
            for exam in exams:
                # نام فیلدها را در اینجا چک کنید (مثلا 'name' و 'seats')
                exam_name = exam.get('name', 'امتحان بدون نام')
                # هر شرطی که برای "ظرفیت خالی" دارید اینجا بنویسید:
                # مثلا اگر exam['available_seats'] > 0
                bot.send_message(CHAT_ID, f"🚨 امتحان جدید یافت شد: {exam_name}")
                print(f"امتحان یافت شد: {exam_name}")
        else:
            print("لیست امتحانات در حال حاضر خالی است.")
            
    except Exception as e:
        print(f"خطا در ارتباط با API: {e}")

# اجرای حلقه چک کردن هر ۵ دقیقه
while True:
    check_for_exams()
    time.sleep(15)
