(function () {
        "use strict";

        const TIMINGS = {
                startDelay: 250,        // تأخير بسيط قبل ما يبدأ يشد
                pullDuration: 2400,     // لازم يطابق $pull-duration في الـ SCSS
                curtainExit: 600,       // لازم يطابق $curtain-exit-duration في الـ SCSS
                personExit: 550,        // لازم يطابق $person-exit-duration في الـ SCSS
                maxWaitForLoad: 5000    // أقصى وقت انتظار لتحميل الصفحة عشان الـ loader ميعلقش
        };

        function runCurtainSequence() {
                const loader = document.getElementById("loading-curtain");
                if (!loader) return;

                // المرحلة 1: الراجل يبدأ يشد الحبل والستارة تنطوي من الشمال لليمين
                setTimeout(() => {
                        loader.classList.add("is-pulling");

                        // المرحلة 2: بعد ما الستارة تنطوي، تدخل ناحية اليمين وتختفي
                        setTimeout(() => {
                                loader.classList.remove("is-pulling");
                                loader.classList.add("is-curtain-exiting");

                                // المرحلة 3: الراجل ينزل لتحت ويختفي
                                setTimeout(() => {
                                        loader.classList.add("is-person-exiting");

                                        // المرحلة 4: إزالة الـ Loader بالكامل وإبلاغ الصفحة
                                        setTimeout(() => {
                                                loader.classList.add("is-finished");
                                                window.dispatchEvent(new CustomEvent("curtainLoaderFinished"));
                                                setTimeout(() => loader.remove(), 300);
                                        }, TIMINGS.personExit);

                                }, TIMINGS.curtainExit - 100);

                        }, TIMINGS.pullDuration);

                }, TIMINGS.startDelay);
        }

        // تشغيل التسلسل بعد اكتمال تحميل الصفحة (مع حماية ضد التأخير الطويل)
        let hasStarted = false;
        function init() {
                if (hasStarted) return;
                hasStarted = true;
                runCurtainSequence();
        }

        if (document.readyState === "complete") {
                init();
        } else {
                window.addEventListener("load", init, { once: true });
                setTimeout(init, TIMINGS.maxWaitForLoad);
        }

        // إتاحة التحكم اليدوي لو احتجته من أي مكان
        window.CurtainLoader = { replay: runCurtainSequence };
})();