using System;
using UnityEngine;

namespace ParcelDrift.Events
{
    /// <summary>
    /// A ScriptableObject "event channel": senders and listeners reference the same asset
    /// instead of each other, so a drop zone in a level scene can notify a HUD in another scene.
    /// </summary>
    [CreateAssetMenu(fileName = "VoidEvent", menuName = "Parcel Drift/Events/Void Event Channel")]
    public class VoidEventChannel : ScriptableObject
    {
        public event Action Raised;
        public void Raise() => Raised?.Invoke();
    }
}
