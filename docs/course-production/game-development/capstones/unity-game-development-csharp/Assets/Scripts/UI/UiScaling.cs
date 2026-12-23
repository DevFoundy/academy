using ParcelDrift.Logic;
using UnityEngine.UIElements;

namespace ParcelDrift.UI
{
    /// <summary>
    /// Text scaling: font-size is an inherited USS property, so setting it on the root element
    /// scales every label that does not set its own font-size. Theme.uss therefore leaves
    /// font-size unset on ordinary labels and buttons.
    /// </summary>
    public static class UiScaling
    {
        public const float BaseFontSize = 20f;

        public static void Apply(VisualElement root, GameSettings settings)
        {
            root.style.fontSize = BaseFontSize * settings.uiScale;
            root.EnableInClassList("reduced-motion", settings.reducedMotion);
            root.EnableInClassList("shape-cues", settings.shapeCues);
        }
    }
}
