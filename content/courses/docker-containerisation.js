export default {
  id: "docker-containerisation",
  version: 1,
  status: "published",
  title: "Docker and Containerisation",
  subtitle: "Build, run and ship reproducible containers with Docker and Compose",
  summary:
    "Learn how containers work, write small and secure Dockerfiles, run and connect containers, describe multi-service apps with Docker Compose, handle configuration and secrets safely, and troubleshoot containers with a repeatable method.",
  description: `"It works on my machine" is one of the oldest problems in software. Your laptop has one version of Python, the server has another, and a teammate has a library the others lack. Containers solve this by packaging an application together with the exact userland it needs, so the same image runs the same way on every machine with a compatible container runtime.

This course takes you from the first \`docker run\` to a portfolio-ready, multi-service project. You will learn what a container really is (an isolated Linux process, not a tiny virtual machine), how images are built from layers, and why the order of instructions in a Dockerfile decides how fast your builds are. You will run, inspect and connect containers, persist data in volumes, and describe whole applications in a \`compose.yaml\` file with healthchecks, profiles and secrets.

The final module is about running containers like a professional: non-root users, read-only filesystems, image scanning, restart policies, resource limits, tagging and publishing to a registry, and a systematic troubleshooting method for exit codes, crashes and cache surprises.

Every lesson has a "Try it" demonstration for a local, throwaway environment, and most lessons include an auto-graded exercise that models a real Docker behaviour in JavaScript or Python. The capstone asks you to containerise a web API with a database and cache, with a multi-stage non-root image, a Compose setup with healthchecks, documented secrets handling and a troubleshooting guide.`,
  school: "cs",
  track: "DevOps",
  level: "intermediate",
  audience:
    "Developers who can run a small web app locally and want reproducible environments, safer builds and a clear path from laptop to registry.",
  updated: "2026-12",
  tags: [
    "docker",
    "containers",
    "dockerfile",
    "docker compose",
    "images",
    "volumes",
    "container networking",
    "multi-stage builds",
    "container security",
    "secrets",
    "registry",
    "devops",
    "troubleshooting",
  ],
  skills: [
    "Explain how containers use namespaces, cgroups and layered filesystems",
    "Write multi-stage Dockerfiles that build small, cache-friendly, non-root images",
    "Run, inspect, configure and connect containers with volumes and networks",
    "Describe multi-service applications with Docker Compose, healthchecks and profiles",
    "Keep secrets out of images and pin dependencies for reproducible builds",
    "Tag and publish images to a registry with a clear versioning strategy",
    "Troubleshoot container failures from exit codes, logs and inspection",
  ],
  objectives: [
    "Explain what problem containers solve and how they differ from virtual machines",
    "Build images with Dockerfiles that use the layer cache well, multi-stage builds and minimal base images",
    "Run and manage containers, including configuration, persistent data and networking between services",
    "Define a multi-container application in Compose with healthchecks, startup order and dev/prod overrides",
    "Handle configuration, secrets and dependency pinning without baking sensitive data into images",
    "Harden, tag, publish and troubleshoot containers with a repeatable, safe method",
  ],
  prerequisites: {
    courses: ["linux-command-line", "git-and-github"],
    knowledge: [
      "Comfortable with basic command-line use: changing directories, running commands, reading output",
      "Have run a small web app locally (for example with Node.js or Python) and opened it in a browser",
    ],
  },
  resources: [
    { title: "Docker documentation: Get started", url: "https://docs.docker.com/get-started/", note: "Official introduction to images, containers and Compose" },
    { title: "Dockerfile reference", url: "https://docs.docker.com/reference/dockerfile/", note: "Every Dockerfile instruction and its options" },
    { title: "Docker Compose documentation", url: "https://docs.docker.com/compose/", note: "Compose file, CLI and how-to guides" },
    { title: "Docker Engine security", url: "https://docs.docker.com/engine/security/", note: "Namespaces, cgroups, capabilities and the daemon attack surface" },
    { title: "Building best practices", url: "https://docs.docker.com/build/building/best-practices/", note: "Official guidance on base images, caching, multi-stage builds and more" },
    { title: "Working with the Container registry (GitHub)", url: "https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry", note: "Authenticating to and publishing on ghcr.io" },
    { title: "OWASP Docker Security Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Docker_Security_Cheat_Sheet.html", note: "A security checklist for images and runtime settings" },
  ],
  glossary: [
    { term: "Container", definition: "An isolated process (or group of processes) running from an image, with its own view of the filesystem, network and process tree, sharing the host kernel." },
    { term: "Image", definition: "A read-only, layered template containing a filesystem and metadata (command, environment, user) from which containers are created." },
    { term: "Layer", definition: "One read-only filesystem change in an image, usually produced by a Dockerfile instruction such as RUN or COPY." },
    { term: "Registry", definition: "A server that stores and distributes images, such as Docker Hub or the GitHub Container registry (ghcr.io)." },
    { term: "Tag", definition: "A human-readable, movable name for an image version, such as 1.4.2 or latest." },
    { term: "Digest", definition: "A content hash (sha256:...) that identifies one exact image manifest and never changes." },
    { term: "Build context", definition: "The set of files sent to the builder when you run docker build, filtered by .dockerignore." },
    { term: "Multi-stage build", definition: "A Dockerfile with several FROM stages, where later stages copy only the artefacts they need from earlier ones." },
    { term: "Volume", definition: "Storage managed by Docker that lives outside a container's writable layer and survives container removal." },
    { term: "Bind mount", definition: "A host file or directory mounted into a container at a given path." },
    { term: "User-defined bridge network", definition: "A Docker network you create, on which containers can reach each other by name through Docker's embedded DNS." },
    { term: "Docker Compose", definition: "A tool that defines and runs multi-container applications from a compose.yaml file." },
    { term: "Healthcheck", definition: "A command Docker runs periodically inside a container to decide whether it is starting, healthy or unhealthy." },
    { term: "Restart policy", definition: "A rule (no, on-failure, always, unless-stopped) telling Docker whether to restart a container when it exits." },
    { term: "OCI", definition: "The Open Container Initiative, which publishes open specifications for image formats, runtimes and distribution." },
    { term: "SBOM", definition: "Software Bill of Materials: a machine-readable list of the packages and versions inside an image." },
  ],
  modules: [
    {
      id: "why-containers",
      title: "Why containers",
      summary: "The reproducible-environment problem, what a container really is, the image/container/registry model, and your first safe docker run.",
      lessons: [
        {
          id: "reproducible-environments",
          title: "The reproducible environment problem",
          objectives: [
            "Identify the parts of a runtime environment that cause \"works on my machine\" failures",
            "Compare language-level isolation, virtual machines and containers as ways to reproduce an environment",
            "Decide what a container image does and does not capture",
          ],
          body: `A program never runs alone. It runs on top of an **environment**: an operating system, a language runtime, system libraries, installed packages, environment variables, configuration files and network services. When any of those differ between two machines, the same source code can behave differently. That is the real meaning of "it works on my machine".

## Where environments drift

Picture a small Flask API that resizes images. On Priya's laptop it works. On the staging server it crashes on start-up with an import error. The source code is identical, because both machines checked out the same Git commit. What differs:

- **Runtime version.** Priya has Python 3.12; the server has Python 3.9, which lacks a syntax feature the code uses.
- **System libraries.** The imaging library needs a C library (for example \`libjpeg\`) that is installed on the laptop but not on the server.
- **Package versions.** \`pip install -r requirements.txt\` without pinned versions installed a newer release of a dependency on the server, with a changed API.
- **Configuration.** The server lacks an environment variable that Priya set months ago in her shell profile and forgot about.

None of these are bugs in the code. They are differences in everything *around* the code. Git versions the code; something else has to version the environment.

## Three ways to reproduce an environment

| Approach | What it isolates | Typical tool | Limits |
|---|---|---|---|
| Language-level isolation | Packages for one language | Python \`venv\`, \`npm ci\` with a lockfile | Doesn't cover the runtime version, system libraries or OS |
| Virtual machine | A whole computer, including its own kernel | VirtualBox, cloud VMs | Heavy: boots a full OS, uses gigabytes, starts in tens of seconds or more |
| Container | The userland: files, libraries, runtime, processes, network view | Docker, Podman | Shares the host kernel; needs a Linux kernel (or a Linux VM on macOS and Windows) |

Language-level tools are still essential, and you will use them *inside* containers: a lockfile pins your packages, and the container pins everything else.

## What a container image captures

A **container image** is a packaged filesystem plus metadata: the operating-system userland (for example Debian or Alpine files), the language runtime, system libraries, your dependencies, your code, and default settings such as the start command and environment variables. Anyone who runs the same image gets the same files, byte for byte.

A common misconception is that a container captures *everything*, so it must behave identically everywhere. It doesn't. Three things stay outside the image:

1. **The kernel.** Containers share the host's Linux kernel. An image built for one CPU architecture (say \`amd64\`) needs emulation or a separate build to run on another (\`arm64\`).
2. **Runtime configuration.** Environment variables, secrets, mounted volumes and published ports are supplied when the container starts. Two people can run the same image with different settings and get different behaviour, which is a feature: the same image moves from development to production unchanged.
3. **External services.** A database or API that the container talks to over the network is not part of the image.

So the precise promise is narrower and more useful: *same image plus same runtime configuration gives the same behaviour on any compatible host.*

## Try it: audit your own environment

Before using Docker, write down the environment your current project silently depends on. In a throwaway directory, run:

\`\`\`bash
mkdir -p "\${TMPDIR:-/tmp}/env-audit" && cd "\${TMPDIR:-/tmp}/env-audit" || exit 1
uname -sm            # kernel name and CPU architecture
python3 --version    # runtime versions (whichever you use)
node --version
env | cut -d= -f1 | sort > env-names.txt   # names only, never values
wc -l env-names.txt
\`\`\`

The output depends on your machine, which is exactly the point: a teammate who runs the same commands will see different answers. Only variable *names* are saved, because values may contain tokens. Keep this audit: in the capstone, your Dockerfile and \`compose.yaml\` will turn each of these silent dependencies into an explicit, versioned line.

:::tip Lockfiles still matter
A container built from an unpinned \`requirements.txt\` can install different package versions on Tuesday than it did on Monday. Images make an environment *portable*; pinned dependencies make the build *repeatable*. You need both, and Module 4 covers pinning in detail.
:::`,
          keyTerms: [
            { term: "Environment", definition: "Everything a program depends on besides its source code: OS userland, runtime, libraries, packages, configuration and services." },
            { term: "Environment drift", definition: "Differences that build up between machines that are meant to be identical, causing inconsistent behaviour." },
            { term: "Container image", definition: "A packaged filesystem plus metadata from which identical containers can be started." },
          ],
          exercise: {
            type: "classify",
            title: "Inside the image or outside it?",
            prompt: "A team ships its API as a container image. Sort each item: is it captured in the image, or supplied by the host or at run time?",
            categories: ["Captured in the image", "Supplied by the host or at run time"],
            items: [
              { text: "The Python 3.12 interpreter the app runs on", category: "Captured in the image" },
              { text: "The libjpeg system library installed with the package manager", category: "Captured in the image" },
              { text: "The pinned packages installed from requirements.txt", category: "Captured in the image" },
              { text: "The default start command (CMD)", category: "Captured in the image" },
              { text: "The Linux kernel the process runs on", category: "Supplied by the host or at run time" },
              { text: "The production database password", category: "Supplied by the host or at run time" },
              { text: "Which host port is mapped to the container's port 8000", category: "Supplied by the host or at run time" },
              { text: "The PostgreSQL server the API connects to", category: "Supplied by the host or at run time" },
            ],
            explain:
              "Images capture userland files and default metadata. The kernel comes from the host, and configuration such as secrets and port mappings is supplied when the container starts, so the same image can run in many environments. External services are separate containers or systems.",
          },
          check: [
            {
              type: "scenario",
              scenario: "Two developers run the same image tag of an internal tool. One has an Intel laptop running Linux; the other has an Apple silicon Mac. The image was built only for linux/amd64. On the Mac it starts, but very slowly, with a platform warning.",
              prompt: "What is the best explanation?",
              options: [
                "The image is corrupted on the Mac and should be pulled again",
                "The image targets a different CPU architecture, so it runs under emulation",
                "Containers on macOS always run slowly because they use a full VM per container",
                "The Mac is missing system libraries that the image expects the host to provide",
              ],
              answer: 1,
              feedback: [
                "A corrupted pull fails its digest check; it doesn't produce a platform warning. Pulling again gets the same amd64 image.",
                "Correct: images are built per architecture. Running amd64 code on an arm64 machine needs emulation, which is slow. A multi-platform build fixes it.",
                "Docker Desktop runs one lightweight Linux VM shared by all containers, not one VM per container, and native-architecture images run at normal speed there.",
                "System libraries live inside the image's filesystem. The host provides the kernel, not userland libraries.",
              ],
              explain: "An image shares the host kernel and is built for a specific CPU architecture. Architecture mismatches need emulation or a multi-platform image.",
            },
            {
              type: "single",
              prompt: "A teammate says: \"Now that we use Docker, we don't need a lockfile any more.\" Why is that wrong?",
              options: [
                "Because Docker ignores package managers and only copies files you list",
                "Because an unpinned install inside a build can resolve to different versions on different days",
                "Because lockfiles are needed to start containers, not to build images",
                "Because Docker requires a lockfile for every language and fails the build without one",
              ],
              answer: 1,
              feedback: [
                "Docker runs whatever commands your Dockerfile contains, including package installs, so package managers are very much in play.",
                "Correct: the image freezes what was installed at build time, but rebuilding later re-runs the install. Without a lockfile, a rebuild can pick up new versions.",
                "Starting a container uses the files already in the image; lockfiles matter when the image is built.",
                "Docker has no such rule. Builds succeed without lockfiles, which is exactly why unpinned builds can drift silently.",
              ],
              explain: "Images make environments portable; lockfiles and pinned versions make the build that produces them repeatable.",
            },
          ],
          takeaways: [
            "\"Works on my machine\" failures come from differences in runtime, libraries, packages and configuration, not from the source code.",
            "A container image captures the userland and defaults; the kernel, runtime configuration and external services stay outside.",
            "Images make environments portable; pinned dependencies make builds repeatable. Use both.",
          ],
        },
        {
          id: "containers-vs-vms",
          title: "Containers versus virtual machines",
          objectives: [
            "Explain how namespaces and cgroups turn an ordinary process into a container",
            "Describe how a layered (union) filesystem gives each container its own writable view of a shared image",
            "Compare the isolation, start-up cost and use cases of containers and virtual machines",
          ],
          body: `Many tutorials call a container a "lightweight virtual machine". That picture causes real mistakes, such as expecting a container to keep running after its main process exits, or assuming a container is as strongly isolated as a separate VM. A more accurate picture: **a container is a normal Linux process that the kernel shows a restricted, private view of the system.**

## Namespaces: what a process can see

A **namespace** wraps a global system resource so that processes inside it see their own isolated instance. Linux has several kinds, documented in the \`namespaces(7)\` man page:

| Namespace | What it isolates | Effect in a container |
|---|---|---|
| PID | Process IDs | The app sees itself as PID 1 and can't see host processes |
| Network | Interfaces, IP addresses, ports, routing | The container has its own \`eth0\` and its own \`localhost\` |
| Mount | The filesystem tree | The container sees the image's files as \`/\` |
| UTS | Hostname | The container can have its own hostname |
| IPC | Shared memory and message queues | Containers can't read each other's shared memory |
| User | User and group IDs | Root inside can be mapped to an unprivileged user outside (rootless mode) |
| Cgroup | The view of the cgroup hierarchy | The container sees only its own cgroup |

Docker creates a fresh set of namespaces for each container and starts your command inside them.

## Cgroups: how much a process can use

Namespaces control what a process can *see*. **Control groups** (cgroups) control what it can *use*: CPU time, memory, process count and I/O. When you run \`docker run --memory 256m\`, Docker places the container's processes in a cgroup with a 256 MiB memory limit. If the processes exceed it, the kernel's out-of-memory killer stops one of them. You will meet that again in Module 5 as exit code 137.

## Layered filesystems: sharing without copying

An image is a stack of read-only **layers**. When a container starts, Docker adds one thin **writable layer** on top and uses a union filesystem (OverlayFS on most Linux hosts) to present the stack as a single directory tree. The component that manages this depends on your installation. A fresh installation of Docker Engine 29 or later uses the **containerd image store** with its \`overlayfs\` snapshotter. An engine upgraded from an earlier version keeps the older \`overlay2\` storage driver until you switch. The idea of layers is the same in both.

\`\`\`text
container A writable layer   container B writable layer
            \\                         /
             app code layer (read-only)
             dependencies layer (read-only)
             python:3.12-slim layers (read-only)
\`\`\`

Ten containers from the same image share the read-only layers on disk; each only stores its own changes. When a container modifies an image file, the file is copied up into its writable layer first (copy-on-write). And when the container is removed, its writable layer is deleted. That is why data you care about belongs in a volume, which Module 3 covers.

## So how is this different from a VM?

A virtual machine emulates hardware. A hypervisor boots a complete guest operating system, with its own kernel, inside it. A container skips all of that: there is one kernel, and the "container" is just namespaced, limited processes on it.

| | Container | Virtual machine |
|---|---|---|
| Kernel | Shared with the host | Its own guest kernel |
| Start-up | Starting a process, usually well under a second | Booting an OS |
| Size | Often tens to hundreds of MB | Usually gigabytes |
| Isolation boundary | Kernel features; a kernel bug can affect all containers | Hardware virtualisation; a stronger boundary |
| Runs a different OS kernel | No | Yes |

Neither replaces the other. Cloud providers commonly run containers *inside* VMs, combining the VM's strong boundary between customers with the container's fast, dense packaging for applications.

:::note Docker on macOS and Windows
Containers need a Linux kernel. Docker Desktop on macOS and Windows therefore runs a small Linux VM in the background and runs all your containers inside it. That is why file sharing between your Mac and a container can be slower than on Linux, and why \`uname -r\` inside a container shows the VM's kernel, not macOS.
:::

## Try it: see the process view (statically checked)

If you have Docker installed, run these in any directory. They create no files and \`--rm\` removes each container when it exits:

\`\`\`bash
docker run --rm alpine ps            # the process list inside a new PID namespace
docker run --rm alpine hostname      # a generated hostname (the container ID prefix)
docker run --rm alpine uname -r      # the kernel release: the host's (or Docker Desktop VM's)
\`\`\`

You should see that \`ps\` lists only itself, running as PID 1, and that the kernel release is the same as the host's (on Linux) or the Docker Desktop VM's. On a Linux host you can also list the namespaces your own shell belongs to with \`ls -l /proc/self/ns\`.`,
          keyTerms: [
            { term: "Namespace", definition: "A Linux kernel feature that gives a process its own isolated view of a resource such as process IDs, network or mounts." },
            { term: "Cgroup", definition: "A kernel mechanism that limits and accounts for the CPU, memory and other resources a group of processes uses." },
            { term: "Writable layer", definition: "The thin, per-container layer on top of an image's read-only layers; deleted when the container is removed." },
            { term: "Copy-on-write", definition: "Copying a file into the writable layer only when a container first modifies it." },
          ],
          exercise: {
            type: "match",
            title: "Which kernel feature is at work?",
            prompt: "Match each observation from inside a container with the kernel feature that explains it.",
            pairs: [
              ["Your app is PID 1 and cannot see the host's processes", "PID namespace"],
              ["curl localhost inside the container does not reach a server running on the host", "Network namespace"],
              ["The container is killed when it tries to use more than its 256 MiB limit", "Cgroup memory limit"],
              ["Ten containers from one image use barely more disk than one", "Shared read-only image layers"],
              ["A file a container edited disappears after docker rm", "Per-container writable layer"],
            ],
            explain:
              "PID and network namespaces change what a process can see; cgroups limit what it can use; the layered filesystem shares read-only layers between containers and gives each one a disposable writable layer.",
          },
          check: [
            {
              type: "single",
              prompt: "Inside a container, your web server listens on 127.0.0.1:5000. From the host, curl http://localhost:5000 fails even though you published the port. Which explanation fits the namespace model?",
              options: [
                "The server only listens on the container's own loopback, not on its network interface",
                "Published ports only work for port 80 and 443 unless Docker Desktop is configured otherwise",
                "The host firewall always blocks loopback traffic into containers until you add an explicit allow rule for the port",
                "Containers share the host's network namespace by default, so the port is already taken by the host",
              ],
              answer: 0,
              feedback: [
                "Correct: each container has its own network namespace and loopback. Published traffic arrives on the container's interface, so the server must listen on 0.0.0.0 inside the container.",
                "Docker can publish any port number; there is no special treatment of 80 and 443.",
                "No firewall rule is involved here. The server simply isn't listening on the interface the traffic arrives on.",
                "By default each container gets its own network namespace. Sharing the host's network is an explicit option (--network host).",
              ],
              explain: "Inside a container, localhost means the container itself. Servers in containers should bind to 0.0.0.0 so published ports can reach them.",
            },
            {
              type: "multi",
              prompt: "Which statements about containers and VMs are accurate? Select all that apply.",
              options: [
                "A container uses the host's kernel rather than booting its own",
                "A VM's guest kernel gives a stronger isolation boundary than kernel namespaces alone",
                "Removing a container keeps its writable layer so you can restart it later with the same data",
                "Docker Desktop on macOS runs containers inside a Linux virtual machine",
                "A container can boot a newer kernel than the host's if its image includes one",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Correct: containers are processes on the host kernel.",
                "Correct: hardware virtualisation separates kernels; containers on one host share a kernel, so a kernel flaw can cross containers.",
                "Stopping keeps the writable layer; removing (docker rm) deletes it. Use volumes for data that must survive.",
                "Correct: containers need a Linux kernel, so Docker Desktop provides one in a lightweight VM.",
                "An image supplies files and programs, not a running kernel. Every container uses the kernel of the host, or of the VM that runs Docker.",
              ],
              explain: "Containers share a kernel and isolate with namespaces and cgroups; VMs run separate kernels. Removal deletes a container's writable layer.",
            },
          ],
          takeaways: [
            "A container is an ordinary process with namespaces limiting what it sees and cgroups limiting what it uses.",
            "Images are stacks of shared read-only layers; each container adds a disposable writable layer.",
            "VMs give stronger isolation with a separate kernel; containers give fast, dense packaging. They are often combined.",
          ],
          resources: [
            { title: "namespaces(7) man page", url: "https://man7.org/linux/man-pages/man7/namespaces.7.html", note: "The kernel's description of each namespace type" },
            { title: "cgroups(7) man page", url: "https://man7.org/linux/man-pages/man7/cgroups.7.html", note: "Control groups in depth" },
          ],
        },
        {
          id: "images-containers-registries",
          title: "Images, containers, registries and OCI",
          objectives: [
            "Distinguish images, containers and registries and how they relate",
            "Read an image reference and identify its registry, repository, tag and digest",
            "Explain why tags can move but digests cannot",
          ],
          body: `Three nouns carry most of Docker: **image**, **container** and **registry**. Mixing them up leads to confused questions like "how do I save my container to Docker Hub?". Get the relationships straight and the CLI becomes predictable.

## The three nouns

- An **image** is a read-only template: layers plus a configuration (default command, environment, working directory, user, exposed ports). Think of it as a class.
- A **container** is a running (or stopped) instance of an image, with its own writable layer, process and settings. Think of it as an object created from the class. One image can have many containers.
- A **registry** stores and serves images. Docker Hub (\`docker.io\`) is the default; others include the GitHub Container registry (\`ghcr.io\`) and private registries your organisation runs. Inside a registry, a **repository** holds the versions of one image, such as \`library/python\`.

You **pull** images from a registry, **run** containers from images, and **push** images (never containers) to a registry. If you changed files inside a running container by hand, the professional answer is not to save that container: put the change in a Dockerfile and rebuild, so the change is reproducible and reviewable.

## OCI: why Docker isn't the only option

The **Open Container Initiative** (OCI) publishes open specifications for the image format, the runtime and the distribution API. Images built by Docker follow the OCI image format, so they also run with other OCI-compatible tools such as Podman or containerd, and any OCI-compliant registry can store them. What you learn here transfers.

## Anatomy of an image reference

Every time you type an image name, Docker expands it to a full reference:

\`\`\`text
[registry/][namespace/]repository[:tag][@digest]

python:3.12-slim
  -> docker.io/library/python:3.12-slim

ghcr.io/example-org/orders-api:1.4.2
  registry   = ghcr.io
  repository = example-org/orders-api
  tag        = 1.4.2

localhost:5000/tools/linter@sha256:<64 hex characters>
  registry   = localhost:5000
  repository = tools/linter
  digest     = sha256:...
\`\`\`

The rules Docker applies:

1. If the first path component contains a dot (\`.\`) or a colon (\`:\`), or is exactly \`localhost\`, it is a **registry host**. Otherwise the registry is \`docker.io\`.
2. On Docker Hub, a single-name repository such as \`python\` is an official image and lives under \`library/\`.
3. A **tag** follows the last colon in the final path component. If there is no tag and no digest, Docker uses \`latest\`.
4. A **digest** follows \`@\` and is a content hash such as \`sha256:\` followed by 64 hexadecimal characters.

Note rule 1 carefully: in \`localhost:5000/tools/linter\`, the colon belongs to the registry's port, not to a tag.

## Tags move; digests don't

A common misconception is that \`latest\` means "the newest version". It is just the default tag name: whatever image was most recently pushed *with that tag*. Any tag can be moved to point at a different image at any time. \`python:3.12-slim\` today is not the same bytes as \`python:3.12-slim\` next month, because the maintainers rebuild it with security patches.

A **digest** identifies one exact manifest by its content hash. If the content changed, the hash would change, so a digest can never point at different bytes. That gives you a trade-off you will revisit in Module 2:

| Pin by | You get | You give up |
|---|---|---|
| Tag (\`3.12-slim\`) | Readable, receives patch rebuilds automatically | Builds can change without any change to your code |
| Digest (\`@sha256:...\`) | Bit-for-bit reproducible base | You must update it deliberately (tools like Dependabot can help) |

## Try it (statically checked)

\`\`\`bash
docker pull python:3.12-slim
docker image ls python                       # repository, tag, image ID, size
docker image inspect python:3.12-slim --format '{{json .RepoDigests}}'
docker run --rm python:3.12-slim python -c "print('hello from a container')"
\`\`\`

The last command prints \`hello from a container\`, then the container exits, because its only process finished, and \`--rm\` removes it.`,
          keyTerms: [
            { term: "Repository", definition: "A named collection of image versions in a registry, such as library/python or example-org/orders-api." },
            { term: "Image reference", definition: "The full name of an image: registry, repository, and a tag and/or digest." },
            { term: "Pull / push", definition: "Downloading an image from a registry / uploading an image to a registry." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Parse an image reference",
            prompt: `Write \`parseImageRef(ref)\` that returns \`{ registry, repository, tag, digest }\` following Docker's rules from the lesson:

- If the first path component contains \`.\` or \`:\`, or equals \`localhost\`, it is the registry; otherwise \`registry\` is \`"docker.io"\`.
- On \`docker.io\`, a repository with no \`/\` gets the \`library/\` prefix.
- A digest follows \`@\`. A tag follows the last \`:\` **in the final path component**.
- If there is neither tag nor digest, \`tag\` is \`"latest"\`. Missing values are \`null\`.`,
            starter: `function parseImageRef(ref) {
  // 1. split off a digest after "@"
  // 2. split off a tag after the last ":" in the final path component
  // 3. decide whether the first component is a registry host
  return { registry: "docker.io", repository: ref, tag: "latest", digest: null };
}`,
            solution: `function parseImageRef(ref) {
  let rest = ref;
  let digest = null;
  const at = rest.indexOf("@");
  if (at !== -1) {
    digest = rest.slice(at + 1);
    rest = rest.slice(0, at);
  }
  let tag = null;
  const lastSlash = rest.lastIndexOf("/");
  const lastColon = rest.lastIndexOf(":");
  if (lastColon > lastSlash) {
    tag = rest.slice(lastColon + 1);
    rest = rest.slice(0, lastColon);
  }
  const parts = rest.split("/");
  let registry = "docker.io";
  const first = parts[0];
  if (parts.length > 1 && (first.includes(".") || first.includes(":") || first === "localhost")) {
    registry = first;
    parts.shift();
  }
  let repository = parts.join("/");
  if (registry === "docker.io" && !repository.includes("/")) repository = "library/" + repository;
  if (tag === null && digest === null) tag = "latest";
  return { registry, repository, tag, digest };
}`,
            tests: [
              { name: "official image gets docker.io and library/", check: `JSON.stringify(parseImageRef("python:3.12-slim")) === JSON.stringify({ registry: "docker.io", repository: "library/python", tag: "3.12-slim", digest: null })` },
              { name: "no tag defaults to latest", check: `parseImageRef("nginx").tag === "latest" && parseImageRef("nginx").repository === "library/nginx"` },
              { name: "user repository on Docker Hub keeps its namespace", check: `parseImageRef("example/app:2").repository === "example/app" && parseImageRef("example/app:2").registry === "docker.io"` },
              { name: "ghcr.io is a registry host", check: `JSON.stringify(parseImageRef("ghcr.io/example-org/orders-api:1.4.2")) === JSON.stringify({ registry: "ghcr.io", repository: "example-org/orders-api", tag: "1.4.2", digest: null })` },
              { name: "registry port is not mistaken for a tag", check: `(() => { const r = parseImageRef("localhost:5000/tools/linter"); return r.registry === "localhost:5000" && r.repository === "tools/linter" && r.tag === "latest"; })()` },
              { name: "localhost without a port is a registry host", check: `(() => { const r = parseImageRef("localhost/tools/linter"); return r.registry === "localhost" && r.repository === "tools/linter"; })()` },
              { name: "an explicit docker.io still gets library/", check: `parseImageRef("docker.io/nginx").registry === "docker.io" && parseImageRef("docker.io/nginx").repository === "library/nginx"` },
              { name: "digest without tag", check: `(() => { const d = "sha256:" + "a".repeat(64); const r = parseImageRef("ghcr.io/example-org/api@" + d); return r.digest === d && r.tag === null && r.repository === "example-org/api"; })()` },
              { name: "tag and digest together", check: `(() => { const d = "sha256:" + "b".repeat(64); const r = parseImageRef("redis:7@" + d); return r.tag === "7" && r.digest === d && r.repository === "library/redis"; })()` },
            ],
            hints: [
              "Remove the digest first, because a digest contains a colon too.",
              "A colon is a tag separator only if it comes after the last slash.",
              "Only treat the first component as a registry when there is more than one component.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "You fixed a config file by hand inside a running container with docker exec, and now want teammates to get the fix. What should you do?",
              options: [
                "Push the running container to the registry so teammates pull the fixed version",
                "Put the change in the Dockerfile or source, rebuild the image and push the new tag",
                "Tell teammates to docker exec into their containers and make the same edit",
                "Restart the container, because a restart commits its writable layer into the image it was created from",
              ],
              answer: 1,
              feedback: [
                "Registries store images, not containers. And a hand-edited container isn't reproducible or reviewable.",
                "Correct: the Dockerfile and source are the reviewable, repeatable definition of the image. Rebuild and publish a new tag.",
                "Manual edits drift, are lost when containers are recreated, and can't be reviewed.",
                "Restarting a container never changes its image. The writable layer belongs to that one container.",
              ],
              explain: "Images are built from code you can review; containers are disposable instances. Fix the definition and rebuild.",
            },
            {
              type: "fill",
              prompt: "If an image reference has neither a tag nor a digest, Docker uses the tag ____.",
              accept: ["latest", ":latest"],
              explain: "latest is only the default tag name. It points at whatever was last pushed with that tag, not necessarily the newest release.",
            },
          ],
          takeaways: [
            "Images are templates, containers are instances, registries store images. You push images, never containers.",
            "Docker expands short names: python:3.12-slim becomes docker.io/library/python:3.12-slim.",
            "Tags are movable labels; digests are content hashes that always identify the same bytes.",
          ],
          resources: [
            { title: "docker image pull reference", url: "https://docs.docker.com/reference/cli/docker/image/pull/", note: "Pulling by tag and by digest" },
          ],
        },
        {
          id: "first-docker-run",
          title: "Installing Docker safely and your first docker run",
          objectives: [
            "Install Docker from official sources and verify the client and daemon",
            "Explain the security implication of the docker group",
            "Use docker run with --rm, -it, -d, --name and -p and predict what each does",
          ],
          body: `Docker has two halves: the **client** (the \`docker\` command you type) and the **daemon** (\`dockerd\`, a background service that actually builds images and runs containers). The client sends API requests to the daemon. Knowing this explains many error messages, such as "Cannot connect to the Docker daemon", which means the client works but the service isn't running or you lack permission to reach it.

## Install from official sources

Follow the official installation pages on docs.docker.com rather than random scripts or your distribution's older packages:

- **macOS and Windows:** install Docker Desktop, which includes the client, a daemon running in a Linux VM, Compose and Buildx. It is free for personal use, education and small businesses; larger companies and government bodies need a paid subscription, so check [the licence terms](https://docs.docker.com/subscription-billing/desktop-license/) before installing it at work.
- **Linux:** install Docker Engine from Docker's own package repository for your distribution, as the "Install Docker Engine" guide describes, or Docker Desktop for Linux.

Then verify both halves:

\`\`\`bash
docker version          # prints a Client section and a Server section
docker compose version  # Compose is a plugin (v2 or v5): "docker compose", with a space
\`\`\`

If \`docker version\` shows the Client section but errors on the Server section, the daemon isn't running or you lack permission to its socket.

:::warning The docker group is root-equivalent
On Linux, the post-install guide shows how to add your user to the \`docker\` group so you can skip \`sudo\`. Docker's documentation warns that this group grants root-level privileges: anyone who can talk to the daemon can start a container that mounts the host's root filesystem. Only add trusted users, never expose the daemon socket over the network without TLS, and consider **rootless mode**, which runs the daemon as an ordinary user. Use a personal machine or a throwaway VM for this course, not a shared production server.
:::

## Your first container

\`\`\`bash
docker run hello-world
\`\`\`

This one command does four things: it looks for the \`hello-world\` image locally, pulls it from Docker Hub when it is missing, creates a container, and runs it. The program prints a message beginning "Hello from Docker!" that explains these same steps, then exits. The container stops because its main process finished.

Run \`docker ps -a\` and you'll see the stopped container still exists. Every \`docker run\` creates a *new* container, so experiments pile up. That is what \`--rm\` is for.

## The flags you'll use every day

| Flag | Meaning |
|---|---|
| \`--rm\` | Remove the container automatically when it exits |
| \`-i\` | Keep standard input open (interactive) |
| \`-t\` | Allocate a terminal (TTY), so shells and colours work |
| \`-d\` | Detached: run in the background and print the container ID |
| \`--name web\` | Give the container a fixed name instead of a random one |
| \`-p 8080:80\` | Publish: forward host port 8080 to container port 80 |

Combine them:

\`\`\`bash
# An interactive, disposable shell. Type "exit" to leave; the container is removed.
docker run --rm -it alpine sh

# A background web server on http://localhost:8080
docker run -d --name web -p 8080:80 nginx:alpine
curl -s http://localhost:8080 | head -n 4
docker logs web
docker stop web && docker rm web
\`\`\`

## Reading a port mapping

The \`-p\` value is always **host side first, container side second**. \`-p 8080:80\` means "traffic to port 8080 on the host goes to port 80 in the container". Mixing up the order is the most common first-week mistake.

A second, quieter mistake: by default Docker publishes on **all host interfaces** (\`0.0.0.0\`), so anyone on your network can reach the port. On Linux, published ports also bypass \`ufw\` firewall rules, so don't count on \`ufw\` to block one. On a laptop on public Wi-Fi, bind to loopback instead:

\`\`\`bash
docker run -d --name web -p 127.0.0.1:8080:80 nginx:alpine
\`\`\`

Other forms you'll meet: \`-p 80\` publishes container port 80 on a random free host port (see it with \`docker port web\`), and a \`/udp\` suffix publishes UDP instead of TCP.

## Try it

In a terminal with Docker installed (statically checked here; the commands only touch containers they create):

1. \`docker run --rm hello-world\`, then \`docker ps -a\`. No leftover container, thanks to \`--rm\`.
2. \`docker run -d --name web -p 127.0.0.1:8080:80 nginx:alpine\`, then open http://localhost:8080.
3. \`docker run -d --name web2 -p 127.0.0.1:8080:80 nginx:alpine\`. It fails because host port 8080 is taken. Read the error, then clean up with \`docker rm -f web web2\`.`,
          keyTerms: [
            { term: "Docker daemon", definition: "The background service (dockerd) that builds images and runs containers on behalf of the client." },
            { term: "Publish a port", definition: "Forward a host port to a container port with -p host:container." },
            { term: "Rootless mode", definition: "Running the Docker daemon and containers as a non-root user to reduce the impact of a compromise." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Parse a -p publish specification",
            prompt: `Write \`parsePublish(spec)\` that turns a \`docker run -p\` value into \`{ hostIp, hostPort, containerPort, protocol }\`.

Supported forms (IPv4 only):
- \`"80"\` → container port only; the host port is random, so \`hostPort\` is \`null\`
- \`"8080:80"\` → host port and container port
- \`"127.0.0.1:8080:80"\` → host IP, host port and container port
- \`"127.0.0.1::80"\` → host IP with a random host port (\`null\`)
- any form may end with \`/tcp\` or \`/udp\`

Defaults: \`hostIp\` is \`"0.0.0.0"\` (all interfaces), \`protocol\` is \`"tcp"\`. Ports are numbers.`,
            starter: `function parsePublish(spec) {
  return { hostIp: "0.0.0.0", hostPort: null, containerPort: Number(spec), protocol: "tcp" };
}`,
            solution: `function parsePublish(spec) {
  let protocol = "tcp";
  let body = spec;
  const slash = body.indexOf("/");
  if (slash !== -1) {
    protocol = body.slice(slash + 1);
    body = body.slice(0, slash);
  }
  const parts = body.split(":");
  let hostIp = "0.0.0.0";
  let hostPort = null;
  let containerPort;
  if (parts.length === 1) {
    containerPort = Number(parts[0]);
  } else if (parts.length === 2) {
    hostPort = parts[0] === "" ? null : Number(parts[0]);
    containerPort = Number(parts[1]);
  } else {
    hostIp = parts[0];
    hostPort = parts[1] === "" ? null : Number(parts[1]);
    containerPort = Number(parts[2]);
  }
  return { hostIp, hostPort, containerPort, protocol };
}`,
            tests: [
              { name: "container port only", check: `JSON.stringify(parsePublish("80")) === JSON.stringify({ hostIp: "0.0.0.0", hostPort: null, containerPort: 80, protocol: "tcp" })` },
              { name: "host:container (host first)", check: `JSON.stringify(parsePublish("8080:80")) === JSON.stringify({ hostIp: "0.0.0.0", hostPort: 8080, containerPort: 80, protocol: "tcp" })` },
              { name: "bound to loopback", check: `JSON.stringify(parsePublish("127.0.0.1:8080:80")) === JSON.stringify({ hostIp: "127.0.0.1", hostPort: 8080, containerPort: 80, protocol: "tcp" })` },
              { name: "loopback with random host port", check: `parsePublish("127.0.0.1::80").hostPort === null && parsePublish("127.0.0.1::80").hostIp === "127.0.0.1"` },
              { name: "tcp suffix", check: `JSON.stringify(parsePublish("127.0.0.1:8080:80/tcp")) === JSON.stringify({ hostIp: "127.0.0.1", hostPort: 8080, containerPort: 80, protocol: "tcp" })` },
              { name: "udp suffix", check: `JSON.stringify(parsePublish("5353:53/udp")) === JSON.stringify({ hostIp: "0.0.0.0", hostPort: 5353, containerPort: 53, protocol: "udp" })` },
            ],
            hints: ["Strip the protocol suffix first.", "Count the colon-separated parts: 1, 2 or 3."],
          },
          check: [
            {
              type: "scenario",
              scenario: "You run `docker run -d -p 80:3000 my-api` on a laptop. The API inside listens on 0.0.0.0:3000.",
              prompt: "Which URL reaches the API from your browser?",
              options: [
                "http://localhost:3000",
                "http://localhost",
                "http://localhost:3000 and http://localhost both work",
                "Neither, because -p 80:3000 needs root to bind",
              ],
              answer: 1,
              feedback: [
                "Port 3000 is the container side. Nothing on the host listens on 3000 unless you published it.",
                "Correct: the host side is 80, the default HTTP port, so http://localhost reaches container port 3000.",
                "Only the host port in the mapping is opened on the host. 3000 is reachable only inside the container's network namespace.",
                "Docker Desktop and the daemon handle the binding; low ports are commonly publishable. If a port were unavailable, the run command itself would fail with an error.",
              ],
              explain: "In -p HOST:CONTAINER, the first number is what you use from the host.",
            },
            {
              type: "single",
              prompt: "docker version prints the Client section, then \"Cannot connect to the Docker daemon at unix:///var/run/docker.sock\". What does this tell you?",
              options: [
                "The docker command is not installed correctly and must be reinstalled",
                "The daemon isn't running, or your user can't access its socket",
                "Your image is broken and the daemon refused to load it",
                "You need to log in to Docker Hub before the CLI is allowed to use any command",
              ],
              answer: 1,
              feedback: [
                "The client printed its own version, so it is installed and working.",
                "Correct: the client couldn't reach the daemon. Start Docker Desktop or the docker service, or check socket permissions.",
                "No image is involved in docker version.",
                "Logging in is only needed for private registries or rate limits; it doesn't affect connecting to the local daemon.",
              ],
              explain: "The CLI is a client for the daemon's API. Connection errors point at the daemon or its socket, not the CLI.",
            },
          ],
          takeaways: [
            "The docker CLI is a client; dockerd does the work. \"Cannot connect\" errors are about the daemon or its socket.",
            "Install from docs.docker.com, and treat docker group membership as root access.",
            "-p is host:container, publishes on all interfaces by default, and 127.0.0.1:host:container keeps it local.",
          ],
          resources: [
            { title: "Install Docker Engine", url: "https://docs.docker.com/engine/install/", note: "Official installation guides per platform" },
            { title: "Linux post-installation steps", url: "https://docs.docker.com/engine/install/linux-postinstall/", note: "The docker group and its security implications" },
            { title: "Rootless mode", url: "https://docs.docker.com/engine/security/rootless/", note: "Running the daemon as a non-root user" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A data-science team ships a notebook server as an image. A new hire runs the same image tag as everyone else but gets a different result because the code reads `MODEL_PATH`, which she didn't set.",
            prompt: "What does this show about container reproducibility?",
            options: [
              "The image must be broken, because identical images always behave identically",
              "Same image plus same runtime configuration gives the same behaviour; configuration is supplied at run time",
              "She should rebuild the image locally so it picks up her own environment variables",
              "Environment variables from the developer's shell are captured in the image at build time, so hers must have been overwritten",
            ],
            answer: 1,
            feedback: [
              "Identical images can behave differently when given different configuration. That is by design.",
              "Correct: configuration such as environment variables is supplied when the container starts. Document required variables.",
              "Rebuilding doesn't help: the missing value is a run-time setting, and building per-person images breaks reproducibility.",
              "Images can hold default ENV values, but a variable the image never defined must be provided at run time.",
            ],
            explain: "The promise is image + runtime configuration = behaviour. Required settings belong in documentation and env files, not in people's memories.",
          },
          {
            type: "single",
            prompt: "Which kernel mechanism enforces `docker run --memory 512m`?",
            options: ["A mount namespace", "A cgroup", "The overlay2 storage driver", "A user namespace"],
            answer: 1,
            feedback: [
              "Mount namespaces control which filesystem tree a process sees, not how much memory it uses.",
              "Correct: cgroups limit and account for resources such as memory and CPU.",
              "overlay2 assembles image layers into a filesystem; it doesn't limit memory.",
              "User namespaces remap user IDs; they don't limit memory.",
            ],
            explain: "Namespaces limit what a process sees; cgroups limit what it uses.",
          },
          {
            type: "fill",
            prompt: "Fully expanded, the reference `redis:7` refers to the repository ____ on docker.io (write the repository path).",
            accept: ["library/redis", "docker.io/library/redis"],
            explain: "Official single-name images on Docker Hub live under library/, so redis:7 is docker.io/library/redis:7.",
          },
          {
            type: "multi",
            prompt: "Which of these references include an explicit registry host? Select all that apply.",
            options: [
              "ghcr.io/example-org/api:2.0",
              "localhost:5000/tools/linter",
              "example-org/api:2.0",
              "registry.example.com/team/web",
              "docker-registry:5000/team-api:2.0",
            ],
            answers: [0, 1, 3, 4],
            feedback: [
              "Correct: ghcr.io contains a dot, so it is a registry host.",
              "Correct: localhost (with or without a port) is treated as a registry host.",
              "example-org has no dot or colon and isn't localhost, so this is a Docker Hub namespace.",
              "Correct: registry.example.com contains dots.",
              "Correct: docker-registry:5000 contains a colon, so it is a host with a port. Without :5000 it would be read as a Docker Hub namespace.",
            ],
            explain: "A first component with a dot, a colon or the name localhost is a registry host; anything else means Docker Hub.",
          },
          {
            type: "code",
            prompt: "Complete the command to run nginx in the background, reachable only from this machine on port 8080 (container port 80).",
            language: "text",
            code: "docker run -d --name web -p ____ nginx:alpine",
            accept: ["127.0.0.1:8080:80"],
            explain: "Prefix the mapping with 127.0.0.1 to bind the host side to loopback; the order is host IP, host port, container port.",
          },
          {
            type: "order",
            prompt: "Put in order what happens when you run `docker run hello-world` on a machine that has never pulled it.",
            items: [
              "The client sends the run request to the daemon",
              "The daemon finds no local hello-world image",
              "The daemon pulls the image from Docker Hub",
              "The daemon creates a container from the image and starts its process",
              "The program prints its message and exits, so the container stops",
            ],
            explain: "docker run = pull if missing, create, start. A container stops when its main process exits.",
          },
          {
            type: "single",
            prompt: "Why is pinning a base image by digest more reproducible than pinning by tag?",
            options: [
              "Digests are shorter and easier for registries to look up",
              "A digest is a content hash, so it always refers to the same bytes",
              "Tags expire after 90 days, while digests are kept forever",
              "Only digests can be used in a Dockerfile FROM line",
            ],
            answer: 1,
            feedback: [
              "Digests are long hashes; lookup speed isn't the point.",
              "Correct: if the content changed, the hash would change. A tag can be moved to new content.",
              "Tags don't expire by default; they can be re-pointed by whoever pushes.",
              "FROM accepts tags, digests or both.",
            ],
            explain: "Tags are movable names; digests are immutable content addresses.",
          },
        ],
      },
    },
    {
      id: "building-images",
      title: "Building images",
      summary: "Write Dockerfiles that are correct, fast to rebuild, small and safe: instructions, build context, layer caching, multi-stage builds and base image choices.",
      lessons: [
        {
          id: "dockerfile-instructions",
          title: "Dockerfile instructions that matter",
          objectives: [
            "Write a Dockerfile for a small web API using FROM, WORKDIR, COPY, RUN, ENV, EXPOSE, USER and CMD",
            "Choose between CMD and ENTRYPOINT and between exec form and shell form",
            "Build, tag and run an image from a Dockerfile",
          ],
          body: `A **Dockerfile** is a text file of instructions that the builder executes in order. Each instruction starts from the result of the previous one. Most instructions that change files (\`RUN\`, \`COPY\`, \`ADD\`) produce a new layer; others (\`ENV\`, \`CMD\`, \`USER\`, \`EXPOSE\`) only change the image's configuration.

## A worked example

Here is a complete Dockerfile for a small Node.js API whose entry point is \`server.js\` and which listens on port 3000:

\`\`\`dockerfile
# syntax=docker/dockerfile:1
FROM node:26-slim

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY . .

ENV NODE_ENV=production
EXPOSE 3000
USER node

CMD ["node", "server.js"]
\`\`\`

Line by line:

- \`# syntax=docker/dockerfile:1\` asks BuildKit to use the current stable Dockerfile syntax. It is optional but recommended.
- \`FROM node:26-slim\` picks the **base image**: Debian-based, with Node.js 26 installed, without extras such as compilers.
- \`WORKDIR /app\` sets the working directory for later instructions and for the running container, creating it if needed. Prefer it to \`RUN cd /app\`, which only affects that single \`RUN\`.
- The first \`COPY\` brings in only the dependency manifests, then \`RUN npm ci --omit=dev\` installs exactly what the lockfile lists, without development dependencies. The next lesson explains why copying these two files first makes rebuilds fast.
- \`COPY . .\` copies the rest of the build context into \`/app\`.
- \`ENV NODE_ENV=production\` sets a default environment variable for the build steps that follow and for the running container. It can be overridden at run time.
- \`EXPOSE 3000\` **documents** the port the app listens on. A common misconception is that \`EXPOSE\` publishes the port. It doesn't: you still need \`-p\` at run time.
- \`USER node\` switches to the unprivileged \`node\` user that the official Node images provide, so the app doesn't run as root.
- \`CMD\` sets the default command.

Build and run it:

\`\`\`bash
docker build -t orders-api:dev .
docker run --rm --init -p 3000:3000 orders-api:dev
\`\`\`

The final \`.\` in \`docker build\` is the **build context**, the directory whose files \`COPY\` can see. \`-t\` tags the result. \`--init\` lets Ctrl+C stop this small server; Module 3 explains why.

## Exec form versus shell form

\`CMD\`, \`ENTRYPOINT\` and \`RUN\` accept two forms:

\`\`\`dockerfile
# exec form: a JSON array, run directly
CMD ["node", "server.js"]

# shell form: run as /bin/sh -c "node server.js"
CMD node server.js
\`\`\`

(These are alternatives: only the last \`CMD\` in a stage counts.) The comments sit on their own lines for a reason. A Dockerfile comment must start the line; a \`#\` later in a line is part of the instruction. Put one after an exec-form array and the line is no longer valid JSON.

For \`RUN\`, shell form is normal and convenient: you get \`&&\`, pipes and variable expansion. For \`CMD\` and \`ENTRYPOINT\`, prefer **exec form**. With shell form, a shell typically becomes the container's main process, and the Dockerfile reference warns that a shell-form \`ENTRYPOINT\` does not pass Unix signals on to your program. Then \`docker stop\` sends SIGTERM, your app never sees it, and after the grace period Docker kills it with SIGKILL, skipping any graceful shutdown. Exec form also needs double quotes: \`['node', 'server.js']\` with single quotes isn't valid JSON, so Docker falls back to treating it as shell form.

## CMD versus ENTRYPOINT

| | Arguments after the image name in docker run | Typical use |
|---|---|---|
| \`CMD\` only | Replace the whole command | Images whose default command people may swap (\`bash\`, a test runner) |
| \`ENTRYPOINT\` only | Appended to the entrypoint | Images that wrap one tool, such as a CLI |
| Both | Replace \`CMD\`, which supplies default arguments to \`ENTRYPOINT\` | A tool with sensible default flags |

With \`ENTRYPOINT ["python", "-m", "http.server"]\` and \`CMD ["8000"]\`, \`docker run img\` serves on 8000 and \`docker run img 9000\` serves on 9000.

## ARG versus ENV

\`ARG\` defines a **build-time** variable, set with \`docker build --build-arg NAME=value\` and not present in the running container. \`ENV\` sets a variable that persists into the image and every container. Neither is safe for secrets: \`ENV\` values are visible with \`docker inspect\`, and build argument values used in a step can be seen in the image history. Module 4 shows the right tool, build secrets.

## Try it (statically checked)

In a throwaway directory, create \`server.js\` containing \`require("http").createServer((q, s) => s.end("ok\\n")).listen(3000);\`, run \`npm init -y\` and \`npm install\` to produce \`package-lock.json\`, add the Dockerfile above, then build and run it. In a second terminal, \`curl localhost:3000\` should print \`ok\`, and \`docker exec\` with \`whoami\` against the running container (find its name with \`docker ps\`) should print \`node\`, not \`root\`.`,
          keyTerms: [
            { term: "Dockerfile", definition: "A text file of ordered build instructions that produces an image." },
            { term: "Base image", definition: "The image named in FROM that your image builds on." },
            { term: "Exec form", definition: "The JSON-array form of CMD, ENTRYPOINT or RUN, which runs the program directly without a shell." },
            { term: "EXPOSE", definition: "Image metadata documenting which port the app listens on; it does not publish the port." },
          ],
          exercise: {
            type: "match",
            title: "Pick the right instruction",
            prompt: "Match each goal with the Dockerfile instruction that achieves it.",
            pairs: [
              ["Install dependencies while building the image", "RUN"],
              ["Set the directory later instructions and the container run in", "WORKDIR"],
              ["Supply a default command that docker run arguments replace", "CMD"],
              ["Wrap one tool so docker run arguments are appended as its flags", "ENTRYPOINT"],
              ["Document that the app listens on port 3000", "EXPOSE"],
              ["Pass a version number that exists only during the build", "ARG"],
              ["Run the app as an unprivileged account", "USER"],
            ],
            explain:
              "RUN executes at build time; WORKDIR sets the directory; CMD supplies a replaceable default; ENTRYPOINT fixes the executable; EXPOSE is documentation; ARG is build-time only; USER changes the account for later steps and the container.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A Dockerfile ends with `CMD npm start`. When the team runs `docker stop api`, the command takes about 10 seconds and the app's shutdown handler, which closes database connections, never logs anything.",
              prompt: "What is the most likely cause and fix?",
              options: [
                "Shell form makes a shell PID 1, so the app may never get SIGTERM; use exec form: CMD [\"node\", \"server.js\"]",
                "docker stop always waits 10 seconds before sending any signal; lower the wait with --stop-timeout so the handler runs sooner",
                "The shutdown handler can't run because containers don't support signals; close connections on a timer instead",
                "npm start isn't allowed in CMD; it must be moved to a RUN instruction so it executes during the build",
              ],
              answer: 0,
              feedback: [
                "Correct: with shell form, /bin/sh -c (and here npm too) sits between Docker and your app. The signal doesn't reach the app, so Docker falls back to SIGKILL after the grace period.",
                "docker stop sends SIGTERM immediately and waits for the grace period only if the process hasn't exited. Shortening the wait would just kill it sooner.",
                "Containers deliver signals like any Linux process. The problem is which process receives them.",
                "RUN executes at build time; starting the server there would hang or fail the build. CMD is the right instruction, in exec form.",
              ],
              explain: "Use exec form for CMD and ENTRYPOINT so your program is PID 1 (or behind an init such as --init) and receives SIGTERM from docker stop.",
            },
            {
              type: "single",
              prompt: "A Dockerfile has `EXPOSE 8080`. You run `docker run -d my-app` and can't reach http://localhost:8080. Why?",
              options: [
                "EXPOSE only documents the port; you must still publish it with -p 8080:8080",
                "EXPOSE requires the -P flag in the Dockerfile itself to take effect",
                "Port 8080 is reserved by Docker for its own API, so the app's server can't use it",
                "EXPOSE publishes the port on 127.0.0.1 inside the container, not on the host",
              ],
              answer: 0,
              feedback: [
                "Correct: EXPOSE is metadata. Publishing happens at run time with -p (or -P to publish all exposed ports on random host ports).",
                "-P is a docker run flag, not something you write in a Dockerfile.",
                "Docker reserves no such port; 8080 is commonly used by apps.",
                "EXPOSE doesn't bind or publish anything at all, on any interface.",
              ],
              explain: "EXPOSE documents intent. Use -p HOST:CONTAINER to actually publish.",
            },
          ],
          takeaways: [
            "Each Dockerfile instruction builds on the previous result; RUN, COPY and ADD add layers.",
            "Use exec form for CMD and ENTRYPOINT so your app receives signals; it still has to handle SIGTERM.",
            "EXPOSE documents; -p publishes. ARG is build-time, ENV persists, and neither is safe for secrets.",
          ],
          resources: [
            { title: "Dockerfile reference", url: "https://docs.docker.com/reference/dockerfile/", note: "Every instruction, including shell and exec form" },
          ],
        },
        {
          id: "build-context-and-dockerignore",
          title: "The build context and .dockerignore",
          objectives: [
            "Explain what the build context is and why its size and contents matter",
            "Write a .dockerignore file that keeps secrets, VCS data and build artefacts out of images",
            "Apply .dockerignore matching rules, including ** and ! exceptions",
          ],
          body: `When you run \`docker build -t app .\`, the final argument is the **build context**: the set of files the builder may read. \`COPY\` and \`ADD\` can only use files inside it. The builder transfers the context (or, with BuildKit, the parts of it that instructions actually need) before those instructions can run.

## Why the context matters

Two problems come from a careless context.

**Speed.** If your project folder contains \`node_modules\`, a \`.git\` directory with years of history, or a few gigabytes of test data, every build has to scan and transfer them. Builds feel slow for no reason, and a changed file in that noise can invalidate the cache for \`COPY . .\`.

**Leaks.** \`COPY . .\` copies *everything* in the context into the image. That can include a \`.env\` file with real credentials, a private key, or \`.git\`, which may contain old commits that still include secrets you deleted later. Anyone who can pull the image can read those files. Deleting them in a later \`RUN rm\` doesn't help either: the earlier layer still contains them.

A common misconception is that "only the files my app uses end up in the image". The image gets whatever your \`COPY\` instructions match, so you control it in two places: precise \`COPY\` instructions, and a \`.dockerignore\` file.

## Writing .dockerignore

Put \`.dockerignore\` in the root of the build context. Each line is a pattern; matching files and directories are excluded from the context.

\`\`\`text
# version control and local tooling
.git
.vscode

# dependencies and build output are recreated inside the image
node_modules
dist
**/__pycache__
*.log

# secrets and local config: never send to the builder
.env
.env.*
!.env.example
secrets/
*.pem

# the Dockerfile and ignore file still reach the builder (it needs them),
# but listing them stops COPY . . from copying them into the image
Dockerfile
.dockerignore
\`\`\`

## The matching rules

The rules, from Docker's build context documentation:

- Patterns are relative to the root of the context. Leading and trailing slashes are ignored, so \`/dist\` and \`dist\` are the same.
- Matching follows Go's \`filepath.Match\`: \`*\` matches any run of characters *within* one path segment, and \`?\` matches one character. So \`*.log\` matches \`app.log\` in the root but not \`logs/app.log\`.
- \`**\` matches any number of directories, including zero: \`**/*.log\` matches log files at any depth.
- A line starting with \`!\` is an exception that re-includes matching files.
- **The last line that matches a file decides.** Order matters: \`!.env.example\` must come *after* \`.env.*\`, or the broader pattern would exclude it again.
- Lines starting with \`#\` are comments.

Excluding a directory such as \`node_modules\` excludes everything beneath it.

## Try it: preview your context

You can inspect a context without Docker. This sandbox builds a small project and lists what \`COPY . .\` would see before any ignore rules:

\`\`\`bash
mkdir -p "\${TMPDIR:-/tmp}/ctx-demo" && cd "\${TMPDIR:-/tmp}/ctx-demo" || exit 1
mkdir -p src node_modules/left-pad .git
touch src/app.py .env .env.example node_modules/left-pad/index.js .git/HEAD app.log
find . -type f | sort
\`\`\`

Output:

\`\`\`text
./.env
./.env.example
./.git/HEAD
./app.log
./node_modules/left-pad/index.js
./src/app.py
\`\`\`

With the \`.dockerignore\` above, only \`src/app.py\` and \`.env.example\` would be copied (plus the Dockerfile and \`.dockerignore\` themselves if they weren't listed). If you have Docker, you can confirm with a two-line Dockerfile, \`FROM busybox\` and \`COPY . /ctx\`, then \`docker build --progress=plain\` with a final \`RUN find /ctx -type f\`.

:::tip Prefer an allow-list for small apps
For a small service, you can invert the approach: start \`.dockerignore\` with \`*\`, then add \`!src\`, \`!package.json\` and \`!package-lock.json\`. Anything you forget, including \`.env\` and \`secrets/\`, is excluded by default, which is the safer failure.
:::`,
          keyTerms: [
            { term: "Build context", definition: "The files available to COPY and ADD during a build, usually the directory given at the end of docker build." },
            { term: ".dockerignore", definition: "A file of patterns that excludes files from the build context." },
            { term: "Exception pattern", definition: "A .dockerignore line starting with ! that re-includes files a previous pattern excluded." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "A .dockerignore matcher",
            prompt: `Write \`is_excluded(path, patterns)\` that returns \`True\` if a file at \`path\` (relative, using \`/\`) is excluded by the list of \`.dockerignore\` lines \`patterns\`.

Model these rules:
- Ignore blank lines and lines starting with \`#\`. Strip leading/trailing \`/\` from patterns.
- \`*\` matches any characters except \`/\`; \`?\` matches one character except \`/\`; \`**\` matches any number of path segments, including none (treat \`**/\` as "zero or more directories").
- A pattern matches a path if it matches the whole path **or any parent directory** of it (so \`node_modules\` excludes \`node_modules/a/b.js\`).
- \`!pattern\` re-includes. The **last** matching line wins. No match means included.`,
            starter: `import re

def is_excluded(path, patterns):
    # Hint: turn each pattern into a regular expression
    return False`,
            solution: `import re

def _to_regex(pattern):
    out = ""
    i = 0
    while i < len(pattern):
        if pattern.startswith("**/", i):
            out += "(?:.*/)?"
            i += 3
        elif pattern.startswith("**", i):
            out += ".*"
            i += 2
        elif pattern[i] == "*":
            out += "[^/]*"
            i += 1
        elif pattern[i] == "?":
            out += "[^/]"
            i += 1
        else:
            out += re.escape(pattern[i])
            i += 1
    return re.compile(out + r"\\Z")

def is_excluded(path, patterns):
    parts = path.split("/")
    candidates = ["/".join(parts[:n]) for n in range(1, len(parts) + 1)]
    excluded = False
    for line in patterns:
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        negate = line.startswith("!")
        if negate:
            line = line[1:]
        line = line.strip("/")
        rx = _to_regex(line)
        if any(rx.match(c) for c in candidates):
            excluded = not negate
    return excluded`,
            tests: [
              { name: "*.log matches only at the root", check: `is_excluded("app.log", ["*.log"]) and not is_excluded("logs/app.log", ["*.log"])` },
              { name: "**/*.log matches at any depth", check: `is_excluded("logs/2026/app.log", ["**/*.log"]) and is_excluded("app.log", ["**/*.log"])` },
              { name: "a directory pattern excludes its contents", check: `is_excluded("node_modules/left-pad/index.js", ["node_modules"])` },
              { name: "leading slash is ignored", check: `is_excluded("dist/main.js", ["/dist"])` },
              { name: "exception after the rule re-includes", check: `not is_excluded(".env.example", [".env.*", "!.env.example"]) and is_excluded(".env.local", [".env.*", "!.env.example"])` },
              { name: "the last matching line wins", check: `is_excluded(".env.example", ["!.env.example", ".env.*"])` },
              { name: "comments and blanks are ignored; unmatched files are included", check: `not is_excluded("src/app.py", ["# src", "", "*.pem"])` },
              { name: "trailing slash is ignored", check: `is_excluded("dist/a.js", ["dist/"])` },
              { name: "a dot in a pattern is a literal dot", check: `is_excluded(".env", [".env"]) and not is_excluded("xenv", [".env"])` },
              { name: "** in the middle spans zero or more directories", check: `is_excluded("src/t.py", ["src/**/t.py"]) and is_excluded("src/x/y/t.py", ["src/**/t.py"])` },
              { name: "? matches exactly one character", check: `is_excluded("temp1", ["temp?"]) and not is_excluded("temp12", ["temp?"])` },
            ],
            hints: [
              "Build a list of the path and all its parent directories: a/b/c.txt gives a, a/b and a/b/c.txt.",
              "Translate ** before *, and escape everything else with re.escape.",
              "Walk the patterns in order and overwrite the result each time one matches.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A developer notices their image contains `.env` with a real API key. They add `RUN rm -f .env` straight after `COPY . .` and rebuild. The final container no longer shows the file.",
              prompt: "Is the key safe now?",
              options: [
                "Yes, because the file no longer exists in the final filesystem",
                "No, because the layer created by COPY . . still contains the file",
                "Yes, as long as the image is only ever pushed to a private registry that requires authentication",
                "No, because RUN rm runs before COPY, so the file is never deleted",
              ],
              answer: 1,
              feedback: [
                "The final view hides the file, but image layers are additive. Anyone with the image can extract the earlier layer.",
                "Correct: layers are immutable. Exclude the file with .dockerignore, rotate the leaked key, and rebuild.",
                "Private registries reduce exposure but anyone with pull access, and every cache or mirror, still has the key. Treat it as leaked.",
                "Instructions run in order, so the rm runs after the COPY. The problem is that the earlier layer keeps the file.",
              ],
              explain: "Deleting a file in a later layer doesn't remove it from earlier layers. Keep secrets out of the context and rotate anything that leaked.",
            },
            {
              type: "single",
              prompt: "A .dockerignore contains `!.env.example` on line 3 and `.env*` on line 8. Is `.env.example` sent to the builder?",
              options: [
                "Yes, because exceptions always take priority over exclusions",
                "No, because the last matching line, .env*, excludes it",
                "Yes, because a more specific pattern always wins",
                "No, because exception lines are only valid as the first line",
              ],
              answer: 1,
              feedback: [
                "There is no priority for exceptions. Position decides.",
                "Correct: the last line that matches a file determines the outcome. Move the exception below the broader rule.",
                ".dockerignore doesn't rank patterns by specificity; only order matters.",
                "Exceptions can appear anywhere. They just need to come after the rule they override.",
              ],
              explain: "In .dockerignore, the last matching line wins, so exceptions must follow the patterns they override.",
            },
          ],
          takeaways: [
            "The build context is everything COPY can see; keep it small and free of secrets.",
            "Deleting a file in a later layer doesn't remove it from the image. Exclude it instead, and rotate anything leaked.",
            "In .dockerignore, * stays within a segment, ** crosses directories, and the last matching line wins.",
          ],
          resources: [
            { title: "Build context and .dockerignore", url: "https://docs.docker.com/build/concepts/context/", note: "Official matching rules and examples" },
          ],
        },
        {
          id: "layer-caching",
          title: "Layer caching and instruction order",
          objectives: [
            "Predict which steps of a build are reused from cache after a change",
            "Order Dockerfile instructions so that dependency installs are cached between code changes",
            "Recognise cache pitfalls such as stale package indexes and over-broad COPY instructions",
          ],
          body: `Docker builds can take seconds or many minutes for the same project. The difference is almost always the **build cache**, and how well the Dockerfile's instruction order cooperates with it.

## How the cache decides

The builder walks the instructions in order. For each one, it asks: "have I built exactly this step, on exactly this parent, before?"

- For \`RUN\`, the check is the **command string** (plus the parent layer). The builder doesn't look at what the command would download. If the text is unchanged, the cached result is reused.
- For \`COPY\` and \`ADD\`, the builder computes a checksum of the copied files' contents and metadata. Docker's documentation notes that the modification time is *not* included, so merely touching a file doesn't break the cache, but changing its content does.
- Once one step misses the cache, **every later step is rebuilt**, because its parent layer is new.

That last rule is the one to design around.

## A worked example: before and after

This Dockerfile works, but it is slow to iterate on:

\`\`\`dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY . .
RUN pip install --no-cache-dir -r requirements.txt
CMD ["python", "-m", "app"]
\`\`\`

Edit one line of \`app/routes.py\`, rebuild, and the \`COPY . .\` checksum changes. The cache misses there, so \`pip install\` re-runs and downloads every dependency again, even though \`requirements.txt\` didn't change.

Reorder so the slow, rarely changing step comes first:

\`\`\`dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
CMD ["python", "-m", "app"]
\`\`\`

Now a code edit only invalidates the final \`COPY . .\`. The install layer is reused, and the rebuild takes seconds. A change to \`requirements.txt\` still correctly triggers a fresh install.

The general rule: **order instructions from least frequently changed to most frequently changed.** Base image, system packages, dependency manifests and install, then application code.

## Cache pitfalls

A common misconception is that a cache hit always means "up to date". The cache only knows about the instruction text and copied files.

**Stale package indexes.** If \`RUN apt-get update\` is its own instruction, it is cached forever. Months later, a new \`RUN apt-get install -y curl\` line may run against an old package index and fail. Combine update and install in a single \`RUN\`, and clean up the lists in the same layer:

\`\`\`dockerfile
RUN apt-get update \\
 && apt-get install -y --no-install-recommends curl ca-certificates \\
 && rm -rf /var/lib/apt/lists/*
\`\`\`

**Over-broad COPY.** \`COPY . .\` before an install means any change, even to \`README.md\`, triggers the install. Copy only what each step needs.

**Forcing fresh results.** \`docker build --no-cache\` ignores the cache entirely; \`--pull\` checks the registry for a newer version of the base image. Use them on scheduled or release builds so you pick up security patches.

## Cache mounts

BuildKit can also keep a package manager's download cache *between* builds without putting it in the image:

\`\`\`dockerfile
RUN --mount=type=cache,target=/root/.cache/pip \\
    pip install -r requirements.txt
\`\`\`

Even when the layer must be rebuilt, pip can reuse packages it downloaded last time. The cache directory never becomes part of the image.

## Try it (statically checked)

In a throwaway Python project, build the "before" Dockerfile with \`docker build --progress=plain -t cache-demo .\`, edit one source file, and build again: the log shows \`CACHED\` for the steps before \`COPY . .\` and a fresh \`pip install\`. Switch to the "after" order, build twice and edit again: now \`pip install\` shows \`CACHED\` too. Remove the image when you're done with \`docker image rm cache-demo\`.`,
          keyTerms: [
            { term: "Build cache", definition: "Stored results of previous build steps that the builder reuses when a step and its parent are unchanged." },
            { term: "Cache invalidation", definition: "A cache miss at one step, which forces that step and every later step to rebuild." },
            { term: "Cache mount", definition: "A BuildKit RUN mount that persists a directory between builds without adding it to the image." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Which steps rebuild?",
            prompt: `Model the cache rule. Write \`rebuiltSteps(steps, changedFiles, editedSteps = [])\` that returns the indexes of steps that must be rebuilt.

- \`steps\` is an array like \`{ op: "FROM" }\`, \`{ op: "RUN" }\` or \`{ op: "COPY", src: ["requirements.txt"] }\`.
- A \`COPY\` step misses the cache if any changed file matches one of its sources. A source of \`"."\` matches every file; a source like \`"app"\` matches \`"app"\` itself and anything under \`"app/"\`.
- A step whose index is in \`editedSteps\` (its text was edited) also misses.
- After the first miss, **every later step** is rebuilt. Return indexes in ascending order (an empty array if all steps are cached).`,
            starter: `function rebuiltSteps(steps, changedFiles, editedSteps = []) {
  return [];
}`,
            solution: `function rebuiltSteps(steps, changedFiles, editedSteps = []) {
  const matches = (src, file) => src === "." || file === src || file.startsWith(src.replace(/\\/$/, "") + "/");
  let firstMiss = -1;
  for (let i = 0; i < steps.length; i++) {
    const s = steps[i];
    const copyMiss = s.op === "COPY" && changedFiles.some((f) => (s.src || []).some((src) => matches(src, f)));
    if (copyMiss || editedSteps.includes(i)) {
      firstMiss = i;
      break;
    }
  }
  if (firstMiss === -1) return [];
  const out = [];
  for (let i = firstMiss; i < steps.length; i++) out.push(i);
  return out;
}`,
            tests: [
              { name: "code edit with good ordering rebuilds only the last COPY onward", check: `JSON.stringify(rebuiltSteps([{op:"FROM"},{op:"COPY",src:["requirements.txt"]},{op:"RUN"},{op:"COPY",src:["."]},{op:"CMD"}], ["app/routes.py"])) === "[3,4]"` },
              { name: "code edit with COPY . . first rebuilds the install", check: `JSON.stringify(rebuiltSteps([{op:"FROM"},{op:"COPY",src:["."]},{op:"RUN"},{op:"CMD"}], ["app/routes.py"])) === "[1,2,3]"` },
              { name: "requirements change triggers the install", check: `JSON.stringify(rebuiltSteps([{op:"FROM"},{op:"COPY",src:["requirements.txt"]},{op:"RUN"},{op:"COPY",src:["."]}], ["requirements.txt"])) === "[1,2,3]"` },
              { name: "every source of a COPY is checked", check: `JSON.stringify(rebuiltSteps([{op:"FROM"},{op:"COPY",src:["package.json","package-lock.json"]},{op:"RUN"},{op:"COPY",src:["."]}], ["package-lock.json"])) === "[1,2,3]"` },
              { name: "directory sources match files beneath them only", check: `JSON.stringify(rebuiltSteps([{op:"FROM"},{op:"COPY",src:["app"]},{op:"RUN"}], ["application.md"])) === "[]" && JSON.stringify(rebuiltSteps([{op:"FROM"},{op:"COPY",src:["app"]},{op:"RUN"}], ["app/x.py"])) === "[1,2]"` },
              { name: "an edited RUN line misses even with no file changes", check: `JSON.stringify(rebuiltSteps([{op:"FROM"},{op:"RUN"},{op:"RUN"},{op:"COPY",src:["."]}], [], [2])) === "[2,3]"` },
              { name: "nothing changed means everything is cached", check: `JSON.stringify(rebuiltSteps([{op:"FROM"},{op:"RUN"}], [])) === "[]"` },
            ],
            hints: ["Find the first step that misses, then return that index and every index after it."],
          },
          check: [
            {
              type: "single",
              prompt: "A Dockerfile has `RUN apt-get update` on one line and, added months later, `RUN apt-get install -y jq` on the next. The install fails with \"Unable to locate package\" on a developer's machine. Why?",
              options: [
                "The update step was reused from an old cache, so the package index is stale",
                "apt-get cannot run inside containers without the --privileged flag",
                "jq is not available for any Debian-based image",
                "RUN instructions run in parallel, so install started before update finished",
              ],
              answer: 0,
              feedback: [
                "Correct: RUN steps are cached by their text. Combine update and install in one RUN so they always run together.",
                "Package installs work in ordinary unprivileged builds.",
                "jq is packaged for Debian; the issue is the outdated index.",
                "Instructions in one stage run in order; each starts from the previous layer.",
              ],
              explain: "A cached apt-get update can be months old. Always write `apt-get update && apt-get install ...` in one RUN.",
            },
            {
              type: "scenario",
              scenario: "Your Dockerfile: FROM, WORKDIR, `COPY package.json package-lock.json ./`, `RUN npm ci`, `COPY . .`, CMD. You change only `README.md` and rebuild.",
              prompt: "Which steps are rebuilt?",
              options: [
                "Every step, because any file change invalidates the whole build",
                "COPY . . and CMD, because README.md is matched only by the second COPY",
                "Only npm ci, because it is the slowest step",
                "None, because README.md isn't code, and the builder skips documentation files when computing checksums",
              ],
              answer: 1,
              feedback: [
                "The cache works step by step. Steps before the first miss are reused.",
                "Correct: the manifests' checksum is unchanged, so npm ci is cached; COPY . . sees the new README and misses, and everything after it rebuilds.",
                "The builder doesn't pick steps by cost; it reuses or rebuilds based on inputs.",
                "The builder doesn't know what a file is for. README.md is in the context, so COPY . . copies it, unless you exclude it in .dockerignore.",
              ],
              explain: "Copying manifests before the install keeps the install cached when only source or docs change.",
            },
          ],
          takeaways: [
            "RUN steps are cached by command text; COPY steps by file checksums. After the first miss, everything rebuilds.",
            "Order instructions from least to most frequently changing: base, system packages, manifests and install, then code.",
            "Combine apt-get update with install, and use --pull or --no-cache for release builds to pick up patches.",
          ],
          resources: [
            { title: "Build cache invalidation", url: "https://docs.docker.com/build/cache/invalidation/", note: "Exactly what invalidates each kind of step" },
            { title: "Optimize cache usage in builds", url: "https://docs.docker.com/build/cache/optimize/", note: "Ordering, cache mounts and external caches" },
          ],
        },
        {
          id: "multi-stage-and-base-images",
          title: "Multi-stage builds and choosing a base image",
          objectives: [
            "Write a multi-stage Dockerfile that keeps build tools out of the final image",
            "Compare full, slim, Alpine, distroless and scratch base images and their trade-offs",
            "Pin a base image by tag and digest and explain when to update it",
          ],
          body: `Building software often needs tools the running app never uses: compilers, TypeScript, test frameworks, header files. If they stay in the final image, it is larger, slower to pull, and has more packages that scanners will flag for vulnerabilities. **Multi-stage builds** solve this cleanly.

## A multi-stage worked example

A TypeScript API compiles \`src/*.ts\` to \`dist/\` with \`npm run build\`. Development dependencies (TypeScript, type definitions) are needed for the build but not at run time.

\`\`\`dockerfile
# syntax=docker/dockerfile:1

# ---- build stage: has dev dependencies and the compiler
FROM node:26-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY tsconfig.json ./
COPY src ./src
RUN npm run build

# ---- test stage: built only when you ask for it
FROM build AS test
RUN npm test

# ---- runtime stage: production dependencies and compiled output only
FROM node:26-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist
USER node
EXPOSE 3000
CMD ["node", "dist/server.js"]
\`\`\`

Each \`FROM\` starts a new **stage** with a fresh filesystem. \`AS build\` names a stage, and \`COPY --from=build\` copies specific files out of it. Only the **last stage** becomes the image you tag (unless you choose another with \`--target\`). The compiler, the source \`.ts\` files and the dev dependencies never reach the runtime image.

\`--target\` is handy for running checks in CI against an intermediate stage, such as the \`test\` stage above:

\`\`\`bash
docker build --target test --no-cache-filter test .   # runs the tests every time
docker build -t orders-api:1.0.0 .                    # builds the final runtime stage
\`\`\`

Keep the runtime stage last, or a plain \`docker build\` would produce the test image. Without \`--no-cache-filter test\`, an unchanged rebuild reuses the cached step and doesn't run the tests.

BuildKit also skips stages the target doesn't depend on, and builds independent stages in parallel.

Why not simply uninstall the compiler at the end of a single-stage build? Because layers are additive. A \`RUN apt-get remove\` in a later layer hides the files from the final view, but the earlier layer that installed them is still part of the image, still downloaded by every pull, and still scanned. A separate stage is the only way to leave those bytes behind entirely. \`COPY --from\` can also name an external image rather than a stage, for example to copy a single static tool out of an official image, which is a tidy alternative to installing it with a package manager.

## Choosing a base image

| Base | What's inside | Good for | Watch out for |
|---|---|---|---|
| Full (\`python:3.12\`, \`node:26\`) | Debian with compilers and many tools | Build stages | Large; more packages to patch |
| Slim (\`python:3.12-slim\`) | Debian with a minimal package set | Most runtime stages | You may need to add a system library or two |
| Alpine (\`python:3.12-alpine\`) | Alpine Linux, very small, musl libc | Small images when your dependencies support musl | Prebuilt binary wheels or native modules built for glibc may not work, or may need compiling |
| Distroless | Runtime and its libraries; no shell or package manager | Hardened runtimes | No shell for debugging; use a debug variant or an ephemeral debug container |
| \`scratch\` | Nothing at all | Fully static binaries (for example Go with CGO disabled) | You must add CA certificates and timezone data yourself if needed |

A common misconception is that the smallest base is always best. Alpine's musl libc differs from glibc, and a Python dependency that installs a prebuilt wheel on Debian in seconds may compile from source, or behave differently, on Alpine. Choose the smallest image that runs your dependencies *correctly*, measure it, and keep the choice consistent across services.

## Tags and digests in FROM

\`\`\`dockerfile
# moves with patch rebuilds
FROM python:3.12-slim

# more specific tag, still movable
FROM python:3.12.16-slim-bookworm

# exact bytes; tag kept for readability
FROM python:3.12-slim@sha256:<digest>
\`\`\`

These are three alternatives, not one Dockerfile. Pinning by digest makes builds reproducible, but you then own updates: a digest never receives security fixes. The usual professional setup is to pin digests and let an automated tool (Dependabot or Renovate) open pull requests when a new digest appears, so updates are deliberate, reviewed and tested.

## Try it (statically checked)

Build both stages and compare sizes:

\`\`\`bash
docker build --target build -t ms-demo:build .
docker build -t ms-demo:runtime .
docker image ls ms-demo        # compare the SIZE column
docker history ms-demo:runtime # see which instruction created each layer
\`\`\`

Expect the runtime image to be noticeably smaller than the build image, and \`docker history\` to show no compiler layers. Clean up with \`docker image rm ms-demo:build ms-demo:runtime\`.`,
          keyTerms: [
            { term: "Stage", definition: "A section of a Dockerfile starting at a FROM line, with its own filesystem." },
            { term: "COPY --from", definition: "Copies files from an earlier stage (or another image) into the current stage." },
            { term: "Distroless image", definition: "A minimal image containing only an app runtime and its dependencies, without a shell or package manager." },
            { term: "musl libc", definition: "The C standard library used by Alpine Linux, different from the glibc used by Debian and Ubuntu." },
          ],
          exercise: {
            type: "classify",
            title: "Build stage or runtime stage?",
            prompt: "For a TypeScript API using a two-stage Dockerfile, sort each item into the stage it belongs in.",
            categories: ["Build stage only", "Final runtime stage"],
            items: [
              { text: "The TypeScript compiler and @types packages", category: "Build stage only" },
              { text: "The src/*.ts source files", category: "Build stage only" },
              { text: "Running the test suite against the compiled code", category: "Build stage only" },
              { text: "The compiled dist/ directory", category: "Final runtime stage" },
              { text: "Production dependencies installed with npm ci --omit=dev", category: "Final runtime stage" },
              { text: "USER node and the CMD that starts the server", category: "Final runtime stage" },
            ],
            explain:
              "Anything needed only to produce artefacts (compilers, sources, test tools) stays in earlier stages. The final stage gets what the running app needs: compiled output, production dependencies and runtime settings.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A team switches its Python API's runtime stage from python:3.12-slim to python:3.12-alpine to save space. The build now takes 12 minutes instead of 1, and fails on one package with a compiler error.",
              prompt: "What is the most likely explanation?",
              options: [
                "Alpine images limit CPU, so builds are always slower",
                "pip can't use glibc-only wheels on musl, so it compiles from source",
                "Alpine doesn't support pip, so packages must be installed with apk",
                "The build cache is disabled for Alpine base images, so every layer is rebuilt from scratch each time",
              ],
              answer: 1,
              feedback: [
                "Base images don't impose CPU limits. Limits come from cgroups at run time.",
                "Correct: many packages publish wheels built for glibc. On musl, pip may fall back to building from source, which is slow and needs compilers and headers.",
                "pip works on Alpine; the issue is which prebuilt binaries are compatible.",
                "The build cache works the same regardless of base image.",
              ],
              explain: "Choose a base your dependencies support. Smaller isn't better if it forces source builds or changes behaviour.",
            },
            {
              type: "single",
              prompt: "In a Dockerfile with stages `build`, `test` and `runtime` (in that order), what does `docker build -t app .` produce?",
              options: [
                "An image of the last stage, runtime",
                "Three images, one per stage",
                "An image of the first stage, build",
                "A single image merging the files from all three stages",
              ],
              answer: 0,
              feedback: [
                "Correct: without --target, the last stage is the result.",
                "Only one image is tagged. Intermediate stages are cached, not tagged.",
                "The first stage is only the result if you pass --target build.",
                "Stages don't merge. Only files you COPY --from another stage are carried over.",
              ],
              explain: "The final stage is the default target; use --target to build another.",
            },
          ],
          takeaways: [
            "Multi-stage builds keep compilers, sources and dev dependencies out of the runtime image.",
            "Choose the smallest base that runs your dependencies correctly: slim is a safe default; Alpine and distroless have trade-offs.",
            "Pin base images by digest for reproducibility and let an update bot propose new digests.",
          ],
          resources: [
            { title: "Multi-stage builds", url: "https://docs.docker.com/build/building/multi-stage/", note: "Naming stages, --target and COPY --from" },
            { title: "Building best practices", url: "https://docs.docker.com/build/building/best-practices/", note: "Base images, pinning and minimal images" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            prompt: "This Dockerfile should run the API as a non-root user and shut down gracefully on docker stop. Click the line that prevents graceful shutdown.",
            language: "text",
            code: "FROM node:26-slim\nWORKDIR /app\nCOPY package.json package-lock.json ./\nRUN npm ci --omit=dev\nCOPY . .\nUSER node\nENTRYPOINT node server.js",
            answerLine: 7,
            fix: "ENTRYPOINT [\"node\", \"server.js\"]",
            explain: "Shell-form ENTRYPOINT runs under /bin/sh -c and doesn't pass signals on to node. Exec form makes node receive SIGTERM, which the app must then handle.",
          },
          {
            type: "single",
            prompt: "Which Dockerfile ordering gives the fastest rebuilds when you edit application code often?",
            options: [
              "COPY . . then RUN pip install -r requirements.txt",
              "COPY requirements.txt . then RUN pip install, then COPY . .",
              "RUN pip install first, then COPY requirements.txt and the code",
              "Any order, because pip install caches its own downloads in the image",
            ],
            answer: 1,
            feedback: [
              "Any code change invalidates COPY . ., which forces the install to rerun.",
              "Correct: the install depends only on requirements.txt, so it stays cached while code changes.",
              "pip install can't read requirements.txt before it has been copied in.",
              "Order is exactly what decides whether the install step is reused.",
            ],
            explain: "Copy dependency manifests first, install, then copy the frequently changing code.",
          },
          {
            type: "multi",
            prompt: "Which of these belong in a typical .dockerignore for a Node.js service? Select all that apply.",
            options: [".git", "node_modules", ".env", "package-lock.json", "src/"],
            answers: [0, 1, 2],
            feedback: [
              "Correct: version history is large and may contain old secrets.",
              "Correct: dependencies are installed inside the image with npm ci.",
              "Correct: local secrets must never be sent to the builder.",
              "The lockfile is needed by npm ci for a reproducible install. Excluding it breaks the build.",
              "The build needs the application's source. If it is excluded, COPY can't find it.",
            ],
            explain: "Exclude VCS data, local dependencies, build output and secrets; keep the manifests the build needs.",
          },
          {
            type: "fill",
            prompt: "To build only the stage named `test` from a multi-stage Dockerfile, run `docker build --____ test .` (write the flag name).",
            accept: ["target", "--target"],
            explain: "--target picks which stage to build; stages it doesn't depend on are skipped.",
          },
          {
            type: "scenario",
            scenario: "A security scanner reports 140 vulnerable packages in your image, most in compilers and -dev libraries. Your app is a compiled Go binary.",
            prompt: "Which change most reduces the findings while keeping the app working?",
            options: [
              "Add RUN apt-get remove for the compilers at the end of the same single-stage Dockerfile",
              "Build in a golang stage, then copy the static binary into a minimal runtime stage",
              "Pin the current base image by digest so the scanner stops re-checking it",
              "Suppress the findings in the scanner configuration",
            ],
            answer: 1,
            feedback: [
              "Removing packages in a later layer leaves them in earlier layers, so the image is not smaller and scanners still find them.",
              "Correct: a multi-stage build keeps the toolchain in the build stage. The runtime image holds only the binary (plus CA certificates if needed).",
              "Pinning makes builds reproducible but doesn't remove any vulnerable packages.",
              "Suppressing findings hides risk without reducing it.",
            ],
            explain: "Multi-stage builds remove build tooling from what you ship, shrinking both size and attack surface.",
          },
          {
            type: "order",
            prompt: "Order these Dockerfile instructions for the best caching in a Python service.",
            items: [
              "FROM python:3.12-slim",
              "RUN apt-get update && apt-get install -y --no-install-recommends libpq5 && rm -rf /var/lib/apt/lists/*",
              "COPY requirements.txt .",
              "RUN pip install --no-cache-dir -r requirements.txt",
              "COPY . .",
            ],
            explain: "Least-changing to most-changing: base, system packages, dependency manifest, dependency install, application code.",
          },
        ],
      },
    },
    {
      id: "running-containers",
      title: "Running and managing containers",
      summary: "Control the container lifecycle, read logs and inspect state, configure containers from the environment, persist data, and connect containers over networks.",
      lessons: [
        {
          id: "container-lifecycle",
          title: "Lifecycle, logs, exec and inspect",
          objectives: [
            "Describe the container states and the commands that move between them",
            "Explain what docker stop and docker kill send, and why graceful shutdown matters",
            "Use docker logs, exec and inspect to see what a container is doing",
          ],
          body: `A container lives as long as its **main process** (PID 1 inside the container). When that process exits, the container stops. Almost every "my container keeps stopping" question comes back to this rule: a container isn't a machine that stays on; it's a wrapper around one process.

## States and transitions

| Command | From | To | What happens |
|---|---|---|---|
| \`docker create\` | (none) | created | Image is prepared and a writable layer is made; nothing runs yet |
| \`docker start\` | created or exited | running | The main process starts |
| \`docker run\` | (none) | running | \`create\` plus \`start\` in one step |
| \`docker stop\` | running | exited | SIGTERM, then SIGKILL after a grace period |
| \`docker kill\` | running | exited | SIGKILL immediately (by default) |
| \`docker restart\` | created, running or exited | running | Stop (if running) and start again |
| \`docker rm\` | created or exited | removed | Deletes the container and its writable layer |

\`docker rm\` refuses to remove a running container. \`docker rm -f\` forces it by killing the container first, which skips graceful shutdown, so use it for throwaway experiments rather than services holding data.

\`docker ps -a\` can show two more states you'll meet. **paused**: \`docker pause\` suspends every process, without ending any, until \`docker unpause\`. **restarting**: the container exited and its restart policy (Module 5) is about to start it again.

## Graceful shutdown

\`docker stop\` sends **SIGTERM** and waits. The default grace period for Linux containers is 10 seconds (change it with \`docker stop -t 30\` or \`--stop-timeout\` on \`docker run\`). If the process is still running after the grace period, Docker sends **SIGKILL**, which can't be caught.

A well-behaved service catches SIGTERM, stops accepting new requests, finishes in-flight ones, closes database connections and exits. In Node.js:

\`\`\`javascript
process.on("SIGTERM", () => {
  console.log("SIGTERM received, closing server");
  server.close(() => process.exit(0));
});
\`\`\`

Remember the previous module: this handler only runs if your process actually receives the signal, so use exec-form \`CMD\`. But exec form alone is not enough. Linux treats PID 1 specially: it ignores SIGTERM and SIGINT unless the program installs a handler. An app without one runs until SIGKILL. So handle SIGTERM, or use \`docker run --init\`, which runs a tiny init process as PID 1 that forwards signals and reaps finished child processes.

## Seeing what a container is doing

**Logs.** Docker captures whatever the main process writes to standard output and standard error. That is why containerised apps should log to stdout, not to files inside the container.

\`\`\`bash
docker logs web                 # everything so far
docker logs -f --tail 50 web    # last 50 lines, then follow new output
docker logs --since 10m web     # only the last ten minutes
\`\`\`

**Exec.** Run an extra command inside a running container, sharing its namespaces:

\`\`\`bash
docker exec -it web sh          # an interactive shell (use bash if the image has it)
docker exec web env             # print the container's environment
\`\`\`

\`exec\` only works while the container is running. If the container crashes on start, look at its logs instead, or start the image with a different command, for example \`docker run --rm -it --entrypoint sh my-image\`, to explore its filesystem.

**Inspect.** \`docker inspect\` prints the full JSON configuration and state. Use \`--format\` with a Go template to pick out fields:

\`\`\`bash
docker inspect --format '{{.State.Status}} exit={{.State.ExitCode}} oom={{.State.OOMKilled}}' web
docker inspect --format '{{json .Config.Env}}' web
docker ps -a --filter status=exited      # stopped containers and their exit codes
\`\`\`

## A misconception about exec

A common misconception is that \`docker exec\` is the way to "fix" a container. Changes made with \`exec\` live only in that container's writable layer. They vanish when the container is recreated, and nobody can review them. Use \`exec\` to *diagnose*; make the fix in the Dockerfile, the configuration or the code.

## Try it (statically checked)

\`\`\`bash
docker run -d --name life alpine sh -c 'trap "echo got TERM; exit 0" TERM; while true; do sleep 1; done'
docker logs life                          # empty so far
docker stop life                          # returns within about a second
docker logs life                          # shows: got TERM
docker inspect --format '{{.State.Status}} {{.State.ExitCode}}' life   # exited 0
docker rm life
\`\`\`

Because the shell script traps TERM, the container exits cleanly with code 0 instead of waiting 10 seconds for SIGKILL. Remove the \`trap\` and repeat: \`docker stop\` now waits for the grace period before killing it, and the exit code becomes 137 (128 + 9, for SIGKILL). Module 5 decodes those numbers.`,
          keyTerms: [
            { term: "Main process", definition: "The process started by a container's command (PID 1 inside it); the container stops when it exits." },
            { term: "SIGTERM", definition: "The polite termination signal docker stop sends first; programs can catch it and shut down cleanly." },
            { term: "SIGKILL", definition: "A signal that immediately ends a process and cannot be caught or ignored." },
            { term: "Grace period", definition: "How long docker stop waits after SIGTERM before sending SIGKILL; 10 seconds by default for Linux containers." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Model the lifecycle",
            prompt: `Write \`next_state(state, command)\` for the states \`"created"\`, \`"running"\`, \`"exited"\` and \`"removed"\`, following the table in the lesson. Commands: \`"start"\`, \`"stop"\`, \`"kill"\`, \`"restart"\`, \`"rm"\` and \`"rm -f"\`.

- \`start\`: created/exited → running; running stays running.
- \`stop\` and \`kill\`: running → exited; exited stays exited; created stays created. (The real \`docker kill\` reports an error for a container that isn't running, but the state doesn't change.)
- \`restart\`: created, running or exited → running.
- \`rm\`: created or exited → removed; on a running container return \`"error"\`.
- \`rm -f\`: any existing state → removed.
- Any command on a \`"removed"\` container returns \`"error"\`.`,
            starter: `def next_state(state, command):
    return state`,
            solution: `def next_state(state, command):
    if state == "removed":
        return "error"
    if command == "start":
        return "running"
    if command in ("stop", "kill"):
        return "exited" if state == "running" else state
    if command == "restart":
        return "running"
    if command == "rm":
        return "error" if state == "running" else "removed"
    if command == "rm -f":
        return "removed"
    return "error"`,
            tests: [
              { name: "start a created container", check: `next_state("created", "start") == "running"` },
              { name: "stop and kill end in exited", check: `next_state("running", "stop") == "exited" and next_state("running", "kill") == "exited"` },
              { name: "rm refuses a running container", check: `next_state("running", "rm") == "error"` },
              { name: "rm -f removes a running container", check: `next_state("running", "rm -f") == "removed"` },
              { name: "an exited container can be started again", check: `next_state("exited", "start") == "running" and next_state("exited", "restart") == "running"` },
              { name: "removed containers are gone", check: `next_state("removed", "start") == "error" and next_state("removed", "rm -f") == "error"` },
              { name: "restart also starts created and running containers", check: `next_state("created", "restart") == "running" and next_state("running", "restart") == "running"` },
              { name: "stop and kill leave a stopped container's state alone", check: `next_state("created", "stop") == "created" and next_state("created", "kill") == "created" and next_state("exited", "stop") == "exited"` },
              { name: "rm removes created and exited containers", check: `next_state("created", "rm") == "removed" and next_state("exited", "rm") == "removed"` },
              { name: "rm -f works whatever the state", check: `next_state("created", "rm -f") == "removed" and next_state("exited", "rm -f") == "removed"` },
            ],
            hints: ["Handle the removed state first, then each command."],
          },
          check: [
            {
              type: "scenario",
              scenario: "You run `docker run -d --name job my-batch-image`. A minute later `docker ps` doesn't list it, and `docker exec -it job sh` fails with \"container is not running\".",
              prompt: "What should you do first?",
              options: [
                "Run docker ps -a and docker logs job to see its exit code and output",
                "Run docker exec with --privileged so it can attach to stopped containers",
                "Run docker start job, then exec into it quickly before it can stop again",
                "Add a while true; sleep loop to the CMD so the container never stops",
              ],
              answer: 0,
              feedback: [
                "Correct: docker ps hides stopped containers. ps -a shows the exit status, and logs still work on a stopped container.",
                "--privileged grants extra kernel capabilities; it doesn't let exec enter a container whose process has exited.",
                "Starting it again repeats the failure without explaining it. The first run's logs and exit code are already there to read.",
                "Keeping a dead app alive with a sleep loop hides the real failure, and a batch job is meant to finish.",
              ],
              explain: "A stopped container still has its logs and exit code. Read them before changing anything.",
            },
            {
              type: "single",
              prompt: "Why should a containerised service write its logs to stdout rather than to /var/log/app.log inside the container?",
              options: [
                "Writing files inside containers isn't allowed unless you add a volume for them",
                "Docker captures stdout/stderr for docker logs and log drivers",
                "stdout is faster because it bypasses the kernel",
                "Docker clears /var/log inside a container each time it restarts",
              ],
              answer: 1,
              feedback: [
                "Containers can write files to their writable layer or volumes; it just isn't the best place for logs.",
                "Correct: docker logs and log drivers read the main process's stdout and stderr. A file in the writable layer is invisible to them and disappears with the container.",
                "stdout goes through the kernel like any other output; speed isn't the reason.",
                "A restart keeps the writable layer, so the file stays. It is lost only when the container is removed.",
              ],
              explain: "Treat logs as event streams on stdout/stderr; let Docker or the platform collect and ship them.",
            },
          ],
          takeaways: [
            "A container runs as long as its main process does.",
            "docker stop sends SIGTERM, then SIGKILL after 10 seconds by default. PID 1 ignores SIGTERM unless you handle it or use --init.",
            "Diagnose with logs, exec and inspect; fix in the Dockerfile, configuration or code, not by hand in a container.",
          ],
          resources: [
            { title: "docker container stop", url: "https://docs.docker.com/reference/cli/docker/container/stop/", note: "Signals and the timeout option" },
            { title: "docker container inspect", url: "https://docs.docker.com/reference/cli/docker/container/inspect/", note: "Format templates and examples" },
          ],
        },
        {
          id: "configuration-and-environment",
          title: "Configuring containers from the environment",
          objectives: [
            "Apply the twelve-factor principle of keeping configuration out of the image",
            "Pass configuration with -e, --env-file and read-only mounted files",
            "Explain how run-time values override image defaults and where environment variables are visible",
          ],
          body: `The same image should run in development, staging and production. That is only possible if anything that differs between those environments (database URLs, feature flags, log levels, credentials) is supplied *from outside* the image when the container starts. The Twelve-Factor App methodology calls this storing configuration in the environment, and container platforms are built around it.

## Defaults in the image, values at run time

An image can carry safe **defaults** with \`ENV\`:

\`\`\`dockerfile
ENV LOG_LEVEL=info \\
    PORT=8000
\`\`\`

At run time you override or add values. A value given with \`-e\` replaces the image's default for that container only:

\`\`\`bash
docker run --rm -e LOG_LEVEL=debug -e DATABASE_URL=postgres://app@db:5432/app my-api
\`\`\`

For more than two or three variables, use an **env file**. Docker's \`--env-file\` format is deliberately simple:

\`\`\`text
# app.env: comments start with # at the beginning of a line
LOG_LEVEL=debug
FEATURE_SEARCH=true
GREETING=hello # this text is part of the value
HOME_REGION
\`\`\`

\`\`\`bash
docker run --rm --env-file app.env my-api
\`\`\`

Three details trip people up, all from the \`docker run\` reference:

- A \`#\` is a comment only at the start of a line. Elsewhere it is part of the value, so \`GREETING\` above is literally \`hello # this text is part of the value\`.
- A line with just a name, like \`HOME_REGION\`, copies that variable's value from your shell if it is exported there.
- Values are taken literally. Don't rely on shell features such as \`\${OTHER}\` expansion inside an env file for \`docker run\`.

A common misconception is that Compose's \`.env\` file and \`docker run --env-file\` behave identically. They are related but not the same: Compose's \`.env\` is used to *interpolate* values into the Compose file, and Compose has its own quoting rules. Module 4 covers Compose's precedence order.

## Configuration files

Some software reads config files rather than variables (nginx, Prometheus, many Java apps). Mount the file read-only instead of baking it into the image:

\`\`\`bash
docker run -d --name proxy -p 127.0.0.1:8080:80 \\
  -v "\$PWD/nginx.conf:/etc/nginx/nginx.conf:ro" nginx:alpine
\`\`\`

The \`:ro\` suffix stops the container from modifying your host file.

## Where environment variables are visible

Environment variables are convenient but not private. Anyone who can run \`docker inspect\` on the container sees them in \`.Config.Env\`; they appear in \`/proc/<pid>/environ\` inside the container; child processes inherit them; and crash reporters or debug pages sometimes print them. For ordinary settings that's fine. For **secrets**, prefer mounting them as files (Compose secrets, Module 4) or a secrets manager on your platform, and never put them in \`ENV\` in a Dockerfile, where they become part of the image for everyone who pulls it.

## Worked example: one image, two environments

\`\`\`bash
# development: verbose logs, local database container
docker run --rm --env-file dev.env -p 127.0.0.1:8000:8000 orders-api:1.4.2

# staging: same image, different file
docker run -d --env-file staging.env --name orders orders-api:1.4.2
\`\`\`

The image tag is identical. Only the configuration differs, which is what lets you promote the exact artefact you tested.

## Try it (statically checked)

\`\`\`bash
mkdir -p "\${TMPDIR:-/tmp}/env-demo" && cd "\${TMPDIR:-/tmp}/env-demo" || exit 1
printf 'LOG_LEVEL=debug\\nGREETING=hello # kept\\n' > app.env
docker run --rm --env-file app.env alpine env | grep -E 'LOG_LEVEL|GREETING'
docker run --rm -e LOG_LEVEL=warn alpine env | grep LOG_LEVEL
\`\`\`

The first command should print \`LOG_LEVEL=debug\` and \`GREETING=hello # kept\`, showing that the mid-line \`#\` is part of the value. The second prints \`LOG_LEVEL=warn\`. In real projects, give each variable exactly one source per environment (an env file, or a flag, not both), so nobody has to work out which value won.

## A checklist for configurable images

- Every setting the app reads is documented, with its default and whether it is required.
- The app fails fast at start-up with a clear message when a required variable is missing, instead of crashing later on the first request.
- Defaults in the image are safe for any environment (for example \`LOG_LEVEL=info\`), and nothing environment-specific is baked in.
- An \`.env.example\` file lists every variable with dummy values and is committed; real env files are listed in \`.gitignore\` and \`.dockerignore\`.`,
          keyTerms: [
            { term: "Twelve-factor config", definition: "The practice of keeping deploy-specific configuration out of code and images, and supplying it through the environment." },
            { term: "Env file", definition: "A file of NAME=value lines passed to docker run --env-file or used by Compose." },
            { term: "Read-only mount", definition: "A bind mount or volume mounted with :ro (or readonly), so the container cannot modify it." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Parse a docker run env file",
            prompt: `Write \`parse_env_file(text, host_env)\` that returns a dict of the variables a \`docker run --env-file\` would set, following the rules in the lesson:

- Ignore whitespace at the start of a line. Skip blank lines and lines whose first other character is \`#\`.
- \`NAME=value\` sets NAME to everything after the **first** \`=\`, literally: a later \`#\` and any spaces are part of the value. (Docker rejects a name that contains or ends with a space; you can assume there is none.)
- A line with just \`NAME\` copies \`host_env[NAME]\` if it exists; otherwise the variable is not set.

Then write \`container_env(image_env, text, host_env)\` that returns the image defaults overridden by the env file values.`,
            starter: `def parse_env_file(text, host_env):
    return {}

def container_env(image_env, text, host_env):
    return dict(image_env)`,
            solution: `def parse_env_file(text, host_env):
    result = {}
    for raw in text.splitlines():
        line = raw.lstrip()
        if not line or line.startswith("#"):
            continue
        if "=" in line:
            name, value = line.split("=", 1)
            result[name] = value
        elif line in host_env:
            result[line] = host_env[line]
    return result

def container_env(image_env, text, host_env):
    env = dict(image_env)
    env.update(parse_env_file(text, host_env))
    return env`,
            tests: [
              { name: "simple assignments", check: `parse_env_file("A=1\\nB=two", {}) == {"A": "1", "B": "two"}` },
              { name: "comments and blank lines are skipped", check: `parse_env_file("# c\\n\\nA=1", {}) == {"A": "1"}` },
              { name: "a mid-line # is part of the value", check: `parse_env_file("GREETING=hello # kept", {})["GREETING"] == "hello # kept"` },
              { name: "spaces in a value are kept", check: `parse_env_file("  A= x ", {}) == {"A": " x "}` },
              { name: "an indented comment is still a comment", check: `parse_env_file("  # note=1\\nB=2", {}) == {"B": "2"}` },
              { name: "split on the first = only", check: `parse_env_file("URL=postgres://u@db/app?sslmode=require", {})["URL"] == "postgres://u@db/app?sslmode=require"` },
              { name: "bare names copy from the host when present", check: `parse_env_file("REGION\\nMISSING", {"REGION": "eu-west"}) == {"REGION": "eu-west"}` },
              { name: "env file overrides image defaults", check: `container_env({"LOG_LEVEL": "info", "PORT": "8000"}, "LOG_LEVEL=debug", {}) == {"LOG_LEVEL": "debug", "PORT": "8000"}` },
            ],
            hints: ["Use str.split('=', 1) so only the first = separates name and value."],
          },
          check: [
            {
              type: "single",
              prompt: "An image sets `ENV LOG_LEVEL=info`. You start it with `docker run -e LOG_LEVEL=debug app`. What does the app see?",
              options: [
                "info, because values baked into the image can't be changed",
                "debug, because run-time values override image defaults",
                "Both, as a comma-separated list",
                "An error, because a variable can only be defined once across the image and the run command",
              ],
              answer: 1,
              feedback: [
                "ENV values are defaults; that is exactly what -e is for overriding.",
                "Correct: -e sets the value for this container, replacing the image default.",
                "Environment variables hold one string value; Docker doesn't concatenate them.",
                "Overriding a default is normal and never an error.",
              ],
              explain: "Images carry defaults with ENV; containers get run-time values with -e or --env-file.",
            },
            {
              type: "multi",
              prompt: "A teammate puts `STRIPE_KEY=example-not-a-real-token` in a Dockerfile `ENV` line \"just for staging\". Who can read the value? Select all that apply.",
              options: [
                "Anyone who can pull the image and inspect its configuration",
                "Anyone with docker inspect access to a container started from it",
                "Processes inside the container and their child processes",
                "Nobody, because ENV values are encrypted at rest in the image",
                "Any client that can connect to the container's published port",
              ],
              answers: [0, 1, 2],
              feedback: [
                "Correct: image config, including ENV, ships with the image to every puller.",
                "Correct: .Config.Env lists every variable.",
                "Correct: environment variables are inherited by child processes.",
                "Docker doesn't encrypt ENV values. They are plain text in the image configuration.",
                "A published port exposes only what the application answers. The variable leaks this way only if the app itself prints it.",
              ],
              explain: "Never bake secrets into images. Supply them at run time, preferably as files from a secrets mechanism.",
            },
          ],
          takeaways: [
            "Keep configuration out of the image: ENV for safe defaults, -e and --env-file for run-time values.",
            "In docker run env files, # is a comment only at line start, and values are literal.",
            "Environment variables are visible to inspect and child processes; deliver secrets as files instead.",
          ],
          resources: [
            { title: "docker container run: environment variables", url: "https://docs.docker.com/reference/cli/docker/container/run/", note: "The -e and --env-file options" },
          ],
        },
        {
          id: "volumes-and-bind-mounts",
          title: "Volumes, bind mounts and persistent data",
          objectives: [
            "Choose between named volumes, bind mounts and tmpfs mounts for a given need",
            "Persist database data across container replacement and back it up safely",
            "Diagnose permission problems with mounted data",
          ],
          body: `A container's writable layer disappears when the container is removed. For a stateless web API that's ideal. For data you need to keep, it is a disaster waiting for the first \`docker rm\`. Docker gives you three ways to put data somewhere else.

## Three kinds of mount

| Type | Where data lives | Managed by | Typical use |
|---|---|---|---|
| **Named volume** | Docker's storage area on the host (or in the Docker Desktop VM) | Docker (\`docker volume ...\`) | Database files and other app data |
| **Bind mount** | A specific host path you choose | You | Live-editing source code in development; mounting config files |
| **tmpfs mount** | Host memory (swap too, if the host has it) | Docker | Scratch space and temporary files you don't want kept |

A tmpfs mount is not a guarantee that data never touches disk. Docker's documentation warns that the kernel may write tmpfs data to a swap file. If the files are sensitive, use a host with encrypted swap or no swap.

## Named volumes for data

\`\`\`bash
docker volume create pgdata
docker run -d --name db \\
  -e POSTGRES_PASSWORD=example-not-a-real-password \\
  -v pgdata:/var/lib/postgresql/data \\
  postgres:16
\`\`\`

Remove and recreate the \`db\` container, for example to upgrade a patch version, and the data survives, because it lives in \`pgdata\`, not in the container. \`docker volume ls\` lists volumes and \`docker volume inspect pgdata\` shows details. The path above is the data directory for PostgreSQL 17 and earlier; check the image's page before you use a newer major version.

What if you mount nothing? The official \`postgres\` image declares a volume at its data directory, so Docker creates an **anonymous volume**, one with a random ID instead of a name. A replacement container does not reuse it: it gets a new, empty one, and your database appears to have vanished. The old volume may still be on disk after a plain \`docker rm\`, but \`docker rm -v\`, \`docker run --rm\` and volume pruning delete it. A name is what lets the next container find the data.

The equivalent long syntax is more explicit and is preferred in scripts:

\`\`\`bash
--mount type=volume,source=pgdata,target=/var/lib/postgresql/data
\`\`\`

## Bind mounts for development

\`\`\`bash
docker run --rm -it -p 127.0.0.1:8000:8000 \\
  --mount type=bind,source="\$PWD/src",target=/app/src \\
  my-api:dev
\`\`\`

Edits on your host appear instantly inside the container, so a reloading dev server picks them up. A difference worth knowing: with \`-v\`, a missing host path is created as an empty directory; with \`--mount\`, Docker reports an error instead. The error is usually what you want, because a typo in a path otherwise gives you a mysteriously empty directory.

A common misconception is that bind mounts are "just faster volumes" and fine for production data. Bind mounts depend on the host's directory layout, ownership and permissions, they bypass Docker's volume management and backup tooling, and on Docker Desktop they cross the VM boundary, which is slower. Use them for development and for read-only config; use named volumes for data.

## Permissions: the UID problem

Files in mounts keep their numeric owner (UID). If your image runs as user \`node\` (UID 1000 in the official Node images) and you bind-mount a host directory owned by another UID, writes fail with "permission denied". Two good fixes:

1. Match the container's UID to the files' owner, for example by choosing the user ID in the Dockerfile.
2. Use a named volume: a new, empty named volume is initialised with the ownership and contents of the image's directory at that path, so preparing the directory in the image (with \`RUN mkdir\` and \`chown\`) usually just works.

Never "fix" it with \`chmod -R 777\`: that makes the data writable by every user and process on the host.

## Backing up a volume

Volumes are not backups. A safe pattern is a throwaway container that mounts the volume read-only and writes an archive to a bind-mounted folder:

\`\`\`bash
mkdir -p backups
docker run --rm \\
  -v pgdata:/data:ro \\
  -v "\$PWD/backups:/backup" \\
  alpine tar czf /backup/pgdata-2026-12-16.tgz -C /data .
\`\`\`

For a running database, a logical dump (\`pg_dump\` via \`docker exec\`) is safer than copying live files, because the files may be mid-write.

:::warning Removing volumes is permanent
\`docker volume rm\` and \`docker compose down -v\` delete the data with no recycle bin. Before running them, list what exists with \`docker volume ls\` and make sure you have a backup.
:::

## Try it (statically checked)

\`\`\`bash
docker volume create demo-data
docker run --rm -v demo-data:/data alpine sh -c 'echo "saved at first run" > /data/note.txt'
docker run --rm -v demo-data:/data alpine cat /data/note.txt   # prints: saved at first run
docker volume rm demo-data                                     # clean up the throwaway volume
\`\`\`

Two separate containers, both removed after running, yet the second reads what the first wrote. That is persistence decoupled from the container's life.`,
          keyTerms: [
            { term: "Named volume", definition: "Docker-managed storage referenced by name, which persists independently of containers." },
            { term: "tmpfs mount", definition: "An in-memory mount, outside the container's writable layer, that vanishes when the container stops. On a host with swap, its data can still be written to the swap file." },
            { term: "UID", definition: "The numeric user ID that file ownership and permission checks actually use." },
          ],
          exercise: {
            type: "classify",
            title: "Pick the mount type",
            prompt: "For each need, choose the most appropriate kind of mount.",
            categories: ["Named volume", "Bind mount", "tmpfs mount"],
            items: [
              { text: "PostgreSQL data files that must survive container upgrades", category: "Named volume" },
              { text: "Uploaded user files for a self-hosted app on one server", category: "Named volume" },
              { text: "Your local src/ folder, so a dev server reloads on every save", category: "Bind mount" },
              { text: "An nginx.conf from your repository, mounted read-only", category: "Bind mount" },
              { text: "A temporary directory for session files that should vanish when the container stops", category: "tmpfs mount" },
              { text: "Scratch space for a container with a read-only root filesystem", category: "tmpfs mount" },
            ],
            explain:
              "Named volumes are Docker-managed and portable, ideal for data. Bind mounts tie a container to a specific host path, ideal for development and config. tmpfs lives in memory and vanishes when the container stops, ideal for scratch space and temporary files, though the host can still swap it to disk.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A developer runs `docker run -d -e POSTGRES_PASSWORD=example-not-a-real-password postgres:16` with no mounts, loads test data, then later runs `docker rm -f` on it and starts a new one the same way. The data is gone.",
              prompt: "Why, and what prevents it?",
              options: [
                "The new container got a new anonymous volume; mount a named volume at the data directory",
                "Postgres deletes its data when it receives SIGKILL; use docker stop instead",
                "The new container used a different password, so it can't see the old data",
                "docker rm -f also deletes the image, so the data went with it",
              ],
              answer: 0,
              feedback: [
                "Correct: the postgres image declares a volume, so Docker made an anonymous one for each container. The new container does not reuse the old one. A named volume is found again by name.",
                "SIGKILL can risk an unclean shutdown, but Postgres doesn't delete its data directory. The old files are in a volume that the new container doesn't use.",
                "Passwords don't make data invisible. The new container started with an empty data directory.",
                "docker rm removes containers, never images.",
              ],
              explain: "An anonymous volume is not reused when a container is recreated. After a plain docker rm it may still be on disk and recoverable, but only a named volume or a bind mount reliably connects the next container to the same data.",
            },
            {
              type: "single",
              prompt: "A container running as UID 1000 gets \"permission denied\" writing to a bind-mounted host folder owned by UID 501. Which fix is the most reasonable?",
              options: [
                "Run chmod -R 777 on the host folder",
                "Align the container user's UID with the folder owner, or use a named volume",
                "Run the container with --privileged so it can bypass file permission checks on mounts",
                "Add :rw to the mount so that Docker grants the container write access",
              ],
              answer: 1,
              feedback: [
                "777 makes the folder writable by every user and process. It hides the problem by removing protection.",
                "Correct: permission checks use numeric UIDs, so make them match, or let Docker manage ownership with a named volume.",
                "--privileged grants broad host capabilities and is a security risk; it is not a permissions fix.",
                "Mounts are writable by default. :rw doesn't change who owns the folder, so the same permission check fails.",
              ],
              explain: "File access in mounts is decided by numeric UIDs and permissions. Fix the mismatch rather than widening permissions.",
            },
          ],
          takeaways: [
            "Data in a container's writable layer is deleted with the container; put it in a volume.",
            "Named volumes for data, bind mounts for development and config, tmpfs for in-memory scratch.",
            "Mount permissions use numeric UIDs. Align them; never reach for chmod 777. Volumes are not backups.",
          ],
          resources: [
            { title: "Volumes", url: "https://docs.docker.com/engine/storage/volumes/", note: "Creating, using and backing up volumes" },
            { title: "Bind mounts", url: "https://docs.docker.com/engine/storage/bind-mounts/", note: "-v versus --mount and read-only mounts" },
          ],
        },
        {
          id: "container-networking",
          title: "Container networking and port publishing",
          objectives: [
            "Connect containers on a user-defined bridge network and reach them by name",
            "Distinguish container-to-container traffic from host-to-container traffic",
            "Diagnose port conflicts and \"connection refused\" errors between containers",
          ],
          body: `Two questions cover most container networking: *how does one container reach another?* and *how does my host reach a container?* They have different answers, and mixing them up is the source of most "connection refused" errors.

## Container to container: user-defined networks

Create a network and attach both containers to it:

\`\`\`bash
docker network create shopnet

docker run -d --name db --network shopnet \\
  -e POSTGRES_PASSWORD=example-not-a-real-password \\
  -v pgdata:/var/lib/postgresql/data postgres:16

docker run -d --name api --network shopnet \\
  -e DATABASE_URL=postgres://postgres:example-not-a-real-password@db:5432/postgres \\
  -p 127.0.0.1:8000:8000 orders-api:1.4.2
\`\`\`

On a **user-defined bridge network**, Docker runs an embedded DNS server, so the API resolves the hostname \`db\` to the database container's current IP address. Note what is *not* there: the database has no \`-p\`. The API reaches it over \`shopnet\` on port 5432 directly. Publishing ports is only for traffic coming from the host or beyond.

Container IP addresses change when containers are recreated, so always use names, never hard-coded IPs.

## The default bridge is different

If you omit \`--network\`, containers join the **default bridge** network. A common misconception is that containers there can find each other by name. They can't: name resolution between containers works on user-defined networks, not on the default bridge. Docker's documentation recommends user-defined bridges for this reason, and because they give you isolation: containers on \`shopnet\` can't reach containers on another network unless you connect them to it.

## Host to container: publishing

\`-p 127.0.0.1:8000:8000\` forwards the host's port 8000 to the container's port 8000. Remember from Module 1:

- host side first, container side second;
- without an IP, Docker publishes on all interfaces;
- inside a container, \`localhost\` is the container itself.

That last point produces a classic bug. An API container configured with \`DATABASE_URL=postgres://...@localhost:5432/...\` tries to connect to port 5432 *inside its own network namespace*, where nothing is listening, and gets "connection refused". The fix is the service name (\`db\`), not \`localhost\`.

## Container to host

Sometimes a container needs a service running on your host, such as a database you didn't containerise. Docker Desktop provides the special hostname \`host.docker.internal\` for this. On Linux Engine, add \`--add-host=host.docker.internal:host-gateway\` to get the same name. Use it for development only.

## Port conflicts

Only one process can listen on a given host IP, port and protocol. If something already uses host port 8000, a second \`-p 8000:8000\` fails with an error saying the port is already allocated or the address is already in use. Note the nuances:

- \`0.0.0.0:8000\` (all interfaces) conflicts with any other binding on port 8000.
- \`127.0.0.1:8000\` and \`192.168.1.20:8000\` can coexist because they are different addresses.
- TCP 53 and UDP 53 don't conflict; they are different protocols.
- Two containers can both listen on *container* port 8000 without any conflict, because each has its own network namespace. Only host ports collide.

To find who holds a port: \`docker ps --format '{{.Names}} {{.Ports}}'\` for containers, and \`lsof -i :8000\` (macOS and Linux) for host processes.

## Try it (statically checked)

\`\`\`bash
docker network create trynet
docker run -d --name web --network trynet nginx:alpine
docker run --rm --network trynet alpine wget -qO- http://web | head -n 4   # works: DNS by name
docker run --rm alpine wget -qO- -T 3 http://web                          # fails: default bridge, no name
docker rm -f web && docker network rm trynet
\`\`\`

The first client shares \`trynet\` with \`web\` and gets the nginx welcome page. The second runs on the default bridge and can't resolve the name.`,
          keyTerms: [
            { term: "Default bridge", definition: "The network containers join when no --network is given; containers on it are not resolvable by name." },
            { term: "Embedded DNS", definition: "Docker's built-in name server that resolves container and service names on user-defined networks." },
            { term: "host.docker.internal", definition: "A hostname that resolves to the host from inside containers on Docker Desktop (and on Linux with host-gateway)." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Detect host port conflicts",
            prompt: `Write \`findConflicts(bindings)\` that finds host port collisions. Each binding is \`{ name, hostIp, hostPort, protocol }\` (\`hostPort\` may be \`null\` for a random port, which never conflicts).

Two bindings conflict when they have the same \`hostPort\` **and** the same \`protocol\` **and** their IPs overlap: the IPs are equal, or either one is \`"0.0.0.0"\`.

Return an array of \`[nameA, nameB]\` pairs, in input order (A appears before B in the input). Return \`[]\` if none conflict.`,
            starter: `function findConflicts(bindings) {
  return [];
}`,
            solution: `function findConflicts(bindings) {
  const out = [];
  for (let i = 0; i < bindings.length; i++) {
    for (let j = i + 1; j < bindings.length; j++) {
      const a = bindings[i];
      const b = bindings[j];
      if (a.hostPort === null || b.hostPort === null) continue;
      if (a.hostPort !== b.hostPort || a.protocol !== b.protocol) continue;
      const overlap = a.hostIp === b.hostIp || a.hostIp === "0.0.0.0" || b.hostIp === "0.0.0.0";
      if (overlap) out.push([a.name, b.name]);
    }
  }
  return out;
}`,
            tests: [
              { name: "same port on all interfaces conflicts", check: `JSON.stringify(findConflicts([{name:"web",hostIp:"0.0.0.0",hostPort:8080,protocol:"tcp"},{name:"web2",hostIp:"0.0.0.0",hostPort:8080,protocol:"tcp"}])) === '[["web","web2"]]'` },
              { name: "0.0.0.0 overlaps a specific IP", check: `findConflicts([{name:"a",hostIp:"127.0.0.1",hostPort:5432,protocol:"tcp"},{name:"b",hostIp:"0.0.0.0",hostPort:5432,protocol:"tcp"}]).length === 1` },
              { name: "different specific IPs can share a port", check: `findConflicts([{name:"a",hostIp:"127.0.0.1",hostPort:80,protocol:"tcp"},{name:"b",hostIp:"192.168.1.20",hostPort:80,protocol:"tcp"}]).length === 0` },
              { name: "tcp and udp do not conflict", check: `findConflicts([{name:"dns-t",hostIp:"0.0.0.0",hostPort:53,protocol:"tcp"},{name:"dns-u",hostIp:"0.0.0.0",hostPort:53,protocol:"udp"}]).length === 0` },
              { name: "random host ports never conflict", check: `findConflicts([{name:"a",hostIp:"0.0.0.0",hostPort:null,protocol:"tcp"},{name:"b",hostIp:"0.0.0.0",hostPort:null,protocol:"tcp"}]).length === 0` },
              { name: "several pairs are reported in order", check: `JSON.stringify(findConflicts([{name:"x",hostIp:"0.0.0.0",hostPort:3000,protocol:"tcp"},{name:"y",hostIp:"127.0.0.1",hostPort:3000,protocol:"tcp"},{name:"z",hostIp:"127.0.0.1",hostPort:3000,protocol:"tcp"}])) === '[["x","y"],["x","z"],["y","z"]]'` },
            ],
            hints: ["Compare every pair once with two nested loops (j starts at i + 1)."],
          },
          check: [
            {
              type: "scenario",
              scenario: "An `api` container and a `db` container are both on the user-defined network `shopnet`. The API's config says `DB_HOST=localhost`, and its logs show `ECONNREFUSED 127.0.0.1:5432`. The database is healthy.",
              prompt: "What is the fix?",
              options: [
                "Publish the database with -p 5432:5432 so localhost works",
                "Set DB_HOST=db, the database container's name on shopnet",
                "Switch both containers to the default bridge network",
                "Restart the API so it rediscovers where the database is running on the network",
              ],
              answer: 1,
              feedback: [
                "Publishing exposes the database on the host, but inside the API container localhost is still the API container itself.",
                "Correct: on a user-defined network, Docker's DNS resolves the container name to the database.",
                "The default bridge doesn't resolve names, so this makes things worse.",
                "Restarting doesn't change where localhost points.",
              ],
              explain: "Inside a container, localhost is that container. Reach other containers by name on a shared user-defined network.",
            },
            {
              type: "single",
              prompt: "Two containers both listen on container port 3000. Can both run at the same time on one host?",
              options: [
                "No, because only one process per host can use port 3000",
                "Yes, as long as their published host ports differ (or they aren't published)",
                "Only if they are on different user-defined networks",
                "Only if one of them uses UDP",
              ],
              answer: 1,
              feedback: [
                "Each container has its own network namespace, so container ports never collide. Only host ports do.",
                "Correct: for example -p 3001:3000 and -p 3002:3000. Each container's port 3000 is in its own namespace.",
                "Networks don't matter for this; separate namespaces already prevent a collision.",
                "Protocol only matters when comparing host bindings.",
              ],
              explain: "Container ports live in per-container namespaces; conflicts only happen on host IP, port and protocol.",
            },
          ],
          takeaways: [
            "Put related containers on a user-defined network and connect by name; the default bridge has no name resolution.",
            "Publish ports only for traffic from the host; container-to-container traffic doesn't need -p.",
            "Inside a container, localhost is the container. Host port conflicts depend on IP, port and protocol.",
          ],
          resources: [
            { title: "Networking overview", url: "https://docs.docker.com/engine/network/", note: "Network drivers, DNS and published ports" },
            { title: "Bridge network driver", url: "https://docs.docker.com/engine/network/drivers/bridge/", note: "Default bridge versus user-defined bridges" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "`docker stop api` takes exactly 10 seconds every time and the app never logs its shutdown message. What is happening?",
            options: [
              "The app doesn't receive or handle SIGTERM, so Docker sends SIGKILL after the grace period",
              "docker stop always waits the full 10-second grace period before sending any signal, by design",
              "The container's logs are buffered and the message is lost on stop",
              "The app is shutting down correctly; the delay is Docker removing the container",
            ],
            answer: 0,
            feedback: [
              "Correct: a consistent 10-second stop means SIGTERM was ignored and SIGKILL ended the process.",
              "docker stop sends SIGTERM immediately and only waits if the process keeps running.",
              "Output written to stdout is captured as it happens; the more likely problem is that the handler never ran.",
              "docker stop doesn't remove containers; that's docker rm.",
            ],
            explain: "Handle SIGTERM in your app and use exec-form CMD (or --init) so the signal arrives.",
          },
          {
            type: "fill",
            prompt: "To print only a container's exit code, run `docker inspect --format '{{.State.____}}' job`.",
            accept: ["ExitCode"],
            explain: ".State.ExitCode holds the main process's exit status; .State.Status shows running, exited and so on.",
          },
          {
            type: "scenario",
            scenario: "Your team keeps the production database in a bind mount at `/home/deploy/pgdata` on a single server. A colleague proposes switching to a named volume.",
            prompt: "Which benefit of the named volume is real?",
            options: [
              "Named volumes are automatically backed up by Docker every night, so restores are easy",
              "Docker manages its location and ownership, and it works with docker volume tooling",
              "Named volumes are replicated to every Docker host on the network automatically, so a disk failure can't lose them",
              "Named volumes can't be deleted, which protects the data",
            ],
            answer: 1,
            feedback: [
              "Docker never backs up volumes for you; you still need a backup plan.",
              "Correct: volumes decouple data from host paths and are initialised with the image's ownership, avoiding many permission issues.",
              "The local volume driver stores data on one host. Replication needs other tooling.",
              "Volumes can be deleted with docker volume rm or compose down -v, permanently.",
            ],
            explain: "Named volumes are Docker-managed storage, not a backup or replication system.",
          },
          {
            type: "multi",
            prompt: "Which of these bindings can run at the same time on one host? Select all that can coexist with `-p 127.0.0.1:8080:80` (TCP).",
            options: [
              "-p 192.168.1.20:8080:80",
              "-p 8080:80/udp",
              "-p 8080:80",
              "-p 127.0.0.1:8080:3000",
              "-p 0.0.0.0:8080:9000",
            ],
            answers: [0, 1],
            feedback: [
              "Correct: a different specific host IP doesn't overlap 127.0.0.1.",
              "Correct: UDP and TCP on the same port don't conflict.",
              "Without an IP this binds 0.0.0.0, which overlaps 127.0.0.1 on TCP 8080.",
              "The container port differs, but the host IP, port and protocol are the same, so the second bind fails.",
              "0.0.0.0 includes 127.0.0.1. The container port differs, but the clash is on host port 8080.",
            ],
            explain: "Host bindings collide only when IP ranges overlap and port and protocol match.",
          },
          {
            type: "order",
            prompt: "A container fails right after starting. Order a sensible diagnosis.",
            items: [
              "docker ps -a to confirm it exited and see the exit code",
              "docker logs to read its output before it stopped",
              "docker inspect to check its command, environment and mounts",
              "Start the image with --entrypoint sh to explore the filesystem",
              "Fix the Dockerfile or configuration and recreate the container",
            ],
            explain: "Gather evidence from the cheapest sources first, explore only if needed, then fix the definition rather than the container.",
          },
          {
            type: "single",
            prompt: "Which network setup lets container `api` reach container `cache` using the hostname `cache`?",
            options: [
              "Both on the default bridge network that Docker creates at install time",
              "Both on the same user-defined bridge network",
              "Each published with -p so the host can route between them",
              "Each on its own user-defined network",
            ],
            answer: 1,
            feedback: [
              "The default bridge doesn't provide name resolution between containers.",
              "Correct: user-defined bridges have embedded DNS for container names.",
              "Publishing helps the host reach containers; it doesn't create names between containers.",
              "Separate networks are isolated from each other.",
            ],
            explain: "Shared user-defined network = DNS by container name.",
          },
        ],
      },
    },
    {
      id: "docker-compose",
      title: "Multi-container apps with Docker Compose",
      summary: "Describe whole applications in compose.yaml, start them in a reliable order with healthchecks, adapt them for development and production, and manage secrets and dependencies safely.",
      lessons: [
        {
          id: "compose-fundamentals",
          title: "Compose fundamentals: services, networks and volumes",
          objectives: [
            "Write a compose.yaml with several services, a named volume and environment settings",
            "Run, inspect and tear down a Compose project with the docker compose CLI",
            "Explain the default project network and how services find each other",
          ],
          body: `In Module 3 you started a database and an API by hand: a network, a volume, two long \`docker run\` commands with the right flags in the right order. That works once. **Docker Compose** turns it into a file you can commit, review and run with one command.

## A worked example

This \`compose.yaml\` describes an orders API with PostgreSQL and Redis:

\`\`\`yaml
name: orders

services:
  api:
    build: .
    image: orders-api:dev
    ports:
      - "127.0.0.1:8000:8000"
    environment:
      DATABASE_URL: postgres://orders:example-not-a-real-password@db:5432/orders
      REDIS_URL: redis://cache:6379/0
      LOG_LEVEL: info
    depends_on:
      - db
      - cache

  db:
    image: postgres:16
    environment:
      POSTGRES_USER: orders
      POSTGRES_DB: orders
      POSTGRES_PASSWORD: example-not-a-real-password
    volumes:
      - pgdata:/var/lib/postgresql/data

  cache:
    image: redis:7-alpine

volumes:
  pgdata:
\`\`\`

Reading it top to bottom:

- \`name\` sets the **project name**. Without it, Compose uses the directory name. Every container, network and volume is prefixed with it, so two projects don't collide.
- Each entry under \`services\` becomes one or more containers. \`build: .\` builds from the Dockerfile in this directory; adding \`image\` names the result.
- \`ports\` uses the same host:container syntax as \`-p\`. Only the API is published, and only on loopback.
- \`environment\` sets variables. The database URL uses the hostname \`db\`, the service name.
- \`depends_on\` makes Compose create and start \`db\` and \`cache\` before \`api\`. The next lesson explains why "started" is not the same as "ready".
- The top-level \`volumes\` key declares the named volume \`pgdata\`, which Compose creates as \`orders_pgdata\`.

The password in plain text is acceptable for a local throwaway example only. Lesson 4 of this module replaces it with a secret.

You don't need a \`version:\` key. It came from the old Compose file formats; current Compose implements the Compose Specification, ignores \`version\`, and prints a warning that it is obsolete.

## The default network

Compose creates one network per project, named \`orders_default\` here, and attaches every service to it. Because it's a user-defined network, each service is reachable by its **service name** through Docker's DNS. You get the networking from Module 3 without writing any of it.

## The everyday commands

\`\`\`bash
docker compose up -d --build     # build if needed, create and start everything in the background
docker compose ps                # services, state, health and ports
docker compose logs -f api       # follow one service's logs
docker compose exec db psql -U orders orders   # run a command in a running service
docker compose config            # print the fully resolved configuration
docker compose down              # stop and remove containers and the network
\`\`\`

\`docker compose down\` keeps named volumes, so your data survives. \`docker compose down -v\` also deletes them, which is how you reset a dev database, and how you lose data you meant to keep. Read the command twice before adding \`-v\`.

## Short names for long commands

Many teams wrap these commands in a \`Makefile\`, so everyone types \`make up\`. Each target is a name, a colon, then commands indented with a **tab**, not spaces:

\`\`\`makefile
.PHONY: up down logs test clean

up:
\tdocker compose up -d --build --wait

down:
\tdocker compose down

logs:
\tdocker compose logs -f api

# needs the Dockerfile stage named "test" from Module 2
test:
\tdocker build --target test --no-cache-filter test .

clean:
\t@printf 'Delete containers AND volumes? Type yes: '; read answer; \\
\tif [ "$$answer" = yes ]; then docker compose down -v; else echo Cancelled; fi
\`\`\`

\`.PHONY\` says these names are commands, not files. \`$$\` passes one \`$\` to the shell. \`clean\` asks before it deletes data.

## What up changes

A common misconception is that editing \`compose.yaml\` and running \`docker compose up\` again restarts everything. Compose compares the desired configuration with what is running and **recreates only the services whose configuration changed**. For code changes in a built service, you also need \`--build\`; otherwise the old image is reused.

## Try it (statically checked; YAML parsed)

1. In a throwaway folder, save the file above, replacing \`api\` with \`image: nginx:alpine\` and \`ports: ["127.0.0.1:8000:80"]\` so you don't need a Dockerfile.
2. Run \`docker compose up -d\`, then \`docker compose ps\`: three services running.
3. Run \`docker compose exec api ping -c 1 cache\`. A reply from an address on the project network proves the service name \`cache\` resolved through Docker's DNS.
4. Run \`docker compose down -v\` to remove everything, including the throwaway volume.`,
          keyTerms: [
            { term: "Compose project", definition: "The set of containers, networks and volumes Compose manages together under one project name." },
            { term: "Service", definition: "A named entry in compose.yaml describing how to run one component; it becomes one or more containers." },
            { term: "docker compose config", definition: "Prints the final, merged and interpolated configuration Compose will use." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Compute a start-up order",
            prompt: `Compose starts services after the services they depend on. Write \`startup_order(services)\`, where \`services\` maps each service name to a list of the names it depends on.

- Return a list in which every service appears after all its dependencies.
- When several services are ready at the same time, take them in alphabetical order (so the result is deterministic).
- If the dependencies contain a cycle, raise \`ValueError\`.`,
            starter: `def startup_order(services):
    return sorted(services)`,
            solution: `def startup_order(services):
    remaining = {name: set(deps) for name, deps in services.items()}
    order = []
    while remaining:
        ready = sorted(n for n, deps in remaining.items() if not deps)
        if not ready:
            raise ValueError("dependency cycle")
        first = ready[0]
        order.append(first)
        del remaining[first]
        for deps in remaining.values():
            deps.discard(first)
    return order`,
            tests: [
              { name: "api starts after db and cache", check: `startup_order({"api": ["db", "cache"], "db": [], "cache": []}) == ["cache", "db", "api"]` },
              { name: "chains are respected", check: `startup_order({"web": ["api"], "api": ["db"], "db": []}) == ["db", "api", "web"]` },
              { name: "independent services are alphabetical", check: `startup_order({"b": [], "a": [], "c": []}) == ["a", "b", "c"]` },
              { name: "ties are broken alphabetically at each step", check: `startup_order({"worker": ["db"], "api": ["db"], "db": [], "zz": []}) == ["db", "api", "worker", "zz"]` },
              { name: "always take the first ready service alphabetically", check: `startup_order({"a": ["z"], "b": [], "z": []}) == ["b", "z", "a"]` },
              { name: "cycles raise ValueError", check: `exec("try:\\n    startup_order({'a': ['b'], 'b': ['a']})\\n    _cyc = False\\nexcept ValueError:\\n    _cyc = True", globals()) or _cyc` },
            ],
            hints: [
              "Repeatedly pick the alphabetically first service whose dependencies have all started.",
              "If no service is ready but some remain, there is a cycle.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "After `docker compose down`, you run `docker compose up -d` again. Is the PostgreSQL data in the named volume still there?",
              options: [
                "No, because down removes every resource the project created",
                "Yes, because down keeps named volumes unless you add -v",
                "Only if the database container was stopped gracefully first",
                "No, because Compose recreates the volume with a new name on each up",
              ],
              answer: 1,
              feedback: [
                "down removes containers and networks, but deliberately keeps named volumes.",
                "Correct: only docker compose down -v (or docker volume rm) deletes named volumes.",
                "Graceful shutdown protects data integrity, but the volume's survival doesn't depend on it.",
                "The volume name is derived from the project and volume names, so it is the same each time.",
              ],
              explain: "Named volumes outlive containers and docker compose down. Use -v only when you really want to delete data.",
            },
            {
              type: "scenario",
              scenario: "You change a route in the API's source code and run `docker compose up -d`. Compose reports every service as \"Running\" and your change doesn't appear.",
              prompt: "What is missing?",
              options: [
                "The --build flag, so Compose rebuilds the api image from the changed source",
                "A docker compose down first, because up never updates running services",
                "The -v flag, so Compose re-reads the source files from the volume",
                "A version: key at the top of compose.yaml so Compose detects changes",
              ],
              answer: 0,
              feedback: [
                "Correct: without --build, Compose reuses the existing image. With it, the image is rebuilt and the api container recreated.",
                "up does recreate services whose configuration changed. The configuration didn't change here; the source did.",
                "-v on down deletes volumes; it has nothing to do with rebuilding, and the code lives in the image.",
                "The version key is obsolete and ignored.",
              ],
              explain: "Compose detects configuration changes on its own; source changes need a rebuild with --build.",
            },
          ],
          takeaways: [
            "compose.yaml records services, networks and volumes as reviewable code; one command starts the whole app.",
            "Each project gets a default network where services reach each other by service name.",
            "down keeps named volumes; down -v deletes them. Use up --build after source changes.",
          ],
          resources: [
            { title: "Compose file reference: services", url: "https://docs.docker.com/reference/compose-file/services/", note: "Every service attribute" },
            { title: "docker compose CLI reference", url: "https://docs.docker.com/reference/cli/docker/compose/", note: "up, down, ps, logs, exec and config" },
          ],
        },
        {
          id: "healthchecks-and-startup-order",
          title: "Healthchecks and reliable start-up order",
          objectives: [
            "Explain why depends_on alone does not wait for a service to be ready",
            "Write healthchecks for a database, a cache and an HTTP service",
            "Combine depends_on conditions with application-level retries",
          ],
          body: `With plain \`depends_on\`, Compose starts the database container before the API. But "the container started" only means the process launched. PostgreSQL may need several seconds to initialise its data directory before it accepts connections. If the API connects immediately, it fails, and if it doesn't retry, it exits. This race is behind many "it works on the second \`up\`" complaints.

## Healthchecks

A **healthcheck** is a command Docker runs inside the container on a schedule. Exit code 0 means healthy; 1 means unhealthy. The container's health status starts as \`starting\`, becomes \`healthy\` after a passing check, and becomes \`unhealthy\` after a number of consecutive failures.

\`\`\`yaml
name: orders

services:
  db:
    image: postgres:16
    environment:
      POSTGRES_USER: orders
      POSTGRES_DB: orders
      POSTGRES_PASSWORD: example-not-a-real-password
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -h 127.0.0.1 -U orders -d orders"]
      interval: 5s
      timeout: 3s
      retries: 5
      start_period: 10s

  cache:
    image: redis:7-alpine
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 5s
      timeout: 3s
      retries: 5

  api:
    build: .
    depends_on:
      db:
        condition: service_healthy
      cache:
        condition: service_healthy
\`\`\`

Why \`-h 127.0.0.1\`? On its first run, the Postgres image starts a temporary server that listens only on a Unix socket while it sets up the database. Without \`-h\`, \`pg_isready\` uses that socket and can report ready too early. Checking over TCP avoids that.

The fields, with the defaults from the Dockerfile reference:

| Field | Meaning | Default |
|---|---|---|
| \`interval\` | Time between checks | 30s |
| \`timeout\` | How long one check may take before it counts as failed | 30s |
| \`retries\` | Consecutive failures needed to become unhealthy | 3 |
| \`start_period\` | Grace time for initialisation; failures in it don't count towards retries | 0s |

\`CMD\` runs the program directly (exec form); \`CMD-SHELL\` runs the string through the container's shell, which you need for pipes or \`||\`. Note one start-period detail: if a check *succeeds* during the start period, the container counts as started and failures from then on do count.

## Conditions on depends_on

The long form of \`depends_on\` accepts a \`condition\`:

- \`service_started\` (the default): wait until the dependency's container has started.
- \`service_healthy\`: wait until its healthcheck reports healthy.
- \`service_completed_successfully\`: wait until it has *exited* with code 0, which suits one-off jobs such as database migrations.

\`\`\`yaml
services:
  migrate:
    build: .
    command: ["python", "-m", "app.migrate"]
    depends_on:
      db:
        condition: service_healthy
  api:
    build: .
    depends_on:
      migrate:
        condition: service_completed_successfully
\`\`\`

\`docker compose up -d --wait\` goes one step further and waits until services are running and healthy before returning, which is useful in scripts and CI.

## Healthchecks for your own service

For an HTTP API, check a cheap endpoint such as \`/healthz\` that returns 200 when the app can serve requests. Remember that slim and distroless images may not include \`curl\` or \`wget\`. Use what the image has, for example the runtime itself:

\`\`\`yaml
services:
  api:
    build: .
    healthcheck:
      test: ["CMD", "python", "-c", "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8000/healthz', timeout=2)"]
      interval: 10s
      timeout: 3s
      retries: 3
\`\`\`

If the request raises an exception, Python exits with a non-zero code and the check fails.

## Healthchecks don't replace retries

A common misconception is that \`service_healthy\` makes the app's own connection handling unnecessary. It only orders *start-up*. Databases restart, networks blip, and in production platforms often don't honour Compose's \`depends_on\` at all. Your application should still retry connections with a backoff and fail clearly after a limit:

\`\`\`python
import time

def connect_with_retry(connect, errors=(OSError,), attempts=6, delay=0.5):
    """Call connect() until it works, doubling the wait after each failure."""
    for attempt in range(1, attempts + 1):
        try:
            return connect()
        except errors as error:
            if attempt == attempts:
                raise RuntimeError("database unreachable, giving up") from error
            time.sleep(delay)
            delay *= 2
\`\`\`

Pass your database driver's connection error in \`errors\`. Use the function whenever the app opens a connection, not only at start-up, so it also survives a database restart. Use healthchecks for orderly start-up and visible status, and retries for resilience.

## Try it (statically checked; YAML parsed)

Save the first example in a throwaway folder, replacing \`build: .\` under \`api\` with \`image: nginx:alpine\` so you don't need a Dockerfile. Start it with \`docker compose up -d\` and, in a second terminal, run \`docker compose ps\` a few times: \`db\` shows \`(health: starting)\` and then \`(healthy)\`, and \`api\` only starts once both dependencies are healthy. Then run \`docker inspect --format '{{json .State.Health}}' orders-db-1\` (the container name is project-service-index) to see the log of recent check results. Clean up with \`docker compose down -v\`.`,
          keyTerms: [
            { term: "Health status", definition: "starting, healthy or unhealthy: the result of a container's healthcheck history." },
            { term: "start_period", definition: "Initial grace time during which failing healthchecks don't count towards retries." },
            { term: "service_healthy", definition: "A depends_on condition that waits until the dependency's healthcheck reports healthy." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Simulate a health status",
            prompt: `Write \`healthStatus(results, retries, startPeriodChecks)\` that returns the health status after a sequence of check results.

- \`results\` is an array of booleans (true = check passed), in order.
- The status starts as \`"starting"\`.
- A passing check sets the status to \`"healthy"\` and resets the consecutive-failure count.
- A failing check during the start period (its index is below \`startPeriodChecks\`) is **not counted**, unless a check has already passed.
- Otherwise a failure increases the consecutive-failure count; when it reaches \`retries\`, the status becomes \`"unhealthy"\`.`,
            starter: `function healthStatus(results, retries, startPeriodChecks) {
  return "starting";
}`,
            solution: `function healthStatus(results, retries, startPeriodChecks) {
  let status = "starting";
  let failures = 0;
  let started = false;
  results.forEach((ok, i) => {
    if (ok) {
      status = "healthy";
      failures = 0;
      started = true;
      return;
    }
    if (i < startPeriodChecks && !started) return;
    failures += 1;
    if (failures >= retries) status = "unhealthy";
  });
  return status;
}`,
            tests: [
              { name: "no checks yet means starting", check: `healthStatus([], 3, 0) === "starting"` },
              { name: "one pass is healthy", check: `healthStatus([false, true], 3, 0) === "healthy"` },
              { name: "retries consecutive failures is unhealthy", check: `healthStatus([true, false, false, false], 3, 0) === "unhealthy"` },
              { name: "a pass resets the failure count", check: `healthStatus([false, false, true, false, false], 3, 0) === "healthy"` },
              { name: "failures inside the start period are ignored", check: `healthStatus([false, false, false, false], 3, 3) === "starting"` },
              { name: "after a pass, start-period failures count", check: `healthStatus([true, false, false, false], 3, 10) === "unhealthy"` },
              { name: "fewer failures than retries stays starting", check: `healthStatus([false, false], 3, 0) === "starting"` },
            ],
            hints: ["Track three things: the status, the consecutive failures, and whether any check has passed."],
          },
          check: [
            {
              type: "single",
              prompt: "An API service uses `depends_on: [db]` (short form). On a fresh `docker compose up`, the API often crashes with \"connection refused\" and works after a restart. Why?",
              options: [
                "It only waits for the db container to start, not for Postgres to be ready",
                "The short form doesn't create any ordering between the two services at all",
                "Postgres refuses the first connection from every new client by design",
                "Compose starts services in alphabetical order, so api always starts before db regardless of depends_on",
              ],
              answer: 0,
              feedback: [
                "Correct: started is not ready. Add a db healthcheck and condition: service_healthy, and make the API retry.",
                "The short form does order creation and start; it just doesn't wait for readiness.",
                "Postgres has no such behaviour; it simply isn't listening yet during initialisation.",
                "Compose respects depends_on ordering; alphabetical order isn't the rule.",
              ],
              explain: "Use healthchecks with service_healthy for start-up order, plus retries in the app for resilience.",
            },
            {
              type: "fill",
              prompt: "A migrations service must finish with exit code 0 before the API starts. The API's depends_on entry for it uses `condition: service_____` (complete the condition).",
              accept: ["completed_successfully", "service_completed_successfully"],
              explain: "service_completed_successfully waits for the dependency to exit with status 0, which suits one-off jobs.",
            },
          ],
          takeaways: [
            "depends_on without a condition orders start-up but doesn't wait for readiness.",
            "Healthchecks report starting, healthy or unhealthy; tune interval, timeout, retries and start_period.",
            "Use service_healthy or service_completed_successfully for order, and connection retries in the app for resilience.",
          ],
          resources: [
            { title: "Control startup order in Compose", url: "https://docs.docker.com/compose/how-tos/startup-order/", note: "depends_on conditions and healthchecks" },
            { title: "Dockerfile HEALTHCHECK", url: "https://docs.docker.com/reference/dockerfile/#healthcheck", note: "Healthcheck options and their defaults" },
          ],
        },
        {
          id: "dev-and-prod-overrides",
          title: "Development and production overrides",
          objectives: [
            "Use compose.override.yaml and multiple -f files to adapt one application to several environments",
            "Predict how Compose merges single-value, multi-value and keyed attributes",
            "Use profiles to include optional services only when needed",
          ],
          body: `Development and production want different things from the same application. In development you want source code mounted for live reload, debug logging, a database port you can reach from your laptop, and maybe a database admin UI. In production you want none of that: a fixed image, no source mounts, restart policies and resource limits. Copying \`compose.yaml\` into two diverging files invites drift. Compose offers layering instead.

## The automatic override file

When you run \`docker compose up\` with no \`-f\` option, Compose reads \`compose.yaml\` **and**, if it exists, \`compose.override.yaml\`, merging the second on top of the first. A common pattern: \`compose.yaml\` holds what every environment shares, and \`compose.override.yaml\` holds development conveniences.

\`\`\`yaml
# compose.yaml: shared by every environment
services:
  api:
    image: ghcr.io/example-org/orders-api:1.4.2
    environment:
      LOG_LEVEL: info
    ports:
      - "127.0.0.1:8000:8000"
\`\`\`

\`\`\`yaml
# compose.override.yaml: local development only
services:
  api:
    build: .
    image: orders-api:dev
    environment:
      LOG_LEVEL: debug
      RELOAD: "true"
    volumes:
      - ./src:/app/src
    ports:
      - "127.0.0.1:9229:9229"
\`\`\`

## How merging works

Docker's documentation on merging Compose files describes three behaviours:

- **Single-value attributes** such as \`image\` and \`command\` are **replaced** by the later file. Here \`image\` becomes \`orders-api:dev\`.
- **Multi-value attributes** \`ports\`, \`expose\`, \`external_links\`, \`dns\`, \`dns_search\` and \`tmpfs\` are **concatenated**. The API ends up publishing both 8000 and 9229.
- **Keyed attributes** are **merged by key**, with the later file winning on a clash: \`environment\` and \`labels\` by variable or label name, and \`volumes\` and \`devices\` by the mount path inside the container. \`LOG_LEVEL\` becomes \`debug\` and \`RELOAD\` is added.

A common misconception is that the override file *replaces* the whole service definition. It doesn't: it merges into it. That is why a port published in \`compose.yaml\` can't be removed by simply leaving it out of the override; Compose concatenates ports. To change a list like this from the override, tag it: \`ports: !reset []\` clears it, and \`ports: !override\` followed by a new list replaces it. Better still, keep anything that varies between environments out of the base file.

## Explicit files for other environments

With \`-f\`, Compose reads only the files you list, in order, and the automatic override is **not** loaded:

\`\`\`bash
docker compose -f compose.yaml -f compose.prod.yaml up -d
docker compose -f compose.yaml -f compose.prod.yaml config   # check the merged result first
\`\`\`

\`\`\`yaml
# compose.prod.yaml
services:
  api:
    restart: unless-stopped
    environment:
      LOG_LEVEL: warn
\`\`\`

Always run \`docker compose config\` with the same \`-f\` list before deploying: it prints the merged, interpolated result, so you review what will actually run rather than predicting it in your head.

## Profiles for optional services

Some services are only useful sometimes: a database UI, a load generator, a docs server. Give them a **profile** and they won't start unless that profile is enabled:

\`\`\`yaml
services:
  adminer:
    image: adminer
    profiles: ["tools"]
    ports:
      - "127.0.0.1:8081:8080"
\`\`\`

\`\`\`bash
docker compose up -d                    # adminer is not started
docker compose --profile tools up -d    # adminer starts along with the core services
\`\`\`

Services without a \`profiles\` key always start.

## Variables in the Compose file

Compose interpolates \`\${VAR}\` from your shell and from a \`.env\` file next to \`compose.yaml\`. \`\${TAG:-latest}\` provides a default; \`\${DB_PASSWORD:?set DB_PASSWORD}\` stops with an error if the variable is unset or empty. Compose's documentation lists the precedence for container environment variables, from highest: \`docker compose run -e\`, then \`environment\` or \`env_file\` values interpolated from your shell or \`.env\`, then plain \`environment\` values, then \`env_file\`, then the image's \`ENV\`.

## Try it (statically checked; YAML parsed)

Save the two files above in a throwaway folder and run \`docker compose config\`. The output shows one merged \`api\` service with the dev image, \`LOG_LEVEL: debug\`, both port mappings and the bind mount. Then run \`docker compose -f compose.yaml config\` and compare: the override is gone because you passed \`-f\`.`,
          keyTerms: [
            { term: "Override file", definition: "compose.override.yaml, merged automatically on top of compose.yaml when no -f option is given." },
            { term: "Profile", definition: "A label on a service so it starts only when that profile is enabled with --profile." },
            { term: "Interpolation", definition: "Substituting \${VAR} values from the shell or .env into the Compose file before it is used." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Merge a service override",
            prompt: `Write \`mergeService(base, override)\` that applies these documented Compose merge rules to one service (plain objects):

- \`image\` and \`command\`: the override's value **replaces** the base value when present.
- \`ports\` and \`expose\`: arrays are **concatenated** (base first).
- \`environment\` and \`labels\`: objects **merged by key**, override wins.
- \`volumes\`: strings like \`"./src:/app/src"\` or \`"pgdata:/data:ro"\`, merged by the **container path** (the second colon-separated field). An override entry replaces a base entry with the same container path in its position; new ones are appended.
- Any other key: the override's value replaces the base value.

Do not modify the input objects.`,
            starter: `function mergeService(base, override) {
  return { ...base, ...override };
}`,
            solution: `function mergeService(base, override) {
  const out = { ...base };
  const target = (v) => v.split(":")[1];
  for (const [key, value] of Object.entries(override)) {
    if (key === "ports" || key === "expose") {
      out[key] = [...(base[key] || []), ...value];
    } else if (key === "environment" || key === "labels") {
      out[key] = { ...(base[key] || {}), ...value };
    } else if (key === "volumes") {
      const merged = [...(base.volumes || [])];
      for (const v of value) {
        const idx = merged.findIndex((b) => target(b) === target(v));
        if (idx === -1) merged.push(v);
        else merged[idx] = v;
      }
      out.volumes = merged;
    } else {
      out[key] = value;
    }
  }
  return out;
}`,
            tests: [
              { name: "image is replaced", check: `mergeService({image:"a:1"}, {image:"a:dev"}).image === "a:dev"` },
              { name: "ports are concatenated", check: `JSON.stringify(mergeService({ports:["8000:8000"]}, {ports:["9229:9229"]}).ports) === '["8000:8000","9229:9229"]'` },
              { name: "environment is merged by key", check: `JSON.stringify(mergeService({environment:{LOG_LEVEL:"info",PORT:"8000"}}, {environment:{LOG_LEVEL:"debug",RELOAD:"true"}}).environment) === '{"LOG_LEVEL":"debug","PORT":"8000","RELOAD":"true"}'` },
              { name: "labels are merged by key", check: `JSON.stringify(mergeService({labels:{team:"orders",tier:"web"}}, {labels:{tier:"dev"}}).labels) === '{"team":"orders","tier":"dev"}'` },
              { name: "expose is concatenated", check: `JSON.stringify(mergeService({expose:["8000"]}, {expose:["9000"]}).expose) === '["8000","9000"]'` },
              { name: "volumes merge by container path", check: `JSON.stringify(mergeService({volumes:["pgdata:/data","./a:/cfg:ro"]}, {volumes:["./local:/data","./x:/extra"]}).volumes) === '["./local:/data","./a:/cfg:ro","./x:/extra"]'` },
              { name: "base-only keys are kept", check: `mergeService({image:"a", restart:"no"}, {image:"b"}).restart === "no"` },
              { name: "inputs are not mutated", check: `(() => { const b = {ports:["1:1"], environment:{A:"1"}}; mergeService(b, {ports:["2:2"], environment:{A:"2"}}); return b.ports.length === 1 && b.environment.A === "1"; })()` },
              { name: "the base volumes array is not mutated", check: `(() => { const b = {volumes:["pgdata:/data"]}; mergeService(b, {volumes:["./local:/data","./x:/extra"]}); return JSON.stringify(b.volumes) === '["pgdata:/data"]'; })()` },
            ],
            hints: ["Start from a shallow copy of base, then handle each override key by its rule.", "For volumes, split on ':' and compare index 1."],
          },
          check: [
            {
              type: "scenario",
              scenario: "`compose.yaml` publishes `\"8000:8000\"` for api. A developer adds `ports: [\"127.0.0.1:8000:8000\"]` in `compose.override.yaml` to stop exposing the port on the LAN. `docker compose up` now fails with a port allocation error.",
              prompt: "Why?",
              options: [
                "ports are concatenated, so both bindings are requested and they overlap",
                "The override file is ignored because ports can't appear in it",
                "127.0.0.1 bindings require the --profile flag",
                "Compose replaces the base ports with the override, and 127.0.0.1 is invalid there",
              ],
              answer: 0,
              feedback: [
                "Correct: Compose concatenates ports, so the service asks for 0.0.0.0:8000 and 127.0.0.1:8000 at once. Move the binding out of the base file, or replace the list with ports: !override.",
                "Overrides can contain ports; that's why the clash happens.",
                "Profiles control which services start, not which addresses are allowed.",
                "ports are concatenated, not replaced, and 127.0.0.1 is a valid host IP.",
              ],
              explain: "Multi-value attributes such as ports are concatenated when files are merged. Keep environment-specific bindings out of the base file.",
            },
            {
              type: "single",
              prompt: "You run `docker compose -f compose.yaml -f compose.prod.yaml up -d`. Is `compose.override.yaml` applied?",
              options: [
                "Yes, it is always applied last",
                "No, because with -f Compose reads only the files you list",
                "Yes, but only its environment section",
                "Only if it is listed in compose.prod.yaml",
              ],
              answer: 1,
              feedback: [
                "The override file is automatic only when no -f is given.",
                "Correct: passing -f switches off the automatic override; list it explicitly if you want it.",
                "Compose doesn't partially apply files.",
                "compose.prod.yaml doesn't list the override. Compose has a separate include element for loading other files, but the automatic override is off whenever you pass -f.",
              ],
              explain: "Automatic override loading happens only without -f. Verify the result with docker compose config.",
            },
          ],
          takeaways: [
            "Keep shared settings in compose.yaml and layer environment-specific ones with overrides or -f files.",
            "Merging replaces single values, concatenates ports and similar lists, and merges environment, labels and volumes by key.",
            "Profiles keep optional tools out of the default up; docker compose config shows what will really run.",
          ],
          resources: [
            { title: "Merge Compose files", url: "https://docs.docker.com/compose/how-tos/multiple-compose-files/merge/", note: "The documented merge rules" },
            { title: "Using profiles with Compose", url: "https://docs.docker.com/compose/how-tos/profiles/", note: "Enabling optional services" },
            { title: "Environment variables precedence", url: "https://docs.docker.com/compose/how-tos/environment-variables/envvars-precedence/", note: "Which value wins" },
          ],
        },
        {
          id: "secrets-config-and-dependencies",
          title: "Secrets, configuration and dependency pinning",
          objectives: [
            "Keep secrets out of images, Compose files and Git using Compose secrets and build secrets",
            "Recognise Dockerfile patterns that leak secrets",
            "Pin application dependencies, base images and service images for reproducible builds",
          ],
          body: `Two problems in this lesson look different but share a root cause: things that change behaviour without anyone reviewing them. A secret baked into an image can be read by anyone who pulls it. An unpinned dependency can change what you ship without a single line of your code changing.

## Where secrets must never go

- **The image.** \`ENV\`, \`ARG\` values used in steps, and files copied in with \`COPY\` all ship to everyone who pulls the image. Deleting a file in a later layer doesn't remove it, as you saw in Module 2.
- **Git.** A committed \`.env\` or \`compose.yaml\` with real passwords stays in history even after you delete it. Commit an \`.env.example\` with dummy values instead, and list real files in \`.gitignore\` and \`.dockerignore\`.
- **Logs and error pages.** Don't print the environment at start-up.

If a secret leaks, removing it is not enough. **Rotate it**: issue a new credential and revoke the old one. For Postgres, changing the secret file isn't enough: the image reads it only when the data directory is empty. Change the password in the database first, for example with \`\\password orders\` in \`psql\`, then update the file and recreate the services that read it.

## Run-time secrets with Compose

Compose secrets mount a value as a **file** inside the container, by default at \`/run/secrets/<name>\`, rather than as an environment variable:

\`\`\`yaml
services:
  db:
    image: postgres:16
    environment:
      POSTGRES_USER: orders
      POSTGRES_DB: orders
      POSTGRES_PASSWORD_FILE: /run/secrets/db_password
    secrets:
      - db_password

  api:
    build: .
    environment:
      DB_PASSWORD_FILE: /run/secrets/db_password
    secrets:
      - db_password

secrets:
  db_password:
    file: ./secrets/db_password.txt
\`\`\`

The official Postgres image supports the \`_FILE\` convention: it reads the password from the file named in \`POSTGRES_PASSWORD_FILE\`. Your own app can do the same:

\`\`\`python
import os
from pathlib import Path

def read_secret(name: str) -> str:
    """Read NAME from the file in NAME_FILE, falling back to the NAME variable."""
    path = os.environ.get(f"{name}_FILE")
    if path:
        return Path(path).read_text().strip()
    value = os.environ.get(name)
    if value is None:
        raise RuntimeError(f"{name} or {name}_FILE must be set")
    return value
\`\`\`

\`secrets/db_password.txt\` lives only on the machine running Compose. List \`secrets/\` in both \`.gitignore\` and \`.dockerignore\`: the folder sits inside the build context, so \`COPY . .\` would otherwise bake the password into an image layer. Only services that list the secret can read it, and it never appears in \`docker inspect\`'s environment list.

:::warning Permission denied on a secret file
Compose bind-mounts a file-based secret, so the file keeps its host owner and permissions, and Compose ignores \`uid\`, \`gid\` and \`mode\` for it. On a Linux host, an API running as UID 10001 can't read a file that only UID 1000 may read. Run the API as the file's owner, for example with \`user:\` in Compose, or give the container's UID or group read access. Compose applies those three settings only to secrets with an \`environment:\` source, and current versions refuse that source in a service with \`read_only: true\`.
:::

## Check the image for a leaked secret

\`docker inspect\` and \`docker history\` show settings and commands, not the files in each layer. Listing the final filesystem misses a file that a later step deleted. So save the image and search every layer for the secret itself:

\`\`\`bash
check="\$(mktemp -d)"     # outside the build context
docker image save -o "\$check/image.tar" orders-api:dev
mkdir "\$check/image" && tar -xf "\$check/image.tar" -C "\$check/image"
find "\$check/image" -type f | while read -r part; do
  tar -tf "\$part" 2>/dev/null | grep -E '(^|/)(secrets/|\\.env\$)'
  { cat "\$part"; tar -xOf "\$part" 2>/dev/null; } |
    grep -aFf secrets/db_password.txt >/dev/null && echo "LEAK in \$part"
done
rm -rf "\${check:?}"     # the folder mktemp made; :? stops if the name is empty
\`\`\`

It should print nothing, not even an error. A path means a \`secrets/\` folder or \`.env\` file is in a layer; \`LEAK\` means the password is. The password file must hold one line, with no blank lines.

## Build-time secrets

Sometimes the *build* needs a credential, such as a token for a private package registry. Use a **build secret**: BuildKit mounts it for a single \`RUN\` step, and it is not stored in any layer.

\`\`\`dockerfile
# syntax=docker/dockerfile:1
FROM node:26-slim
WORKDIR /app
COPY package.json package-lock.json ./
RUN --mount=type=secret,id=npmrc,target=/root/.npmrc npm ci --omit=dev
COPY . .
\`\`\`

\`\`\`bash
docker build --secret id=npmrc,src="\$HOME/.npmrc" -t orders-api:dev .
\`\`\`

Without \`target\`, the secret is mounted at \`/run/secrets/<id>\`. A common misconception is that \`ARG NPM_TOKEN\` plus \`--build-arg\` is just as good. It isn't: build argument values can be recovered from the image's history and build metadata, which is exactly what build secrets avoid.

## Pinning dependencies

Reproducible builds need every input pinned:

| Input | Pin with | Update with |
|---|---|---|
| App packages | A lockfile (\`package-lock.json\`, \`poetry.lock\`) or \`requirements.txt\` with exact versions, ideally hashes; install with \`npm ci\` or \`pip install --require-hashes\` | Dependency update pull requests |
| Base image | A specific tag, plus a digest for exact bytes | Dependabot or Renovate proposals |
| Service images in Compose | A specific tag such as \`postgres:16.16\`, not \`postgres\` or \`latest\` | The same, reviewed and tested |

\`npm ci\` fails if \`package-lock.json\` and \`package.json\` disagree, instead of silently rewriting the lock as \`npm install\` can. Pinning without updating, however, just freezes old vulnerabilities in place. Pair every pin with an automated, reviewed update process. GitHub's Dependabot can propose updates for ecosystems including npm, pip and Docker base images, configured with a small \`.github/dependabot.yml\` file.

## Try it (statically checked; YAML parsed)

In a throwaway folder, create \`secrets/db_password.txt\` containing \`example-not-a-real-password\`, add \`secrets/\` to \`.gitignore\` and \`.dockerignore\`, and start the \`db\` service above with \`docker compose up -d db\`. Then compare \`docker compose exec db cat /run/secrets/db_password\` (the file is there) with \`docker compose exec db env | grep POSTGRES\` (no password in the environment, only the \`_FILE\` path). Finish with \`docker compose down -v\`.`,
          keyTerms: [
            { term: "Compose secret", definition: "A value Compose mounts as a file, by default under /run/secrets/, only into services that request it." },
            { term: "Build secret", definition: "A credential BuildKit mounts for one RUN step without storing it in any image layer." },
            { term: "_FILE convention", definition: "Reading a setting from the file whose path is in NAME_FILE, instead of from NAME directly." },
            { term: "Secret rotation", definition: "Replacing a credential with a new one and revoking the old one, required after any leak." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Lint a Dockerfile for secret leaks",
            prompt: `Write \`find_leaks(dockerfile)\` that returns a sorted list of **1-based line numbers** that leak secrets, using these rules:

- An \`ENV\` or \`ARG\` line whose variable name contains \`PASSWORD\`, \`SECRET\`, \`TOKEN\` or \`KEY\` (case-insensitive) **and** assigns a non-empty value with \`=\`. (\`ARG NPM_TOKEN\` with no value is not flagged by this rule.)
- A \`COPY\` or \`ADD\` line whose arguments include a source named \`.env\`, a source ending in \`.pem\`, or a source named \`id_rsa\`.

Instructions are case-insensitive. Ignore comment lines starting with \`#\`. Assume one instruction per line and the \`NAME=value\` form for ENV.`,
            starter: `def find_leaks(dockerfile):
    return []`,
            solution: `def find_leaks(dockerfile):
    leaks = []
    for number, raw in enumerate(dockerfile.splitlines(), start=1):
        line = raw.strip()
        if not line or line.startswith("#"):
            continue
        parts = line.split()
        op = parts[0].upper()
        args = parts[1:]
        if op in ("ENV", "ARG"):
            for arg in args:
                if "=" not in arg:
                    continue
                name, value = arg.split("=", 1)
                if value and any(w in name.upper() for w in ("PASSWORD", "SECRET", "TOKEN", "KEY")):
                    leaks.append(number)
                    break
        elif op in ("COPY", "ADD"):
            sources = [a for a in args[:-1] if not a.startswith("--")]
            if any(s == ".env" or s.endswith(".pem") or s == "id_rsa" for s in sources):
                leaks.append(number)
    return leaks`,
            tests: [
              { name: "ENV with a token value is flagged", check: `find_leaks("FROM python:3.12-slim\\nENV API_TOKEN=example-not-a-real-token") == [2]` },
              { name: "ARG without a value is not flagged", check: `find_leaks("ARG NPM_TOKEN\\nRUN echo hi") == []` },
              { name: "ARG with a default secret is flagged", check: `find_leaks("arg db_password=example") == [1]` },
              { name: "harmless ENV is fine", check: `find_leaks("ENV LOG_LEVEL=info PORT=8000") == []` },
              { name: "copying .env or keys is flagged", check: `find_leaks("COPY .env ./\\nCOPY src ./src\\nADD certs/server.pem /etc/ssl/\\nCOPY id_rsa /root/.ssh/") == [1, 3, 4]` },
              { name: "comments are ignored", check: `find_leaks("# ENV SECRET_KEY=x\\nCOPY . .") == []` },
              { name: "SECRET and KEY names are flagged too", check: `find_leaks("ENV CLIENT_SECRET=x\\nENV SIGNING_KEY=y") == [1, 2]` },
              { name: "an empty value is not a leak", check: `find_leaks("ENV API_TOKEN=") == []` },
              { name: "the destination is not a source", check: `find_leaks("COPY env.sample .env") == []` },
              { name: "every pair on an ENV line is checked", check: `find_leaks("ENV PORT=1 API_KEY=x") == [1]` },
            ],
            hints: ["Split each line on whitespace; the first word is the instruction.", "For COPY and ADD, the last argument is the destination; skip flags such as --chown."],
          },
          check: [
            {
              type: "scenario",
              scenario: "A Dockerfile uses `ARG NPM_TOKEN` and `RUN echo \"//registry.npmjs.org/:_authToken=\${NPM_TOKEN}\" > .npmrc && npm ci && rm .npmrc`. CI passes the token with --build-arg.",
              prompt: "What is the main problem, and the better approach?",
              options: [
                "Build args can be recovered from image history or metadata; use a build secret instead",
                "Nothing, because the .npmrc file is created and deleted inside the same RUN step, so no layer keeps it",
                "The token should be set with ENV instead of ARG so it is not logged",
                "npm ci can't read .npmrc files, so the token isn't used at all",
              ],
              answer: 0,
              feedback: [
                "Correct: build argument values can leak through history and provenance metadata. RUN --mount=type=secret keeps the token out of the image.",
                "Deleting the file in the same step keeps it out of the layer, but the build argument value itself can still be exposed.",
                "ENV is worse: it persists into the image config and every container.",
                "npm does read .npmrc for registry authentication.",
              ],
              explain: "Use build secrets for build-time credentials and Compose or platform secrets for run-time ones.",
            },
            {
              type: "single",
              prompt: "Why does `npm ci` suit Docker builds better than `npm install`?",
              options: [
                "It installs exactly what the lockfile lists and fails if package.json and the lockfile disagree",
                "It downloads packages in parallel, while npm install is sequential",
                "It skips any dependencies that are already present in the base image, which keeps the dependency layer small",
                "It automatically upgrades packages to their latest patch versions",
              ],
              answer: 0,
              feedback: [
                "Correct: that makes installs repeatable and surfaces drift as an error.",
                "Both commands fetch packages efficiently; reproducibility is the real difference.",
                "npm ci starts from a clean node_modules; it doesn't look at the base image.",
                "Upgrading automatically is the opposite of what a reproducible build wants.",
              ],
              explain: "Lockfile-exact installs make the dependency layer reproducible.",
            },
          ],
          takeaways: [
            "Secrets never go in images, Git or logs; rotate anything that leaks.",
            "Use Compose secrets (files under /run/secrets) at run time and BuildKit build secrets at build time.",
            "Pin packages, base images and service images, and pair pins with reviewed automated updates.",
          ],
          resources: [
            { title: "Secrets in Compose", url: "https://docs.docker.com/compose/how-tos/use-secrets/", note: "Defining and using Compose secrets" },
            { title: "Build secrets", url: "https://docs.docker.com/build/building/secrets/", note: "Passing credentials to builds safely" },
            { title: "Dependabot version updates", url: "https://docs.github.com/en/code-security/dependabot/dependabot-version-updates", note: "Automated dependency update pull requests" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "In a Compose project, how does the `api` service reach the `db` service by default?",
            options: [
              "Through host.docker.internal and a port published on the host for db",
              "By the hostname db on the project's default network",
              "Through a shared volume mounted in both services",
              "Only after linking them explicitly with a links: key on the api service",
            ],
            answer: 1,
            feedback: [
              "host.docker.internal reaches the host, not other services.",
              "Correct: Compose attaches services to a default user-defined network with name resolution.",
              "Volumes share files, not network connections.",
              "links is a legacy option and isn't needed; service names already resolve.",
            ],
            explain: "Each project gets a default network on which service names resolve via Docker's DNS.",
          },
          {
            type: "debug",
            prompt: "The API should wait until Postgres accepts connections. Click the line that makes the wait ineffective.",
            language: "text",
            code: "services:\n  db:\n    image: postgres:16\n    healthcheck:\n      test: [\"CMD-SHELL\", \"pg_isready -h 127.0.0.1 -U orders\"]\n  api:\n    build: .\n    depends_on:\n      db:\n        condition: service_started",
            answerLine: 10,
            fix: "        condition: service_healthy",
            explain: "service_started only waits for the container to start. service_healthy waits for the healthcheck to pass.",
          },
          {
            type: "multi",
            prompt: "`compose.yaml` sets api `image: app:1`, `ports: [\"8000:8000\"]`, `environment: {LOG_LEVEL: info}`. `compose.override.yaml` sets `image: app:dev`, `ports: [\"9229:9229\"]`, `environment: {LOG_LEVEL: debug}`. Which statements describe the merged result? Select all that apply.",
            options: [
              "image is app:dev",
              "ports contains both 8000:8000 and 9229:9229",
              "LOG_LEVEL is info",
              "ports contains only 9229:9229",
            ],
            answers: [0, 1],
            feedback: [
              "Correct: single values are replaced.",
              "Correct: ports are concatenated.",
              "environment merges by key and the later file wins, so LOG_LEVEL is debug.",
              "ports are concatenated, not replaced.",
            ],
            explain: "Replace single values, concatenate ports, merge environment by key.",
          },
          {
            type: "fill",
            prompt: "By default, a Compose secret named `db_password` is mounted in the container at `/run/secrets/____`.",
            accept: ["db_password"],
            explain: "Compose mounts each secret as a file under /run/secrets/ named after the secret.",
          },
          {
            type: "scenario",
            scenario: "A colleague committed `compose.yaml` with `POSTGRES_PASSWORD: Summer2026!` to a public repository last week, then removed it in a new commit today.",
            prompt: "What must happen now?",
            options: [
              "Nothing more, because the latest commit no longer contains the password",
              "Rotate the password, then move it into an ignored secrets file referenced by a Compose secret",
              "Make the repository private, which removes the password from all forks and clones",
              "Add compose.yaml to .dockerignore so the password can't be copied into any image built from the repository",
            ],
            answer: 1,
            feedback: [
              "The password is still in Git history and may already have been copied.",
              "Correct: treat it as compromised. Rotate first, then fix the setup so it can't recur.",
              "Changing visibility doesn't recall existing clones or forks.",
              ".dockerignore controls the build context; this secret leaked through Git.",
            ],
            explain: "A leaked secret is compromised forever. Rotate it, then store secrets outside version control.",
          },
          {
            type: "single",
            prompt: "Which command shows the final merged configuration for `-f compose.yaml -f compose.prod.yaml` without starting anything?",
            options: [
              "docker compose -f compose.yaml -f compose.prod.yaml config",
              "docker compose -f compose.yaml -f compose.prod.yaml ps",
              "docker compose -f compose.yaml -f compose.prod.yaml logs",
              "docker inspect compose.prod.yaml",
            ],
            answer: 0,
            feedback: [
              "Correct: config prints the merged, interpolated model.",
              "ps lists running containers; it doesn't show the merged file.",
              "logs shows output from running containers, not the configuration Compose would apply.",
              "docker inspect works on Docker objects such as containers and images, not files.",
            ],
            explain: "docker compose config is the review step before any deployment.",
          },
          {
            type: "short",
            prompt: "Explain why a Compose healthcheck with `condition: service_healthy` does not remove the need for connection retries in the application.",
            modelAnswer:
              "service_healthy only orders start-up: it delays starting the API until the database first reports healthy. After that, the database can still restart, the network can fail briefly, and many production platforms don't use Compose's depends_on at all. The app must therefore retry connections with backoff and fail clearly after a limit.",
            keyPoints: [
              "service_healthy only affects start-up order",
              "Dependencies can become unavailable later (restarts, network blips)",
              "Other platforms may ignore depends_on",
              "Apps need retries with backoff and a clear failure",
            ],
          },
        ],
      },
    },
    {
      id: "production-and-troubleshooting",
      title: "Production-minded containers and troubleshooting",
      summary: "Harden images and containers, add healthchecks, restart policies and resource limits, tag and publish images to a registry, and troubleshoot failures with a repeatable method.",
      lessons: [
        {
          id: "container-security",
          title: "Container security: least privilege by default",
          objectives: [
            "Run containers as a non-root user with a read-only filesystem and minimal capabilities",
            "Identify dangerous run-time options such as --privileged and mounting the Docker socket",
            "Use image scanning and SBOMs to find and track vulnerable packages",
          ],
          body: `Containers isolate processes, but the isolation is only as strong as the settings you choose. The guiding principle is **least privilege**: give each container only the permissions it needs, so that a compromised app can do as little damage as possible.

## Don't run as root

By default, the process in a container runs as \`root\` (UID 0). Namespaces limit what that root can touch, but a root process that escapes through a kernel or runtime bug, or through a dangerous mount, is root on the host unless user namespaces remap it. Run as an unprivileged user instead:

\`\`\`dockerfile
FROM python:3.12-slim
RUN groupadd --system --gid 10001 app \\
 && useradd --system --uid 10001 --gid app --no-create-home app
WORKDIR /app
COPY . .
USER 10001:10001
CMD ["python", "-m", "app"]
\`\`\`

\`COPY . .\` leaves the code owned by root, so a compromised app can read it but not rewrite it. Use \`chown\` only on directories the app must write to.

Using a **numeric** UID in \`USER\` lets platforms verify that the image doesn't run as root without needing to read \`/etc/passwd\`. On a normal Linux system, a non-root process can't bind ports below 1024. Recent Docker Engine versions relax this inside containers, but host networking, other container runtimes and many orchestrators don't, so the portable choice is to listen on a high port such as 8000 or 8080 and map whatever external port you need at run time.

## Reduce what the container can do

\`\`\`bash
docker run -d --name api \\
  --read-only --tmpfs /tmp \\
  --cap-drop ALL \\
  --security-opt no-new-privileges \\
  -p 127.0.0.1:8000:8000 \\
  orders-api:1.4.2
\`\`\`

- \`--read-only\` mounts the root filesystem read-only. An attacker can't drop tools or modify your code; \`--tmpfs /tmp\` gives the app the scratch space it legitimately needs.
- \`--cap-drop ALL\` removes all Linux **capabilities**, the fine-grained pieces of root's power. Docker already drops many by default; dropping all and adding back only what is needed (\`--cap-add\`) is stricter. Most web apps need none.
- \`--security-opt no-new-privileges\` stops processes from gaining privileges through setuid binaries, so \`su\` and \`sudo\` stop working inside the container.

The same settings in Compose:

\`\`\`yaml
services:
  api:
    image: orders-api:1.4.2
    user: "10001:10001"
    read_only: true
    tmpfs:
      - /tmp
    cap_drop:
      - ALL
    security_opt:
      - no-new-privileges
    ports:
      - "127.0.0.1:8000:8000"
\`\`\`

Apply them to your own API first. Database images often start as root and need some capabilities to prepare their data directory, so test before you harden those.

## Options that remove isolation

A common misconception is that "it's in a container, so it's sandboxed" whatever the flags. These options remove isolation. \`--privileged\`, the Docker socket and a mount of \`/\` effectively hand over the host:

- \`--privileged\` gives the container all capabilities and access to host devices.
- Mounting \`/var/run/docker.sock\` lets the container control the Docker daemon, which means starting a privileged container that mounts the host's root filesystem. Treat it as root on the host.
- \`--network host\` and \`--pid host\` remove network or process isolation.
- Bind-mounting sensitive host paths such as \`/\`, \`/etc\` or your home directory.

If a third-party image's instructions ask for one of these, find out exactly why before running it.

## Scanning images and SBOMs

Your image contains hundreds of packages you didn't write. **Image scanners** compare those packages against vulnerability databases. Docker Scout is included with Docker Desktop and available as a CLI plugin for Docker Engine on Linux. Sign in with \`docker login\` first:

\`\`\`bash
docker scout quickview orders-api:1.4.2   # summary of vulnerabilities by severity
docker scout cves orders-api:1.4.2        # detailed list, with fixed versions where known
docker scout sbom orders-api:1.4.2        # list the packages in the image
\`\`\`

A **Software Bill of Materials** (SBOM) is a machine-readable inventory of the packages and versions in the image. When a new vulnerability is announced, an SBOM answers "which of our images contain that package?" in seconds. BuildKit can attach an SBOM attestation to an image at build time (\`docker buildx build --sbom=true\`), stored alongside the image when you push it to a registry.

Scanners report *known* issues in packages; they don't prove an image is safe, and many findings are in packages your app never loads. Act on them by priority: fix what is reachable and severe, rebuild regularly to pick up base-image patches, and shrink the image (Module 2) so there is less to patch.

## Try it (statically checked)

\`\`\`bash
docker run --rm alpine id                                 # uid=0(root) ...
docker run --rm --user 10001:10001 alpine id              # uid=10001 gid=10001
docker run --rm --read-only alpine touch /hello           # fails: read-only file system
docker run --rm --read-only --tmpfs /tmp alpine touch /tmp/ok && echo tmpfs-writable
\`\`\`

Each command creates a disposable container (\`--rm\`), so nothing is left behind.`,
          keyTerms: [
            { term: "Least privilege", definition: "Granting a process only the permissions it needs to do its job." },
            { term: "Capability", definition: "A distinct piece of root's privileges in Linux, such as binding low ports or changing file ownership." },
            { term: "Image scanning", definition: "Comparing an image's packages with vulnerability databases to find known security issues." },
            { term: "Docker socket", definition: "The Unix socket (/var/run/docker.sock) the daemon listens on; access to it is equivalent to root on the host." },
          ],
          exercise: {
            type: "classify",
            title: "Hardening or hazard?",
            prompt: "Sort each container setting: does it reduce risk, or does it weaken isolation?",
            categories: ["Reduces risk", "Weakens isolation"],
            items: [
              { text: "USER 10001:10001 in the Dockerfile", category: "Reduces risk" },
              { text: "--read-only with --tmpfs /tmp", category: "Reduces risk" },
              { text: "--cap-drop ALL", category: "Reduces risk" },
              { text: "--security-opt no-new-privileges", category: "Reduces risk" },
              { text: "-v /var/run/docker.sock:/var/run/docker.sock", category: "Weakens isolation" },
              { text: "--privileged", category: "Weakens isolation" },
              { text: "--pid host", category: "Weakens isolation" },
              { text: "Bind-mounting the host's / into the container", category: "Weakens isolation" },
            ],
            explain:
              "Non-root users, read-only filesystems, dropped capabilities and no-new-privileges all shrink what a compromised process can do. Docker socket access, --privileged and a mount of the host's / effectively hand the container control of the host. A shared host namespace such as --pid host removes one layer of isolation.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A monitoring tool's README says: run it with `-v /var/run/docker.sock:/var/run/docker.sock` so it can list containers. Your team wants to run it on a production host.",
              prompt: "What is the accurate risk assessment?",
              options: [
                "Low risk, because the socket is mounted and the tool only reads it",
                "Equivalent to giving the tool root on the host, because the socket controls the daemon",
                "No risk, as long as the tool's container runs as a non-root user",
                "Moderate risk, limited to reading and stopping the containers that already exist on that host",
              ],
              answer: 1,
              feedback: [
                "Mounting a socket doesn't make the API read-only. Anyone who can write to it can call the whole daemon API.",
                "Correct: daemon access lets the tool start privileged containers that mount the host. Trust it accordingly, or use a restricted proxy or a read-only API.",
                "If the user can write to the socket, it can still drive the daemon, which runs as root.",
                "The daemon can create new containers, including privileged ones; the risk isn't limited to existing containers.",
              ],
              explain: "Docker socket access is host root access. Only grant it to software you would trust with root.",
            },
            {
              type: "single",
              prompt: "An image runs as `USER 10001` and its app listens on port 80. It works with Docker on your laptop, but on the team's cluster it fails with \"permission denied\" binding to port 80. What is the best fix?",
              options: [
                "Switch back to root, because web apps need root",
                "Listen on 8080 inside the container and map the external port to it",
                "Add --privileged so the user can bind low ports",
                "Run chmod 777 on the app directory",
              ],
              answer: 1,
              feedback: [
                "Web apps don't need root; at most, binding ports below 1024 does on some platforms.",
                "Correct: the container port can be anything; the platform maps the external port (for example 80) to it, and this works on every runtime.",
                "--privileged removes isolation entirely; a far bigger risk than the problem it solves.",
                "File permissions are unrelated to binding network ports.",
              ],
              explain: "Whether unprivileged processes may bind ports below 1024 depends on the runtime. A high container port works everywhere; map the external port to it.",
            },
          ],
          takeaways: [
            "Run as a numeric non-root USER and listen on a high port, which works on every runtime.",
            "Use --read-only with tmpfs, --cap-drop ALL and no-new-privileges; avoid --privileged, host namespaces and the Docker socket.",
            "Scan images, keep SBOMs and rebuild regularly; a scanner lists known issues, it doesn't certify safety.",
          ],
          resources: [
            { title: "Docker Engine security", url: "https://docs.docker.com/engine/security/", note: "Namespaces, cgroups, capabilities and the daemon attack surface" },
            { title: "Docker Scout", url: "https://docs.docker.com/scout/", note: "Image analysis, CVEs and SBOMs" },
            { title: "OWASP Docker Security Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Docker_Security_Cheat_Sheet.html", note: "A practical hardening checklist" },
          ],
        },
        {
          id: "health-restarts-and-resources",
          title: "Healthchecks, restart policies and resource limits",
          objectives: [
            "Add a HEALTHCHECK to an image and read its status",
            "Choose a restart policy and predict when Docker will restart a container",
            "Set memory and CPU limits and recognise an out-of-memory kill",
          ],
          body: `A production container should tell you when it is unwell, come back after a crash, and never be able to starve its neighbours. Docker provides a tool for each: healthchecks, restart policies and resource limits.

## Healthchecks in the image

In Module 4 you wrote healthchecks in Compose. You can also bake a default into the image with the \`HEALTHCHECK\` instruction, so every environment gets it:

\`\`\`dockerfile
HEALTHCHECK --interval=15s --timeout=3s --start-period=20s --retries=3 \\
  CMD ["python", "-c", "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8000/healthz', timeout=2)"]
\`\`\`

\`docker ps\` then shows \`(healthy)\` or \`(unhealthy)\` next to the status, and \`docker inspect --format '{{.State.Health.Status}}' api\` prints it. A Compose \`healthcheck\` overrides the image's.

A common misconception is that Docker restarts unhealthy containers. Plain Docker Engine doesn't: a restart policy reacts to the container *exiting*, not to its health status. Health is a signal for you, for \`depends_on\`, and for orchestrators that act on it. Design \`/healthz\` to be cheap and to check only what the process itself needs to serve requests.

## Restart policies

From Docker's documentation:

| Policy | Restarts when |
|---|---|
| \`no\` (default) | Never |
| \`on-failure[:max-retries]\` | The container exits with a non-zero code; optionally at most \`max-retries\` times |
| \`always\` | It stops for any reason; if you stopped it manually, only when the daemon restarts or you start it again |
| \`unless-stopped\` | Like \`always\`, but a container you stopped stays stopped, even after the daemon restarts |

Two documented details matter in practice. Docker's documentation says a policy only takes effect after the container has **started successfully**, meaning it has been up for at least 10 seconds and Docker has started monitoring it. And manually stopping a container suspends its policy until the daemon restarts or you start it again.

\`\`\`bash
docker run -d --name api --restart unless-stopped orders-api:1.4.2
docker update --restart on-failure:5 api     # change the policy of an existing container
\`\`\`

\`unless-stopped\` suits most long-running services on a single host. \`on-failure\` suits jobs that should retry on errors but stop for good after a clean exit (code 0).

## Resource limits

Without limits, one leaking container can consume all the host's memory and get other processes killed.

\`\`\`bash
docker run -d --name api --memory 512m --cpus 1.5 --pids-limit 200 orders-api:1.4.2
docker stats --no-stream                 # current CPU, memory and limits per container
\`\`\`

- \`--memory\` is a hard limit on RAM. If the host has swap, the container may also use the same amount again as swap; set \`--memory-swap\` to the same value to prevent that. If the container's processes exceed the limit, the kernel's OOM killer ends a process with SIGKILL. The container exits with code **137**, and \`docker inspect --format '{{.State.OOMKilled}}' api\` prints \`true\`.
- \`--cpus\` caps CPU time. Exceeding it doesn't kill anything; the container is throttled and becomes slower.
- \`--pids-limit\` caps the number of processes, which stops a fork bomb.

In Compose, set limits under \`deploy.resources.limits\`:

\`\`\`yaml
services:
  api:
    image: orders-api:1.4.2
    restart: unless-stopped
    deploy:
      resources:
        limits:
          cpus: "1.5"
          memory: 512M
\`\`\`

Language runtimes need to know about limits too. Modern Java versions read the container's memory limit when sizing their heap; for Node.js and other runtimes, check how your version sizes its heap and set it explicitly if needed (for example Node's \`--max-old-space-size\`). If a service is repeatedly OOM-killed, check whether the runtime's heap setting fits inside the container limit before simply raising the limit.

## Try it (statically checked)

\`\`\`bash
docker run --name oom-demo --memory 32m --memory-swap 32m alpine sh -c 'x=a; while true; do x="$x$x"; done'
docker inspect --format 'exit={{.State.ExitCode}} oom={{.State.OOMKilled}}' oom-demo
docker rm oom-demo
\`\`\`

The shell doubles a string until it exceeds 32 MiB. You should typically see \`exit=137 oom=true\`. Only this throwaway container is affected.`,
          keyTerms: [
            { term: "HEALTHCHECK", definition: "A Dockerfile instruction that defines the default healthcheck for containers from the image." },
            { term: "OOM kill", definition: "The kernel ending a process because its cgroup exceeded its memory limit; the container exits with 137." },
            { term: "CPU throttling", definition: "Slowing a container that tries to use more CPU time than its limit allows." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Will Docker restart it?",
            prompt: `Model the documented restart policies.

1. \`should_restart(policy, exit_code, manually_stopped, restarts_so_far)\` decides whether Docker restarts a container that has just stopped. \`policy\` is \`"no"\`, \`"always"\`, \`"unless-stopped"\`, \`"on-failure"\` or \`"on-failure:N"\`. A manually stopped container is never restarted here. \`on-failure\` restarts only for non-zero exit codes and, with \`:N\`, only while \`restarts_so_far < N\`.
2. \`restart_on_daemon_start(policy, manually_stopped)\` decides whether a stopped container is started when the daemon restarts: \`always\` → yes, even if it was manually stopped; \`unless-stopped\` → only if it was **not** manually stopped; \`no\` and \`on-failure\` → no.

(Assume the container ran for longer than 10 seconds.)`,
            starter: `def should_restart(policy, exit_code, manually_stopped, restarts_so_far):
    return False

def restart_on_daemon_start(policy, manually_stopped):
    return False`,
            solution: `def should_restart(policy, exit_code, manually_stopped, restarts_so_far):
    if manually_stopped or policy == "no":
        return False
    if policy in ("always", "unless-stopped"):
        return True
    if policy.startswith("on-failure"):
        if exit_code == 0:
            return False
        if ":" in policy:
            limit = int(policy.split(":", 1)[1])
            return restarts_so_far < limit
        return True
    return False

def restart_on_daemon_start(policy, manually_stopped):
    if policy == "always":
        return True
    if policy == "unless-stopped":
        return not manually_stopped
    return False`,
            tests: [
              { name: "no never restarts", check: `should_restart("no", 1, False, 0) is False` },
              { name: "on-failure ignores clean exits", check: `should_restart("on-failure", 0, False, 0) is False and should_restart("on-failure", 2, False, 0) is True` },
              { name: "on-failure:N stops at the limit", check: `should_restart("on-failure:3", 1, False, 2) is True and should_restart("on-failure:3", 1, False, 3) is False` },
              { name: "always and unless-stopped restart even after exit 0", check: `should_restart("always", 0, False, 7) is True and should_restart("unless-stopped", 0, False, 0) is True` },
              { name: "manual stop suspends every policy", check: `should_restart("always", 137, True, 0) is False and should_restart("unless-stopped", 1, True, 0) is False` },
              { name: "daemon restart: always vs unless-stopped", check: `restart_on_daemon_start("always", True) is True and restart_on_daemon_start("unless-stopped", True) is False and restart_on_daemon_start("unless-stopped", False) is True` },
              { name: "daemon restart: on-failure and no stay down", check: `restart_on_daemon_start("on-failure", False) is False and restart_on_daemon_start("on-failure:3", False) is False and restart_on_daemon_start("no", False) is False` },
            ],
            hints: ["Handle manual stops and policy 'no' first.", "Split 'on-failure:3' on ':' to get the limit."],
          },
          check: [
            {
              type: "scenario",
              scenario: "A worker runs with `--restart unless-stopped --memory 256m`. Every few hours it disappears from monitoring for a moment, and `docker inspect` shows `RestartCount` climbing, `ExitCode` 137 and `OOMKilled` true.",
              prompt: "What is happening?",
              options: [
                "Someone keeps running docker kill on it",
                "It exceeds its 256 MiB limit, is OOM-killed, and the policy restarts it",
                "The healthcheck fails, and Docker restarts containers automatically once they become unhealthy",
                "The kernel kills it for exceeding its CPU share, because no --cpus limit was set to throttle it",
              ],
              answer: 1,
              feedback: [
                "docker kill would also give 137, but OOMKilled true shows the kernel's OOM killer did it.",
                "Correct: exit 137 with OOMKilled true is a memory-limit kill. Investigate the memory growth or the runtime's heap size before raising the limit.",
                "Docker Engine restart policies react to exits, not health status.",
                "CPU limits throttle; they never kill a process.",
              ],
              explain: "137 = 128 + SIGKILL(9). With OOMKilled true, the cgroup memory limit was exceeded.",
            },
            {
              type: "single",
              prompt: "Which restart policy fits a nightly import job that should retry on errors but stay stopped once it succeeds?",
              options: ["always", "unless-stopped", "on-failure:3", "no"],
              answer: 2,
              feedback: [
                "always restarts after a successful exit too, so the job would run again and again.",
                "unless-stopped also restarts after a clean exit.",
                "Correct: it restarts only on non-zero exit codes, at most three times.",
                "no never retries, even after an error.",
              ],
              explain: "on-failure distinguishes errors (non-zero) from success (0) and can cap retries.",
            },
          ],
          takeaways: [
            "HEALTHCHECK reports status; Docker Engine restart policies react to exits, not to health.",
            "Use unless-stopped for services and on-failure[:N] for jobs; policies apply after 10 seconds of successful running.",
            "Memory limits kill (exit 137, OOMKilled true); CPU limits throttle. Set both, and size runtimes to fit.",
          ],
          resources: [
            { title: "Start containers automatically", url: "https://docs.docker.com/engine/containers/start-containers-automatically/", note: "Restart policies in detail" },
            { title: "Resource constraints", url: "https://docs.docker.com/engine/containers/resource_constraints/", note: "Memory, CPU and OOM behaviour" },
          ],
        },
        {
          id: "publishing-to-a-registry",
          title: "Tagging and publishing images to a registry",
          objectives: [
            "Design a tagging scheme with semantic versions and commit SHAs",
            "Authenticate to a registry safely and push an image (to a local practice registry)",
            "Add OCI labels and build for multiple platforms",
          ],
          body: `Publishing an image means pushing it to a registry so other machines, teammates and deployment platforms can pull it. Two decisions matter more than the commands: **how you tag** and **how you authenticate**.

## A tagging scheme you can reason about

A common misconception is that deploying \`:latest\` is fine because "it's always the newest". \`latest\` is just a tag that moves whenever someone pushes it, so two servers that pulled at different times can run different code under the same name, and you can't tell which commit is running. Use tags that answer "what exactly is this?":

| Tag | Example | Moves? | Use |
|---|---|---|---|
| Full version | \`1.4.2\` | Never (by policy) | Releases and deployments |
| Minor and major | \`1.4\`, \`1\` | Yes, to the newest patch | Consumers who want patches automatically |
| Commit SHA | \`sha-3f2a1c9\` | Never | Tracing an image back to its exact commit; pre-release testing |
| \`latest\` | \`latest\` | Yes | Convenience for humans only; never for deployments |

Version numbers follow Semantic Versioning: MAJOR.MINOR.PATCH. Pre-releases such as \`2.0.0-rc.1\` should not move the \`2\` or \`latest\` tags. When you patch an older line, such as 1.4.3 after 2.0.0, don't move \`latest\` back to it either. For deployments, the strongest reference is the **digest** printed by \`docker push\`: pulling \`ghcr.io/example-org/orders-api@sha256:...\` always gives the same bytes.

## Labels: metadata that travels with the image

OCI defines standard label keys. Add them at build time:

\`\`\`dockerfile
ARG VERSION=dev
ARG REVISION=unknown
LABEL org.opencontainers.image.source="https://github.com/example-org/orders-api" \\
      org.opencontainers.image.version=\$VERSION \\
      org.opencontainers.image.revision=\$REVISION \\
      org.opencontainers.image.licenses="MIT"
\`\`\`

Pass the values when you build. Without them, the labels stay \`dev\` and \`unknown\`:

\`\`\`bash
docker build --build-arg VERSION=1.4.2 \\
  --build-arg REVISION="\$(git rev-parse HEAD)" -t orders-api:1.4.2 .
\`\`\`

GitHub's documentation notes that \`org.opencontainers.image.source\` connects a package on ghcr.io to its repository.

## Authenticating safely

Never type a token as a command-line argument: it lands in your shell history and may appear in process listings. Pipe it to \`--password-stdin\` instead:

\`\`\`bash
# GHCR_TOKEN holds a personal access token (classic) with only write:packages.
# ghcr.io doesn't accept fine-grained personal access tokens.
# Example values only: do not run this against a real account during the course.
printf '%s' "\$GHCR_TOKEN" | docker login ghcr.io -u example-user --password-stdin

docker tag orders-api:1.4.2 ghcr.io/example-org/orders-api:1.4.2
docker tag orders-api:1.4.2 ghcr.io/example-org/orders-api:sha-3f2a1c9
docker push ghcr.io/example-org/orders-api:1.4.2
docker push ghcr.io/example-org/orders-api:sha-3f2a1c9
\`\`\`

\`docker tag\` doesn't copy anything; it adds another name pointing at the same image ID. In CI, prefer short-lived credentials the platform issues for each run over long-lived personal tokens; the CI/CD course shows this with GitHub Actions. Run \`docker logout ghcr.io\` on shared machines.

## Visibility and least privilege

Check a package's visibility before the first push. On ghcr.io, a new package is private by default, and an image pushed from the command line isn't linked to a repository unless you connect it, for example with the \`source\` label. Confirm whether it should be public or private rather than assuming. Give tokens only the scopes they need (pushing packages, not administering the whole account), set an expiry date, and keep them in a password manager or your CI platform's secret store. If a token is ever printed in a log or committed, revoke it immediately and create a new one.

## Building for several platforms

Teammates on Apple silicon (arm64) and servers on amd64 need different binaries. Buildx can build a **multi-platform** image, a single tag whose index points to one image per platform:

\`\`\`bash
docker buildx build --platform linux/amd64,linux/arm64 \\
  -t ghcr.io/example-org/orders-api:1.4.2 --push .
\`\`\`

Each machine pulls the variant for its own architecture automatically.

## Try it: a private registry on your laptop (statically checked)

Practise pushing without touching any real account by running the official registry image locally, bound to loopback:

\`\`\`bash
docker run -d --name practice-registry -p 127.0.0.1:5000:5000 registry:3
docker pull alpine:3.24
docker tag alpine:3.24 localhost:5000/practice/alpine:3.24
docker push localhost:5000/practice/alpine:3.24      # prints a digest
docker image rm localhost:5000/practice/alpine:3.24
docker pull localhost:5000/practice/alpine:3.24      # pulled back from your registry
docker rm -f practice-registry
\`\`\`

Docker treats \`localhost\` registries as allowed over plain HTTP, so no TLS setup is needed for this exercise. Any other registry should use HTTPS. If port 5000 is already taken on your machine, publish \`127.0.0.1:5001:5000\` and use \`localhost:5001\` in the image names.`,
          keyTerms: [
            { term: "Semantic Versioning", definition: "MAJOR.MINOR.PATCH version numbers whose changes signal breaking changes, new features and fixes." },
            { term: "OCI labels", definition: "Standard org.opencontainers.image.* metadata keys such as source, version and revision." },
            { term: "Multi-platform image", definition: "One tag whose index references separate images for different OS and CPU architectures." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Generate release tags",
            prompt: `Write \`releaseTags(version, sha)\` that returns the tags to push for a build, following the lesson's scheme:

- Always include the full \`version\` and \`"sha-"\` plus the first 7 characters of \`sha\`.
- For a stable version \`MAJOR.MINOR.PATCH\` (digits only), assume it is the newest release and also include \`"MAJOR.MINOR"\`, \`"MAJOR"\` and \`"latest"\`.
- For a pre-release (anything with a \`-\`, such as \`2.0.0-rc.1\`), include only the full version and the SHA tag.

Order: full version, \`MAJOR.MINOR\`, \`MAJOR\`, \`latest\`, then the SHA tag (skipping any that don't apply).`,
            starter: `function releaseTags(version, sha) {
  return [version];
}`,
            solution: `function releaseTags(version, sha) {
  const shaTag = "sha-" + sha.slice(0, 7);
  const stable = /^(\\d+)\\.(\\d+)\\.(\\d+)$/.exec(version);
  if (!stable) return [version, shaTag];
  const [, major, minor] = stable;
  return [version, major + "." + minor, major, "latest", shaTag];
}`,
            tests: [
              { name: "stable release gets moving tags", check: `JSON.stringify(releaseTags("1.4.2", "3f2a1c9e8b7d6a5f")) === '["1.4.2","1.4","1","latest","sha-3f2a1c9"]'` },
              { name: "pre-release does not move stable tags", check: `JSON.stringify(releaseTags("2.0.0-rc.1", "abcdef1234567")) === '["2.0.0-rc.1","sha-abcdef1"]'` },
              { name: "any pre-release label counts, not only rc", check: `JSON.stringify(releaseTags("2.0.0-beta.1", "abcdef1234567")) === '["2.0.0-beta.1","sha-abcdef1"]'` },
              { name: "multi-digit parts work", check: `JSON.stringify(releaseTags("10.12.3", "0123456789")) === '["10.12.3","10.12","10","latest","sha-0123456"]'` },
              { name: "SHA tag uses seven characters", check: `releaseTags("0.1.0", "ffffffffff").includes("sha-fffffff")` },
            ],
            hints: ["A regular expression like /^(\\d+)\\.(\\d+)\\.(\\d+)$/ matches only stable versions."],
          },
          check: [
            {
              type: "scenario",
              scenario: "Production runs `ghcr.io/example-org/orders-api:latest` on three servers. After an incident, nobody can say which commit each server runs, and one server behaves differently.",
              prompt: "Which change best prevents this?",
              options: [
                "Pull latest more often so all servers stay in sync",
                "Deploy immutable version or SHA tags, ideally by digest, and record what was deployed",
                "Rename latest to production so everyone knows which tag the servers should run",
                "Rebuild the image on each server from the same Git branch so every server has identical code",
              ],
              answer: 1,
              feedback: [
                "More frequent pulls still race with pushes; a moving tag can't tell you what is running.",
                "Correct: immutable references make every deployment traceable and identical.",
                "A renamed moving tag has the same problem.",
                "Building per server creates different images, the opposite of reproducibility.",
              ],
              explain: "Deploy references that never move, such as a full version, a SHA tag, or best of all a digest.",
            },
            {
              type: "single",
              prompt: "Why use `--password-stdin` with docker login?",
              options: [
                "It keeps the token out of shell history and process listings",
                "It's required for ghcr.io, which rejects other login methods",
                "It encrypts the token before sending it to the registry",
                "It makes the login expire automatically after one push",
              ],
              answer: 0,
              feedback: [
                "Correct: arguments can be recorded in history and seen in process lists; stdin avoids both.",
                "Registries don't know how the CLI received the token.",
                "Transport security comes from HTTPS, not from this flag.",
                "Login duration depends on the credential and credential store, not this flag.",
              ],
              explain: "Pass secrets on stdin or from a credential helper, never as command arguments.",
            },
          ],
          takeaways: [
            "Tag releases with full versions and commit SHAs; treat latest as a human convenience, never a deployment target.",
            "Add OCI labels for source, version and revision; deploy by digest for exact reproducibility.",
            "Log in with --password-stdin and least-privilege, short-lived credentials; practise against a local registry.",
          ],
          resources: [
            { title: "Working with the Container registry", url: "https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry", note: "Authenticating, pushing and labelling on ghcr.io" },
            { title: "Semantic Versioning 2.0.0", url: "https://semver.org/", note: "The versioning rules behind release tags" },
            { title: "Multi-platform builds", url: "https://docs.docker.com/build/building/multi-platform/", note: "Building one tag for several architectures" },
          ],
        },
        {
          id: "troubleshooting-and-cleanup",
          title: "A troubleshooting method and safe cleanup",
          objectives: [
            "Apply a systematic method to diagnose failing containers",
            "Decode common exit codes, including 125, 126, 127, 137, 139 and 143",
            "Reclaim disk space safely without deleting data you need",
          ],
          body: `When a container misbehaves, the fastest engineers aren't the ones who guess best. They follow a method that collects evidence cheaply and changes one thing at a time.

## The method

1. **Observe.** What exactly happens? \`docker ps -a\` (state and exit code), \`docker logs\`, \`docker inspect\` for the effective command, environment, mounts and health.
2. **Hypothesise.** Name one specific cause that explains *all* the evidence.
3. **Test one change.** Change a single thing (a variable, a flag, an image tag) and observe again. Changing three things at once leaves you not knowing which one mattered.
4. **Fix the definition.** Put the fix in the Dockerfile, \`compose.yaml\` or code, not in a running container.
5. **Prevent recurrence.** Add a healthcheck, a test, a pinned version or a README note.

## Reading exit codes

When a process is killed by a signal, the exit code is **128 + the signal number**. You can see this in any shell, without Docker:

\`\`\`bash
sh -c 'exit 3'; echo "a=$?"
sh -c 'kill -TERM $$'; echo "b=$?"
sh -c 'kill -KILL $$'; echo "c=$?"
\`\`\`

\`\`\`text
a=3
b=143
c=137
\`\`\`

(Bash also prints notices such as "Terminated: 15" on standard error; only standard output is shown.)

| Code | Meaning | First thing to check |
|---|---|---|
| 0 | Success | Did the process simply have nothing more to do? |
| 1 (or other small numbers) | The app reported an error | \`docker logs\` |
| 125 | \`docker run\` itself failed (daemon error, invalid flag) | The command line and Docker's error message |
| 126 | The command was found but couldn't be invoked | File permissions (missing execute bit), wrong file type |
| 127 | The command wasn't found | \`CMD\`/\`ENTRYPOINT\` path, a typo, a binary missing from a slim image |
| 137 | SIGKILL (128 + 9) | \`OOMKilled\`; or \`docker kill\`; or SIGTERM ignored until the stop timeout |
| 139 | SIGSEGV (128 + 11), a segmentation fault | Native code built for another libc or architecture |
| 143 | SIGTERM (128 + 15) | Usually a normal \`docker stop\`: the app or an init such as \`--init\` acted on SIGTERM. An app that is PID 1 with no handler ignores it and ends as 137 |

## Classic "works on my machine" causes

- **A bind mount hides files from the image.** In development you mount \`./:/app\`, which hides the \`/app/node_modules\` the image installed. The app can't find modules that are definitely in the image. Fix: don't mount over installed dependencies, or add a separate volume for \`/app/node_modules\`.
- **Architecture.** An amd64-only image on an arm64 laptop runs slowly under emulation or crashes with 139 or "exec format error".
- **Port conflicts.** "Port is already allocated" or "address already in use": another container or host process holds the port. \`docker ps\` and \`lsof -i :8000\` find it.
- **Cache surprises.** The build "didn't pick up" a change because a step was cached, or a stale \`apt-get update\` layer is reused. Rebuild with \`--no-cache\` or \`--pull\` to test the hypothesis.
- **localhost inside containers.** It means the container itself (Module 3).

## Cleaning up safely

Docker accumulates stopped containers, old images, build cache and unused volumes. First measure:

\`\`\`bash
docker system df          # space used by images, containers, volumes and build cache
docker ps -a --filter status=exited
docker image ls --filter dangling=true
\`\`\`

Then remove the narrowest category that solves the problem. Each of these commands acts on the whole Docker host, not on one project, so they are commented out here. Read the list from the previous step before you type one:

\`\`\`text
# docker container prune                    removes ALL stopped containers
# docker image prune                        removes dangling (untagged) images
# docker builder prune --filter until=168h  removes build cache older than a week
\`\`\`

:::warning Read before you prune
\`docker system prune\` removes stopped containers, unused networks, dangling images and build cache, and warns which kinds of objects it will remove before asking you to confirm. Adding \`-a\` removes **every** image not used by a container, and \`--volumes\` also removes **anonymous** volumes that no container uses. Named volumes survive it, but stopped containers are removed in the same run, so a database that was started without a named volume can lose its data. \`docker volume prune -a\` goes further and removes unused named volumes too. A common misconception is that prune only touches "junk". Unused is not the same as unwanted. Never add \`-f\` to skip the prompt in scripts you haven't reviewed, and never run it on a shared or production host without checking what it will remove.
:::

## Try it

Run the exit-code snippet above in any terminal; it needs no Docker. If you have Docker, reproduce 127 with \`docker run --rm alpine not-a-real-command\`, then 137 with the OOM demo from the previous lesson, and read each one with the table.`,
          keyTerms: [
            { term: "Exit code", definition: "The number a process returns when it ends; 0 means success, and 128 + N means it was killed by signal N." },
            { term: "Dangling image", definition: "An image layer set with no tag, usually left behind when a tag moves to a newer build." },
            { term: "Prune", definition: "Docker commands that delete unused objects of a given type; some deletions, such as volumes, are irreversible." },
          ],
          exercise: {
            type: "predict",
            title: "Predict the exit codes",
            language: "bash",
            code: "sh -c 'exit 0'; echo \"a=$?\"\nsh -c 'kill -TERM $$'; echo \"b=$?\"\nsh -c 'kill -SEGV $$'; echo \"c=$?\"",
            prompt: "What does this print on standard output (ignore any notices bash writes to standard error)? Write the three lines exactly.",
            accept: ["a=0\nb=143\nc=139"],
            explain:
              "A clean exit returns 0. A process killed by a signal reports 128 + the signal number: SIGTERM is 15 (143) and SIGSEGV is 11 (139). Container exit codes follow the same rule.",
          },
          check: [
            {
              type: "scenario",
              scenario: "`docker compose up` works for a teammate, but on your laptop the Node.js API exits at once with \"Cannot find module 'express'\". The image builds fine and contains /app/node_modules. The override file mounts `./:/app` for live reload.",
              prompt: "What is the most likely cause?",
              options: [
                "The bind mount of ./ over /app hides the image's node_modules",
                "The image was built for the wrong CPU architecture",
                "npm ci --omit=dev left express out when the image was built",
                "Compose installs dependencies only on the first up, so later runs skip node_modules",
              ],
              answer: 0,
              feedback: [
                "Correct: a bind mount replaces the image's /app with your folder, which has no (or different) node_modules. Add a volume for /app/node_modules or mount only src.",
                "An architecture problem would show up as slow emulation, exec format errors or crashes, not a missing module.",
                "--omit=dev skips only development dependencies, and an API needs express at run time. The image has its node_modules; the mount hides it.",
                "Compose never installs dependencies; the Dockerfile's npm ci does that at build time.",
              ],
              explain: "Mounts hide whatever the image had at that path. Mount narrowly in development.",
            },
            {
              type: "single",
              prompt: "A container exits with code 127 immediately after start. What should you check first?",
              options: [
                "The memory limit, because 127 means out of memory",
                "Whether the CMD or ENTRYPOINT program exists at that path in the image",
                "The restart policy, because 127 means Docker's restart policy gave up after too many attempts",
                "Whether the published host port is already held by another container or process",
              ],
              answer: 1,
              feedback: [
                "Out of memory shows as 137 with OOMKilled true.",
                "Correct: 127 means the command couldn't be found, often a typo or a tool missing from a slim image.",
                "Restart policies don't produce their own exit code.",
                "A port conflict makes docker run fail before the container starts.",
              ],
              explain: "127 = command not found. Check the command path and that the binary exists in the image.",
            },
          ],
          takeaways: [
            "Observe, hypothesise, change one thing, fix the definition, prevent recurrence.",
            "Signal exits are 128 + N: 137 SIGKILL (often OOM), 139 SIGSEGV, 143 SIGTERM; 125–127 point at the command itself.",
            "Measure with docker system df, prune the narrowest category, and treat --volumes and -a with great care.",
          ],
          resources: [
            { title: "Running containers: exit status", url: "https://docs.docker.com/engine/containers/run/", note: "Docker's meanings for 125, 126 and 127" },
            { title: "Prune unused Docker objects", url: "https://docs.docker.com/engine/manage-resources/pruning/", note: "What each prune command removes" },
            { title: "signal(7) man page", url: "https://man7.org/linux/man-pages/man7/signal.7.html", note: "Signal numbers and default actions" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Which flag combination best limits what a compromised web app container can do, without breaking an app that writes temporary files?",
            options: [
              "--privileged --read-only",
              "--read-only --tmpfs /tmp --cap-drop ALL",
              "--user root --cap-add ALL",
              "--read-only --network host --security-opt no-new-privileges",
            ],
            answer: 1,
            feedback: [
              "--privileged hands the container host-level power, cancelling out any hardening.",
              "Correct: a read-only root, in-memory scratch space and no capabilities.",
              "This grants more privilege, not less.",
              "Host networking removes network isolation.",
            ],
            explain: "Least privilege: read-only filesystem with tmpfs for scratch, no capabilities, never --privileged.",
          },
          {
            type: "fill",
            prompt: "A container killed by SIGTERM (signal 15) reports exit code ____.",
            accept: ["143"],
            explain: "Death by signal is reported as 128 plus the signal number, and 128 + 15 is 143.",
          },
          {
            type: "scenario",
            scenario: "You run `docker stop worker` and then reboot the server. The worker uses `--restart always`.",
            prompt: "Is the worker running after the reboot (Docker starts on boot)?",
            options: [
              "Yes, because always restarts manually stopped containers when the daemon restarts",
              "No, because a manual stop disables the policy permanently",
              "Only if it exited with a non-zero code",
              "Only if a healthcheck is defined",
            ],
            answer: 0,
            feedback: [
              "Correct: with always, a manually stopped container comes back when the daemon restarts. unless-stopped would keep it stopped.",
              "The manual stop only suspends the policy until the daemon restarts.",
              "Exit codes matter for on-failure, not for always.",
              "Restart policies don't depend on healthchecks.",
            ],
            explain: "always vs unless-stopped differ exactly here: what happens to a manually stopped container when the daemon restarts.",
          },
          {
            type: "multi",
            prompt: "A team tags each stable release with its full version, moving minor and major version tags for consumers who want patches, and a tag that traces the image to its commit. Which tags fit this scheme for release 3.2.1 at commit 9c41e0d...? Select all that apply.",
            options: ["3.2.1", "3.2", "sha-9c41e0d", "3", "prod"],
            answers: [0, 1, 2, 3],
            feedback: [
              "Correct: the immutable full version.",
              "Correct: the minor tag moves to the newest patch.",
              "Correct: traces the image to its commit.",
              "Correct: the major tag moves to the newest 3.x.y release.",
              "An environment name says where an image runs, not what it contains, and it moves with every deployment. It isn't part of the scheme.",
            ],
            explain: "Full version, moving minor/major tags, and an immutable SHA tag.",
          },
          {
            type: "order",
            prompt: "Order the troubleshooting method.",
            items: [
              "Observe: status, exit code, logs, inspect",
              "Form one hypothesis that explains all the evidence",
              "Test by changing a single thing",
              "Fix the Dockerfile, Compose file or code",
              "Prevent recurrence with a test, healthcheck, pin or note",
            ],
            explain: "Cheap evidence first, one variable at a time, fix the definition, then prevent it happening again.",
          },
          {
            type: "single",
            prompt: "Disk is nearly full on a developer laptop running several Compose projects. What is the safest first step?",
            options: [
              "docker system prune -a --volumes -f",
              "docker system df, then prune the largest safe category such as build cache",
              "Delete old folders inside Docker's data directory by hand, starting with the largest",
              "Remove all named volumes with docker volume rm $(docker volume ls -q), then rebuild",
            ],
            answer: 1,
            feedback: [
              "This deletes stopped containers, every unused image and all unused anonymous volumes without asking. A database started without a named volume can be among them.",
              "Correct: measure first, then remove the narrowest category that frees enough space.",
              "Deleting Docker's internal files by hand can corrupt its state and lose all data.",
              "This deletes every volume not in use, including data you may need.",
            ],
            explain: "Measure with docker system df, then prune narrowly. Volumes hold data; treat them with care.",
          },
          {
            type: "short",
            prompt: "A service is OOM-killed (exit 137) every few hours. Describe how you would investigate before simply raising the memory limit.",
            modelAnswer:
              "Confirm it is an OOM kill with docker inspect (OOMKilled true). Watch memory over time with docker stats or metrics to see whether usage grows steadily (a leak) or spikes (a heavy request or batch). Check whether the runtime's heap settings fit inside the container limit. Reproduce with a test load, fix the leak or tune the runtime, and only then set a limit with measured headroom.",
            keyPoints: [
              "Confirm OOMKilled is true",
              "Observe memory over time to tell a leak from a spike",
              "Check runtime heap settings against the limit",
              "Fix the cause, then set a measured limit",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "Containerise a multi-service orders platform",
    brief: `You join a small team whose orders API only runs on one developer's laptop. New starters spend a day installing PostgreSQL, Redis and the right runtime, and staging fails in ways nobody can reproduce. Your job is to make the whole stack start with one command, on any machine with Docker, safely enough that you would be comfortable showing it in a job interview.

Use a small web API of your own in Node.js or Python (a few endpoints are enough: create an order, list orders, and a \`/healthz\` endpoint). It must store orders in **PostgreSQL** and cache the order list in **Redis** (the cache may be optional, controlled by an environment variable).

Deliver a public or portfolio-ready repository containing:

- a **multi-stage, non-root Dockerfile** for the API;
- a **compose.yaml** with the API, database and cache, healthchecks and start-up conditions, plus a development override and a production-style file;
- **documented configuration and secrets handling** using an \`.env.example\` and Compose secrets, with no real credentials anywhere in Git or the image;
- a **Makefile or scripts** for the common tasks;
- a **README** that explains how to run it, how configuration works, and how to troubleshoot the five most likely failures.

Work only on your own machine or a throwaway VM, use example credentials such as \`example-not-a-real-password\`, and if you publish an image, publish it under your own account or to a local practice registry.

One hazard to plan for: on a Linux host, your non-root API may get "permission denied" on the password file, because a file-based Compose secret keeps its host owner and permissions. Module 4 explains the fix. Describe it in your README.`,
    requirements: [
      "The API image uses a multi-stage Dockerfile: build tooling and dev dependencies are absent from the final stage, and docker history shows no compiler layers",
      "The final image runs as a numeric non-root user (USER with a UID, not 0) and the app listens on a port above 1024",
      "compose.yaml defines api, db (PostgreSQL) and cache (Redis) services; db and cache have healthchecks, and api depends on them with condition: service_healthy",
      "Database data is stored in a named volume and survives docker compose down followed by docker compose up",
      "No secret appears in the image, the Git history, or docker inspect's environment list: the database password is supplied through a Compose secret and read via a _FILE variable",
      "A .dockerignore excludes .git, .env files, the secrets/ folder, local dependencies and build output",
      "A Makefile (or scripts folder) provides at least up, down, logs, test and clean targets, and clean never deletes volumes without an explicit, documented confirmation",
      "The README documents every environment variable, how to run in development and production modes, and a troubleshooting section covering at least five failure scenarios",
    ],
    milestones: [
      {
        id: "single-container",
        title: "A small, non-root API image",
        description: "Write a multi-stage Dockerfile and .dockerignore for the API. Order instructions for good caching and pin the base image tag.",
        checks: [
          "docker build succeeds and a second build after a code-only change reuses the dependency install layer (shown as CACHED)",
          "docker run --rm <image> id (or whoami) shows a non-root user",
          "docker history <image> shows no compiler or dev-dependency layers in the final image",
          "The context sent to the builder contains no .env files and no secrets/, .git or node_modules/venv folders",
        ],
      },
      {
        id: "compose-stack",
        title: "The full stack in Compose",
        description: "Add compose.yaml with api, db and cache, a named volume, healthchecks and service_healthy conditions. The API should also retry its database connection on start-up.",
        checks: [
          "docker compose up -d --wait returns with all services healthy",
          "docker compose ps shows (healthy) for db and cache",
          "Creating an order, then running docker compose down and up again, still lists the order",
          "Only the API is published, and only on 127.0.0.1",
        ],
      },
      {
        id: "config-and-secrets",
        title: "Configuration, secrets and environments",
        description: "Move every setting to environment variables with documented defaults, add Compose secrets for the database password, and create a development override and a production-style file.",
        checks: [
          "git log -p contains no real credentials, and .env.example lists every variable with dummy values",
          "docker compose exec api env shows only *_FILE paths for secrets, not their values",
          "docker compose config shows bind mounts and debug logging in development, and docker compose -f compose.yaml -f compose.prod.yaml config shows neither",
          "The production-style file sets a restart policy and memory limits",
        ],
      },
      {
        id: "hardening-and-ops",
        title: "Hardening, automation and troubleshooting",
        description: "Add read-only root filesystem and dropped capabilities where the app allows, write the Makefile, tag the image with a version and SHA, and write the README with troubleshooting notes.",
        checks: [
          "The api service runs with read_only: true (plus tmpfs if needed) and cap_drop: [ALL] and still passes its healthcheck",
          "make up, make logs, make test and make down work from a fresh clone",
          "The image is tagged with a full version and a sha- tag (pushed to a local practice registry or your own account only)",
          "The README troubleshooting section explains at least five failures, including a port conflict, exit code 137 and a database that isn't ready",
        ],
      },
    ],
    testCases: [
      {
        name: "Fresh clone start-up",
        steps: "On a machine (or VM) that has never run the project, clone the repository, copy .env.example to .env, create the secrets file as the README describes, and run make up.",
        expected: "All three services become healthy without manual steps, and GET /healthz returns 200 on 127.0.0.1.",
      },
      {
        name: "Data persistence",
        steps: "Create two orders through the API, run docker compose down (without -v), then docker compose up -d --wait and list orders.",
        expected: "Both orders are still listed, because they are stored in the named volume.",
      },
      {
        name: "Database outage recovery",
        steps: "With the stack running, run docker compose restart db and call the list endpoint repeatedly for 30 seconds.",
        expected: "Requests fail briefly or return a clear error while the database restarts, then succeed again without restarting the API, thanks to connection retries.",
      },
      {
        name: "Secrets audit",
        steps: "Run docker inspect on the api and db containers, docker history --no-trunc on the API image, and search the Git history for the password string. Then save the API image and search every layer with the script from the secrets lesson in Module 4.",
        expected: "The password appears in none of them, and only the *_FILE paths are visible. The layer search prints nothing, not even an error: no layer holds the password, a secrets/ folder or a .env file, even one that a later step deleted.",
      },
      {
        name: "Non-root and read-only",
        steps: "Run docker compose exec api id and docker compose exec api touch /app/test.txt.",
        expected: "id shows a non-root UID; the touch fails with a read-only file system error, while the app keeps serving requests.",
      },
      {
        name: "Cache behaviour",
        steps: "Disable the cache with its environment variable, restart the API and list orders; then enable it and list orders twice.",
        expected: "The API works in both modes; with the cache enabled, the second request is served from Redis (visible in logs or a response header you document).",
      },
    ],
    rubric: [
      {
        criterion: "Image quality",
        levels: {
          excellent: "Multi-stage build with a well-justified minimal base, cache-friendly ordering, pinned base (tag plus digest or an update bot), non-root numeric user, exec-form CMD and OCI labels.",
          proficient: "Multi-stage, non-root image with sensible ordering and a pinned tag; minor size or caching improvements possible.",
          developing: "Single-stage or root image, poor caching, or build tools left in the final image.",
        },
      },
      {
        criterion: "Compose design and reliability",
        levels: {
          excellent: "Healthchecks on every service, service_healthy conditions, app-level retries, named volumes, a clean override and production file, and docker compose config used to verify them.",
          proficient: "Healthchecks and conditions on dependencies, a named volume and a working dev override.",
          developing: "Plain depends_on only, data lost on down, or environments maintained as diverging copies.",
        },
      },
      {
        criterion: "Configuration and secrets",
        levels: {
          excellent: "Every setting documented with defaults; secrets delivered as files via Compose secrets and _FILE variables; nothing sensitive in Git, the image or inspect output; .dockerignore and .gitignore cover secrets.",
          proficient: "The database password is delivered as a file and kept out of Git, the image and docker inspect's environment list; some settings lack a documented default.",
          developing: "Credentials committed, baked into the image or passed as plain environment variables, or undocumented configuration.",
        },
      },
      {
        criterion: "Security hardening",
        levels: {
          excellent: "Read-only root filesystem, dropped capabilities, no-new-privileges, loopback-only ports, resource limits, and a scan report with triaged findings.",
          proficient: "Non-root user, loopback-only ports and resource limits.",
          developing: "Runs as root, publishes on all interfaces without reason, or uses privileged options.",
        },
      },
      {
        criterion: "Developer experience and documentation",
        levels: {
          excellent: "One-command workflows, safe clean targets, and a README with architecture, configuration table and a troubleshooting guide that reflects real failures you hit.",
          proficient: "Working scripts and a README that lets a newcomer run the project.",
          developing: "Manual multi-step setup or a README that omits configuration or troubleshooting.",
        },
      },
    ],
    estimatedMinutes: 900,
    stretch: [
      "Add a migrations service that runs before the API using condition: service_completed_successfully",
      "Build a multi-platform image (linux/amd64 and linux/arm64) with docker buildx and push it to a local practice registry",
      "Generate an SBOM and a vulnerability report with Docker Scout, and document how you triaged the findings",
      "Add Compose Watch or a bind-mount workflow for live reload without hiding installed dependencies",
      "Add a CI workflow that builds the image and runs the test target (see the CI/CD with GitHub Actions course)",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "single",
        prompt: "What does a container image NOT include?",
        options: [
          "The language runtime and system libraries",
          "The host's Linux kernel",
          "The default start command",
          "Your application's installed dependencies",
        ],
        answer: 1,
        feedback: [
          "Runtimes and libraries are part of the image's userland.",
          "Correct: containers share the host kernel; images carry only userland files and metadata.",
          "CMD and ENTRYPOINT are part of the image configuration.",
          "Dependencies installed during the build are in the image's layers.",
        ],
        explain: "Images package userland and defaults; the kernel always comes from the host (or Docker Desktop's VM).",
      },
      {
        type: "scenario",
        scenario: "A teammate says containers are \"tiny VMs\", so a container should keep running after its app crashes, \"like a server does\".",
        prompt: "Which correction is accurate?",
        options: [
          "A container is an isolated process; when its main process exits, the container stops",
          "Containers keep running until docker rm is called, whatever the app does",
          "Containers restart their app automatically because they boot an init system",
          "Containers stop only when their healthcheck fails",
        ],
        answer: 0,
        feedback: [
          "Correct: a container lives exactly as long as its main process. Restart policies, not the container itself, bring it back.",
          "Containers stop when their main process ends; docker rm only deletes stopped containers.",
          "Containers don't boot an OS or init system by default.",
          "Healthchecks report status; they don't stop containers.",
        ],
        explain: "A container is a process with namespaces and cgroups, not a machine.",
      },
      {
        type: "fill",
        prompt: "`ghcr.io/example-org/orders-api:1.4.2` has the registry `ghcr.io`, the repository `example-org/orders-api` and the tag ____.",
        accept: ["1.4.2"],
        explain: "The tag follows the last colon in the final path component.",
      },
      {
        type: "debug",
        prompt: "Code edits trigger a full dependency reinstall on every build. Click the line that should move below the install step.",
        language: "text",
        code: "FROM python:3.12-slim\nWORKDIR /app\nCOPY . .\nRUN pip install --no-cache-dir -r requirements.txt\nCMD [\"python\", \"-m\", \"app\"]",
        answerLine: 3,
        fix: "COPY requirements.txt .",
        explain: "Copy only requirements.txt before installing, and copy the rest of the code after the install so code changes don't invalidate it.",
      },
      {
        type: "single",
        prompt: "A .dockerignore contains `*.log`. Is `logs/app.log` excluded?",
        options: [
          "Yes, because * matches any characters including /",
          "No, because * matches within one path segment; use **/*.log",
          "Yes, because .dockerignore patterns are matched against files at any depth in the context",
          "No, because .dockerignore can't exclude files inside subfolders, only at the root",
        ],
        answer: 1,
        feedback: [
          "In .dockerignore, * does not cross directory separators.",
          "Correct: *.log only matches at the context root. **/*.log matches at any depth.",
          "Patterns are relative to the context root; only ** spans directories.",
          "Directories and files at any depth can be excluded with the right pattern.",
        ],
        explain: "* stays within a segment; ** matches any number of directories.",
      },
      {
        type: "multi",
        prompt: "Which practices keep secrets out of images? Select all that apply.",
        options: [
          "Using RUN --mount=type=secret for build-time credentials",
          "Listing .env and key files in .dockerignore",
          "Mounting run-time secrets as files with Compose secrets",
          "Deleting the secret file in a RUN step after COPY . .",
          "Passing the token with --build-arg to an ARG line",
        ],
        answers: [0, 1, 2],
        feedback: [
          "Correct: build secrets are mounted for one step and never stored in a layer.",
          "Correct: excluded files never reach the builder.",
          "Correct: run-time secrets are supplied when the container starts, not built in.",
          "The COPY layer still contains the file; later deletion only hides it.",
          "Build argument values can be recorded in the image history or build metadata, so they aren't private.",
        ],
        explain: "Keep secrets out of the build context and layers; supply them at run time as files.",
      },
      {
        type: "scenario",
        scenario: "You run `docker run -d --name api --network shop -e DB_HOST=localhost api:1` with a database container named `db` on the same network. The API logs ECONNREFUSED.",
        prompt: "What should DB_HOST be?",
        options: ["db", "host.docker.internal", "0.0.0.0", "127.0.0.1"],
        answer: 0,
        feedback: [
          "Correct: on a user-defined network, container names resolve through Docker's DNS.",
          "That name reaches the host, not another container on the network.",
          "0.0.0.0 is a listening address, not a destination to connect to.",
          "127.0.0.1 is the API container's own loopback, the same as localhost.",
        ],
        explain: "Inside a container, localhost is the container. Use the other container's name.",
      },
      {
        type: "single",
        prompt: "Which storage choice fits PostgreSQL data in a Compose project?",
        options: [
          "The container's writable layer",
          "A named volume mounted at the data directory",
          "A tmpfs mount at the data directory",
          "A bind mount of the project's src folder",
        ],
        answer: 1,
        feedback: [
          "The writable layer is deleted with the container.",
          "Correct: named volumes persist independently of containers and are managed by Docker.",
          "tmpfs lives in memory and vanishes when the container stops.",
          "The source folder is for code, and database files don't belong there.",
        ],
        explain: "Named volumes are the standard home for container data.",
      },
      {
        type: "code",
        prompt: "Complete the depends_on condition so the API waits until the database passes its healthcheck.",
        language: "text",
        code: "depends_on:\n  db:\n    condition: ____",
        accept: ["service_healthy"],
        explain: "service_healthy waits for the healthcheck; the default service_started only waits for the container to start.",
      },
      {
        type: "scenario",
        scenario: "`compose.yaml` sets api `environment: {LOG_LEVEL: info, PORT: \"8000\"}`; `compose.override.yaml` sets `environment: {LOG_LEVEL: debug}`. You run `docker compose up`.",
        prompt: "What environment does the api container get from these files?",
        options: [
          "LOG_LEVEL=debug only, because the override replaces the environment section",
          "LOG_LEVEL=debug and PORT=8000",
          "LOG_LEVEL=info and PORT=8000, because the base file wins",
          "An error, because LOG_LEVEL is defined twice",
        ],
        answer: 1,
        feedback: [
          "environment is merged by key, not replaced wholesale.",
          "Correct: keys are merged and the later file wins on LOG_LEVEL.",
          "Later files take precedence when merging.",
          "Redefining a key in an override is the normal use of overrides.",
        ],
        explain: "Compose merges environment by variable name, with the override winning.",
      },
      {
        type: "single",
        prompt: "Which statement about Docker Engine restart policies is correct?",
        options: [
          "Containers marked unhealthy are restarted automatically",
          "on-failure restarts only after a non-zero exit code",
          "unless-stopped restarts a manually stopped container when the daemon restarts",
          "always ignores manual stops and restarts the container immediately",
        ],
        answer: 1,
        feedback: [
          "Restart policies react to exits, not health status.",
          "Correct: a clean exit (0) isn't a failure, so it isn't restarted.",
          "That describes always; unless-stopped keeps it stopped.",
          "A manual stop suspends the policy until the daemon restarts or you start it again.",
        ],
        explain: "on-failure = non-zero exits; always vs unless-stopped differ on daemon restarts after manual stops.",
      },
      {
        type: "fill",
        prompt: "A container that was OOM-killed reports exit code ____.",
        accept: ["137"],
        explain: "The OOM killer sends SIGKILL (9), so the exit code is 128 + 9 = 137, and OOMKilled is true.",
      },
      {
        type: "multi",
        prompt: "Which run-time options weaken a container's isolation from the host? Select all that apply.",
        options: [
          "--privileged",
          "-v /var/run/docker.sock:/var/run/docker.sock",
          "--cap-drop ALL",
          "--pid host",
          "--read-only",
        ],
        answers: [0, 1, 3],
        feedback: [
          "Correct: all capabilities and host device access.",
          "Correct: control of the daemon is equivalent to root on the host.",
          "Dropping capabilities strengthens isolation.",
          "Correct: the container sees and can signal host processes.",
          "A read-only root filesystem limits what a compromised process can change. It strengthens the container.",
        ],
        explain: "Privileged mode, the Docker socket and host namespaces all remove isolation.",
      },
      {
        type: "order",
        prompt: "Order the steps to publish a release image safely.",
        items: [
          "Build the image and run its tests",
          "Tag it with the full version and a sha- tag, and log in with a least-privilege token",
          "Push the tags and record the digest",
          "Deploy by version tag or digest, never latest",
        ],
        explain: "Build and test first. Tagging and logging in can happen in either order, but both must come before the push. The push gives you the digest to record, and only then can you deploy that exact reference.",
      },
      {
        type: "short",
        prompt: "A teammate wants to free disk space with `docker system prune -a --volumes -f` on a shared development server. Explain the risk and a safer approach.",
        modelAnswer:
          "That command deletes all stopped containers, every image not used by a container, the build cache and every unused anonymous volume, without asking for confirmation. Named volumes are kept, but on a shared server a colleague's stopped database may have its data in an anonymous volume, and the deletion is permanent. A safer approach is to run docker system df to see where the space goes, list candidates, then prune the narrowest category (build cache, dangling images, stopped containers), keep the confirmation prompt, and back up or agree on any volume removal with the owners.",
        keyPoints: [
          "-a removes all unused images and --volumes removes unused anonymous volumes, permanently",
          "-f skips the confirmation prompt",
          "Measure first with docker system df",
          "Prune the narrowest category and coordinate volume deletion",
        ],
      },
    ],
  },
};
