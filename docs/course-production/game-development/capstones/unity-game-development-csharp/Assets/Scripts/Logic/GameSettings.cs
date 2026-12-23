using System;
using UnityEngine;

namespace ParcelDrift.Logic
{
    public enum Difficulty { Relaxed, Standard, Rush }

    /// <summary>Player-facing options. Stored as JSON in PlayerPrefs by SettingsService.</summary>
    [Serializable]
    public class GameSettings
    {
        public const float MinUiScale = 1f;
        public const float MaxUiScale = 1.75f;

        public float uiScale = 1f;
        public bool reducedMotion;
        public bool subtitles = true;
        public bool shapeCues = true;
        public Difficulty difficulty = Difficulty.Standard;
        public float masterVolume = 0.8f;

        /// <summary>Multiplier applied to a level's base time limit.</summary>
        public static float TimeMultiplier(Difficulty d)
        {
            switch (d)
            {
                case Difficulty.Relaxed: return 1.5f;
                case Difficulty.Rush: return 0.8f;
                default: return 1f;
            }
        }

        /// <summary>Clamps every value into its legal range (for example after loading an edited file).</summary>
        public GameSettings Sanitised()
        {
            GameSettings copy = (GameSettings)MemberwiseClone();
            copy.uiScale = Mathf.Clamp(uiScale, MinUiScale, MaxUiScale);
            copy.masterVolume = Mathf.Clamp01(masterVolume);
            if (!Enum.IsDefined(typeof(Difficulty), difficulty)) copy.difficulty = Difficulty.Standard;
            return copy;
        }
    }
}
