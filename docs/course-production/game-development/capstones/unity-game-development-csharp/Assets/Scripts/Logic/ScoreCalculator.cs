using System;

namespace ParcelDrift.Logic
{
    /// <summary>Scoring rules for a finished run. Pure functions: same input, same output.</summary>
    public static class ScoreCalculator
    {
        public const int PointsPerParcel = 100;
        public const int PointsPerSecondLeft = 10;
        public const int BumpPenalty = 15;

        /// <summary>
        /// Score for a run. A failed run (not all parcels delivered) earns parcel points only,
        /// so time bonus never rewards giving up early. The score never goes below zero.
        /// </summary>
        public static int Score(int delivered, int required, float secondsLeft, int bumps)
        {
            if (required <= 0) throw new ArgumentOutOfRangeException(nameof(required));
            delivered = Math.Max(0, Math.Min(delivered, required));
            int score = delivered * PointsPerParcel - Math.Max(0, bumps) * BumpPenalty;
            if (delivered == required) score += (int)Math.Floor(Math.Max(0f, secondsLeft)) * PointsPerSecondLeft;
            return Math.Max(0, score);
        }

        /// <summary>0 to 3 stars. Thresholds must be ascending; a score equal to a threshold earns that star.</summary>
        public static int Stars(int score, int oneStar, int twoStar, int threeStar)
        {
            if (!(oneStar <= twoStar && twoStar <= threeStar)) throw new ArgumentException("Star thresholds must be ascending.");
            if (score >= threeStar) return 3;
            if (score >= twoStar) return 2;
            if (score >= oneStar) return 1;
            return 0;
        }
    }
}
