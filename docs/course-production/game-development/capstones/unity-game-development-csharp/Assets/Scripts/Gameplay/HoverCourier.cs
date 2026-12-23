using System;
using UnityEngine;
using UnityEngine.InputSystem;

namespace ParcelDrift.Gameplay
{
    /// <summary>
    /// The player's hover-courier. Input is read in Update (every frame) and applied as forces
    /// in FixedUpdate (every physics step). A downward raycast acts as a spring that keeps the
    /// courier floating at hoverHeight above whatever is on the Ground layer.
    /// </summary>
    [RequireComponent(typeof(Rigidbody))]
    public class HoverCourier : MonoBehaviour
    {
        [Header("Input (project-wide actions)")]
        [SerializeField] InputActionReference moveAction;
        [SerializeField] InputActionReference boostAction;

        [Header("Handling")]
        [SerializeField] float thrust = 22f;
        [SerializeField] float turnDegreesPerSecond = 150f;
        [SerializeField] float boostMultiplier = 1.6f;

        [Header("Hover")]
        [SerializeField] float hoverHeight = 1.2f;
        [SerializeField] float springStrength = 45f;
        [SerializeField] float springDamping = 7f;
        [SerializeField] LayerMask groundMask;

        [Header("Feedback")]
        [SerializeField] Animator animator;
        [SerializeField] float bumpSpeed = 4f;

        static readonly int SpeedHash = Animator.StringToHash("Speed");
        static readonly int BumpHash = Animator.StringToHash("Bump");

        Rigidbody body;
        Vector2 moveInput;
        bool boosting;

        public int Bumps { get; private set; }
        public bool ControlsLocked { get; set; }
        public event Action Bumped;

        void Awake()
        {
            body = GetComponent<Rigidbody>();
            body.interpolation = RigidbodyInterpolation.Interpolate;
            body.constraints = RigidbodyConstraints.FreezeRotationX | RigidbodyConstraints.FreezeRotationZ;
        }

        void OnEnable()
        {
            moveAction.action.Enable();
            boostAction.action.Enable();
        }

        void Update()
        {
            moveInput = ControlsLocked ? Vector2.zero : moveAction.action.ReadValue<Vector2>();
            boosting = !ControlsLocked && boostAction.action.IsPressed();

            Vector3 flat = body.linearVelocity;
            flat.y = 0f;
            if (animator != null) animator.SetFloat(SpeedHash, flat.magnitude, 0.1f, Time.deltaTime);
        }

        void FixedUpdate()
        {
            Hover();

            float yaw = moveInput.x * turnDegreesPerSecond * Time.fixedDeltaTime;
            body.MoveRotation(body.rotation * Quaternion.Euler(0f, yaw, 0f));

            float power = thrust * (boosting ? boostMultiplier : 1f);
            body.AddForce(transform.forward * (moveInput.y * power), ForceMode.Acceleration);
        }

        void Hover()
        {
            Ray down = new Ray(body.position, Vector3.down);
            if (!Physics.Raycast(down, out RaycastHit hit, hoverHeight * 2f, groundMask, QueryTriggerInteraction.Ignore)) return;

            float compression = hoverHeight - hit.distance;
            float lift = compression * springStrength - body.linearVelocity.y * springDamping;
            body.AddForce(Vector3.up * lift, ForceMode.Acceleration);
        }

        void OnCollisionEnter(Collision collision)
        {
            if (collision.relativeVelocity.magnitude < bumpSpeed) return;
            Bumps++;
            if (animator != null) animator.SetTrigger(BumpHash);
            Bumped?.Invoke();
        }

        void OnDrawGizmosSelected()
        {
            Gizmos.color = Color.cyan;
            Gizmos.DrawLine(transform.position, transform.position + Vector3.down * hoverHeight);
            Gizmos.color = Color.yellow;
            Gizmos.DrawLine(transform.position + Vector3.down * hoverHeight, transform.position + Vector3.down * hoverHeight * 2f);
        }
    }
}
