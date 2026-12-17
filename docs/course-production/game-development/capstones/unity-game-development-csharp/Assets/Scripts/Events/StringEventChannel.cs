using System;
using UnityEngine;

namespace ParcelDrift.Events
{
    /// <summary>Event channel carrying a string, used for on-screen announcements and subtitles.</summary>
    [CreateAssetMenu(fileName = "StringEvent", menuName = "Parcel Drift/Events/String Event Channel")]
    public class StringEventChannel : ScriptableObject
    {
        public event Action<string> Raised;
        public void Raise(string value) => Raised?.Invoke(value);
    }
}
