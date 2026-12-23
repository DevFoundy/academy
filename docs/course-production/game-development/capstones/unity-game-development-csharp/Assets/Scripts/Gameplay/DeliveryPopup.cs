using System;
using System.Collections;
using UnityEngine;

namespace ParcelDrift.Gameplay
{
    /// <summary>
    /// A short-lived "+1" marker above a drop zone. Instances come from DeliveryPopupPool and
    /// return to it when the animation ends, so delivering never allocates a new GameObject.
    /// </summary>
    public class DeliveryPopup : MonoBehaviour
    {
        [SerializeField] float lifetime = 0.9f;
        [SerializeField] float riseDistance = 1.5f;

        Action<DeliveryPopup> release;

        public void Play(Vector3 position, bool reducedMotion, Action<DeliveryPopup> onFinished)
        {
            release = onFinished;
            transform.position = position;
            transform.localScale = Vector3.one;
            StartCoroutine(Animate(position, reducedMotion));
        }

        IEnumerator Animate(Vector3 start, bool reducedMotion)
        {
            float t = 0f;
            while (t < lifetime)
            {
                t += Time.deltaTime;
                float k = Mathf.Clamp01(t / lifetime);
                if (!reducedMotion)
                {
                    // Ease-out rise plus a small pop in scale: a hand-written tween.
                    float eased = 1f - (1f - k) * (1f - k);
                    transform.position = start + Vector3.up * (riseDistance * eased);
                    transform.localScale = Vector3.one * Mathf.Lerp(1.3f, 1f, k);
                }
                yield return null;
            }
            release?.Invoke(this);
        }
    }
}
