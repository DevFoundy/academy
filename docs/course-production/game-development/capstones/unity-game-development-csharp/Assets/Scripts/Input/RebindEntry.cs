using System;
using UnityEngine;
using UnityEngine.InputSystem;

namespace ParcelDrift.Controls
{
    /// <summary>
    /// Inspector-friendly description of one rebindable binding. For a composite such as
    /// Move (WASD), add one entry per part: the part bindings (Up, Down, Left, Right) are the
    /// entries straight after the composite in the action's binding list. Count from 0 in the
    /// actions editor; passing the composite's own index makes the rebind throw.
    /// </summary>
    [Serializable]
    public struct RebindEntry
    {
        public string label;
        public InputActionReference action;
        [Min(0)] public int bindingIndex;
    }
}
