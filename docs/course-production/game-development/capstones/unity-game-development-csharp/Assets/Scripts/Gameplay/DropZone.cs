using System;
using UnityEngine;

namespace ParcelDrift.Gameplay
{
    /// <summary>
    /// A glowing delivery target. Its collider is a trigger; the courier's Rigidbody makes
    /// OnTriggerEnter fire. Each zone accepts one parcel. The zone shows its state three ways
    /// (colour, a shape icon and a letter label) so colour is never the only cue.
    /// </summary>
    [RequireComponent(typeof(Collider))]
    public class DropZone : MonoBehaviour
    {
        [SerializeField] string label = "A";
        [SerializeField] Animator animator;
        [Tooltip("Shown while the zone is waiting for a parcel (for example a diamond).")]
        [SerializeField] GameObject openIcon;
        [Tooltip("Shown after delivery (for example a tick).")]
        [SerializeField] GameObject doneIcon;

        static readonly int DeliveredHash = Animator.StringToHash("Delivered");

        public string Label => label;
        public bool IsDelivered { get; private set; }
        public event Action<DropZone> Delivered;

        void Reset()
        {
            GetComponent<Collider>().isTrigger = true;
        }

        void Awake()
        {
            SetIcons();
        }

        void OnTriggerEnter(Collider other)
        {
            if (IsDelivered) return;
            Rigidbody body = other.attachedRigidbody;
            if (body == null || !body.TryGetComponent(out HoverCourier _)) return;

            IsDelivered = true;
            SetIcons();
            if (animator != null) animator.SetTrigger(DeliveredHash);
            Delivered?.Invoke(this);
        }

        void SetIcons()
        {
            if (openIcon != null) openIcon.SetActive(!IsDelivered);
            if (doneIcon != null) doneIcon.SetActive(IsDelivered);
        }

        void OnDrawGizmos()
        {
            Gizmos.color = IsDelivered ? Color.green : new Color(1f, 0.6f, 0f);
            Gizmos.matrix = transform.localToWorldMatrix;
            if (TryGetComponent(out BoxCollider box)) Gizmos.DrawWireCube(box.center, box.size);
            else Gizmos.DrawWireSphere(Vector3.zero, 1f);
        }
    }
}
