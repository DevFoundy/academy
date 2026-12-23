using System;
using System.IO;
using ParcelDrift.Logic;
using UnityEngine;

namespace ParcelDrift.Save
{
    /// <summary>
    /// Reads and writes SaveData as JSON in Application.persistentDataPath.
    /// Writes go to a temporary file first, so a crash mid-write cannot leave a half-written save.
    /// </summary>
    public static class SaveService
    {
        const string FileName = "parcel-drift-save.json";

        static SaveData cache;

        public static string FilePath => Path.Combine(Application.persistentDataPath, FileName);

        public static SaveData Data => cache ??= Load();

        public static SaveData Load()
        {
            try
            {
                cache = File.Exists(FilePath) ? SaveSerializer.FromJson(File.ReadAllText(FilePath)) : new SaveData();
            }
            catch (IOException e)
            {
                Debug.LogWarning($"Could not read save file, starting fresh: {e.Message}");
                cache = new SaveData();
            }
            return cache;
        }

        /// <summary>Records a finished level and writes the file if it is a new best. Returns true for a new best.</summary>
        public static bool RecordResult(string levelId, int score, float secondsLeft)
        {
            bool isBest = Data.TryRecord(levelId, score, secondsLeft);
            if (isBest) Write();
            return isBest;
        }

        public static void Write()
        {
            string temp = FilePath + ".tmp";
            try
            {
                File.WriteAllText(temp, SaveSerializer.ToJson(Data));
                File.Copy(temp, FilePath, true);
                File.Delete(temp);
            }
            catch (Exception e) when (e is IOException || e is UnauthorizedAccessException)
            {
                Debug.LogError($"Saving failed: {e.Message}");
            }
        }
    }
}
