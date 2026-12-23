using UnityEngine;

namespace ParcelDrift.Data
{
    /// <summary>Ordered list of levels. The main menu builds its buttons from this asset.</summary>
    [CreateAssetMenu(fileName = "LevelCatalog", menuName = "Parcel Drift/Level Catalog")]
    public class LevelCatalog : ScriptableObject
    {
        [SerializeField] LevelData[] levels = new LevelData[0];

        public int Count => levels.Length;
        public LevelData Get(int index) => levels[index];

        /// <summary>The level after the given one, or null if it is the last.</summary>
        public LevelData Next(LevelData current)
        {
            int i = System.Array.IndexOf(levels, current);
            return i >= 0 && i + 1 < levels.Length ? levels[i + 1] : null;
        }
    }
}
