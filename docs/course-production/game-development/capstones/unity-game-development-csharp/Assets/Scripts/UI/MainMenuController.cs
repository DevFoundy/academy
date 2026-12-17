using ParcelDrift.Controls;
using ParcelDrift.Core;
using ParcelDrift.Data;
using ParcelDrift.Logic;
using ParcelDrift.Save;
using UnityEngine;
using UnityEngine.UIElements;

namespace ParcelDrift.UI
{
    /// <summary>
    /// Main menu on one Panel Renderer (Menus.uxml): level buttons with best scores, settings, quit.
    /// Elements are queried in the UI reload callback because the visual tree is not ready in Awake/OnEnable.
    /// </summary>
    [RequireComponent(typeof(PanelRenderer))]
    public class MainMenuController : MonoBehaviour
    {
        [SerializeField] RebindEntry[] rebindEntries = new RebindEntry[0];

        PanelRenderer panelRenderer;
        int uiVersion;
        VisualElement root;
        SettingsPanel settings;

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

        void OnEnable() => SettingsStore.Changed += ApplySettings;

        void OnDisable() => SettingsStore.Changed -= ApplySettings;

        void OnUIReload(PanelRenderer renderer, VisualElement newRoot, int version)
        {
            if (version == uiVersion) return;   // tree not rebuilt: handlers are already registered
            uiVersion = version;
            settings?.Dispose();
            settings = null;
            root = newRoot;

            VisualElement list = root.Q<VisualElement>("level-list");
            list.Clear();

            GameFlow flow = GameFlow.Instance;
            if (flow == null)
            {
                list.Add(new Label("Open the Bootstrap scene and press Play to start from the menu."));
                return;
            }

            LevelCatalog catalog = flow.Catalog;
            Button first = null;
            for (int i = 0; i < catalog.Count; i++)
            {
                LevelData level = catalog.Get(i);
                LevelBest best = SaveService.Data.Find(level.LevelId);
                string bestText = best != null ? $"best {best.score}" : "not played";
                var button = new Button(() => flow.StartLevel(level)) { text = $"{i + 1}. {level.DisplayName} ({bestText})" };
                button.AddToClassList("menu-button");
                list.Add(button);
                first ??= button;
            }

            settings = new SettingsPanel(root.Q<VisualElement>("settings-panel"), rebindEntries);
            settings.Closed += () => root.Q<Button>("menu-settings-button").Focus();
            root.Q<Button>("menu-settings-button").clicked += settings.Open;
            root.Q<Button>("menu-quit-button").clicked += Application.Quit;

            ApplySettings(SettingsStore.Current);
            first?.Focus();
        }

        void ApplySettings(GameSettings s)
        {
            if (root != null) UiScaling.Apply(root, s);
        }
    }
}
