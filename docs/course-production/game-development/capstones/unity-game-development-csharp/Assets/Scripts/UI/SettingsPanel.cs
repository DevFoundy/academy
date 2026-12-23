using System;
using ParcelDrift.Controls;
using ParcelDrift.Core;
using ParcelDrift.Logic;
using UnityEngine.UIElements;

namespace ParcelDrift.UI
{
    /// <summary>
    /// Binds the settings panel (defined in Menus.uxml) to SettingsStore. Shared by the main
    /// menu and the pause menu. Plain C# class: the owning controller creates and disposes it.
    /// </summary>
    public sealed class SettingsPanel : IDisposable
    {
        readonly VisualElement root;
        readonly Slider uiScale;
        readonly Slider volume;
        readonly Toggle reducedMotion;
        readonly Toggle subtitles;
        readonly Toggle shapeCues;
        readonly DropdownField difficulty;
        readonly RebindRow[] rebinds;

        public event Action Closed;

        public SettingsPanel(VisualElement panel, RebindEntry[] rebindEntries)
        {
            root = panel;
            uiScale = panel.Q<Slider>("ui-scale");
            volume = panel.Q<Slider>("volume");
            reducedMotion = panel.Q<Toggle>("reduced-motion");
            subtitles = panel.Q<Toggle>("subtitles");
            shapeCues = panel.Q<Toggle>("shape-cues");
            difficulty = panel.Q<DropdownField>("difficulty");
            difficulty.choices = new System.Collections.Generic.List<string>(Enum.GetNames(typeof(Difficulty)));

            GameSettings s = SettingsStore.Current;
            uiScale.lowValue = GameSettings.MinUiScale;
            uiScale.highValue = GameSettings.MaxUiScale;
            uiScale.SetValueWithoutNotify(s.uiScale);
            volume.SetValueWithoutNotify(s.masterVolume);
            reducedMotion.SetValueWithoutNotify(s.reducedMotion);
            subtitles.SetValueWithoutNotify(s.subtitles);
            shapeCues.SetValueWithoutNotify(s.shapeCues);
            difficulty.SetValueWithoutNotify(s.difficulty.ToString());

            uiScale.RegisterValueChangedCallback(_ => Save());
            volume.RegisterValueChangedCallback(_ => Save());
            reducedMotion.RegisterValueChangedCallback(_ => Save());
            subtitles.RegisterValueChangedCallback(_ => Save());
            shapeCues.RegisterValueChangedCallback(_ => Save());
            difficulty.RegisterValueChangedCallback(_ => Save());

            // One row per configured binding (see RebindEntry for composite parts).
            VisualElement list = panel.Q<VisualElement>("rebind-list");
            list.Clear();
            rebinds = new RebindRow[rebindEntries.Length];
            for (int i = 0; i < rebindEntries.Length; i++)
            {
                RebindEntry entry = rebindEntries[i];
                var row = new VisualElement();
                row.AddToClassList("rebind-row");
                row.Add(new Label(entry.label));
                var button = new Button();
                row.Add(button);
                list.Add(row);
                rebinds[i] = new RebindRow(entry.action.action, entry.bindingIndex, button);
            }

            panel.Q<Button>("settings-reset-controls").clicked += ResetControls;
            panel.Q<Button>("settings-close").clicked += Close;
            panel.RegisterCallback<NavigationCancelEvent>(_ => Close());
        }

        public void Open()
        {
            root.style.display = DisplayStyle.Flex;
            uiScale.Focus();
        }

        void Close()
        {
            foreach (RebindRow r in rebinds) if (r.IsWaiting) return; // Escape cancels the rebind first.
            root.style.display = DisplayStyle.None;
            Closed?.Invoke();
        }

        void Save()
        {
            var s = new GameSettings
            {
                uiScale = uiScale.value,
                masterVolume = volume.value,
                reducedMotion = reducedMotion.value,
                subtitles = subtitles.value,
                shapeCues = shapeCues.value,
                difficulty = Enum.TryParse(difficulty.value, out Difficulty d) ? d : Difficulty.Standard,
            };
            SettingsStore.Apply(s);
        }

        void ResetControls()
        {
            BindingOverridesStore.ResetAll();
            foreach (RebindRow r in rebinds) r.Refresh();
        }

        public void Dispose()
        {
            foreach (RebindRow r in rebinds) r.Dispose();
        }
    }
}
