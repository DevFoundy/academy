using UnityEngine;
using UnityEngine.InputSystem;

namespace ParcelDrift.Controls
{
    /// <summary>Saves and restores the player's rebinds for the project-wide actions asset.</summary>
    public static class BindingOverridesStore
    {
        const string Key = "parcel-drift.rebinds";

        public static void Load()
        {
            InputActionAsset actions = InputSystem.actions;
            string json = PlayerPrefs.GetString(Key, string.Empty);
            if (actions != null && !string.IsNullOrEmpty(json)) actions.LoadBindingOverridesFromJson(json);
        }

        public static void Save()
        {
            InputActionAsset actions = InputSystem.actions;
            if (actions == null) return;
            PlayerPrefs.SetString(Key, actions.SaveBindingOverridesAsJson());
            PlayerPrefs.Save();
        }

        public static void ResetAll()
        {
            InputSystem.actions?.RemoveAllBindingOverrides();
            PlayerPrefs.DeleteKey(Key);
        }
    }
}
