using System;
using ParcelDrift.Core;
using ParcelDrift.Data;
using ParcelDrift.Events;
using ParcelDrift.Logic;
using ParcelDrift.Save;
using UnityEngine;

namespace ParcelDrift.Gameplay
{
    public readonly struct RunResult
    {
        public readonly bool Completed;
        public readonly int Score;
        public readonly int Stars;
        public readonly bool NewBest;

        public RunResult(bool completed, int score, int stars, bool newBest)
        {
            Completed = completed;
            Score = score;
            Stars = stars;
            NewBest = newBest;
        }
    }

    /// <summary>
    /// One per level scene. Owns the countdown, counts deliveries, and reports the result.
    /// Works without the Bootstrap scene too (for quick testing of a single level in the editor).
    /// </summary>
    public class LevelSession : MonoBehaviour
    {
        [SerializeField] LevelData level;
        [SerializeField] HoverCourier courier;
        [SerializeField] DropZone[] dropZones = new DropZone[0];
        [SerializeField] DeliveryPopupPool popups;
        [SerializeField] StringEventChannel announcements;
        [SerializeField] float lowTimeWarningSeconds = 15f;

        DeliveryTimer timer;
        bool lowTimeAnnounced;
        bool finished;

        public int Delivered { get; private set; }
        public int Required => level.ParcelsRequired;
        public float SecondsLeft => timer?.Remaining ?? 0f;
        public bool LowTime => timer != null && timer.Remaining <= lowTimeWarningSeconds;
        public LevelData Level => level;

        public event Action<RunResult> Finished;
        public event Action DeliveriesChanged;

        void Awake()
        {
            Debug.Assert(level != null, "LevelSession needs a LevelData asset.", this);
            Debug.Assert(dropZones.Length >= level.ParcelsRequired, "Fewer drop zones than parcels required.", this);
            float multiplier = GameSettings.TimeMultiplier(SettingsStore.Current.difficulty);
            timer = new DeliveryTimer(level.BaseTimeSeconds * multiplier);
            timer.Expired += OnTimeUp;
        }

        void OnEnable()
        {
            foreach (DropZone zone in dropZones) zone.Delivered += OnDelivered;
        }

        void OnDisable()
        {
            foreach (DropZone zone in dropZones) zone.Delivered -= OnDelivered;
        }

        void Start()
        {
            timer.Start();
            announcements?.Raise($"{level.DisplayName}: deliver {Required} parcels.");
        }

        void Update()
        {
            // Time.deltaTime is 0 while paused (timeScale 0), so the countdown stops by itself.
            timer.Tick(Time.deltaTime);
            if (!lowTimeAnnounced && LowTime && !finished)
            {
                lowTimeAnnounced = true;
                announcements?.Raise($"{Mathf.CeilToInt(lowTimeWarningSeconds)} seconds left.");
            }
        }

        void OnDelivered(DropZone zone)
        {
            if (finished) return;
            Delivered++;
            timer.AddTime(level.BonusSecondsPerDelivery);
            popups?.Spawn(zone.transform.position + Vector3.up * 2f, SettingsStore.Current.reducedMotion);
            int left = Required - Delivered;
            announcements?.Raise(left > 0 ? $"Delivered to zone {zone.Label}. {left} to go." : $"Delivered to zone {zone.Label}. All parcels delivered!");
            DeliveriesChanged?.Invoke();
            if (Delivered >= Required) Finish(completed: true);
        }

        void OnTimeUp() => Finish(completed: false);

        void Finish(bool completed)
        {
            if (finished) return;
            finished = true;
            timer.Pause();
            if (courier != null) courier.ControlsLocked = true;

            int bumps = courier != null ? courier.Bumps : 0;
            int score = ScoreCalculator.Score(Delivered, Required, timer.Remaining, bumps);
            int stars = completed ? ScoreCalculator.Stars(score, level.OneStar, level.TwoStar, level.ThreeStar) : 0;
            bool newBest = completed && SaveService.RecordResult(level.LevelId, score, timer.Remaining);

            GameFlow.Instance?.States.TryTransition(completed ? GameState.LevelComplete : GameState.LevelFailed);
            announcements?.Raise(completed ? $"Route complete. Score {score}." : "Out of time.");
            Finished?.Invoke(new RunResult(completed, score, stars, newBest));
        }
    }
}
