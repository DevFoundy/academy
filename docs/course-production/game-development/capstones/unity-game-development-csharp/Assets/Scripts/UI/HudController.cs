using ParcelDrift.Controls;
using ParcelDrift.Core;
using ParcelDrift.Events;
using ParcelDrift.Gameplay;
using ParcelDrift.Logic;
using ParcelDrift.Save;
using UnityEngine;
using UnityEngine.InputSystem;
using UnityEngine.UIElements;

namespace ParcelDrift.UI
{
    /// <summary>
    /// In-level UI on one Panel Renderer (Hud.uxml): timer, parcel count, captions, pause menu,
    /// settings and results. Lives in each level scene, next to the LevelSession.
    /// Unity 6.7 builds the Panel Renderer's visual tree after Awake/OnEnable, so elements are
    /// queried in the UI reload callback, and every handler tolerates "UI not ready yet".
    /// </summary>
    [RequireComponent(typeof(PanelRenderer))]
    public class HudController : MonoBehaviour
    {
        [SerializeField] LevelSession session;
        [SerializeField] StringEventChannel announcements;
        [SerializeField] InputActionReference pauseAction;
        [SerializeField] RebindEntry[] rebindEntries = new RebindEntry[0];
        [SerializeField] float captionSeconds = 3f;

        PanelRenderer panelRenderer;
        int uiVersion;
        VisualElement root, pausePanel, resultsPanel, settingsRoot;
        Label timerLabel, parcelLabel, captionLabel, resultsTitle, resultsScore;
        SettingsPanel settings;
        float captionHideAt;
        int pauseChangedFrame = -1;
        int shownSeconds = -1;
        bool shownLow;

        bool UiReady => root != null;

        void Awake()
        {
            panelRenderer = GetComponent<PanelRenderer>();
            panelRenderer.RegisterUIReloadCallback(OnUIReload);
        }

        void OnDestroy()
        {
            panelRenderer.UnregisterUIReloadCallback(OnUIReload);
            settings?.Dispose();
        }

        void OnUIReload(PanelRenderer renderer, VisualElement newRoot, int version)
        {
            // The version only changes when the visual tree is rebuilt; skip repeat calls
            // (for example after the component is re-enabled) so handlers are not added twice.
            if (version == uiVersion) return;
            uiVersion = version;
            settings?.Dispose();

            root = newRoot;
            timerLabel = root.Q<Label>("timer-label");
            shownSeconds = -1;   // new label: fill it in on the next Update
            parcelLabel = root.Q<Label>("parcel-label");
            captionLabel = root.Q<Label>("caption-label");
            pausePanel = root.Q<VisualElement>("pause-panel");
            resultsPanel = root.Q<VisualElement>("results-panel");
            resultsTitle = root.Q<Label>("results-title");
            resultsScore = root.Q<Label>("results-score");
            settingsRoot = root.Q<VisualElement>("settings-panel");

            root.Q<Button>("resume-button").clicked += Resume;
            root.Q<Button>("settings-button").clicked += OpenSettings;
            root.Q<Button>("quit-button").clicked += Quit;
            root.Q<Button>("retry-button").clicked += Retry;
            root.Q<Button>("next-button").clicked += Next;
            root.Q<Button>("results-menu-button").clicked += Quit;
            pausePanel.RegisterCallback<NavigationCancelEvent>(_ => Resume());

            settings = new SettingsPanel(settingsRoot, rebindEntries);
            settings.Closed += () => root.Q<Button>("settings-button").Focus();

            ApplySettings(SettingsStore.Current);
            RefreshParcels();
        }

        void OnEnable()
        {
            pauseAction.action.Enable();
            pauseAction.action.performed += OnPausePressed;
            session.DeliveriesChanged += RefreshParcels;
            session.Finished += ShowResults;
            if (announcements != null) announcements.Raised += ShowCaption;
            SettingsStore.Changed += ApplySettings;
        }

        void OnDisable()
        {
            pauseAction.action.performed -= OnPausePressed;
            session.DeliveriesChanged -= RefreshParcels;
            session.Finished -= ShowResults;
            if (announcements != null) announcements.Raised -= ShowCaption;
            SettingsStore.Changed -= ApplySettings;
        }

        void Update()
        {
            if (!UiReady) return;
            // Build the timer text only when it changes, so most frames allocate nothing.
            int whole = Mathf.CeilToInt(session.SecondsLeft);
            bool low = session.LowTime;
            if (whole != shownSeconds || low != shownLow)
            {
                shownSeconds = whole;
                shownLow = low;
                string time = DeliveryTimer.Format(session.SecondsLeft);
                // Low time is signalled by colour AND by a text prefix and a USS class (pulse), never colour alone.
                timerLabel.text = low ? "LOW " + time : time;
                timerLabel.EnableInClassList("timer--low", low);
            }

            // Time.unscaledTime keeps captions working while the game is paused.
            if (captionLabel.style.display == DisplayStyle.Flex && Time.unscaledTime >= captionHideAt)
                captionLabel.style.display = DisplayStyle.None;
        }

        void ApplySettings(GameSettings s)
        {
            if (UiReady) UiScaling.Apply(root, s);
        }

        void RefreshParcels()
        {
            if (UiReady) parcelLabel.text = $"Parcels {session.Delivered}/{session.Required}";
        }

        void ShowCaption(string text)
        {
            if (!UiReady || !SettingsStore.Current.subtitles) return;
            captionLabel.text = text;
            captionLabel.style.display = DisplayStyle.Flex;
            captionHideAt = Time.unscaledTime + captionSeconds;
        }

        void OnPausePressed(InputAction.CallbackContext context)
        {
            if (GameFlow.Instance == null || !UiReady) return;
            // Escape is bound to both Pause and the UI map's Cancel. Ignore a second toggle in the
            // same frame so Cancel closing the menu is not immediately undone by Pause reopening it.
            if (Time.frameCount == pauseChangedFrame) return;
            GameState state = GameFlow.Instance.States.Current;
            if (state == GameState.Playing) Pause();
            else if (state == GameState.Paused && pausePanel.style.display == DisplayStyle.Flex) Resume();
        }

        void Pause()
        {
            pauseChangedFrame = Time.frameCount;
            GameFlow.Instance.SetPaused(true);
            pausePanel.style.display = DisplayStyle.Flex;
            root.Q<Button>("resume-button").Focus();
        }

        void Resume()
        {
            if (!UiReady || settingsRoot.style.display == DisplayStyle.Flex) return;
            if (Time.frameCount == pauseChangedFrame) return;
            pauseChangedFrame = Time.frameCount;
            pausePanel.style.display = DisplayStyle.None;
            GameFlow.Instance?.SetPaused(false);
        }

        void OpenSettings() => settings?.Open();

        void Quit() => GameFlow.Instance?.ReturnToMenu();

        void Retry() => GameFlow.Instance?.StartLevel(session.Level);

        void Next()
        {
            GameFlow flow = GameFlow.Instance;
            if (flow == null) return;
            var next = flow.Catalog.Next(session.Level);
            if (next != null) flow.StartLevel(next);
            else flow.ReturnToMenu();
        }

        void ShowResults(RunResult result)
        {
            if (!UiReady) return;
            resultsPanel.style.display = DisplayStyle.Flex;
            resultsTitle.text = result.Completed ? "Route complete" : "Out of time";
            string stars = result.Completed ? $" | {result.Stars} of 3 stars" : string.Empty;
            string best = result.NewBest ? " | New best!" : string.Empty;
            string unsaved = SaveService.SaveFailed ? " | Progress was not saved" : string.Empty;
            resultsScore.text = $"Score {result.Score}{stars}{best}{unsaved}";
            Button first = root.Q<Button>(result.Completed ? "next-button" : "retry-button");
            first.Focus();
        }
    }
}
