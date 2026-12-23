using System;
using System.IO;
using ParcelDrift.Logic;
using UnityEngine;

namespace ParcelDrift.Save
{
    /// <summary>
    /// Reads and writes SaveData as JSON in Application.persistentDataPath.
    /// Writes go to a temporary file, which is then swapped in; the previous save becomes the backup.
    /// Load falls back to the backup, and a file that cannot be read is never overwritten.
    /// </summary>
    public static class SaveService
    {
        const string FileName = "parcel-drift-save.json";

        static SaveData cache;
        static string folder;

        public static string FilePath => Path.Combine(folder ?? Application.persistentDataPath, FileName);
        public static string BackupPath => FilePath + ".bak";

        /// <summary>False when Load found a file that must not be overwritten.</summary>
        public static bool CanSave { get; private set; } = true;

        /// <summary>True when the last Write saved nothing. The HUD tells the player.</summary>
        public static bool SaveFailed { get; private set; }

        /// <summary>For tests: keep saves in another folder. Null returns to persistentDataPath.</summary>
        public static void UseFolder(string path)
        {
            folder = path;
            cache = null;
        }

        // Static fields survive between Play sessions in the Editor, so read the file again each time.
        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
        static void ResetForPlay() => UseFolder(null);

        public static SaveData Data => cache ??= Load();

        public static SaveData Load()
        {
            CanSave = true;
            SaveFailed = false;
            cache = Read(FilePath) ?? Read(BackupPath) ?? new SaveData();
            return cache;
        }

        // Returns null when this path holds no save we can use.
        static SaveData Read(string path)
        {
            if (!File.Exists(path)) return null;
            try
            {
                string json = File.ReadAllText(path);
                SaveData data = JsonUtility.FromJson<SaveData>(json);
                if (data != null && data.version > SaveData.CurrentVersion)
                {
                    CanSave = false;   // written by a newer version of the game
                    return null;
                }
                // FromJson also removes unusable entries.
                if (data != null) return SaveSerializer.FromJson(json);
            }
            catch (Exception e) when (e is IOException || e is UnauthorizedAccessException)
            {
                CanSave = false;       // the file may be fine but locked
                Debug.LogWarning($"Could not open {path}: {e.Message}");
                return null;
            }
            catch (Exception e)
            {
                Debug.LogWarning($"Damaged save {path}: {e.Message}");
            }
            MoveAside(path);
            return null;
        }

        static void MoveAside(string path)
        {
            try
            {
                File.Copy(path, path + ".damaged", true);
                File.Delete(path);
            }
            catch (Exception e)
            {
                CanSave = false;
                Debug.LogWarning($"Could not move {path}: {e.Message}");
            }
        }

        /// <summary>
        /// Records a finished level. Writes the file for a new best, or to retry a failed save.
        /// Returns true for a new best.
        /// </summary>
        public static bool RecordResult(string levelId, int score, float secondsLeft)
        {
            bool isBest = Data.TryRecord(levelId, score, secondsLeft);
            if (isBest || SaveFailed) Write();
            return isBest;
        }

        /// <summary>Returns false when nothing was saved.</summary>
        public static bool Write()
        {
            string json = SaveSerializer.ToJson(Data);   // the first use of Data loads the file and sets CanSave
            SaveFailed = true;
            if (!CanSave) return false;
            string temp = FilePath + ".tmp";
            try
            {
                File.WriteAllText(temp, json);
                if (File.Exists(FilePath)) File.Replace(temp, FilePath, BackupPath);
                else File.Move(temp, FilePath);
                SaveFailed = false;
            }
            catch (Exception e) when (e is IOException || e is UnauthorizedAccessException)
            {
                Debug.LogWarning($"Could not save: {e.Message}");
            }
            return !SaveFailed;
        }
    }
}
