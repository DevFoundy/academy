using ParcelDrift.Controls;
using ParcelDrift.Data;
using ParcelDrift.Logic;
using UnityEngine;
using UnityEngine.SceneManagement;

namespace ParcelDrift.Core
{
    /// <summary>
    /// Lives in the Bootstrap scene, which stays loaded for the whole session. Content scenes
    /// (MainMenu, Level1..Level3) are loaded additively and swapped one at a time.
    /// </summary>
    public class GameFlow : MonoBehaviour
    {
        public static GameFlow Instance { get; private set; }

        [SerializeField] LevelCatalog catalog;
        [SerializeField] string menuScene = "MainMenu";

        public GameStateMachine States { get; } = new GameStateMachine();
        public LevelCatalog Catalog => catalog;
        public LevelData CurrentLevel { get; private set; }

        string loadedContentScene;

        void Awake()
        {
            if (Instance != null && Instance != this)
            {
                Destroy(gameObject);
                return;
            }
            Instance = this;
            Debug.Assert(catalog != null, "GameFlow needs a LevelCatalog asset.", this);
            BindingOverridesStore.Load();
            AudioListener.volume = SettingsStore.Current.masterVolume;
        }

        void OnDestroy()
        {
            if (Instance == this) Instance = null;
        }

        // Unity cannot await Start, so the async work is started here and any exception is
        // logged by LogExceptionsAndForget instead of disappearing.
        void Start() => BootAsync().LogExceptionsAndForget();

        /// <summary>Called by menu and results buttons (fire and forget, exceptions are logged).</summary>
        public void StartLevel(LevelData level) => StartLevelAsync(level).LogExceptionsAndForget();

        public void ReturnToMenu() => ReturnToMenuAsync().LogExceptionsAndForget();

        async Awaitable BootAsync()
        {
            await SwapContentAsync(menuScene);
            States.TryTransition(GameState.MainMenu);
        }

        async Awaitable StartLevelAsync(LevelData level)
        {
            // TryTransition rejects double clicks: a second StartLevel while Loading is ignored.
            if (level == null || !States.TryTransition(GameState.Loading)) return;
            Time.timeScale = 1f;
            try
            {
                await SwapContentAsync(level.SceneName);
            }
            catch
            {
                // Leave Loading so the game is not stuck, then let the exception be logged.
                States.TryTransition(GameState.MainMenu);
                throw;
            }
            CurrentLevel = level;
            States.TryTransition(GameState.Playing);
        }

        async Awaitable ReturnToMenuAsync()
        {
            if (!States.TryTransition(GameState.Loading)) return;
            Time.timeScale = 1f;
            CurrentLevel = null;
            await SwapContentAsync(menuScene);
            States.TryTransition(GameState.MainMenu);
        }

        public void SetPaused(bool paused)
        {
            bool changed = States.TryTransition(paused ? GameState.Paused : GameState.Playing);
            if (changed) Time.timeScale = paused ? 0f : 1f;
        }

        async Awaitable SwapContentAsync(string sceneName)
        {
            if (!string.IsNullOrEmpty(loadedContentScene))
            {
                await SceneManager.UnloadSceneAsync(loadedContentScene);
            }
            // Throws if the scene is not in the active Build Profile's scene list;
            // LogExceptionsAndForget in the public callers reports it in the Console.
            await SceneManager.LoadSceneAsync(sceneName, LoadSceneMode.Additive);
            SceneManager.SetActiveScene(SceneManager.GetSceneByName(sceneName));
            loadedContentScene = sceneName;
        }
    }
}
