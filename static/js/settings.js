
// ========================================
// DSA APPLICATION SETTINGS
// ========================================

document.addEventListener("DOMContentLoaded", () => {
    const themeSetting = document.getElementById("themeSetting");
    const fontSetting = document.getElementById("fontSetting");
    const motionSetting = document.getElementById("motionSetting");

    const saveButton = document.getElementById("saveSettings");
    const resetButton = document.getElementById("resetSettings");
    const message = document.getElementById("settingsMessage");

    const STORAGE_KEY = "dsaApplicationSettings";

    const defaultSettings = {
        theme: "light",
        fontSize: "normal",
        reduceMotion: false
    };

    let settings = { ...defaultSettings };

    // Load previously saved settings
    function loadSettings() {
        try {
            const savedSettings = localStorage.getItem(STORAGE_KEY);

            if (savedSettings) {
                settings = {
                    ...defaultSettings,
                    ...JSON.parse(savedSettings)
                };
            }
        } catch (error) {
            console.error("Unable to load settings:", error);
            settings = { ...defaultSettings };
        }

        themeSetting.value = settings.theme;
        fontSetting.value = settings.fontSize;
        motionSetting.checked = settings.reduceMotion;

        applySettings();
    }

    // Apply settings to the current page
    function applySettings() {
        document.documentElement.dataset.theme = settings.theme;
        document.documentElement.dataset.fontSize = settings.fontSize;
        document.documentElement.dataset.reduceMotion =
            String(settings.reduceMotion);
    }

    // Read values selected by the user
    function collectSettings() {
        settings = {
            theme: themeSetting.value,
            fontSize: fontSetting.value,
            reduceMotion: motionSetting.checked
        };
    }

    // Save settings in the browser
    function saveSettings() {
        collectSettings();

        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(settings)
            );

            applySettings();

            message.textContent = "Your settings have been saved successfully.";
        } catch (error) {
            console.error("Unable to save settings:", error);
            message.textContent =
                "Unable to save settings. Please check your browser storage.";
        }
    }

    // Save button
    saveButton.addEventListener("click", saveSettings);

    // Reset button
    resetButton.addEventListener("click", () => {
        settings = { ...defaultSettings };

        themeSetting.value = defaultSettings.theme;
        fontSetting.value = defaultSettings.fontSize;
        motionSetting.checked = defaultSettings.reduceMotion;

        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(settings)
            );

            applySettings();
            message.textContent = "Settings restored to their defaults.";
        } catch (error) {
            console.error("Unable to reset settings:", error);
            message.textContent = "Unable to reset settings.";
        }
    });

    loadSettings();
});
