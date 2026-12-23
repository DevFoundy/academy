using System.IO;
using NUnit.Framework;
using ParcelDrift.Logic;
using ParcelDrift.Save;

namespace ParcelDrift.Tests
{
    public class DeliveryTimerTests
    {
        [Test]
        public void Tick_DoesNothing_UntilStarted()
        {
            var timer = new DeliveryTimer(10f);
            timer.Tick(3f);
            Assert.AreEqual(10f, timer.Remaining, 1e-4f);
        }

        [Test]
        public void Tick_CountsDown_AndClampsAtZero()
        {
            var timer = new DeliveryTimer(5f);
            timer.Start();
            timer.Tick(2f);
            Assert.AreEqual(3f, timer.Remaining, 1e-4f);
            timer.Tick(10f);
            Assert.AreEqual(0f, timer.Remaining);
            Assert.IsTrue(timer.IsExpired);
            Assert.IsFalse(timer.IsRunning);
        }

        [Test]
        public void Expired_IsRaisedExactlyOnce()
        {
            var timer = new DeliveryTimer(1f);
            int raised = 0;
            timer.Expired += () => raised++;
            timer.Start();
            timer.Tick(0.6f);
            timer.Tick(0.6f);
            timer.Tick(0.6f);
            Assert.AreEqual(1, raised);
        }

        [Test]
        public void Pause_StopsTheCountdown()
        {
            var timer = new DeliveryTimer(8f);
            timer.Start();
            timer.Pause();
            timer.Tick(5f);
            Assert.AreEqual(8f, timer.Remaining, 1e-4f);
        }

        [Test]
        public void AddTime_IgnoredAfterExpiry()
        {
            var timer = new DeliveryTimer(1f);
            timer.Start();
            timer.Tick(2f);
            timer.AddTime(5f);
            Assert.AreEqual(0f, timer.Remaining);
        }

        [TestCase(0f, "0:00")]
        [TestCase(0.2f, "0:01")]
        [TestCase(59.5f, "1:00")]
        [TestCase(75f, "1:15")]
        public void Format_RoundsUpToWholeSeconds(float seconds, string expected)
        {
            Assert.AreEqual(expected, DeliveryTimer.Format(seconds));
        }
    }

    public class ScoreCalculatorTests
    {
        [Test]
        public void CompletedRun_AddsWholeSecondsBonus()
        {
            // 3 parcels * 100 + floor(12.9) * 10 - 1 bump * 15 = 300 + 120 - 15
            Assert.AreEqual(405, ScoreCalculator.Score(3, 3, 12.9f, 1));
        }

        [Test]
        public void FailedRun_GetsNoTimeBonus()
        {
            Assert.AreEqual(200, ScoreCalculator.Score(2, 3, 40f, 0));
        }

        [Test]
        public void Score_NeverNegative()
        {
            Assert.AreEqual(0, ScoreCalculator.Score(0, 3, 0f, 10));
        }

        [Test]
        public void Delivered_IsClampedToRequired()
        {
            Assert.AreEqual(ScoreCalculator.Score(3, 3, 0f, 0), ScoreCalculator.Score(9, 3, 0f, 0));
        }

        [TestCase(299, 0)]
        [TestCase(300, 1)]
        [TestCase(600, 2)]
        [TestCase(950, 3)]
        public void Stars_UseInclusiveThresholds(int score, int expected)
        {
            Assert.AreEqual(expected, ScoreCalculator.Stars(score, 300, 600, 900));
        }

        [Test]
        public void Stars_RejectsUnorderedThresholds()
        {
            Assert.Throws<System.ArgumentException>(() => ScoreCalculator.Stars(100, 600, 300, 900));
        }
    }

    public class SaveDataTests
    {
        [Test]
        public void TryRecord_KeepsOnlyHigherScores()
        {
            var data = new SaveData();
            Assert.IsTrue(data.TryRecord("level-1", 500, 10f));
            Assert.IsFalse(data.TryRecord("level-1", 400, 30f));
            Assert.IsFalse(data.TryRecord("level-1", 500, 30f));
            Assert.IsTrue(data.TryRecord("level-1", 650, 5f));
            Assert.AreEqual(650, data.Find("level-1").score);
            Assert.AreEqual(1, data.bests.Count);
        }

        [Test]
        public void Json_RoundTripsBestScores()
        {
            var data = new SaveData();
            data.TryRecord("level-2", 820, 14.5f);
            SaveData loaded = SaveSerializer.FromJson(SaveSerializer.ToJson(data));
            Assert.AreEqual(SaveData.CurrentVersion, loaded.version);
            Assert.AreEqual(820, loaded.Find("level-2").score);
        }

        [TestCase(null)]
        [TestCase("")]
        [TestCase("{ this is not json")]
        public void FromJson_BadInput_GivesFreshData(string json)
        {
            SaveData loaded = SaveSerializer.FromJson(json);
            Assert.IsNotNull(loaded);
            Assert.IsNotNull(loaded.bests);
            Assert.AreEqual(0, loaded.bests.Count);
        }

        [Test]
        public void FromJson_FutureVersion_IsNotTrusted()
        {
            SaveData loaded = SaveSerializer.FromJson("{\"version\":99,\"bests\":[{\"levelId\":\"x\",\"score\":1}]}");
            Assert.AreEqual(0, loaded.bests.Count);
        }
    }

    /// <summary>Runs in a temporary folder, so the player's own save is never touched.</summary>
    public class SaveServiceTests
    {
        string testFolder;

        [SetUp]
        public void SetUp()
        {
            testFolder = Path.Combine(Path.GetTempPath(), "parcel-drift-tests-" + System.Guid.NewGuid().ToString("N"));
            Directory.CreateDirectory(testFolder);
            SaveService.UseFolder(testFolder);
        }

        [TearDown]
        public void TearDown()
        {
            SaveService.UseFolder(null);
            Directory.Delete(testFolder, true);
        }

        [Test]
        public void Load_DamagedSave_FallsBackToBackup()
        {
            SaveService.RecordResult("level-1", 300, 5f);
            SaveService.RecordResult("level-1", 500, 5f);
            File.WriteAllText(SaveService.FilePath, "{not json");

            Assert.AreEqual(300, SaveService.Load().Find("level-1").score);
            Assert.IsTrue(File.Exists(SaveService.FilePath + ".damaged"));
            Assert.IsTrue(SaveService.CanSave);
        }

        [Test]
        public void Load_SaveAndBackupDamaged_StartsFresh_AndSavesAgain()
        {
            File.WriteAllText(SaveService.FilePath, "{not json");
            File.WriteAllText(SaveService.BackupPath, "{not json");

            Assert.AreEqual(0, SaveService.Load().bests.Count);
            SaveService.RecordResult("level-1", 300, 5f);
            Assert.IsFalse(SaveService.SaveFailed);
            Assert.AreEqual(300, SaveService.Load().Find("level-1").score);
        }

        [Test]
        public void Write_NeverReplacesASaveFromANewerVersion()
        {
            const string newer = "{\"version\":99,\"bests\":[]}";
            File.WriteAllText(SaveService.FilePath, newer);

            SaveService.RecordResult("level-1", 300, 5f);
            Assert.IsTrue(SaveService.SaveFailed);
            Assert.AreEqual(newer, File.ReadAllText(SaveService.FilePath));
        }
    }

    public class GameStateMachineTests
    {
        [Test]
        public void StartsInBoot()
        {
            Assert.AreEqual(GameState.Boot, new GameStateMachine().Current);
        }

        [Test]
        public void IllegalTransition_IsRejected_AndStateUnchanged()
        {
            var fsm = new GameStateMachine();
            Assert.IsFalse(fsm.TryTransition(GameState.Paused));
            Assert.AreEqual(GameState.Boot, fsm.Current);
        }

        [Test]
        public void Changed_ReportsFromAndTo()
        {
            var fsm = new GameStateMachine();
            GameState from = GameState.Playing, to = GameState.Playing;
            fsm.Changed += (f, t) => { from = f; to = t; };
            fsm.TryTransition(GameState.MainMenu);
            Assert.AreEqual(GameState.Boot, from);
            Assert.AreEqual(GameState.MainMenu, to);
        }

        [Test]
        public void FullRun_PlayPauseResumeComplete()
        {
            var fsm = new GameStateMachine();
            Assert.IsTrue(fsm.TryTransition(GameState.MainMenu));
            Assert.IsTrue(fsm.TryTransition(GameState.Loading));
            Assert.IsTrue(fsm.TryTransition(GameState.Playing));
            Assert.IsTrue(fsm.TryTransition(GameState.Paused));
            Assert.IsTrue(fsm.TryTransition(GameState.Playing));
            Assert.IsTrue(fsm.TryTransition(GameState.LevelComplete));
            Assert.IsFalse(fsm.TryTransition(GameState.Paused));
        }
    }

    public class GameSettingsTests
    {
        [Test]
        public void Sanitised_ClampsOutOfRangeValues()
        {
            var s = new GameSettings { uiScale = 5f, masterVolume = -1f, difficulty = (Difficulty)42 };
            GameSettings clean = s.Sanitised();
            Assert.AreEqual(GameSettings.MaxUiScale, clean.uiScale);
            Assert.AreEqual(0f, clean.masterVolume);
            Assert.AreEqual(Difficulty.Standard, clean.difficulty);
        }

        [Test]
        public void Relaxed_GivesMoreTime_ThanRush()
        {
            Assert.Greater(GameSettings.TimeMultiplier(Difficulty.Relaxed), GameSettings.TimeMultiplier(Difficulty.Rush));
        }
    }
}
