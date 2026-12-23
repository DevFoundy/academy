using System;

namespace ParcelDrift.Logic
{
    /// <summary>
    /// Countdown for one level. Plain C# (no MonoBehaviour) so EditMode tests can drive it
    /// with exact time steps. The owning MonoBehaviour calls Tick(Time.deltaTime) from Update.
    /// </summary>
    public sealed class DeliveryTimer
    {
        public float Remaining { get; private set; }
        public float Limit { get; }
        public bool IsRunning { get; private set; }
        public bool IsExpired => Remaining <= 0f;

        /// <summary>Raised once, on the tick where Remaining first reaches zero.</summary>
        public event Action Expired;

        public DeliveryTimer(float limitSeconds)
        {
            if (limitSeconds <= 0f) throw new ArgumentOutOfRangeException(nameof(limitSeconds), "Limit must be positive.");
            Limit = limitSeconds;
            Remaining = limitSeconds;
        }

        public void Start() => IsRunning = !IsExpired;
        public void Pause() => IsRunning = false;

        /// <summary>Advances the countdown. Negative or zero steps are ignored.</summary>
        public void Tick(float deltaSeconds)
        {
            if (!IsRunning || deltaSeconds <= 0f) return;
            Remaining = Math.Max(0f, Remaining - deltaSeconds);
            if (Remaining <= 0f)
            {
                IsRunning = false;
                Expired?.Invoke();
            }
        }

        /// <summary>Adds bonus time (for example after a delivery). Has no effect once expired.</summary>
        public void AddTime(float seconds)
        {
            if (IsExpired || seconds <= 0f) return;
            Remaining += seconds;
        }

        /// <summary>Formats the remaining time as m:ss, rounding up so "0:00" only shows at zero.</summary>
        public static string Format(float seconds)
        {
            int whole = (int)Math.Ceiling(Math.Max(0f, seconds));
            return $"{whole / 60}:{whole % 60:00}";
        }
    }
}
