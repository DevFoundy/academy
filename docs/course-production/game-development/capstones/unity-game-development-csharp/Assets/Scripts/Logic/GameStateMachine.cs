using System;
using System.Collections.Generic;

namespace ParcelDrift.Logic
{
    public enum GameState { Boot, MainMenu, Loading, Playing, Paused, LevelComplete, LevelFailed }

    /// <summary>
    /// Top-level game flow. Only listed transitions are legal, so a stray call such as
    /// "pause while loading" is rejected instead of leaving the game half-paused.
    /// </summary>
    public sealed class GameStateMachine
    {
        static readonly Dictionary<GameState, GameState[]> Allowed = new Dictionary<GameState, GameState[]>
        {
            { GameState.Boot, new[] { GameState.MainMenu } },
            { GameState.MainMenu, new[] { GameState.Loading } },
            { GameState.Loading, new[] { GameState.Playing, GameState.MainMenu } },
            { GameState.Playing, new[] { GameState.Paused, GameState.LevelComplete, GameState.LevelFailed } },
            { GameState.Paused, new[] { GameState.Playing, GameState.Loading } },
            { GameState.LevelComplete, new[] { GameState.Loading } },
            { GameState.LevelFailed, new[] { GameState.Loading } },
        };

        public GameState Current { get; private set; } = GameState.Boot;

        /// <summary>Raised after a legal transition with (from, to).</summary>
        public event Action<GameState, GameState> Changed;

        public bool CanTransition(GameState to) => Array.IndexOf(Allowed[Current], to) >= 0;

        public bool TryTransition(GameState to)
        {
            if (!CanTransition(to)) return false;
            GameState from = Current;
            Current = to;
            Changed?.Invoke(from, to);
            return true;
        }
    }
}
