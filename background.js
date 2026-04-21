browser.action.onClicked.addListener((tab) => {
    browser.scripting.executeScript({
        target: { tabId: tab.id },
        func: async () => {
            if (!document.URL.includes("i.sheffield.ac.uk")) {
                alert("Please press button again, after signing into i.sheffield.ac.uk");
                window.location.href = "https://i.sheffield.ac.uk"
                return;
            }
            
            const sleep = (ms) => new Promise(r => setTimeout(r, ms));

            function switch_tab() {
                const frame = document.querySelector('.product-screen-frame');
                if (frame) {
                    frame.src = "/campusm/mawi/screen/attendance/attendance-lecturer";
                } else {
                    alert("Attendance window not found");
                }
            }

            const frame = document.querySelector('.product-screen-frame');
            const menuItem = document.querySelector("#menu-option-60934");

            if (frame) {
                switch_tab();
            }
            else if (menuItem) {
                menuItem.querySelector("a")?.click();

                await sleep(3000);
                switch_tab();
            }
            else {
                alert("Attendance window and menu item not found");
            }
        }
    });
});