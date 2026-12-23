using UnityEngine;

namespace ParcelDrift.Data
{
    /// <summary>
    /// Designer-tunable data for one level. One asset per level (Create > Parcel Drift > Level Data).
    /// Code reads it; nothing writes to it at runtime, so Play mode never changes the asset on disk.
    /// </summary>
    [CreateAssetMenu(fileName = "Level", menuName = "Parcel Drift/Level Data")]
    public class LevelData : ScriptableObject
    {
        [SerializeField] string levelId = "level-1";
        [SerializeField] string displayName = "Market Loop";
        [Tooltip("Exact scene name as listed in the active Build Profile's scene list.")]
        [SerializeField] string sceneName = "Level1";
        [SerializeField, Min(10f)] float baseTimeSeconds = 90f;
        [SerializeField, Min(1)] int parcelsRequired = 3;
        [SerializeField, Min(0f)] float bonusSecondsPerDelivery = 5f;
        [Header("Star thresholds (ascending)")]
        [SerializeField] int oneStar = 300;
        [SerializeField] int twoStar = 600;
        [SerializeField] int threeStar = 900;

        public string LevelId => levelId;
        public string DisplayName => displayName;
        public string SceneName => sceneName;
        public float BaseTimeSeconds => baseTimeSeconds;
        public int ParcelsRequired => parcelsRequired;
        public float BonusSecondsPerDelivery => bonusSecondsPerDelivery;
        public int OneStar => oneStar;
        public int TwoStar => twoStar;
        public int ThreeStar => threeStar;

        void OnValidate()
        {
            // Keep thresholds ascending while designers type in the Inspector.
            twoStar = Mathf.Max(twoStar, oneStar);
            threeStar = Mathf.Max(threeStar, twoStar);
        }
    }
}
