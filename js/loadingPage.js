(function () {

        function runCurtainSequence() {
                const loader = document.getElementById("loading-curtain");
                if (!loader) return;

                setTimeout(() => {
                        loader.classList.add("is-pulling");

                        setTimeout(() => {
                                loader.classList.remove("is-pulling");
                                loader.classList.add("is-curtain-exiting");

                                setTimeout(() => {
                                        loader.classList.add("is-person-exiting");

                                        setTimeout(() => {
                                                loader.classList.add("is-finished");
                                                window.dispatchEvent(new CustomEvent("curtainLoaderFinished"));
                                                setTimeout(() => loader.remove(), 300);
                                        }, 550);
                                }, 600);
                        }, 2400);
                }, 250);
        }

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
                setTimeout(init, 5000);
        }

        window.CurtainLoader = { replay: runCurtainSequence };
})();