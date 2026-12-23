using System;
using System.Collections.Generic;
using UnityEngine;

namespace ParcelDrift.Logic
{
    /// <summary>One level's best result. Public fields because JsonUtility serializes fields, not properties.</summary>
    [Serializable]
    public class LevelBest
    {
        public string levelId;
        public int score;
        public float secondsLeft;
    }

    /// <summary>Everything written to disk. The version field lets a future build migrate old files.</summary>
    [Serializable]
    public class SaveData
    {
        public const int CurrentVersion = 1;

        public int version = CurrentVersion;
        public List<LevelBest> bests = new List<LevelBest>();

        public LevelBest Find(string levelId) => bests.Find(b => b.levelId == levelId);

        /// <summary>Records a result. Returns true only if it beats the stored best (higher score wins).</summary>
        public bool TryRecord(string levelId, int score, float secondsLeft)
        {
            if (string.IsNullOrEmpty(levelId)) throw new ArgumentException("Level id is required.", nameof(levelId));
            LevelBest existing = Find(levelId);
            if (existing == null)
            {
                bests.Add(new LevelBest { levelId = levelId, score = score, secondsLeft = secondsLeft });
                return true;
            }
            if (score <= existing.score) return false;
            existing.score = score;
            existing.secondsLeft = secondsLeft;
            return true;
        }
    }

    /// <summary>JSON conversion with defensive loading: bad or missing data gives a fresh SaveData, never an exception.</summary>
    public static class SaveSerializer
    {
        public static string ToJson(SaveData data) => JsonUtility.ToJson(data, true);

        public static SaveData FromJson(string json)
        {
            if (string.IsNullOrWhiteSpace(json)) return new SaveData();
            try
            {
                SaveData data = JsonUtility.FromJson<SaveData>(json);
                if (data == null || data.version > SaveData.CurrentVersion) return new SaveData();
                if (data.bests == null) data.bests = new List<LevelBest>();
                data.bests.RemoveAll(b => b == null || string.IsNullOrEmpty(b.levelId));
                return data;
            }
            catch (Exception)
            {
                // Malformed JSON (for example a file truncated by a crash) makes JsonUtility throw.
                // The Scripting API does not document the exception type, so catch broadly here,
                // at the one place where untrusted text enters the game.
                return new SaveData();
            }
        }
    }
}
