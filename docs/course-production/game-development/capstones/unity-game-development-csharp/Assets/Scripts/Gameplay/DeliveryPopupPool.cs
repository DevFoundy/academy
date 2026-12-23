using UnityEngine;
using UnityEngine.Pool;

namespace ParcelDrift.Gameplay
{
    /// <summary>Wraps UnityEngine.Pool.ObjectPool for delivery popups.</summary>
    public class DeliveryPopupPool : MonoBehaviour
    {
        [SerializeField] DeliveryPopup prefab;
        [SerializeField] int defaultCapacity = 4;
        [SerializeField] int maxSize = 12;

        ObjectPool<DeliveryPopup> pool;

        void Awake()
        {
            pool = new ObjectPool<DeliveryPopup>(
                createFunc: () => Instantiate(prefab, transform),
                actionOnGet: p => p.gameObject.SetActive(true),
                actionOnRelease: p => p.gameObject.SetActive(false),
                actionOnDestroy: p => Destroy(p.gameObject),
                collectionCheck: true,
                defaultCapacity: defaultCapacity,
                maxSize: maxSize);
        }

        public void Spawn(Vector3 position, bool reducedMotion)
        {
            DeliveryPopup popup = pool.Get();
            popup.Play(position, reducedMotion, pool.Release);
        }
    }
}
