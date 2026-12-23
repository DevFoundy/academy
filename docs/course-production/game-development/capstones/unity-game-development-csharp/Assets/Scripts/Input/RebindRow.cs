using System;
using UnityEngine.InputSystem;
using UnityEngine.UIElements;

namespace ParcelDrift.Controls
{
    /// <summary>
    /// One row of the controls menu: a label plus a button that shows the current binding
    /// and starts an interactive rebind when clicked. Plain C# class driven by a menu controller.
    /// </summary>
    public sealed class RebindRow : IDisposable
    {
        readonly InputAction action;
        readonly int bindingIndex;
        readonly Button button;
        InputActionRebindingExtensions.RebindingOperation operation;

        public RebindRow(InputAction action, int bindingIndex, Button button)
        {
            this.action = action ?? throw new ArgumentNullException(nameof(action));
            this.bindingIndex = bindingIndex;
            this.button = button ?? throw new ArgumentNullException(nameof(button));
            if (action.bindings[bindingIndex].isComposite)
                throw new ArgumentException("Rebind the parts of a composite (up, down, left, right), not the composite itself.");
            button.clicked += StartRebind;
            Refresh();
        }

        public bool IsWaiting => operation != null;

        public void Refresh() => button.text = action.GetBindingDisplayString(bindingIndex);

        void StartRebind()
        {
            if (operation != null) return;
            // PerformInteractiveRebinding throws if the action is enabled, so disable it first.
            action.Disable();
            button.text = "Press a key or button... (Esc cancels)";
            operation = action.PerformInteractiveRebinding(bindingIndex)
                .WithControlsExcluding("<Mouse>/position")
                .WithControlsExcluding("<Mouse>/delta")
                .WithCancelingThrough("<Keyboard>/escape")
                .OnMatchWaitForAnother(0.1f)
                .OnComplete(_ => Finish(saved: true))
                .OnCancel(_ => Finish(saved: false))
                .Start();
        }

        void Finish(bool saved)
        {
            operation?.Dispose();
            operation = null;
            action.Enable();
            if (saved) BindingOverridesStore.Save();
            Refresh();
        }

        /// <summary>Cancels a pending rebind (for example when the menu closes) and unhooks the button.</summary>
        public void Dispose()
        {
            operation?.Cancel();
            button.clicked -= StartRebind;
        }
    }
}
