<script>
        const quizForm = document.getElementById('quiz-form');
        const resultDiv = document.getElementById('result');
        const questions = document.querySelectorAll('.question');

        quizForm.addEventListener('submit', function(e) {
            e.preventDefault();
            let score = 0;
            let totalQuestions = questions.length;
            let unansweredQuestions = 0;

            // إعادة تعيين حالة كل سؤال لإظهار الملاحظات الجديدة
            questions.forEach(q => {
                q.style.backgroundColor = 'var(--light-color)'; // إعادة اللون الأساسي
                q.classList.remove('unanswered'); // إزالة علامة لم تتم الإجابة
            });

            questions.forEach((question, index) => {
                const dataType = question.getAttribute('data-type');
                // يتم تحويل الإجابة الصحيحة إلى حروف صغيرة للتأكد من المقارنة الدقيقة
                const correctAnswer = question.getAttribute('data-correct-answer').trim().toLowerCase();
                
                let isCorrect = false;
                let isAnswered = false;

                if (dataType === 'mcq') {
                    // معالجة أسئلة الاختيار من متعدد
                    const selectedOption = question.querySelector(`input[name="q${index + 1}"]:checked`);
                    if (selectedOption) {
                        isAnswered = true;
                        if (selectedOption.value === correctAnswer) {
                            isCorrect = true;
                        }
                    }
                } else if (dataType === 'text') {
                    // معالجة أسئلة الإدخال النصي
                    const inputText = question.querySelector(`input[name="q${index + 1}"]`);
                    if (inputText) {
                        const submittedAnswer = inputText.value.trim().toLowerCase();
                        if (submittedAnswer.length > 0) {
                            isAnswered = true;
                            if (submittedAnswer === correctAnswer) {
                                isCorrect = true;
                            }
                        }
                    }
                }
                
                // تحديد الأسئلة غير المُجابة
                if (!isAnswered) {
                    unansweredQuestions++;
                    // إضافة خلفية للإشارة إلى أن السؤال لم تتم الإجابة عليه
                    question.style.backgroundColor = '#fff3cd'; // لون برتقالي فاتح
                    question.classList.add('unanswered');
                }

                if (isCorrect) {
                    score++;
                }
            });

            // حساب النتيجة وتحديد الفئة اللونية
            const percentage = (score / totalQuestions) * 100;
            resultDiv.style.display = 'block';

            let resultClass = '';
            let message = '';

            if (percentage >= 90) {
                resultClass = 'excellent'; // أخضر غامق
                message = `🌟 تهانينا! أداء ممتاز.`;
            } else if (percentage >= 75) {
                resultClass = 'good'; // أخضر
                message = `جيد جداً! نتيجة مرضية.`;
            } else if (percentage >= 50) {
                resultClass = 'average'; // برتقالي
                message = `تحتاج للمزيد من المراجعة.`;
            } else {
                resultClass = 'poor'; // أحمر
                message = `ملاحظة: تحتاج إلى مراجعة شاملة للمادة.`;
            }

            // بناء الرسالة النهائية
            let finalMessage = `${message} حصلت على ${score} من أصل ${totalQuestions} إجابات صحيحة (${percentage.toFixed(0)}%).`;
            
            if (unansweredQuestions > 0) {
                 finalMessage += `<br> ⚠️ ملاحظة: لقد تركت ${unansweredQuestions} سؤالاً دون إجابة.`;
            }


            resultDiv.className = resultClass;
            resultDiv.innerHTML = finalMessage;
        });
    </script>