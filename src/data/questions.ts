export type QuestionCategory = 'tf' | 'mcq' | 'write' | 'correct' | 'output';

export interface Question {
  id: number;
  category: QuestionCategory;
  text: string;
  codeSnippet?: string;
  options?: string[];
  correctAnswer: string;
  modelAnswer?: string;
}

export const questions: Question[] = [
  // ==================================================
  // أولًا: أسئلة صح أو خطأ
  // ==================================================
  { id: 1, category: 'tf', text: 'في لغة C++ يجب أن يبدأ تنفيذ البرنامج من الدالة main.', correctAnswer: 'صح' },
  { id: 2, category: 'tf', text: 'الأمر cout يستخدم لإدخال البيانات من المستخدم.', correctAnswer: 'خطأ' },
  { id: 3, category: 'tf', text: 'الأمر cin يستخدم لقراءة البيانات من لوحة المفاتيح.', correctAnswer: 'صح' },
  { id: 4, category: 'tf', text: 'التعليقات في C++ يتم تنفيذها مع باقي أوامر البرنامج.', correctAnswer: 'خطأ' },
  { id: 5, category: 'tf', text: 'التعليق أحادي السطر يبدأ بالرمز //.', correctAnswer: 'صح' },
  { id: 6, category: 'tf', text: 'يمكن استخدام /* */ لكتابة تعليق متعدد الأسطر.', correctAnswer: 'صح' },
  { id: 7, category: 'tf', text: 'المتغير من النوع int يستخدم لتخزين الأعداد الصحيحة.', correctAnswer: 'صح' },
  { id: 8, category: 'tf', text: 'المتغير من النوع double يستخدم غالبًا لتخزين الأعداد العشرية.', correctAnswer: 'صح' },
  { id: 9, category: 'tf', text: 'يمكن تخزين النصوص داخل متغير من النوع int.', correctAnswer: 'خطأ' },
  { id: 10, category: 'tf', text: 'في C++ يجب إنهاء أغلب الأوامر بالفاصلة المنقوطة ;', correctAnswer: 'صح' },
  { id: 11, category: 'tf', text: 'العملية % تستخدم لإيجاد باقي القسمة.', correctAnswer: 'صح' },
  { id: 12, category: 'tf', text: 'ناتج العملية 10 / 3 إذا كان كلا الرقمين من النوع int هو 3.', correctAnswer: 'صح' },
  { id: 13, category: 'tf', text: 'الضرب له أولوية أعلى من الجمع في C++.', correctAnswer: 'صح' },
  { id: 14, category: 'tf', text: 'الأقواس () يمكن أن تغير أولوية تنفيذ العمليات الحسابية.', correctAnswer: 'صح' },
  { id: 15, category: 'tf', text: 'المعادلة الرياضية 2x + 5 تكتب في C++ هكذا: 2x + 5.', correctAnswer: 'خطأ' },
  { id: 16, category: 'tf', text: 'الصيغة الصحيحة لتمثيل 2x + 5 في C++ هي: 2 * x + 5', correctAnswer: 'صح' },
  { id: 17, category: 'tf', text: 'المؤثر ++ يزيد قيمة المتغير بمقدار واحد.', correctAnswer: 'صح' },
  { id: 18, category: 'tf', text: 'المؤثر -- ينقص قيمة المتغير بمقدار اثنين.', correctAnswer: 'خطأ' },
  { id: 19, category: 'tf', text: 'العبارة x++ تعني زيادة قيمة x بمقدار واحد.', correctAnswer: 'صح' },
  { id: 20, category: 'tf', text: 'العبارة ++x والعبارة x++ تعطيان دائمًا نفس النتيجة عند استخدامهما داخل عملية إسناد.', correctAnswer: 'خطأ' },
  { id: 21, category: 'tf', text: 'الجملة if تستخدم لتنفيذ أوامر معينة بناءً على شرط.', correctAnswer: 'صح' },
  { id: 22, category: 'tf', text: 'في شرط المقارنة نستخدم == وليس =.', correctAnswer: 'صح' },
  { id: 23, category: 'tf', text: 'الرمز != يعني لا يساوي.', correctAnswer: 'صح' },
  { id: 24, category: 'tf', text: 'في الشرط number % 2 == 0 يتم التحقق من أن العدد زوجي.', correctAnswer: 'صح' },
  { id: 25, category: 'tf', text: 'الجملة else تنفذ عندما يكون شرط if صحيحًا.', correctAnswer: 'خطأ' },

  // ==================================================
  // ثانيًا: أسئلة الاختيار من متعدد
  // ==================================================
  { id: 26, category: 'mcq', text: 'أي مكتبة نستخدم غالبًا مع cout و cin؟', options: ['cmath', 'iostream', 'string', 'fstream'], correctAnswer: 'iostream' },
  { id: 27, category: 'mcq', text: 'ما الأمر المستخدم للطباعة في C++؟', options: ['cin', 'print', 'cout', 'input'], correctAnswer: 'cout' },
  { id: 28, category: 'mcq', text: 'ما الأمر المستخدم للإدخال في C++؟', options: ['cin', 'cout', 'return', 'main'], correctAnswer: 'cin' },
  { id: 29, category: 'mcq', text: 'أي من التالي يمثل تعليقًا صحيحًا في C++؟', options: ['# This is comment', '// This is comment', '<-- comment -->', '** comment **'], correctAnswer: '// This is comment' },
  { id: 30, category: 'mcq', text: 'أي نوع بيانات مناسب لتخزين العمر؟', options: ['double', 'char', 'int', 'bool'], correctAnswer: 'int' },
  { id: 31, category: 'mcq', text: 'أي نوع بيانات مناسب لتخزين درجة تحتوي على أرقام عشرية مثل 87.5؟', options: ['int', 'double', 'char', 'void'], correctAnswer: 'double' },
  { id: 32, category: 'mcq', text: 'ما ناتج العملية 10 % 3؟', options: ['3', '1', '0', '10'], correctAnswer: '1' },
  { id: 33, category: 'mcq', text: 'ما ناتج العملية 10 / 4 في حالة الأعداد الصحيحة؟', options: ['2', '2.5', '3', '0'], correctAnswer: '2' },
  { id: 34, category: 'mcq', text: 'أي عملية تنفذ أولًا في التعبير 5 + 3 * 2؟', options: ['الجمع', 'الطرح', 'الضرب', 'لا شيء'], correctAnswer: 'الضرب' },
  { id: 35, category: 'mcq', text: 'ما ناتج التعبير 5 + 3 * 2؟', options: ['16', '11', '13', '10'], correctAnswer: '11' },
  { id: 36, category: 'mcq', text: 'ما ناتج التعبير (5 + 3) * 2؟', options: ['11', '13', '16', '20'], correctAnswer: '16' },
  { id: 37, category: 'mcq', text: 'كيف نكتب المعادلة area = length × width في C++؟', options: ['area = length width;', 'area = length * width;', 'area = length x width;', 'area = length + width;'], correctAnswer: 'area = length * width;' },
  { id: 38, category: 'mcq', text: 'كيف نمثل المعادلة average = (a + b + c) / 3 في C++؟', options: ['average = a + b + c / 3;', 'average = (a + b + c) / 3;', 'average = a * b * c / 3;', 'average = a + b / c;'], correctAnswer: 'average = (a + b + c) / 3;' },
  { id: 39, category: 'mcq', text: 'ما وظيفة المؤثر ++؟', options: ['إنقاص المتغير واحدًا', 'زيادة المتغير واحدًا', 'ضرب المتغير في 2', 'قسمة المتغير على 2'], correctAnswer: 'زيادة المتغير واحدًا' },
  { id: 40, category: 'mcq', text: 'إذا كان int x = 5; int y = x++; ما قيمة y؟', options: ['4', '5', '6', '0'], correctAnswer: '5' },
  { id: 41, category: 'mcq', text: 'إذا كان int x = 5; int y = ++x; ما قيمة y؟', options: ['4', '5', '6', '0'], correctAnswer: '6' },
  { id: 42, category: 'mcq', text: 'أي رمز يستخدم للمقارنة بين قيمتين؟', options: ['=', '==', '++', '%'], correctAnswer: '==' },
  { id: 43, category: 'mcq', text: 'ما معنى الرمز !=؟', options: ['يساوي', 'لا يساوي', 'أكبر من', 'أصغر من'], correctAnswer: 'لا يساوي' },
  { id: 44, category: 'mcq', text: 'ما الشرط الصحيح لمعرفة إذا كان العدد زوجيًا؟', options: ['number / 2 == 0', 'number % 2 == 0', 'number * 2 == 0', 'number + 2 == 0'], correctAnswer: 'number % 2 == 0' },
  { id: 45, category: 'mcq', text: 'ما ناتج الكود التالي؟', codeSnippet: `int grade = 45;\nif (grade >= 50) {\n    cout << "Pass";\n} else {\n    cout << "Fail";\n}`, options: ['Pass', 'Fail', '45', 'Error'], correctAnswer: 'Fail' },
  { id: 46, category: 'mcq', text: 'ما ناتج الكود التالي؟', codeSnippet: `int number = 12;\nif (number % 2 == 0) {\n    cout << "Even";\n} else {\n    cout << "Odd";\n}`, options: ['Odd', 'Even', '12', 'Error'], correctAnswer: 'Even' },
  { id: 47, category: 'mcq', text: 'ما الشرط المناسب للتحقق أن العمر أكبر من أو يساوي 18؟', options: ['age > 18', 'age = 18', 'age >= 18', 'age != 18'], correctAnswer: 'age >= 18' },
  { id: 48, category: 'mcq', text: 'ما الخطأ في العبارة if (x = 10)؟', options: ['لا يوجد خطأ', 'تم استخدام = بدل ==', 'يجب حذف الأقواس', 'يجب استخدام cout'], correctAnswer: 'تم استخدام = بدل ==' },
  { id: 49, category: 'mcq', text: 'ما ناتج التعبير 20 / 5 * 2؟', options: ['2', '4', '8', '20'], correctAnswer: '8' },
  { id: 50, category: 'mcq', text: 'إذا كان:\nint a = 8;\nint b = 3;\nint c = 2;\nint result = a + b * c - a / c;\nما قيمة result؟', options: ['6', '8', '10', '12'], correctAnswer: '10' },

  // ==================================================
  // ثالثًا: أسئلة اكتب برنامج بلغة C++
  // ==================================================
  { id: 51, category: 'write', text: 'اكتب برنامجًا بلغة C++ يطبع الجملة التالية:\nWelcome to C++ Programming', correctAnswer: '', modelAnswer: `#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Welcome to C++ Programming" << endl;\n    return 0;\n}` },
  { id: 52, category: 'write', text: 'اكتب برنامجًا يطلب من المستخدم إدخال اسمه، ثم يطبع رسالة ترحيب تحتوي على الاسم.', correctAnswer: '', modelAnswer: `#include <iostream>\nusing namespace std;\n\nint main() {\n    string name;\n\n    cout << "Enter your name: ";\n    cin >> name;\n\n    cout << "Welcome " << name << endl;\n\n    return 0;\n}` },
  { id: 53, category: 'write', text: 'اكتب برنامجًا يطلب من المستخدم إدخال عددين صحيحين، ثم يطبع ناتج الجمع والطرح والضرب.', correctAnswer: '', modelAnswer: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int x, y;\n\n    cout << "Enter first number: ";\n    cin >> x;\n\n    cout << "Enter second number: ";\n    cin >> y;\n\n    cout << "Sum = " << x + y << endl;\n    cout << "Subtraction = " << x - y << endl;\n    cout << "Multiplication = " << x * y << endl;\n\n    return 0;\n}` },
  { id: 54, category: 'write', text: 'اكتب برنامجًا يطلب من المستخدم إدخال طول وعرض مستطيل، ثم يحسب ويطبع المساحة.', correctAnswer: '', modelAnswer: `#include <iostream>\nusing namespace std;\n\nint main() {\n    double length, width, area;\n\n    cout << "Enter length: ";\n    cin >> length;\n\n    cout << "Enter width: ";\n    cin >> width;\n\n    area = length * width;\n\n    cout << "Area = " << area << endl;\n\n    return 0;\n}` },
  { id: 55, category: 'write', text: 'اكتب برنامجًا يطلب من المستخدم إدخال ثلاث درجات، ثم يحسب المتوسط ويطبعه.', correctAnswer: '', modelAnswer: `#include <iostream>\nusing namespace std;\n\nint main() {\n    double grade1, grade2, grade3, average;\n\n    cout << "Enter grade 1: ";\n    cin >> grade1;\n\n    cout << "Enter grade 2: ";\n    cin >> grade2;\n\n    cout << "Enter grade 3: ";\n    cin >> grade3;\n\n    average = (grade1 + grade2 + grade3) / 3;\n\n    cout << "Average = " << average << endl;\n\n    return 0;\n}` },
  { id: 56, category: 'write', text: 'اكتب برنامجًا يطلب من المستخدم إدخال عدد الدقائق، ثم يحولها إلى ساعات ودقائق.', correctAnswer: '', modelAnswer: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int totalMinutes, hours, minutes;\n\n    cout << "Enter minutes: ";\n    cin >> totalMinutes;\n\n    hours = totalMinutes / 60;\n    minutes = totalMinutes % 60;\n\n    cout << "Hours = " << hours << endl;\n    cout << "Minutes = " << minutes << endl;\n\n    return 0;\n}` },
  { id: 57, category: 'write', text: 'اكتب برنامجًا يطلب من المستخدم إدخال عدد صحيح، ثم يحدد هل العدد زوجي أم فردي باستخدام if / else.', correctAnswer: '', modelAnswer: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int number;\n\n    cout << "Enter number: ";\n    cin >> number;\n\n    if (number % 2 == 0) {\n        cout << "Even" << endl;\n    } else {\n        cout << "Odd" << endl;\n    }\n\n    return 0;\n}` },
  { id: 58, category: 'write', text: 'اكتب برنامجًا يطلب من المستخدم إدخال سعر منتج، فإذا كان السعر أكبر من أو يساوي 100 يحصل المستخدم على خصم 10%، وإلا لا يوجد خصم. اطبع السعر النهائي.', correctAnswer: '', modelAnswer: `#include <iostream>\nusing namespace std;\n\nint main() {\n    double price, finalPrice;\n\n    cout << "Enter price: ";\n    cin >> price;\n\n    if (price >= 100) {\n        finalPrice = price - (price * 0.10);\n    } else {\n        finalPrice = price;\n    }\n\n    cout << "Final price = " << finalPrice << endl;\n\n    return 0;\n}` },
  { id: 59, category: 'write', text: 'اكتب برنامجًا يطلب من المستخدم إدخال الرصيد الحالي ومبلغ السحب. إذا كان الرصيد يكفي، يتم خصم مبلغ السحب وطباعة الرصيد الجديد. أما إذا كان الرصيد لا يكفي، اطبع Not enough balance.', correctAnswer: '', modelAnswer: `#include <iostream>\nusing namespace std;\n\nint main() {\n    double balance, withdraw;\n\n    cout << "Enter balance: ";\n    cin >> balance;\n\n    cout << "Enter withdraw amount: ";\n    cin >> withdraw;\n\n    if (balance >= withdraw) {\n        balance = balance - withdraw;\n        cout << "New balance = " << balance << endl;\n    } else {\n        cout << "Not enough balance" << endl;\n    }\n\n    return 0;\n}` },
  { id: 60, category: 'write', text: 'اكتب برنامجًا يحسب تكلفة طباعة صفحات. يطلب البرنامج من المستخدم إدخال عدد الصفحات. إذا كان عدد الصفحات أكبر من 100 يكون سعر الصفحة 0.05، أما إذا كان عدد الصفحات 100 أو أقل يكون سعر الصفحة 0.10. ثم يطبع السعر الكلي.', correctAnswer: '', modelAnswer: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int pages;\n    double pricePerPage, total;\n\n    cout << "Enter number of pages: ";\n    cin >> pages;\n\n    if (pages > 100) {\n        pricePerPage = 0.05;\n    } else {\n        pricePerPage = 0.10;\n    }\n\n    total = pages * pricePerPage;\n\n    cout << "Total cost = " << total << endl;\n\n    return 0;\n}` },

  // ==================================================
  // رابعًا: أسئلة صحح الكود
  // ==================================================
  { id: 61, category: 'correct', text: 'صحح الكود التالي:', codeSnippet: `#include <iostream>\nusing namespace std\n\nint main() {\n    cout << "Hello C++" << endl\n\n    return 0;\n}`, correctAnswer: '', modelAnswer: `#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello C++" << endl;\n\n    return 0;\n}` },
  { id: 62, category: 'correct', text: 'صحح الخطأ في كود الإدخال التالي:', codeSnippet: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int age;\n\n    cout << "Enter age: ";\n    cout >> age;\n\n    cout << "Age = " << age << endl;\n\n    return 0;\n}`, correctAnswer: '', modelAnswer: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int age;\n\n    cout << "Enter age: ";\n    cin >> age;\n\n    cout << "Age = " << age << endl;\n\n    return 0;\n}` },
  { id: 63, category: 'correct', text: 'صحح الخطأ في تعريف المتغير:', codeSnippet: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int number = "20";\n\n    cout << number << endl;\n\n    return 0;\n}`, correctAnswer: '', modelAnswer: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int number = 20;\n\n    cout << number << endl;\n\n    return 0;\n}` },
  { id: 64, category: 'correct', text: 'صحح الكود التالي:', codeSnippet: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int x, y\n\n    cout << "Enter two numbers: ";\n    cin >> x >> y;\n\n    cout << "Sum = " << x + y << endl;\n\n    return 0;\n}`, correctAnswer: '', modelAnswer: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int x, y;\n\n    cout << "Enter two numbers: ";\n    cin >> x >> y;\n\n    cout << "Sum = " << x + y << endl;\n\n    return 0;\n}` },
  { id: 65, category: 'correct', text: 'صحح الخطأ في حساب المتوسط:', codeSnippet: `#include <iostream>\nusing namespace std;\n\nint main() {\n    double a = 80, b = 90, c = 70;\n    double average;\n\n    average = a + b + c / 3;\n\n    cout << "Average = " << average << endl;\n\n    return 0;\n}`, correctAnswer: '', modelAnswer: `#include <iostream>\nusing namespace std;\n\nint main() {\n    double a = 80, b = 90, c = 70;\n    double average;\n\n    average = (a + b + c) / 3;\n\n    cout << "Average = " << average << endl;\n\n    return 0;\n}` },
  { id: 66, category: 'correct', text: 'صحح الكود التالي:', codeSnippet: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int grade = 60;\n\n    if grade >= 50 {\n        cout << "Pass" << endl;\n    } else {\n        cout << "Fail" << endl;\n    }\n\n    return 0;\n}`, correctAnswer: '', modelAnswer: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int grade = 60;\n\n    if (grade >= 50) {\n        cout << "Pass" << endl;\n    } else {\n        cout << "Fail" << endl;\n    }\n\n    return 0;\n}` },
  { id: 67, category: 'correct', text: 'صحح الخطأ في المقارنة:', codeSnippet: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int password = 1234;\n\n    if (password = 1234) {\n        cout << "Correct password" << endl;\n    } else {\n        cout << "Wrong password" << endl;\n    }\n\n    return 0;\n}`, correctAnswer: '', modelAnswer: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int password = 1234;\n\n    if (password == 1234) {\n        cout << "Correct password" << endl;\n    } else {\n        cout << "Wrong password" << endl;\n    }\n\n    return 0;\n}` },
  { id: 68, category: 'correct', text: 'صحح الكود التالي:', codeSnippet: `#include <iostream>\nusing namespace std;\n\nint main() {\n    double number = 10.5;\n\n    if (number % 2 == 0) {\n        cout << "Even" << endl;\n    } else {\n        cout << "Odd" << endl;\n    }\n\n    return 0;\n}`, correctAnswer: '', modelAnswer: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int number = 10;\n\n    if (number % 2 == 0) {\n        cout << "Even" << endl;\n    } else {\n        cout << "Odd" << endl;\n    }\n\n    return 0;\n}` },
  { id: 69, category: 'correct', text: 'صحح الخطأ في استخدام if / else:', codeSnippet: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int age = 16;\n\n    if (age >= 18);\n    {\n        cout << "Allowed" << endl;\n    }\n    else {\n        cout << "Not Allowed" << endl;\n    }\n\n    return 0;\n}`, correctAnswer: '', modelAnswer: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int age = 16;\n\n    if (age >= 18) {\n        cout << "Allowed" << endl;\n    } else {\n        cout << "Not Allowed" << endl;\n    }\n\n    return 0;\n}` },
  { id: 70, category: 'correct', text: 'صحح الخطأ المنطقي في حساب الخصم:', codeSnippet: `#include <iostream>\nusing namespace std;\n\nint main() {\n    double price = 200;\n    double finalPrice;\n\n    if (price >= 100) {\n        finalPrice = price * 0.10;\n    } else {\n        finalPrice = price;\n    }\n\n    cout << "Final price = " << finalPrice << endl;\n\n    return 0;\n}`, correctAnswer: '', modelAnswer: `#include <iostream>\nusing namespace std;\n\nint main() {\n    double price = 200;\n    double finalPrice;\n\n    if (price >= 100) {\n        finalPrice = price - (price * 0.10);\n    } else {\n        finalPrice = price;\n    }\n\n    cout << "Final price = " << finalPrice << endl;\n\n    return 0;\n}` },

  // ==================================================
  // خامسًا: أسئلة اكتب ناتج التنفيذ
  // ==================================================
  { id: 71, category: 'output', text: 'اكتب ناتج تنفيذ البرنامج التالي:', codeSnippet: `#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Programming 1" << endl;\n    cout << "C++ Language" << endl;\n\n    return 0;\n}`, correctAnswer: 'Programming 1\nC++ Language' },
  { id: 72, category: 'output', text: 'اكتب ناتج التنفيذ:', codeSnippet: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int x = 7;\n    int y = 3;\n\n    cout << x + y << endl;\n    cout << x - y << endl;\n\n    return 0;\n}`, correctAnswer: '10\n4' },
  { id: 73, category: 'output', text: 'اكتب ناتج التنفيذ:', codeSnippet: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int x = 10;\n    int y = 3;\n\n    cout << x / y << endl;\n    cout << x % y << endl;\n\n    return 0;\n}`, correctAnswer: '3\n1' },
  { id: 74, category: 'output', text: 'اكتب ناتج التنفيذ:', codeSnippet: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int result;\n\n    result = 5 + 3 * 2;\n\n    cout << result << endl;\n\n    return 0;\n}`, correctAnswer: '11' },
  { id: 75, category: 'output', text: 'اكتب ناتج التنفيذ:', codeSnippet: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int result;\n\n    result = (5 + 3) * 2;\n\n    cout << result << endl;\n\n    return 0;\n}`, correctAnswer: '16' },
  { id: 76, category: 'output', text: 'اكتب ناتج التنفيذ:', codeSnippet: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int x = 5;\n\n    x++;\n\n    cout << x << endl;\n\n    return 0;\n}`, correctAnswer: '6' },
  { id: 77, category: 'output', text: 'اكتب ناتج التنفيذ:', codeSnippet: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int x = 8;\n\n    --x;\n\n    cout << x << endl;\n\n    return 0;\n}`, correctAnswer: '7' },
  { id: 78, category: 'output', text: 'اكتب ناتج التنفيذ:', codeSnippet: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int x = 5;\n    int y;\n\n    y = x++;\n\n    cout << "x = " << x << endl;\n    cout << "y = " << y << endl;\n\n    return 0;\n}`, correctAnswer: 'x = 6\ny = 5' },
  { id: 79, category: 'output', text: 'اكتب ناتج التنفيذ:', codeSnippet: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int x = 5;\n    int y;\n\n    y = ++x;\n\n    cout << "x = " << x << endl;\n    cout << "y = " << y << endl;\n\n    return 0;\n}`, correctAnswer: 'x = 6\ny = 6' },
  { id: 80, category: 'output', text: 'اكتب ناتج التنفيذ:', codeSnippet: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 8;\n    int b = 3;\n    int c = 2;\n    int result;\n\n    result = a + b * c - a / c;\n\n    cout << result << endl;\n\n    return 0;\n}`, correctAnswer: '10' }
];
