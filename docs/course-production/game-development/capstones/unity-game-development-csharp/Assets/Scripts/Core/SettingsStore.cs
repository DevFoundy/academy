using System;
using ParcelDrift.Logic;
using UnityEngine;

namespace ParcelDrift.Core
{
    /// <summary>Holds the current GameSettings and persists them as JSON in PlayerPrefs.</summary>
    public static class SettingsStore
    {
        const string Key = "parcel-drift.settings";
        static GameSettings current;

        public static event Action<GameSettings> Changed;

        public static GameSettings Current => current ??= Load();

        static GameSettings Load()
        {
            string json = PlayerPrefs.GetString(Key, string.Empty);
            if (string.IsNullOrEmpty(json)) return new GameSettings();
            try { return (JsonUtility.FromJson<GameSettings>(json) ?? new GameSettings()).Sanitised(); }
            catch (Exception) { return new GameSettings(); }
        }

        public static void Apply(GameSettings settings)
        {
            current = settings.Sanitised();
            AudioListener.volume = current.masterVolume;
            PlayerPrefs.SetString(Key, JsonUtility.ToJson(current));
            PlayerPrefs.Save();
            Changed?.Invoke(current);
        }
    }
}
