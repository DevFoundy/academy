export default {
  id: "operating-systems-fundamentals",
  version: 1,
  status: "published",
  title: "Operating Systems Fundamentals",
  subtitle: "How the kernel shares one machine safely among many programs",
  summary:
    "Learn how an operating system runs processes, schedules the CPU, coordinates threads, manages memory and stores files, by tracing each mechanism step by step and simulating it in Python.",
  description: `Every program you have written ran on top of an operating system. The OS decided when your code got the CPU, gave it memory that looked private, turned \`print\` into bytes on a screen and kept a crash in one program from taking down the rest. This course opens that box.

You will follow the mechanisms the way a kernel does: what happens on a system call, how a timer interrupt lets the OS take the CPU back, how a scheduler picks the next process, why two threads adding to one counter can lose updates, how a virtual address becomes a physical one, and how a file system survives a power cut. Each lesson states the cost of the mechanism and the trade-off it makes, and points to where real systems such as Linux use it.

You learn by simulating. Instead of reading about round robin, you write a scheduler and measure its waiting times. Instead of memorising page-replacement policies, you count page faults on real reference strings. The capstone combines these into an OS simulator lab with pluggable schedulers and a paging simulator, plus a written analysis of the trade-offs you measured.`,
  school: "cs",
  track: "Core Computer Science",
  level: "intermediate",
  audience: "Learners who can write Python functions with loops, lists and dicts and want a university-level understanding of what the operating system does underneath their programs.",
  updated: "2026-12",
  tags: ["operating systems", "processes", "cpu scheduling", "concurrency", "deadlock", "virtual memory", "paging", "file systems", "linux"],
  skills: [
    "Trace system calls, interrupts and process lifecycles through user and kernel mode",
    "Simulate and compare CPU scheduling policies using turnaround, waiting and response time",
    "Identify race conditions and apply locks, semaphores and condition variables",
    "Detect and avoid deadlock, including running the banker's safety algorithm",
    "Translate virtual addresses and size page tables, TLBs and effective access times",
    "Compare page-replacement policies and explain thrashing and working sets",
    "Explain how file systems store data and recover from crashes with journaling",
  ],
  objectives: [
    "Explain how the kernel, user mode, system calls and interrupts let one OS control many programs safely",
    "Describe a process's address space and lifecycle, including fork, exec, wait, exit, zombies and orphans",
    "Simulate FCFS, SJF, SRTF, round robin and MLFQ scheduling and justify a policy choice with metrics",
    "Find race conditions in interleavings and fix them with appropriate synchronisation primitives",
    "Apply the Coffman conditions and the banker's algorithm to reason about deadlock",
    "Calculate page-table sizes, address translations, effective access times and page-fault counts",
    "Explain how inodes, journaling and permissions keep stored data organised, consistent and protected",
  ],
  prerequisites: {
    courses: ["programming-fundamentals", "python-for-beginners"],
    knowledge: [
      "Write Python functions using loops, lists, dictionaries and classes",
      "Comfortable with school algebra and powers of two, such as 2 to the power 12",
    ],
  },
  resources: [
    { title: "Operating Systems: Three Easy Pieces (OSTEP)", url: "https://pages.cs.wisc.edu/~remzi/OSTEP/", note: "Free textbook by Remzi and Andrea Arpaci-Dusseau; this course follows its virtualisation, concurrency and persistence structure" },
    { title: "syscalls(2) Linux manual page", url: "https://man7.org/linux/man-pages/man2/syscalls.2.html", note: "The list of Linux system calls" },
    { title: "fork(2) Linux manual page", url: "https://man7.org/linux/man-pages/man2/fork.2.html", note: "Exact semantics of creating a process on Linux" },
    { title: "The Linux kernel documentation", url: "https://docs.kernel.org/", note: "Official kernel documentation, including scheduler and file system guides" },
    { title: "Virtual memory (Wikipedia)", url: "https://en.wikipedia.org/wiki/Virtual_memory", note: "Overview of paging, page tables and history" },
  ],
  glossary: [
    { term: "Kernel", definition: "The core of the operating system that runs in privileged mode and controls hardware, memory and scheduling." },
    { term: "System call", definition: "A controlled request from a user program to the kernel, entered through a trap instruction." },
    { term: "Interrupt", definition: "A signal from hardware that makes the CPU stop what it is doing and run a kernel handler." },
    { term: "Process", definition: "A running program together with its address space, registers, open files and other kernel state." },
    { term: "Process control block (PCB)", definition: "The kernel's record of one process: its ID, state, saved registers, memory mappings and open files." },
    { term: "Context switch", definition: "Saving the CPU state of one process or thread and restoring another's so it can run." },
    { term: "Turnaround time", definition: "The time from a job's arrival to its completion." },
    { term: "Thread", definition: "An independent flow of execution inside a process that shares the process's memory with its other threads." },
    { term: "Race condition", definition: "A bug where the result depends on the timing of operations from different threads." },
    { term: "Critical section", definition: "Code that accesses shared data and must not be run by more than one thread at a time." },
    { term: "Deadlock", definition: "A state where each thread in a group waits for a resource held by another, so none can proceed." },
    { term: "Virtual address", definition: "An address used by a program, which the hardware translates to a physical memory address." },
    { term: "Page table", definition: "A per-process data structure that maps virtual page numbers to physical frame numbers." },
    { term: "TLB", definition: "Translation lookaside buffer: a small, fast cache of recent virtual-to-physical page translations." },
    { term: "Page fault", definition: "An exception raised when a program touches a page that is not currently mapped in physical memory." },
    { term: "Thrashing", definition: "When a system spends most of its time moving pages in and out of memory instead of doing useful work." },
    { term: "Inode", definition: "A file system record that stores a file's metadata and the locations of its data blocks, but not its name." },
    { term: "Journaling", definition: "Writing intended changes to a log before applying them, so a crash can be recovered by replaying or discarding the log." },
  ],
  modules: [
    {
      id: "what-an-os-does",
      title: "What an operating system does",
      summary: "How the kernel stays in control of the machine through privilege modes, system calls and interrupts, and how it represents and manages running programs as processes.",
      lessons: [
        {
          id: "kernel-mode-and-system-calls",
          title: "Kernel mode, user mode and system calls",
          objectives: [
            "Distinguish what code running in user mode and kernel mode is allowed to do",
            "Trace the steps of a system call from the library call to the return value",
            "Estimate how buffering reduces the number of system calls a program makes",
          ],
          keyTerms: [
            { term: "Kernel mode", definition: "The privileged CPU mode in which every instruction, including those that control hardware and memory mappings, is allowed." },
            { term: "User mode", definition: "The restricted CPU mode that ordinary programs run in; privileged instructions cause an exception." },
            { term: "System call", definition: "A request to the kernel made by executing a special trap instruction with a call number and arguments." },
            { term: "Trap instruction", definition: "An instruction, such as syscall on x86-64, that deliberately switches the CPU into kernel mode at a fixed entry point." },
            { term: "Buffering", definition: "Collecting many small writes in user-space memory and handing them to the kernel in one larger system call." },
          ],
          body: `## Why the hardware has two modes

Your computer runs dozens of programs at once, and every one of them may contain bugs. If any program could talk to the disk controller directly, reprogram the timer or rewrite another program's memory, one mistake would bring down the whole machine. The operating system prevents this with help from the CPU itself.

Modern CPUs have at least two **privilege modes**. In **kernel mode** every instruction is allowed: the code can configure memory mappings, disable interrupts and talk to devices. In **user mode** those privileged instructions are forbidden. If a user program tries one, the CPU does not run it. Instead it stops the program and jumps into the kernel, which usually kills the offender. On x86 these modes are called rings, with the kernel in ring 0 and applications in ring 3. On 64-bit ARM they are called exception levels.

The **kernel** is the part of the OS that runs in kernel mode. Everything else, including your Python interpreter, your browser and even many system utilities, runs in user mode.

## Asking the kernel for help

A user program still needs to open files, send network packets and print text. It does this with a **system call**: a controlled request to the kernel. The program cannot jump to any kernel address it likes. It can only enter through one door, a **trap instruction** such as \`syscall\` on x86-64, and the kernel decides what to do.

\`\`\`text
 USER MODE                         KERNEL MODE
 +--------------------------+      +-------------------------------+
 | print("hi")              |      |                               |
 |  -> CPython file object  |      | 3. save user registers        |
 |  -> libc write(fd,buf,n) |      | 4. look up call number in the |
 | 1. put call number and   |      |    system call table          |
 |    arguments in registers|      | 5. check arguments (is fd     |
 | 2. execute syscall ------+----> |    open? is buf readable?)    |
 |                          |      | 6. run sys_write              |
 | 8. continue with result  | <----+ 7. restore registers, return  |
 +--------------------------+      +-------------------------------+
\`\`\`

Step by step, a \`write\` call on Linux looks like this. The C library places the system call number for \`write\` and its three arguments (file descriptor, buffer address, length) in agreed registers. It executes the trap instruction. The CPU switches to kernel mode and jumps to the kernel's single entry point. The kernel saves the user program's registers, uses the call number as an index into its **system call table**, and runs the matching function. That function checks every argument, because the caller is untrusted: the buffer pointer could point at memory the program does not own. Finally the kernel restores the saved registers, puts the result (bytes written, or a negative error code) in a register and returns to user mode.

## What a crossing costs

A system call is much more expensive than an ordinary function call. A function call is a jump and a few register saves. A system call also switches privilege mode, switches to a kernel stack, saves the full user register state, validates arguments and may disturb the CPU caches that were warm with the program's data. On modern CPUs, defences against speculative-execution attacks have added more work to each crossing.

So for many small writes, the cost is dominated by the number of crossings, not by the bytes copied. That gives the central trade-off of this lesson: **fewer, larger system calls are faster, but data waits longer in user memory before the kernel sees it.** This is why language runtimes buffer output. Python's file objects collect your writes in a user-space buffer and call \`write\` only when the buffer fills, when you call \`flush()\`, or when the file closes. A common misconception is that \`print\` sends each line straight to the screen or disk. Usually it only copies the text into a buffer, so a program that crashes can lose output it "printed".

The simulation below counts the write system calls needed to send 100,000 single-byte writes through buffers of different sizes. The timing model is an assumption for illustration only: 1 microsecond per system call plus 1 nanosecond per byte copied.

\`\`\`python
def count_write_calls(total_bytes, chunk, buffer_size):
    calls = 0
    buffered = 0
    written = 0
    while written < total_bytes:
        n = min(chunk, total_bytes - written)
        written += n
        buffered += n
        if buffered >= buffer_size:
            calls += 1
            buffered = 0
    if buffered:
        calls += 1
    return calls

for size in (1, 512, 4096, 65536):
    calls = count_write_calls(100_000, 1, size)
    cost_us = calls * 1.0 + 100_000 * 0.001
    print(f"buffer {size:>6}: {calls:>6} write calls, about {cost_us:8.1f} us")
\`\`\`

\`\`\`output
buffer      1: 100000 write calls, about 100100.0 us
buffer    512:    196 write calls, about    296.0 us
buffer   4096:     25 write calls, about    125.0 us
buffer  65536:      2 write calls, about    102.0 us
\`\`\`

## Worked example

A program writes 100,000 bytes, one byte per call, and you want to know how much a 4096-byte buffer saves under the model above.

1. Unbuffered (buffer size 1): every byte is its own system call, so there are 100,000 calls.
2. Cost unbuffered: 100,000 calls x 1 us = 100,000 us, plus 100,000 bytes x 0.001 us = 100 us, so 100,100 us, about 0.1 seconds.
3. With a 4096-byte buffer: the buffer fills every 4096 bytes. 100,000 / 4096 = 24.4, so there are 24 full flushes and one final partial flush of the remaining 1,696 bytes, giving 25 calls.
4. Cost buffered: 25 x 1 us + 100 us = 125 us.
5. Speed-up: 100,100 / 125 is roughly 800 times, and the copying cost (100 us) is now most of the total.

Notice the diminishing returns. Going from 4096 to 65536 bytes saves only 23 more calls. Larger buffers also use more memory and delay data, which matters for a log file you want to read while the program runs.

## Seeing it on a real system

On Linux, \`strace -c python3 script.py\` counts every system call a program makes. Running a script that prints 10,000 lines to a terminal and then to a file shows the difference buffering makes: terminals are line-buffered by default in Python, files are block-buffered. The kernel's own list of calls is documented in the \`syscalls(2)\` manual page.
`,
          exercise: {
            type: "code",
            language: "python",
            title: "Count the system calls a buffer saves",
            prompt: `Write \`count_syscalls(write_sizes, buffer_size)\` that simulates a user-space write buffer and returns how many \`write\` system calls reach the kernel.

Rules:

- \`write_sizes\` is a list of byte counts the program writes, in order.
- If \`buffer_size\` is 0, there is no buffer: every write with a size above 0 is one system call.
- Otherwise add each write to the buffer. Whenever the buffered total reaches or passes \`buffer_size\`, flush everything (one system call) and start again from 0.
- When the program ends, flush anything left in the buffer with one final system call.

For example, ten 1-byte writes with a 4-byte buffer flush after the 4th and 8th writes and once at the end: 3 calls.`,
            starter: `def count_syscalls(write_sizes, buffer_size):
    # Simulate the buffer and count flushes
    return len(write_sizes)
`,
            solution: `def count_syscalls(write_sizes, buffer_size):
    if buffer_size == 0:
        return sum(1 for size in write_sizes if size > 0)
    calls = 0
    buffered = 0
    for size in write_sizes:
        buffered += size
        if buffered >= buffer_size:
            calls += 1
            buffered = 0
    if buffered > 0:
        calls += 1
    return calls
`,
            tests: [
              { name: "ten 1-byte writes, 4-byte buffer", check: "count_syscalls([1] * 10, 4) == 3" },
              { name: "a large write forces an early flush", check: "count_syscalls([100, 5000, 20], 4096) == 2" },
              { name: "no writes means no calls", check: "count_syscalls([], 4096) == 0" },
              { name: "unbuffered mode is one call per write", check: "count_syscalls([3, 3, 3], 0) == 3" },
              { name: "a zero-size write makes no call", check: "count_syscalls([3, 0, 3], 0) == 2" },
              { name: "an exactly full buffer needs no extra final flush", check: "count_syscalls([4096], 4096) == 1" },
              { name: "50,000 twenty-byte messages through 8 KiB", check: "count_syscalls([20] * 50000, 8192) == 122" },
            ],
            hints: [
              "Handle buffer_size == 0 first as a special case.",
              "Keep a running total. When it reaches buffer_size, add one to the call count and reset the total to 0.",
              "After the loop, one more call is needed only if the running total is above 0.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why is a system call much slower than an ordinary function call inside your program?",
              options: [
                "The kernel is written in a slower language than user programs",
                "It changes CPU mode, saves state, checks inputs",
                "Each call has to wait for the next timer interrupt",
                "The CPU must reload the whole program from disk first",
              ],
              answer: 1,
              feedback: [
                "Kernels are mostly written in C, just like many fast user programs. The cost comes from the crossing, not the language.",
                "Correct. The trap, mode switch, register saving, kernel stack switch and argument checks all add work that a plain call does not need.",
                "System calls enter the kernel immediately through the trap instruction. They do not wait for the timer.",
                "Nothing is reloaded from disk. The program stays in memory while the kernel runs.",
              ],
              explain: "The expensive part is crossing the user/kernel boundary: trapping, switching mode and stack, saving registers and checking untrusted arguments.",
            },
            {
              type: "scenario",
              scenario: "A logging library calls `write()` directly for every 20-byte message. A service logs 50,000 messages. You change the library to collect messages in an 8192-byte buffer and flush whenever the buffer reaches 8192 bytes, plus once at exit.",
              prompt: "Roughly how many write system calls does the service make after the change?",
              options: ["About 50,000", "About 120", "About 6", "About 1,000,000"],
              answer: 1,
              feedback: [
                "That is the count before the change, with one call per message.",
                "Correct. 50,000 x 20 = 1,000,000 bytes, and each flush sends about 8,200 bytes (410 messages), so there are 122 calls.",
                "That would need flushes of about 170,000 bytes each, far larger than the buffer.",
                "That is the number of bytes, not the number of calls. Each call carries thousands of bytes.",
              ],
              explain: "The buffer reaches 8,192 bytes after 410 messages (8,200 bytes). 50,000 messages make 121 full flushes and one final partial flush at exit: 122 calls, about 120 in round numbers.",
            },
          ],
          takeaways: [
            "The CPU enforces user and kernel mode, so only the kernel can touch hardware and memory mappings directly.",
            "A system call enters the kernel through one trap instruction, and the kernel validates every argument before acting.",
            "For small writes the cost of a system call is mostly the crossing, so buffering many of them into few large calls is a big win.",
          ],
        },
        {
          id: "interrupts-traps-exceptions",
          title: "Interrupts, traps and exceptions",
          objectives: [
            "Classify an event as a hardware interrupt, a trap or an exception",
            "Describe how the CPU uses an interrupt vector table to enter the kernel",
            "Explain why a timer interrupt is essential for the OS to keep control",
          ],
          keyTerms: [
            { term: "Hardware interrupt", definition: "An asynchronous signal from a device, such as a timer or network card, asking the CPU for attention." },
            { term: "Trap", definition: "A synchronous, intentional entry into the kernel caused by an instruction, such as a system call." },
            { term: "Exception (fault)", definition: "A synchronous entry into the kernel caused by an error or special condition in the current instruction, such as a page fault." },
            { term: "Interrupt vector table", definition: "A kernel-configured table that tells the CPU which handler to run for each interrupt or exception number." },
            { term: "Timer interrupt", definition: "A periodic hardware interrupt that lets the kernel regain the CPU even from a program that never makes a system call." },
          ],
          body: `## Three ways into the kernel

The kernel is not a program that runs alongside yours, waiting its turn. Most of the time your code is on the CPU and the kernel is not running at all. The kernel only runs when something forces the CPU to switch to it. There are three kinds of event that do this.

- A **hardware interrupt** comes from a device: the timer fired, a network packet arrived, a disk finished a read. It is **asynchronous**: it has nothing to do with the instruction that happened to be running.
- A **trap** is caused on purpose by an instruction. A system call is the main example. It is **synchronous**: running the same code again triggers it at the same point.
- An **exception**, also called a fault, is caused by a problem with the current instruction: dividing an integer by zero on x86, executing an illegal instruction, or touching memory that is not mapped. It is also synchronous.

Terminology varies between textbooks and CPU manuals. Some books call all three "interrupts" or all synchronous ones "traps". What matters is the mechanism, which is broadly the same for all of them.

## The mechanism

During boot the kernel fills in an **interrupt vector table** (on x86 it is called the interrupt descriptor table). Each entry pairs an event number with the address of a kernel handler. User programs cannot change this table, because the instruction that loads it is privileged.

\`\`\`text
 event happens          CPU (hardware does this)        kernel
 ------------    ----------------------------------    ---------------
 timer / trap -> 1. finish or abort current instr
 / fault        2. switch to kernel mode + stack
                3. push user PC, flags, registers
                4. read vector table[event number] -> run handler
                                                       decide: resume,
                                                       switch process,
                                                       or kill it
                5. return-from-interrupt instruction <- restore state
                   restores mode and PC                 and return
\`\`\`

The state before: user code running in user mode, with its program counter (PC) pointing at the next instruction. The operation: the CPU saves enough state to resume later, switches to kernel mode and jumps to the handler that the table names. The state after: the handler has done its work and executes a special return instruction (\`iret\` on x86), which restores the saved state and drops back to user mode. For a page fault, the handler may load the missing page and then re-run the faulting instruction. For a system call it resumes at the instruction after the trap. For an integer divide-by-zero on x86 it usually ends the process: on Linux the process receives the SIGFPE signal. (64-bit ARM returns 0 instead of faulting.)

The simulation below models this dispatch with a dictionary as the vector table. The numbers are chosen for illustration. On x86, vector 14 really is the page-fault exception, and 32-bit Linux historically used vector 128 (0x80) for system calls. 64-bit Linux uses the faster \`syscall\` instruction instead, which jumps to its own entry point rather than reading the table.

\`\`\`python
def on_timer(cpu):
    cpu["ticks"] += 1
    return "timer: tick " + str(cpu["ticks"]) + ", maybe switch process"

def on_page_fault(cpu):
    return "page fault: load page, re-run instruction at pc " + str(cpu["pc"])

def on_syscall(cpu):
    return "syscall: do the work, resume at pc " + str(cpu["pc"] + 1)

vector_table = {32: on_timer, 14: on_page_fault, 128: on_syscall}

cpu = {"pc": 0, "ticks": 0, "mode": "user"}
events = {3: 32, 5: 128, 7: 14, 9: 32}

for pc in range(10):
    cpu["pc"] = pc
    if pc in events:
        cpu["mode"] = "kernel"
        message = vector_table[events[pc]](cpu)
        cpu["mode"] = "user"
        print(f"pc={pc}: vector {events[pc]:>3} -> {message}")
print("timer ticks handled:", cpu["ticks"])
\`\`\`

\`\`\`output
pc=3: vector  32 -> timer: tick 1, maybe switch process
pc=5: vector 128 -> syscall: do the work, resume at pc 6
pc=7: vector  14 -> page fault: load page, re-run instruction at pc 7
pc=9: vector  32 -> timer: tick 2, maybe switch process
timer ticks handled: 2
\`\`\`

## Why the timer matters

Imagine a program stuck in \`while True: pass\`. It never makes a system call and never faults. Without some other way in, the kernel would never run again, and the program would own the CPU forever. The **timer interrupt** solves this. The kernel programs a hardware timer before it hands the CPU to a process. When the timer fires, the CPU is forced into the timer handler, and the scheduler can switch to another process. OSTEP calls this approach **limited direct execution**: programs run directly on the CPU at full speed, but only within limits the kernel can always enforce.

A common misconception is that the OS "watches" programs continuously. It does not. Between interrupts, traps and faults, the kernel is not executing at all on that CPU core. Its control comes entirely from the guarantee that the timer will fire.

## Worked example

On Linux, the periodic tick rate is a build option, \`CONFIG_HZ\`, with common choices of 100, 250, 300 and 1000 ticks per second. Suppose the kernel uses 250 Hz and each timer interrupt costs about 2 microseconds of handler time (an assumed figure).

1. Tick interval: 1 / 250 s = 4 ms. A CPU-bound loop is interrupted at least every 4 ms.
2. Interrupts per second: 250.
3. Handler time per second: 250 x 2 us = 500 us.
4. Overhead: 500 us / 1,000,000 us = 0.05% of the CPU.
5. At 1000 Hz the interval falls to 1 ms and the overhead rises to 1000 x 2 us = 2,000 us, or 0.2%.

This is the trade-off: a faster tick lets the scheduler react sooner, but costs more CPU time and power. Modern Linux kernels can stop the periodic tick on idle cores (the tickless or NO_HZ options) so an idle laptop is not woken hundreds of times per second for nothing.

## A brief look at boot

Interrupts only work once the vector table exists, so someone has to build it. When you power on, firmware (BIOS or UEFI) runs first, checks hardware and loads a **bootloader** such as GRUB. The bootloader loads the kernel image into memory and jumps to it. The kernel starts in kernel mode, sets up memory management and the vector table, starts device drivers, and finally creates the first user process, PID 1 (on many Linux distributions this is systemd). From then on, the kernel only runs when an interrupt, trap or exception brings it back.
`,
          exercise: {
            type: "classify",
            title: "Which way into the kernel?",
            prompt: "Sort each event by how it transfers control to the kernel.",
            categories: ["Hardware interrupt", "Trap (system call)", "Exception (fault)"],
            items: [
              { text: "The network card signals that a packet has arrived", category: "Hardware interrupt" },
              { text: "The periodic timer fires while a loop is running", category: "Hardware interrupt" },
              { text: "A disk controller reports that a read has finished", category: "Hardware interrupt" },
              { text: "A program calls open() to read a file", category: "Trap (system call)" },
              { text: "Python's print() flushes its buffer with write()", category: "Trap (system call)" },
              { text: "An instruction touches a page that is not in memory", category: "Exception (fault)" },
              { text: "Integer division by zero on an x86 CPU", category: "Exception (fault)" },
              { text: "User code tries to execute a privileged instruction", category: "Exception (fault)" },
            ],
            explain: "Device signals are asynchronous hardware interrupts. Deliberate requests through the trap instruction are system calls. Problems caused by the current instruction, such as a missing page, an integer division by zero on x86 or a privileged instruction in user mode, are exceptions.",
          },
          check: [
            {
              type: "single",
              prompt: "A program runs `while True: pass` and never makes a system call. How does the kernel get the CPU back to run other programs?",
              options: [
                "The program eventually raises a page fault",
                "The kernel checks the loop between instructions",
                "A timer interrupt forces the CPU into the kernel",
                "The loop is compiled to call yield() every iteration",
              ],
              answer: 2,
              feedback: [
                "A tight loop touches no new memory, so it may never fault. The kernel cannot rely on that.",
                "The kernel is not running while user code runs on that core, so it cannot check anything between instructions.",
                "Correct. The kernel programs the timer before switching to the process, and the timer interrupt guarantees it regains control.",
                "Nothing inserts yield calls into user code. Preemption comes from hardware, not from the program's cooperation.",
              ],
              explain: "Limited direct execution relies on the timer interrupt. Whatever the program does, the timer fires and the CPU enters the kernel's handler.",
            },
            {
              type: "single",
              prompt: "What is the key difference between a hardware interrupt and a trap?",
              options: [
                "Traps come from the current instruction",
                "Only interrupts switch the CPU into kernel mode",
                "Traps are handled by user code and interrupts by the kernel",
                "An interrupt can only happen while the kernel itself is running",
              ],
              answer: 0,
              feedback: [
                "Correct. A trap is synchronous with the instruction stream, while a device interrupt arrives at an arbitrary moment.",
                "Both switch into kernel mode and run kernel code at an address the kernel set up in advance.",
                "Both are handled by kernel code at entry points the kernel chose, never by the user program directly.",
                "Interrupts usually arrive while user code is running; that is how the kernel regains control.",
              ],
              explain: "Traps and exceptions are synchronous: the current instruction causes them. Hardware interrupts are asynchronous signals from devices.",
            },
          ],
          takeaways: [
            "The kernel only runs when an interrupt, trap or exception transfers control to it, through the vector table or, for x86-64 system calls, a dedicated entry point.",
            "The CPU saves the user state, switches to kernel mode and jumps to the handler; a special return instruction undoes this.",
            "The timer interrupt is what lets the OS take the CPU back from a program that never cooperates.",
          ],
        },
        {
          id: "processes-and-address-spaces",
          title: "Processes and their address spaces",
          objectives: [
            "Sketch the address space of a process and say what each region holds",
            "List the information the kernel keeps in a process control block",
            "Decide which region a virtual address falls in, or that it causes a segmentation fault",
          ],
          keyTerms: [
            { term: "Process", definition: "A running program: its address space, its CPU state and the kernel resources it holds, such as open files." },
            { term: "Address space", definition: "The range of virtual addresses a process can use, divided into regions such as text, data, heap and stack." },
            { term: "Heap", definition: "The region for memory allocated at run time, which grows upward as the program asks for more." },
            { term: "Stack", definition: "The region holding function call frames: local variables, arguments and return addresses. It grows downward." },
            { term: "Process control block (PCB)", definition: "The kernel's record of one process; on Linux it is the task_struct." },
          ],
          body: `## A program is not a process

A **program** is a file on disk: machine code plus some initial data. A **process** is that program while it runs. One program can be several processes at once. Open three terminal windows and you have three shell processes, all running the same \`bash\` file, each with its own variables, current directory and position in the code.

The OS gives each process the illusion that it has the machine to itself: its own CPU, through scheduling (Module 2), and its own memory, through the **address space**.

## The address space layout

Every process sees a range of **virtual addresses** starting near zero. The kernel and the hardware translate these into physical memory addresses behind the scenes (Module 4). Within that range, a typical process on Linux has these regions:

\`\`\`text
 high addresses
 +-----------------------------+
 | stack                       |  call frames: locals, return
 |   grows down  |             |  addresses. One per thread.
 |               v             |
 |                             |
 |        (unmapped gap)       |  touching this -> segfault
 |                             |
 |               ^             |
 |   grows up    |             |
 | heap                        |  malloc / Python objects
 +-----------------------------+
 | data + bss                  |  global variables
 +-----------------------------+
 | text                        |  machine code, read-only
 +-----------------------------+
 low addresses (page 0 left unmapped to catch NULL)
\`\`\`

- **Text** holds the machine code. It is mapped read-only and executable, so a bug cannot overwrite instructions, and many processes running the same program can share one physical copy.
- **Data** holds initialised global variables. **BSS** holds globals that start at zero; the file only records its size, which keeps executables small.
- The **heap** holds memory allocated while the program runs. In C that is \`malloc\`; in CPython, every object you create lives in heap memory. It grows upward.
- The **stack** holds a frame for each active function call. It grows downward towards the heap.

The gap between heap and stack is **unmapped**. If a program touches an address there, the hardware raises a fault, the kernel finds no valid region, and the process receives a segmentation fault (signal SIGSEGV on Linux). On Linux you can see a real layout with \`cat /proc/self/maps\`, which lists each region with its addresses and permissions.

A common misconception is that two processes cannot use the same address. They can, and they constantly do. Address 0x2900 in one process and 0x2900 in another are translated to different physical locations, so neither process can see or damage the other's data.

## The process control block

For each process the kernel keeps a **process control block** (PCB). In Linux this is a C structure called \`task_struct\`. It holds everything needed to stop the process and later resume it as if nothing happened:

- the process ID (PID) and parent PID
- the state: running, ready, blocked, or exited
- saved CPU registers, including the program counter and stack pointer
- a pointer to its memory mappings (its page table)
- its table of open files
- scheduling information such as priority and CPU time used
- credentials: which user it runs as

The cost of a process is mostly this kernel state plus its memory. Creating one means building a PCB, an address space and a file table. That is why starting a process is far more expensive than calling a function, and why web servers often keep a pool of worker processes alive instead of starting one per request.

\`\`\`python
from dataclasses import dataclass, field

@dataclass
class PCB:
    pid: int
    ppid: int
    state: str = "ready"
    pc: int = 0
    regions: dict = field(default_factory=dict)
    open_files: list = field(default_factory=lambda: ["stdin", "stdout", "stderr"])

shell = PCB(pid=4120, ppid=1, regions={
    "text": (0x1000, 0x2000), "data": (0x2000, 0x2800),
    "heap": (0x2800, 0x3000), "stack": (0xF000, 0x10000),
})

def region_of(pcb, addr):
    for name, (start, end) in pcb.regions.items():
        if start <= addr < end:
            return name
    return "SEGFAULT"

for addr in (0x1A00, 0x2900, 0x5000, 0xFF80):
    print(hex(addr), "->", region_of(shell, addr))
print("open files:", shell.open_files)
\`\`\`

\`\`\`output
0x1a00 -> text
0x2900 -> heap
0x5000 -> SEGFAULT
0xff80 -> stack
open files: ['stdin', 'stdout', 'stderr']
\`\`\`

## Worked example

Use the toy layout above: text 0x1000 to 0x2000, data 0x2000 to 0x2800, heap 0x2800 to 0x3000 and stack 0xF000 to 0x10000. Each range includes its start and excludes its end.

1. 0x1A00 lies between 0x1000 and 0x2000, so it is in **text**. Reading it is fine; writing it would fault because text is read-only.
2. 0x2900 lies between 0x2800 and 0x3000, so it is **heap**.
3. 0x5000 is above the heap's end (0x3000) and below the stack (0xF000). It is in the gap, so the access is a **segmentation fault**.
4. 0xFF80 is between 0xF000 and 0x10000, so it is **stack**, near the top where the first frames live.
5. Now the program calls \`malloc\` and needs 0x1000 more bytes. The kernel moves the heap's end from 0x3000 to 0x4000 (on Linux, through the \`brk\` system call; large allocations usually get a separate region from \`mmap\` instead). Address 0x3800, which faulted a moment ago, is now valid heap.

Sizes: the heap here is 0x3000 - 0x2800 = 0x800 = 2,048 bytes and the stack is 0x10000 - 0xF000 = 0x1000 = 4,096 bytes. Real stacks are much larger, but still limited: on Linux, \`ulimit -s\` shows the maximum size of the main thread's stack, and very deep recursion in C crashes when it runs past that limit.

The trade-off in the layout is space versus safety. Leaving a large unmapped gap costs nothing in physical memory but catches many wild pointers as clean faults instead of silent corruption.
`,
          exercise: {
            type: "code",
            language: "python",
            title: "Find the region for an address",
            prompt: `Write \`find_segment(addr, segments)\` where \`segments\` is a list of \`(name, start, end)\` tuples. Each region includes \`start\` and excludes \`end\`.

Return the name of the region that contains \`addr\`, or the string \`"SEGFAULT"\` if no region contains it.

Then write \`heap_size(segments)\` that returns the size in bytes of the region named \`"heap"\` (0 if there is none).`,
            starter: `def find_segment(addr, segments):
    return segments[0][0]

def heap_size(segments):
    return 0
`,
            solution: `def find_segment(addr, segments):
    for name, start, end in segments:
        if start <= addr < end:
            return name
    return "SEGFAULT"

def heap_size(segments):
    for name, start, end in segments:
        if name == "heap":
            return end - start
    return 0
`,
            tests: [
              { name: "address in text", check: "find_segment(0x1A00, [('text', 0x1000, 0x2000), ('heap', 0x2800, 0x3000)]) == 'text'" },
              { name: "start address is included", check: "find_segment(0x2800, [('text', 0x1000, 0x2000), ('heap', 0x2800, 0x3000)]) == 'heap'" },
              { name: "end address is excluded", check: "find_segment(0x3000, [('text', 0x1000, 0x2000), ('heap', 0x2800, 0x3000)]) == 'SEGFAULT'" },
              { name: "gap between regions faults", check: "find_segment(0x5000, [('heap', 0x2800, 0x3000), ('stack', 0xF000, 0x10000)]) == 'SEGFAULT'" },
              { name: "heap size in bytes", check: "heap_size([('text', 0x1000, 0x2000), ('heap', 0x2800, 0x3000)]) == 2048" },
              { name: "no heap means size 0", check: "heap_size([('text', 0x1000, 0x2000)]) == 0" },
            ],
            hints: [
              "Loop over the tuples with for name, start, end in segments.",
              "Use start <= addr < end so the end address belongs to the next region, not this one.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Two processes running the same program both store a variable at virtual address 0x2900. What happens?",
              options: [
                "The second process overwrites the first process's value",
                "The kernel refuses to start the second process",
                "They share the variable because the program is the same",
                "Each address maps to different physical memory, so both are safe",
              ],
              answer: 3,
              feedback: [
                "This would happen without virtual memory, which is exactly why every process gets its own address space.",
                "Reusing virtual addresses is normal. Every copy of a program uses the same layout.",
                "Read-only text may share physical pages, but writable data is private to each process.",
                "Correct. Each process has its own translation from virtual to physical addresses, so the same virtual address is a different location.",
              ],
              explain: "Virtual addresses are per-process. The kernel maps each process's pages to its own physical frames, which isolates processes from one another.",
            },
            {
              type: "fill",
              prompt: "In a toy layout the heap runs from 0x2800 (included) to 0x3000 (excluded). The heap's size in bytes, written in decimal, is ____.",
              accept: ["2048", "2,048", "2048 bytes"],
              explain: "0x3000 - 0x2800 = 0x800, which is 8 x 256 = 2048 bytes.",
            },
          ],
          takeaways: [
            "A process is a running program with its own address space, registers and kernel resources.",
            "The address space has text, data, heap (growing up) and stack (growing down), with unmapped gaps that catch bad pointers.",
            "The PCB, task_struct on Linux, stores everything the kernel needs to pause and resume a process.",
          ],
        },
        {
          id: "process-lifecycle",
          title: "Process lifecycle: fork, exec, wait and exit",
          objectives: [
            "Trace what fork, exec, wait and exit do to the process table",
            "Explain how zombie and orphan processes arise and how they are cleaned up",
            "Simulate a process table and predict which processes become zombies",
          ],
          keyTerms: [
            { term: "fork", definition: "The Unix system call that creates a new process as a copy of the caller; it returns 0 in the child and the child's PID in the parent." },
            { term: "exec", definition: "A family of system calls that replace the current process's program with a new one, keeping the same PID." },
            { term: "wait", definition: "A system call that lets a parent collect the exit status of a child that has finished, removing its entry." },
            { term: "Zombie", definition: "A process that has exited but whose parent has not yet called wait, so its PID and exit status remain." },
            { term: "Orphan", definition: "A process whose parent has exited; Linux reparents it to init (PID 1) or to a designated subreaper." },
          ],
          body: `## How Unix creates processes

Unix splits "start a new program" into two separate system calls, and this split is one of its most influential design choices.

- **fork()** creates a new process that is a near-exact copy of the caller: same code, same memory contents, same open files. Both processes continue from the same point. The code tells them apart by the return value: the child sees 0, the parent sees the child's PID, and -1 means the call failed. The child also has its own PID, and its parent PID is the caller's.
- **exec()** (really a family: \`execve\`, \`execvp\` and friends) replaces the program running in the current process with a new one. The PID stays the same, but the text, data, heap and stack are discarded and rebuilt from the new program file. On success exec never returns, because the code that called it is gone.
- **exit()** ends the process and records an exit status.
- **wait()** (or \`waitpid\`) lets the parent block until a child finishes, then collects its exit status.

This is what your shell does for every command you type:

\`\`\`c
pid_t pid = fork();
if (pid == 0) {
    /* child: become the "ls" program */
    execlp("ls", "ls", "-l", (char *) NULL);
    perror("exec failed");      /* only runs if exec failed */
    _exit(127);
} else if (pid > 0) {
    int status;
    waitpid(pid, &status, 0);  /* parent: wait for ls to finish */
} else {
    perror("fork failed");
}
\`\`\`

Why separate fork from exec? Between the two calls, the child runs shell code that can change its own environment before the new program starts. That is how shells implement redirection: \`ls > out.txt\` forks, then in the child opens out.txt and makes it file descriptor 1, then execs \`ls\`. The \`ls\` program never knows its output was redirected.

## The cost of fork

Copying a large address space would be slow, so modern kernels use **copy-on-write**. After fork, parent and child share the same physical pages, marked read-only. Only when one of them writes to a page does the kernel copy that single page. A fork followed immediately by exec therefore copies almost nothing. The remaining cost is copying the page tables and kernel structures, which still grows with the parent's size. That is one reason \`posix_spawn\` and Linux's \`vfork\` exist, and why Python's \`subprocess\` module can use them on some platforms.

## The lifecycle as a state machine

\`\`\`text
          fork()               scheduled
  [new] --------> [ready] <-------------> [running]
                     ^       preempted       |   |
        I/O done     |                       |   | exit()
          +-----[blocked] <---- wait for I/O-+   v
                                         [zombie]
                                             | parent calls wait()
                                             v
                                         (removed)
\`\`\`

When a process exits, the kernel frees its memory and closes its files, but it **cannot** delete its PCB yet. The parent might still call wait to ask how the child ended. Until then the child is a **zombie**: it uses no CPU and almost no memory, but it still holds a PID and a process-table entry. In \`ps\` output zombies show state \`Z\` and are often labelled \`<defunct>\`.

A common misconception is that you can remove a zombie with \`kill -9\`. You cannot: it is already dead. The fix is to make the parent call wait, or to end the parent.

If a parent exits before its children, the children become **orphans**. Linux reparents them to PID 1, or to the nearest ancestor that marked itself as a "child subreaper". PID 1 calls wait in a loop, so when an orphan eventually exits, it is reaped straight away.

The trade-off: keeping zombies lets parents learn exit statuses reliably, but a buggy parent that forks many children and never waits leaks PIDs. Because PIDs are limited (Linux's default maximum is set in \`/proc/sys/kernel/pid_max\`), a large enough leak stops anyone from creating new processes.

## Simulating the process table

This simulation applies the rules above to a list of events. It runs anywhere, because it does not create real processes.

\`\`\`python
table = {1: {"parent": 0, "state": "running"}}

def fork(parent, child):
    table[child] = {"parent": parent, "state": "running"}

def exit_(pid):
    table[pid]["state"] = "zombie"
    for p, info in list(table.items()):
        if info["parent"] == pid:
            info["parent"] = 1
            if info["state"] == "zombie":
                del table[p]
    if table[pid]["parent"] == 1:
        del table[pid]

def wait(parent):
    for p in sorted(table):
        if table[p]["parent"] == parent and table[p]["state"] == "zombie":
            del table[p]
            return p
    return None

fork(1, 100); fork(100, 200); fork(100, 201)
exit_(200)
print("after 200 exits:", {p: i["state"] for p, i in table.items()})
print("100 waits, reaped:", wait(100))
exit_(100)
print("after 100 exits:", {p: (i["parent"], i["state"]) for p, i in table.items()})
exit_(201)
print("after 201 exits:", sorted(table))
\`\`\`

\`\`\`output
after 200 exits: {1: 'running', 100: 'running', 200: 'zombie', 201: 'running'}
100 waits, reaped: 200
after 100 exits: {1: (0, 'running'), 201: (1, 'running')}
after 201 exits: [1]
\`\`\`

## Worked example

Follow the simulation line by line.

1. Start: only PID 1 (init) exists. fork(1, 100) creates the shell, 100. It forks 200 and 201. Four processes, all running.
2. 200 exits. Its parent, 100, has not waited, so 200 becomes a **zombie**.
3. 100 calls wait. The scan finds zombie child 200, removes it and returns 200. Three processes remain.
4. 100 exits while 201 is still running. 100's parent is PID 1, which reaps it at once, so 100 disappears. Its child 201 is now an **orphan** and is reparented to 1: the output shows 201 with parent 1.
5. 201 exits. Its parent is PID 1, so it is reaped immediately and never lingers as a zombie. Only PID 1 is left.

The same reasoning explains a classic server bug: a parent that forks a child per request and never calls wait accumulates one zombie per finished request.
`,
          exercise: {
            type: "code",
            language: "python",
            title: "Which processes are zombies?",
            prompt: `Write \`zombies(events)\` that simulates a process table and returns a **sorted list** of the PIDs that are zombies after all events.

The table starts with PID 1 (init), whose parent is 0. Events are tuples:

- \`("fork", parent, child)\`: create \`child\` as a running process of \`parent\`.
- \`("exit", pid)\`: \`pid\` becomes a zombie. Its children are reparented to 1, and any of them that are already zombies are reaped (removed) by init. If \`pid\`'s own parent is 1, init reaps \`pid\` immediately.
- \`("wait", pid)\`: \`pid\` reaps its zombie child with the lowest PID, if it has one.

Process the events in order. Use the simulation from the lesson as a model.`,
            starter: `def zombies(events):
    table = {1: {"parent": 0, "state": "running"}}
    # handle fork, exit and wait events here
    return []
`,
            solution: `def zombies(events):
    table = {1: {"parent": 0, "state": "running"}}
    for event in events:
        kind = event[0]
        if kind == "fork":
            table[event[2]] = {"parent": event[1], "state": "running"}
        elif kind == "exit":
            pid = event[1]
            table[pid]["state"] = "zombie"
            for p, info in list(table.items()):
                if info["parent"] == pid:
                    info["parent"] = 1
                    if info["state"] == "zombie":
                        del table[p]
            if table[pid]["parent"] == 1:
                del table[pid]
        elif kind == "wait":
            parent = event[1]
            for p in sorted(table):
                if table[p]["parent"] == parent and table[p]["state"] == "zombie":
                    del table[p]
                    break
    return sorted(p for p, info in table.items() if info["state"] == "zombie")
`,
            tests: [
              { name: "a child that exits without a wait is a zombie", check: "zombies([('fork', 1, 10), ('fork', 10, 11), ('exit', 11)]) == [11]" },
              { name: "wait reaps the zombie", check: "zombies([('fork', 1, 10), ('fork', 10, 11), ('exit', 11), ('wait', 10)]) == []" },
              { name: "children of init are reaped at once", check: "zombies([('fork', 1, 10), ('exit', 10)]) == []" },
              { name: "orphaned zombies are reaped when the parent exits", check: "zombies([('fork', 1, 10), ('fork', 10, 11), ('fork', 10, 12), ('exit', 11), ('exit', 12), ('exit', 10)]) == []" },
              { name: "wait reaps only one child, the lowest PID", check: "zombies([('fork', 1, 10), ('fork', 10, 12), ('fork', 10, 11), ('exit', 12), ('exit', 11), ('wait', 10)]) == [12]" },
              { name: "no events leaves no zombies", check: "zombies([]) == []" },
              { name: "an orphan is reaped by init when it exits later", check: "zombies([('fork', 1, 10), ('fork', 10, 11), ('exit', 10), ('exit', 11)]) == []" },
            ],
            hints: [
              "Store each process as table[pid] = {'parent': ..., 'state': ...}.",
              "On exit, loop over a copy of the table (list(table.items())) because you may delete entries while reparenting.",
              "At the end, collect every PID whose state is 'zombie' and return them sorted.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A program calls `fork()` once. How many times does the line after the call run, and how can each copy tell which process it is?",
              options: [
                "Once; fork returns the new PID to the caller only",
                "Twice; the child sees 0 and the parent sees the child's PID",
                "Twice; both copies receive the same PID and must call getpid",
                "Once in the child only, because the parent sleeps until it exits",
              ],
              answer: 1,
              feedback: [
                "Both parent and child continue from the same point, so the next line runs in each of them.",
                "Correct. fork returns twice, once in each process, with different return values.",
                "The return values differ precisely so that each copy knows its role without another call.",
                "The parent does not sleep after fork; it only blocks if it calls wait.",
              ],
              explain: "fork creates a copy that resumes at the same instruction. The return value, 0 in the child and the child's PID in the parent, tells them apart.",
            },
            {
              type: "scenario",
              scenario: "A server forks one child per request. The children finish quickly, but `ps` shows thousands of entries marked `<defunct>` and new forks start failing.",
              prompt: "What is the most likely fix?",
              options: [
                "Send SIGKILL to every defunct process",
                "Give the server more RAM",
                "Have the parent call wait or waitpid for finished children",
                "Call exec in each child after it finishes its work",
              ],
              answer: 2,
              feedback: [
                "Zombies are already dead, so signals do nothing to them.",
                "Zombies use almost no memory; the problem is exhausted PIDs and table entries.",
                "Correct. Reaping each child with wait removes its process-table entry and frees its PID.",
                "exec replaces a running program. It does nothing for a process that has already exited.",
              ],
              explain: "Defunct entries are zombies: exited children whose parent never called wait. Reaping them frees the PIDs.",
            },
          ],
          takeaways: [
            "fork copies the calling process (cheaply, using copy-on-write); exec replaces the program; the split makes redirection easy.",
            "An exited child stays a zombie until its parent calls wait, so a parent that never waits leaks PIDs.",
            "Orphans are reparented to PID 1 or a subreaper, which reaps them when they exit.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Which action can a user-mode program perform without entering the kernel?",
            options: [
              "Reading a byte from a file on disk",
              "Adding two numbers in CPU registers",
              "Changing its own page-table mappings",
              "Disabling the timer interrupt",
            ],
            answer: 1,
            feedback: [
              "Disk access goes through the kernel's file system and driver, so it needs a system call.",
              "Correct. Ordinary arithmetic needs no privilege, which is why programs run at full speed between system calls.",
              "Page tables are kernel-controlled; letting users edit them would break isolation.",
              "Disabling interrupts is privileged; otherwise any program could stop the OS from regaining the CPU.",
            ],
            explain: "Arithmetic and memory accesses within the process's own mapped pages run directly on the CPU. Anything touching devices, mappings or interrupts is privileged.",
          },
          {
            type: "scenario",
            scenario: "You run a C program under `strace` and see it call `write(1, ..., 1)` 40,000 times while printing a 40,000-character report.",
            prompt: "Which change would reduce the system-call count the most?",
            options: [
              "Run the program with a higher scheduling priority",
              "Use a faster terminal emulator",
              "Collect output in a buffer and write it in large chunks",
              "Compile the program with optimisation turned on",
            ],
            answer: 2,
            feedback: [
              "Priority changes when the program runs, not how many system calls it makes.",
              "The terminal's speed does not change how many times the program crosses into the kernel.",
              "Correct. Buffering turns 40,000 one-byte calls into a handful of large ones.",
              "Compiler optimisation speeds up user code, but each write call is still a separate trap.",
            ],
            explain: "For one-byte writes, the number of crossings dominates the cost. Buffering is the standard fix, which is why C's stdio and Python's file objects buffer by default.",
          },
          {
            type: "multi",
            prompt: "Which of these events are synchronous, meaning they are caused by the instruction currently executing? Select all that apply.",
            options: [
              "A page fault on a load instruction",
              "A system call made with the syscall instruction",
              "A keyboard key press",
              "An integer division by zero on x86",
              "A network packet arriving",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Correct. The load itself causes the fault, and re-running it causes it again.",
              "Correct. The trap instruction deliberately enters the kernel.",
              "A key press arrives from a device at any moment, so it is an asynchronous interrupt.",
              "Correct. The division instruction raises the exception.",
              "Packets arrive whenever the network delivers them, independent of the running instruction.",
            ],
            explain: "Traps and exceptions are synchronous: tied to a specific instruction. Device interrupts are asynchronous.",
          },
          {
            type: "order",
            prompt: "Put the steps of a Linux system call such as write() in order.",
            items: [
              "The C library puts the call number and arguments in registers",
              "The program executes the trap instruction",
              "The CPU switches to kernel mode and saves the user registers",
              "The kernel looks up the handler in the system call table and checks the arguments",
              "The handler does the work and stores the result",
              "The kernel restores the registers and returns to user mode",
            ],
            explain: "Arguments are prepared in user mode, the trap enters the kernel at one fixed point, the kernel dispatches and validates, then returns to user mode with the result.",
          },
          {
            type: "fill",
            prompt: "In a process's address space, the region that holds function call frames and grows downward is called the ____.",
            accept: ["stack", "the stack", "call stack"],
            explain: "The stack holds one frame per active call and grows down, towards the heap, which grows up.",
          },
          {
            type: "debug",
            prompt: "This process-table simulation should make an exited process a zombie unless its parent is init (PID 1), in which case init reaps it at once. Click the line with the bug.",
            language: "python",
            code: `def exit_process(table, pid):
    table[pid]["state"] = "zombie"
    for child, info in list(table.items()):
        if info["parent"] == pid:
            info["parent"] = 1
    if table[pid]["parent"] == 0:
        del table[pid]`,
            answerLine: 6,
            fix: `    if table[pid]["parent"] == 1:`,
            explain: "Init has PID 1, so the check must compare the parent with 1. Comparing with 0 only matches init itself, so children of init would wrongly stay as zombies.",
          },
        ],
      },
    },
    {
      id: "cpu-scheduling",
      title: "CPU scheduling",
      summary: "How the kernel switches between processes and decides who runs next, measured with turnaround, waiting and response time across FCFS, SJF, SRTF, round robin, priority and MLFQ schedulers.",
      lessons: [
        {
          id: "context-switches-and-metrics",
          title: "Context switches and scheduling metrics",
          objectives: [
            "Describe what the kernel saves and restores during a context switch",
            "Compute turnaround, waiting and response time from a Gantt chart",
            "Explain why one policy cannot optimise every metric at once",
          ],
          keyTerms: [
            { term: "Context switch", definition: "Saving the registers of the running process into its PCB and loading another process's saved registers so it resumes." },
            { term: "Turnaround time", definition: "Completion time minus arrival time: how long a job took from submission to finish." },
            { term: "Waiting time", definition: "Time a job spent ready to run but not running: turnaround time minus CPU burst time." },
            { term: "Response time", definition: "Time from a job's arrival to the first moment it runs on the CPU." },
            { term: "Throughput", definition: "Jobs completed per unit of time." },
          ],
          body: `## The mechanism: a context switch

In Module 1 you saw that the timer interrupt brings the kernel back onto the CPU. At that moment the kernel's **scheduler** decides whether the interrupted process should continue or whether another process should run. If it picks a different process, the kernel performs a **context switch**.

\`\`\`text
  process A running          kernel                  process B running
  ----------------->  timer   |                       ----------------->
                      IRQ     v
                   save A's registers, PC, stack pointer into PCB(A)
                   mark A "ready", run scheduler -> picks B
                   switch address space to B's page table
                   load B's registers, PC, stack pointer from PCB(B)
                   return-from-interrupt  ------------->  B resumes
\`\`\`

The state before: A's registers are live in the CPU. The operation: the kernel copies them into A's process control block, chooses B, switches the memory mappings and copies B's saved registers back into the CPU. The state after: the CPU continues exactly where B left off, and B cannot tell that it was ever paused.

## What a switch costs

The **direct cost** is the work above: saving and loading registers and running the scheduler. On modern hardware this is on the order of microseconds. The **indirect cost** is often larger. B's data is probably not in the CPU caches any more, because A filled them with its own data. If the switch changes address space, cached address translations (the TLB, Module 4) may also need refilling. B therefore runs slowly for a while after it resumes. Switching between threads of the same process is cheaper, because the address space stays the same.

So every switch is time the CPU spends not running anyone's program. A scheduler that switches more often gives each job a turn sooner but wastes more time on overhead. Every policy in this module is a different answer to that trade-off.

## Measuring a schedule

To compare policies you need numbers. For each job you know its **arrival time** (when it became ready) and its **burst** (how much CPU time it needs). From a schedule you read when it first ran and when it finished.

- **Turnaround time** = completion - arrival. This is what a batch user cares about: "how long until my job is done?"
- **Waiting time** = turnaround - burst. The time spent ready but not running.
- **Response time** = first run - arrival. This is what an interactive user cares about: "how long until something happens when I click?"
- **Throughput** = jobs completed / total elapsed time.

A common misconception is that a good scheduler is good on all of these. It is not. The policy that minimises average turnaround (running the shortest job first) can give a long job a terrible response time, and the policy that gives the best response time (switching very often) makes turnaround worse. You pick the metric that matches the workload: a batch system for overnight jobs and a phone's user interface want different things.

## Reading a Gantt chart

A **Gantt chart** shows which job holds the CPU over time. Here is the running workload this module uses, scheduled first-come, first-served (FCFS):

\`\`\`text
 job  arrival  burst
  A      0       8
  B      1       4
  C      2       9
  D      3       5

 FCFS:  | A       | B   | C        | D     |
        0         8     12         21      26
\`\`\`

The program below computes every metric from a Gantt chart given as a list of \`(job, start, end)\` segments. The same function works for preemptive schedules, where a job appears in several segments.

\`\`\`python
jobs = {"A": (0, 8), "B": (1, 4), "C": (2, 9), "D": (3, 5)}
gantt = [("A", 0, 8), ("B", 8, 12), ("C", 12, 21), ("D", 21, 26)]

def per_job(jobs, gantt):
    rows = {}
    for job, (arrival, burst) in jobs.items():
        segments = [s for s in gantt if s[0] == job]
        first = min(s[1] for s in segments)
        done = max(s[2] for s in segments)
        turnaround = done - arrival
        rows[job] = (turnaround, turnaround - burst, first - arrival)
    return rows

rows = per_job(jobs, gantt)
for job, (t, w, r) in rows.items():
    print(f"{job}: turnaround {t:>2}  waiting {w:>2}  response {r:>2}")
n = len(rows)
print("average turnaround", sum(v[0] for v in rows.values()) / n)
print("average waiting   ", sum(v[1] for v in rows.values()) / n)
print("throughput", round(n / max(s[2] for s in gantt), 3), "jobs per time unit")
\`\`\`

\`\`\`output
A: turnaround  8  waiting  0  response  0
B: turnaround 11  waiting  7  response  7
C: turnaround 19  waiting 10  response 10
D: turnaround 23  waiting 18  response 18
average turnaround 15.25
average waiting    8.75
throughput 0.154 jobs per time unit
\`\`\`

## Worked example

Compute B's numbers by hand from the FCFS chart.

1. B arrives at time 1 with a burst of 4.
2. B first runs at time 8, when A finishes. Response time = 8 - 1 = 7.
3. B finishes at time 12. Turnaround = 12 - 1 = 11.
4. Waiting = turnaround - burst = 11 - 4 = 7. Because FCFS never interrupts a job, B's waiting time equals its response time.
5. Repeating this for all four jobs gives turnarounds 8, 11, 19 and 23, which average to 61 / 4 = 15.25. Waiting times 0, 7, 10 and 18 average to 8.75.
6. Throughput: 4 jobs finish by time 26, so 4 / 26 = 0.154 jobs per unit.

Now suppose each context switch costs 1 time unit. FCFS switches only 3 times here (A to B, B to C, C to D), so the overhead adds 3 units to the makespan. A policy that switches 20 times would add 20 units: that is the price of the better response times you will see in the round-robin lesson.

## Where this matters

Linux records per-process scheduling statistics you can inspect: \`/proc/<pid>/sched\` shows counts of voluntary and involuntary context switches, and \`vmstat 1\` shows system-wide context switches per second in its \`cs\` column. A sudden jump in that number often points to too many threads competing for too few cores.
`,
          exercise: {
            type: "code",
            language: "python",
            title: "Scheduling metrics from a Gantt chart",
            prompt: `Write \`average_metrics(jobs, gantt)\` that returns a tuple \`(avg_turnaround, avg_waiting, avg_response)\`, each rounded to 2 decimal places with \`round(x, 2)\`.

- \`jobs\` maps a job name to \`(arrival, burst)\`.
- \`gantt\` is a list of \`(name, start, end)\` segments in time order. A job may appear in several segments (preemption). Segments named \`"idle"\` are not jobs and must be ignored.

Use: turnaround = finish - arrival, waiting = turnaround - burst, response = first start - arrival.`,
            starter: `def average_metrics(jobs, gantt):
    # Find each job's first start and final end, then average
    return (0, 0, 0)
`,
            solution: `def average_metrics(jobs, gantt):
    total_t = total_w = total_r = 0
    for name, (arrival, burst) in jobs.items():
        segments = [s for s in gantt if s[0] == name]
        first = min(s[1] for s in segments)
        finish = max(s[2] for s in segments)
        turnaround = finish - arrival
        total_t += turnaround
        total_w += turnaround - burst
        total_r += first - arrival
    n = len(jobs)
    return (round(total_t / n, 2), round(total_w / n, 2), round(total_r / n, 2))
`,
            tests: [
              { name: "FCFS on the module workload", check: "average_metrics({'A': (0, 8), 'B': (1, 4), 'C': (2, 9), 'D': (3, 5)}, [('A', 0, 8), ('B', 8, 12), ('C', 12, 21), ('D', 21, 26)]) == (15.25, 8.75, 8.75)" },
              { name: "preemptive schedule with split segments", check: "average_metrics({'A': (0, 8), 'B': (1, 4), 'C': (2, 9), 'D': (3, 5)}, [('A', 0, 1), ('B', 1, 5), ('D', 5, 10), ('A', 10, 17), ('C', 17, 26)]) == (13.0, 6.5, 4.25)" },
              { name: "idle segments are ignored", check: "average_metrics({'A': (0, 2), 'B': (5, 3)}, [('A', 0, 2), ('idle', 2, 5), ('B', 5, 8)]) == (2.5, 0.0, 0.0)" },
              { name: "a single job never waits", check: "average_metrics({'X': (3, 4)}, [('idle', 0, 3), ('X', 3, 7)]) == (4.0, 0.0, 0.0)" },
              { name: "averages are rounded to 2 decimal places", check: "average_metrics({'A': (0, 1), 'B': (0, 1), 'C': (0, 2)}, [('A', 0, 1), ('B', 1, 2), ('C', 2, 4)]) == (2.33, 1.0, 1.0)" },
            ],
            hints: [
              "For each job, collect the segments whose first element is its name.",
              "The first start is the smallest start among those segments; the finish is the largest end.",
              "Iterating over jobs (not over gantt) automatically skips 'idle'.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why does switching between two threads of the same process usually cost less than switching between two processes?",
              options: [
                "Threads have no registers to save",
                "The page table stays the same",
                "Thread switches happen without entering the kernel at all",
                "Threads always run on separate cores",
              ],
              answer: 1,
              feedback: [
                "Every thread has its own registers and stack pointer, which must be saved and restored.",
                "Correct. With the same page table, cached translations and shared data remain valid, which avoids much of the indirect cost.",
                "Kernel-scheduled threads are switched by the kernel just like processes.",
                "Threads can share a core; the scheduler decides where each runs.",
              ],
              explain: "The direct cost is similar, but a same-process switch skips the address-space change and its knock-on cache and TLB misses.",
            },
            {
              type: "fill",
              prompt: "A job arrives at time 2, first runs at time 6, needs 3 units of CPU and finishes at time 15. Its waiting time is ____.",
              accept: ["10", "10 units"],
              explain: "Turnaround = 15 - 2 = 13. Waiting = turnaround - burst = 13 - 3 = 10. Its response time is 6 - 2 = 4, which differs because it was preempted after starting.",
            },
          ],
          takeaways: [
            "A context switch saves one process's registers into its PCB and restores another's; cache and TLB refills add hidden cost.",
            "Turnaround, waiting and response time measure different things, and a policy that helps one can hurt another.",
            "Every extra switch improves responsiveness a little and costs a little CPU time.",
          ],
        },
        {
          id: "fcfs-sjf-srtf",
          title: "FCFS, SJF and SRTF",
          objectives: [
            "Draw Gantt charts for FCFS, SJF and SRTF schedules",
            "Explain the convoy effect and why shortest-job-first reduces average waiting time",
            "State the practical limitation of policies that need to know job lengths",
          ],
          keyTerms: [
            { term: "FCFS", definition: "First-come, first-served: run jobs to completion in arrival order." },
            { term: "SJF", definition: "Shortest job first: when the CPU is free, run the ready job with the smallest burst to completion." },
            { term: "SRTF", definition: "Shortest remaining time first: a preemptive SJF that switches whenever a job with less remaining time becomes ready." },
            { term: "Convoy effect", definition: "Many short jobs stuck waiting behind one long job, which inflates average waiting time." },
            { term: "Preemption", definition: "Taking the CPU away from a running job before it finishes." },
          ],
          body: `## First-come, first-served

The simplest policy is **FCFS**: keep a queue in arrival order and run each job to completion. It is easy to implement, never starves anyone and switches as rarely as possible. Its weakness is order sensitivity.

Consider three jobs that all arrive at time 0: P1 needs 24 units and P2 and P3 need 3 each. If P1 happens to be first in the queue, P2 and P3 wait behind it.

\`\`\`text
 FCFS, long job first:      | P1                     | P2 | P3 |
                            0                        24   27   30
 waiting: P1 0, P2 24, P3 27   -> average 17

 short jobs first:          | P2 | P3 | P1                     |
                            0    3    6                        30
 waiting: P2 0, P3 3, P1 6     -> average 3
\`\`\`

Same jobs, same total work, same finish time for the last job, yet average waiting time drops from 17 to 3. This is the **convoy effect**: one heavy job leads a convoy of light ones, like a slow lorry on a single-lane road.

## Shortest job first

**SJF** fixes this by always choosing, whenever the CPU becomes free, the ready job with the smallest burst, and running it to completion. Running short jobs first is optimal for average waiting time when all jobs are ready at once. The intuition: a job's burst is added to the waiting time of every job behind it, so you want the smallest numbers added the most times.

SJF is **non-preemptive**: once it starts a job, it does not interrupt it. With staggered arrivals this matters. In this module's workload (A arrives at 0 with burst 8, B at 1 with 4, C at 2 with 9, D at 3 with 5), only A is ready at time 0, so SJF must start A, and A then runs to 8 even though shorter jobs arrive meanwhile.

## Shortest remaining time first

**SRTF** is the preemptive version. Every time a job arrives, the scheduler compares the newcomer's burst with the **remaining** time of the running job and switches if the newcomer is shorter. This lesson's convention breaks ties by earlier arrival, then by the order jobs are listed.

The simulation below runs SJF and SRTF one time unit at a time and prints the Gantt chart and the average waiting time.

\`\`\`python
jobs = [("A", 0, 8), ("B", 1, 4), ("C", 2, 9), ("D", 3, 5)]

def simulate(jobs, preemptive):
    remaining = {name: burst for name, arrival, burst in jobs}
    arrival = {name: arr for name, arr, burst in jobs}
    order = [name for name, arr, burst in jobs]
    t, running, chart, finish = 0, None, [], {}
    while remaining:
        ready = [n for n in order if n in remaining and arrival[n] <= t]
        if not ready:
            chart.append("idle"); t += 1; continue
        if running is None or preemptive:
            running = min(ready, key=lambda n: (remaining[n], arrival[n], order.index(n)))
        chart.append(running)
        remaining[running] -= 1
        t += 1
        if remaining[running] == 0:
            del remaining[running]
            finish[running] = t
            running = None
    return chart, finish

for name, flag in (("SJF ", False), ("SRTF", True)):
    chart, finish = simulate(jobs, flag)
    waits = [finish[n] - arr - burst for n, arr, burst in jobs]
    print(name, "".join(chart), "avg waiting", sum(waits) / len(waits))
\`\`\`

\`\`\`output
SJF  AAAAAAAABBBBDDDDDCCCCCCCCC avg waiting 7.75
SRTF ABBBBDDDDDAAAAAAACCCCCCCCC avg waiting 6.5
\`\`\`

Each letter is one time unit. Under SJF, A runs to 8, then the shortest ready job each time: B (4), D (5), C (9). Under SRTF, A runs for one unit, then B arrives with burst 4, which is less than A's remaining 7, so B takes over.

## Worked example

Trace SRTF on the workload, writing the remaining times at each decision point.

1. t = 0: only A is ready (remaining 8). Run A.
2. t = 1: B arrives with 4. A has 7 left. 4 < 7, so preempt A and run B.
3. t = 2: C arrives with 9. B has 3 left. B keeps the CPU.
4. t = 3: D arrives with 5. B has 2 left. B keeps the CPU.
5. t = 5: B finishes. Ready: A (7), C (9), D (5). Run D.
6. t = 10: D finishes. Ready: A (7), C (9). Run A.
7. t = 17: A finishes. Run C until t = 26.

\`\`\`text
 SRTF: |A| B       | D         | A             | C                 |
       0 1         5           10              17                  26
\`\`\`

Waiting times: A = 17 - 0 - 8 = 9, B = 5 - 1 - 4 = 0, C = 26 - 2 - 9 = 15, D = 10 - 3 - 5 = 2. The average is 26 / 4 = 6.5, against 7.75 for SJF and 8.75 for FCFS. SRTF wins on average waiting time, but it switched more often and C, the longest job, still waited 15 units.

## The catch: nobody knows the future

SJF and SRTF need each job's burst length in advance, and a general-purpose OS does not have it. A common misconception is that real schedulers simply "run the shortest job". They cannot, because they do not know which job is shortest. Older textbooks describe predicting the next burst from an exponential average of past bursts, and batch systems ask users to declare a time limit. Modern schedulers such as MLFQ (later in this module) approximate SJF instead by watching how jobs behave.

There is also a fairness cost. If short jobs keep arriving, SJF and SRTF can postpone a long job indefinitely. This is **starvation**, and it is why pure shortest-first is rarely used on its own.
`,
          exercise: {
            type: "code",
            language: "python",
            title: "Build a non-preemptive SJF schedule",
            prompt: `Write \`sjf_schedule(jobs)\` that returns the non-preemptive SJF Gantt chart as a list of \`(name, start, end)\` tuples.

- \`jobs\` is a list of \`(name, arrival, burst)\` tuples.
- Whenever the CPU is free, pick the ready job (arrival <= current time) with the **smallest burst**. Break ties by **earlier arrival**, then by position in the input list.
- Run the chosen job to completion.
- If no job is ready, add an \`("idle", t, next_arrival)\` segment and jump to the next arrival time.`,
            starter: `def sjf_schedule(jobs):
    chart = []
    t = 0
    # pick the shortest ready job until all are done
    return chart
`,
            solution: `def sjf_schedule(jobs):
    chart = []
    t = 0
    left = list(jobs)
    while left:
        ready = [j for j in left if j[1] <= t]
        if not ready:
            nxt = min(j[1] for j in left)
            chart.append(("idle", t, nxt))
            t = nxt
            continue
        job = min(ready, key=lambda j: (j[2], j[1], jobs.index(j)))
        chart.append((job[0], t, t + job[2]))
        t += job[2]
        left.remove(job)
    return chart
`,
            tests: [
              { name: "module workload", check: "sjf_schedule([('A', 0, 8), ('B', 1, 4), ('C', 2, 9), ('D', 3, 5)]) == [('A', 0, 8), ('B', 8, 12), ('D', 12, 17), ('C', 17, 26)]" },
              { name: "idle until the first arrival", check: "sjf_schedule([('X', 2, 3), ('Y', 2, 1)]) == [('idle', 0, 2), ('Y', 2, 3), ('X', 3, 6)]" },
              { name: "equal bursts keep list order", check: "sjf_schedule([('P', 0, 2), ('Q', 1, 3), ('R', 1, 3)]) == [('P', 0, 2), ('Q', 2, 5), ('R', 5, 8)]" },
              { name: "equal bursts prefer earlier arrival", check: "sjf_schedule([('L', 0, 5), ('M', 3, 2), ('N', 1, 2)]) == [('L', 0, 5), ('N', 5, 7), ('M', 7, 9)]" },
              { name: "convoy example all at time 0", check: "sjf_schedule([('P1', 0, 24), ('P2', 0, 3), ('P3', 0, 3)]) == [('P2', 0, 3), ('P3', 3, 6), ('P1', 6, 30)]" },
              { name: "ties ignore the name, and a gap can come later", check: "sjf_schedule([('Z', 0, 2), ('A', 0, 2), ('M', 9, 1)]) == [('Z', 0, 2), ('A', 2, 4), ('idle', 4, 9), ('M', 9, 10)]" },
            ],
            hints: [
              "Keep a list of jobs that have not run yet and loop until it is empty.",
              "Use min(ready, key=lambda j: (j[2], j[1], jobs.index(j))) to apply all three tie-break rules.",
              "When nothing is ready, the idle segment ends at the smallest arrival time among the jobs left.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "Three jobs arrive at time 0 with bursts 18, 6 and 3. Under FCFS in that order the average waiting time is 14.",
              prompt: "What is the average waiting time if you run them shortest first?",
              options: ["4", "9", "13", "14"],
              answer: 0,
              feedback: [
                "Correct. The waits are 0, 3 and 9, which average to 4.",
                "9 is the waiting time of the long job alone, not the average.",
                "13 is the average turnaround time of the three jobs when run shortest first (3, 9 and 27), not the waiting time.",
                "That is the FCFS result. Reordering the jobs changes the waits even though the total work is the same.",
              ],
              explain: "Shortest first gives waits of 0 (burst 3), 3 (burst 6) and 9 (burst 18): (0 + 3 + 9) / 3 = 4.",
            },
            {
              type: "single",
              prompt: "Why can't a general-purpose OS simply use SRTF for every process?",
              options: [
                "Preemption is impossible on modern CPUs",
                "It doesn't know future CPU bursts",
                "SRTF gives worse average waiting time than FCFS",
                "SRTF only works when all jobs arrive at the same time",
              ],
              answer: 1,
              feedback: [
                "Timer interrupts make preemption routine on every modern CPU.",
                "Correct. SRTF needs remaining burst lengths, which an interactive system cannot know in advance.",
                "SRTF minimises average waiting time for known bursts, so it does better than FCFS, not worse.",
                "SRTF is designed for staggered arrivals; it re-decides at every arrival.",
              ],
              explain: "Shortest-first policies are optimal on paper but need future knowledge. Real schedulers estimate or approximate job length instead.",
            },
          ],
          takeaways: [
            "FCFS is simple and fair in order, but one long job ahead of short ones causes the convoy effect.",
            "Running shorter jobs first minimises average waiting time; SRTF does it preemptively as jobs arrive.",
            "Shortest-first policies need burst lengths nobody knows in advance and can starve long jobs.",
          ],
        },
        {
          id: "round-robin",
          title: "Round robin and the quantum trade-off",
          objectives: [
            "Simulate round-robin scheduling for a given time quantum",
            "Explain how the quantum trades response time against switching overhead",
            "Apply a consistent rule for ordering arrivals and preempted jobs in the ready queue",
          ],
          keyTerms: [
            { term: "Round robin (RR)", definition: "A preemptive policy that runs each ready job for at most one time quantum, then moves it to the back of the queue." },
            { term: "Time quantum", definition: "The maximum CPU time a job may use before round robin preempts it; also called a time slice." },
            { term: "Ready queue", definition: "The FIFO list of jobs that are ready to run and waiting for the CPU." },
            { term: "Switching overhead", definition: "CPU time spent on context switches rather than on jobs." },
          ],
          body: `## Taking turns

FCFS and SJF were designed for batch jobs, where only completion time matters. On a laptop or server with people waiting for replies, **response time** matters more: every job should get some CPU soon. **Round robin (RR)** does this. It keeps a FIFO **ready queue** and runs the job at the front for at most one **time quantum** (also called a time slice). If the job finishes or blocks within the quantum, the next job starts. If it is still running when the quantum expires, the timer interrupt preempts it and it goes to the back of the queue.

One detail needs a rule: if a new job arrives at exactly the moment another job's quantum expires, which goes into the queue first? Different textbooks choose differently, and the answer changes the schedule. This course uses: **jobs that arrive at time t join the queue before the job preempted at time t.** Whatever convention you choose, state it, or two correct simulators will disagree.

## Tracing RR with quantum 2

Using the module workload (A arrives 0 with burst 8, B 1 with 4, C 2 with 9, D 3 with 5):

\`\`\`text
 t   runs  queue after this slice           (remaining)
 0-2  A    B C A        B, C arrived first   A6
 2-4  B    C A D B      D arrived at 3       B2
 4-6  C    A D B C                           C7
 6-8  A    D B C A                           A4
 8-10 D    B C A D                           D3
10-12 B    C A D       B finishes at 12
12-14 C    A D C                             C5
14-16 A    D C A                             A2
16-18 D    C A D                             D1
18-20 C    A D C                             C3
20-22 A    D C         A finishes at 22
22-23 D    C           D finishes at 23
23-26 C                C finishes at 26
\`\`\`

\`\`\`python
from collections import deque

def round_robin(jobs, q, switch_cost=0):
    jobs = sorted(jobs, key=lambda j: j[1])
    remaining = {name: burst for name, arr, burst in jobs}
    queue, i, t, last = deque(), 0, 0, None
    first, finish, switches = {}, {}, 0
    def admit(now):
        nonlocal i
        while i < len(jobs) and jobs[i][1] <= now:
            queue.append(jobs[i][0]); i += 1
    admit(0)
    while len(finish) < len(jobs):
        if not queue:
            t = jobs[i][1]; admit(t); continue
        name = queue.popleft()
        if last is not None and last != name:
            switches += 1
            if switch_cost:
                t += switch_cost; admit(t)
        first.setdefault(name, t)
        run = min(q, remaining[name])
        t += run; remaining[name] -= run
        admit(t)
        if remaining[name] == 0: finish[name] = t
        else: queue.append(name)
        last = name
    arr = {name: a for name, a, b in jobs}
    n = len(jobs)
    resp = sum(first[x] - arr[x] for x in arr) / n
    tat = sum(finish[x] - arr[x] for x in arr) / n
    return resp, tat, switches, max(finish.values())

work = [("A", 0, 8), ("B", 1, 4), ("C", 2, 9), ("D", 3, 5)]
print(" q  cost  avg resp  avg turnaround  switches  makespan")
for q in (1, 2, 4, 8, 100):
    for cost in (0, 1):
        r, tat, s, m = round_robin(work, q, cost)
        print(f"{q:>3} {cost:>4} {r:>9.2f} {tat:>15.2f} {s:>9} {m:>9}")
\`\`\`

\`\`\`output
 q  cost  avg resp  avg turnaround  switches  makespan
  1    0      0.75           19.00        23        26
  1    1      2.50           38.50        23        49
  2    0      2.00           19.25        12        26
  2    1      3.75           28.75        12        38
  4    0      4.50           18.25         7        26
  4    1      6.00           22.75         7        33
  8    0      8.50           16.25         4        26
  8    1     10.00           18.25         4        30
100    0      8.75           15.25         3        26
100    1     10.25           16.75         3        29
\`\`\`

## Worked example

Read the table for the workload above.

1. With free switches (cost 0), q = 1 gives an average response time of 0.75: every job starts almost as soon as it arrives. q = 100 is larger than every burst, so RR becomes FCFS and the average response time is 8.75.
2. Average turnaround moves the other way: 19.0 at q = 1 against 15.25 at q = 100. Round robin makes every job finish late, because each job's last slice waits behind slices of all the others.
3. Now charge 1 time unit per context switch. At q = 1 the simulation makes 23 switches, the makespan grows from 26 to 49 and average turnaround slightly more than doubles, from 19.0 to 38.5. Almost half the CPU's time goes on switching.
4. At q = 4 there are only 7 switches, the makespan is 33, and the average response time is 6.0: a reasonable middle ground.

The lesson is the **quantum trade-off**. A small quantum means good response time but high overhead. A large quantum means low overhead but RR degrades towards FCFS. A common rule of thumb is to make the quantum much larger than the cost of a switch, so that overhead is a small percentage, while keeping it short enough that interactive users do not notice the wait.

## Choosing a quantum for real workloads

Real jobs rarely use the CPU in one long burst. An editor or a web server runs for a moment, then blocks waiting for a key press, a disk read or a network packet. A job that blocks gives up the CPU before its quantum ends, so it never pays the cost of being preempted. That suggests a practical target: make the quantum a little longer than the typical CPU burst of your interactive jobs. They then finish each burst within one slice and go back to waiting, while long CPU-bound jobs are still preempted regularly. The table above models only CPU-bound jobs, which is the worst case for round robin. As a stretch goal, the capstone lets you add I/O bursts and see the difference.

## Misconception: round robin is always fair and therefore always better

Round robin is fair in the sense that every job gets equal slices. That does not make it better. For jobs of equal length it is close to the worst policy for turnaround: with ten 10-unit jobs and q = 1, every job finishes near the very end, whereas FCFS would let the first job finish at time 10. Round robin's strength is response time and not starving anyone, not turnaround.

## Real systems

Linux supports a round-robin real-time policy, \`SCHED_RR\`. Within a priority level, \`SCHED_RR\` threads take turns using a fixed time slice, and \`sched_rr_get_interval(2)\` reports the slice length. Ordinary Linux processes use a different policy, covered in the next lesson, but the idea of bounded slices that preempt CPU-bound tasks is the same.
`,
          exercise: {
            type: "code",
            language: "python",
            title: "Simulate round robin",
            prompt: `Write \`round_robin(jobs, q)\` that returns a dict mapping each job name to its **finish time**.

- \`jobs\` is a list of \`(name, arrival, burst)\` tuples; \`q\` is the time quantum. The list may not be in arrival order. Context switches are free.
- Keep a FIFO ready queue. Run the front job for \`min(q, remaining)\` units.
- **Convention:** jobs that arrive at or before the moment a slice ends join the queue **before** the job that was just preempted.
- If the queue is empty, jump to the next arrival time.

Use \`collections.deque\` for the queue.`,
            starter: `from collections import deque

def round_robin(jobs, q):
    finish = {}
    # simulate the ready queue here
    return finish
`,
            solution: `from collections import deque

def round_robin(jobs, q):
    jobs = sorted(jobs, key=lambda j: j[1])
    remaining = {name: burst for name, arrival, burst in jobs}
    queue = deque()
    finish = {}
    i = 0
    t = 0
    while len(finish) < len(jobs):
        while i < len(jobs) and jobs[i][1] <= t:
            queue.append(jobs[i][0])
            i += 1
        if not queue:
            t = jobs[i][1]
            continue
        name = queue.popleft()
        run = min(q, remaining[name])
        t += run
        remaining[name] -= run
        while i < len(jobs) and jobs[i][1] <= t:
            queue.append(jobs[i][0])
            i += 1
        if remaining[name] == 0:
            finish[name] = t
        else:
            queue.append(name)
    return finish
`,
            tests: [
              { name: "module workload, q = 2", check: "round_robin([('A', 0, 8), ('B', 1, 4), ('C', 2, 9), ('D', 3, 5)], 2) == {'A': 22, 'B': 12, 'C': 26, 'D': 23}" },
              { name: "module workload, q = 4", check: "round_robin([('A', 0, 8), ('B', 1, 4), ('C', 2, 9), ('D', 3, 5)], 4) == {'A': 20, 'B': 8, 'C': 26, 'D': 25}" },
              { name: "arrival joins before the preempted job", check: "round_robin([('A', 0, 3), ('B', 2, 2)], 2) == {'A': 5, 'B': 4}" },
              { name: "idle gap before a late arrival", check: "round_robin([('A', 0, 2), ('B', 5, 3)], 2) == {'A': 2, 'B': 8}" },
              { name: "quantum larger than every burst behaves like FCFS", check: "round_robin([('A', 0, 8), ('B', 1, 4), ('C', 2, 9), ('D', 3, 5)], 100) == {'A': 8, 'B': 12, 'C': 21, 'D': 26}" },
              { name: "jobs listed out of arrival order", check: "round_robin([('B', 2, 2), ('A', 0, 3)], 2) == {'B': 4, 'A': 5}" },
            ],
            hints: [
              "Sort jobs by arrival and keep an index i of the next job that has not arrived yet.",
              "After each slice, first admit every job with arrival <= t, then append the preempted job.",
              "If the queue is empty but jobs remain, set t to the next arrival time and loop again.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A team sets the round-robin quantum to 1 microsecond so the desktop feels as responsive as possible. A context switch on their machine costs a few microseconds.",
              prompt: "What will most likely happen?",
              options: [
                "The desktop becomes faster because every program runs sooner",
                "Most CPU time goes on switching, so all programs slow down",
                "Nothing changes, because the quantum only affects batch jobs",
                "The system turns into FCFS because the quantum is so small",
              ],
              answer: 1,
              feedback: [
                "Response would improve only if switches were free. Here the overhead swamps the useful work.",
                "Correct. When a switch costs more than the quantum, the CPU spends most of its time switching rather than running programs.",
                "The quantum applies to every preemptively scheduled job, interactive ones included.",
                "A very large quantum degrades RR into FCFS. A tiny quantum does the opposite.",
              ],
              explain: "The quantum should be much larger than the switch cost. Otherwise overhead dominates and throughput collapses.",
            },
            {
              type: "single",
              prompt: "In round robin, what happens as the time quantum grows larger than every job's burst?",
              options: [
                "Round robin becomes shortest job first",
                "Round robin behaves like first-come, first-served",
                "Response time improves for every job",
                "The number of context switches increases",
              ],
              answer: 1,
              feedback: [
                "RR never looks at burst lengths, so a large quantum cannot turn it into SJF.",
                "Correct. Each job finishes within its first slice, in queue order, which is exactly FCFS.",
                "Response time gets worse, because later jobs wait for whole bursts ahead of them.",
                "Switches decrease, because jobs are no longer preempted.",
              ],
              explain: "With a huge quantum no job is ever preempted, so jobs run to completion in arrival order: FCFS.",
            },
          ],
          takeaways: [
            "Round robin gives each ready job at most one quantum, then sends it to the back of the queue.",
            "A small quantum improves response time but adds switching overhead; a large one degrades to FCFS.",
            "Simulators must state how simultaneous arrivals and preemptions are ordered in the queue.",
          ],
        },
        {
          id: "priority-mlfq-multicore",
          title: "Priority, MLFQ and multicore scheduling",
          objectives: [
            "Explain starvation under priority scheduling and how aging prevents it",
            "Apply the rules of a multi-level feedback queue to a short workload",
            "Describe per-core run queues, affinity and load balancing on multicore systems",
          ],
          keyTerms: [
            { term: "Priority scheduling", definition: "Always run the ready job with the highest priority." },
            { term: "Starvation", definition: "A ready job that never runs because others are always preferred." },
            { term: "Aging", definition: "Gradually raising the priority of a job the longer it waits, so it eventually runs." },
            { term: "MLFQ", definition: "Multi-level feedback queue: several priority queues, where jobs that use whole quanta move down and periodic boosts move everyone up." },
            { term: "Processor affinity", definition: "A preference, or a rule, that a thread keeps running on the same core so its cached data stays useful." },
          ],
          body: `## Priority scheduling and starvation

In **priority scheduling** each job has a priority, and the scheduler always runs the highest-priority ready job, preempting a lower one if necessary. Priorities express importance: the audio thread that must refill a buffer every few milliseconds should beat a background backup. In this lesson a **lower number means higher priority**, as with Linux nice values, which range from -20 (most favoured) to 19 (least favoured).

The danger is **starvation**. If high-priority jobs keep arriving, a low-priority job may never run. The fix is **aging**: the longer a job waits, the more its priority improves, until it eventually wins.

\`\`\`python
low_priority = 15        # the waiting job
stream_priority = 5      # a steady stream of more important jobs
step_ms = 10             # aging: every 10 ms of waiting improves priority by 1

waited = 0
effective = low_priority
while effective > stream_priority:
    waited += step_ms
    effective = low_priority - waited // step_ms
print("effective priority", effective, "after waiting", waited, "ms")
print("ties go to the job that has waited longer, so it runs at", waited, "ms")
\`\`\`

\`\`\`output
effective priority 5 after waiting 100 ms
ties go to the job that has waited longer, so it runs at 100 ms
\`\`\`

The trade-off: faster aging bounds the worst wait more tightly but weakens the meaning of priorities, because important jobs are overtaken sooner.

## The multi-level feedback queue

The previous lessons left two goals in tension. SJF-like behaviour gives good turnaround but needs job lengths. Round robin gives good response but poor turnaround. The **multi-level feedback queue (MLFQ)**, first described by Corbató and colleagues in the 1960s, approximates SJF by **learning from behaviour**. OSTEP states it as five rules:

1. If priority(A) > priority(B), A runs.
2. If priorities are equal, A and B run in round robin.
3. A new job enters at the top priority.
4. Once a job uses up its time allotment at a level, it moves down one level, however many times it gave up the CPU.
5. After some period S, move every job to the top queue (a **priority boost**).

\`\`\`text
 level 0 (highest)  quantum 2   [ new jobs enter here ]
 level 1            quantum 4   [ jobs that used a full level-0 slice ]
 level 2 (lowest)   quantum 8   [ long CPU-bound jobs sink here ]

 used whole allotment -> move down one level
 every S time units   -> boost everyone back to level 0
\`\`\`

Short and interactive jobs finish or block before using their allotment, so they stay near the top and get fast response. Long CPU-bound jobs sink and share the leftover time. Rule 4 counts total time used at a level, so a program cannot stay at the top by yielding just before its quantum ends. Rule 5 prevents starvation of sunk jobs and lets a job that turns interactive climb back.

## Worked example

Three jobs: A arrives at 0 needing 20 units, B arrives at 4 needing 2, and C arrives at 10 needing 3. Quanta are 2, 4 and 8, with no boost.

1. t = 0 to 2: A runs at level 0 and uses its whole quantum, so it drops to level 1.
2. t = 2 to 4: A runs at level 1 (quantum 4), with no competition.
3. t = 4: B arrives at level 0, which outranks level 1 (rule 1), so B preempts A and finishes at 6. Its response time is 0.
4. t = 6 to 8: A uses the rest of its level-1 allotment (2 + 2 = 4 units) and drops to level 2. With no one else ready, it keeps running at level 2 until 10.
5. t = 10: C arrives at level 0 and runs at once: 2 units at level 0, then it drops to level 1 and, still outranking A, runs its last unit, finishing at 13.
6. t = 13 to 25: A runs alone and finishes at 25.

Average turnaround: A 25, B 2, C 3, which is 30 / 3 = 10.0. Under FCFS, B and C would wait behind A, giving an average turnaround of 17.67. MLFQ found the short jobs without being told their lengths. The capstone asks you to implement exactly this policy, and this lesson's exercise builds two of its rules.

## Policies as plug-in functions

A simulator stays small if the loop knows nothing about the policy. Here one loop runs three policies, and each policy is only a function that picks from the ready jobs.

\`\`\`python
def fcfs(ready):
    return min(ready, key=lambda j: j["arrival"])

def shortest(ready):
    return min(ready, key=lambda j: (j["left"], j["arrival"]))

def run(work, pick, preemptive):
    jobs = [{"name": n, "arrival": a, "left": b} for n, a, b in work]
    t, current, chart = 0, None, ""
    while any(j["left"] for j in jobs):
        ready = [j for j in jobs if j["arrival"] <= t and j["left"]]
        if ready and (preemptive or current is None or not current["left"]):
            current = pick(ready)
        if ready:
            current["left"] -= 1
        chart += current["name"] if ready else "."
        t += 1
    return chart

work = [("A", 1, 4), ("B", 2, 2), ("C", 3, 1)]
print("FCFS", run(work, fcfs, False))
print("SJF ", run(work, shortest, False))
print("SRTF", run(work, shortest, True))
\`\`\`

\`\`\`output
FCFS .AAAABBC
SJF  .AAAACBB
SRTF .ABBCAAA
\`\`\`

Round robin and MLFQ also remember queues and used time, so make each one an object with methods the loop calls when a job arrives, when it needs a pick and after each unit.

## Linux: CFS and EEVDF

Linux does not use a textbook MLFQ for ordinary processes. From version 2.6.23 its default was the **Completely Fair Scheduler (CFS)**. CFS tracks each task's **virtual runtime**, the CPU time it has received weighted by its nice value, and keeps runnable tasks in a red-black tree ordered by that value. It always runs the task with the smallest virtual runtime, the one that has had the least fair share. The kernel documentation records that Linux began moving from CFS to the **EEVDF** scheduler (earliest eligible virtual deadline first) in version 6.6. EEVDF keeps the goal of equal shares but picks, among tasks that are owed CPU time, the one with the earliest virtual deadline, which helps latency-sensitive tasks.

## Multicore: one queue or many?

With several cores, a single shared ready queue needs a lock that every core contends for, and jobs bounce between cores, losing their warm caches. Linux instead keeps a **run queue per core**. That gives **affinity** for free: a thread tends to stay where its data is cached. You can also pin a thread with \`taskset\` or \`sched_setaffinity(2)\`. The cost is imbalance: one core may have five runnable threads while another idles. A **load balancer** periodically migrates threads from busy queues to idle ones, trading a cache refill for better use of all cores.

A common misconception is that doubling the cores halves the run time of any program. A single-threaded program uses one core whatever the scheduler does. Extra cores help only when there are enough runnable threads to fill them.
`,
          exercise: {
            type: "code",
            language: "python",
            title: "Build two MLFQ rules",
            prompt: `Write two functions that a multi-level feedback queue needs. Level 0 is the highest priority.

1. \`next_level(level, used, quanta)\` is called after an unfinished job has run for one more time unit. \`used\` is the total time it has now used at its level, and \`quanta\` lists the allotment of each level, for example \`[2, 4, 8]\`. Return a tuple \`(level, used)\`:
   - If the job has used its level's whole allotment, it moves down one level and its used time resets to 0. A job already on the lowest level stays there, and its used time still resets.
   - Otherwise nothing changes.
2. \`boost(queues)\` takes a list of queues, one list of job names per level, highest first. Return a new list with the same number of levels, where every job is in level 0 and each lower level is its own empty list. Keep the order: level 0's jobs first, then level 1's, and so on.`,
            starter: `def next_level(level, used, quanta):
    return level, used

def boost(queues):
    return queues
`,
            solution: `def next_level(level, used, quanta):
    if used >= quanta[level]:
        return min(level + 1, len(quanta) - 1), 0
    return level, used

def boost(queues):
    top = [job for queue in queues for job in queue]
    return [top] + [[] for _ in queues[1:]]
`,
            tests: [
              { name: "part of an allotment changes nothing", check: "next_level(0, 1, [2, 4, 8]) == (0, 1)" },
              { name: "a full allotment moves the job down", check: "next_level(0, 2, [2, 4, 8]) == (1, 0)" },
              { name: "each level has its own allotment", check: "next_level(1, 2, [2, 4, 8]) == (1, 2) and next_level(1, 4, [2, 4, 8]) == (2, 0)" },
              { name: "the lowest level keeps the job but resets its time", check: "next_level(2, 8, [2, 4, 8]) == (2, 0)" },
              { name: "works with two levels and other quanta", check: "next_level(0, 2, [3, 5]) == (0, 2) and next_level(1, 5, [3, 5]) == (1, 0)" },
              { name: "a boost gathers every job in level order", check: "boost([['D'], ['C', 'B'], ['A']]) == [['D', 'C', 'B', 'A'], [], []]" },
              { name: "a boost keeps the number of levels", check: "boost([[], ['X']]) == [['X'], []]" },
              { name: "each lower level is its own list", check: "(lambda q: q[1] is not q[2])(boost([['A'], [], []]))" },
            ],
            hints: [
              "Compare used with quanta[level]. The lowest level is len(quanta) - 1.",
              "min(level + 1, len(quanta) - 1) moves a job down without going past the lowest level.",
              "For boost, collect the jobs queue by queue into one list, then add one empty list for each lower level.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "An MLFQ scheduler counts only the length of each continuous run, so a job is demoted only if it runs a whole quantum without stopping. What can a CPU-hungry program do?",
              options: [
                "Nothing; MLFQ always detects CPU-bound jobs",
                "Raise its own nice value to move up a level",
                "Yield just before each quantum ends to stay at the top level",
                "Fork itself repeatedly so that each copy joins the bottom queue",
              ],
              answer: 2,
              feedback: [
                "With this flawed rule, a job can hide its CPU usage by never completing a quantum.",
                "Raising the nice value lowers priority, and ordinary users cannot raise their own priority.",
                "Correct. This is why OSTEP's rule 4 counts the total time used at a level, however many times the job gave up the CPU.",
                "New jobs enter at the top level, not the bottom, so this describes the wrong rule.",
              ],
              explain: "Counting total allotment per level, rather than single runs, stops a program from gaming the scheduler by yielding early.",
            },
            {
              type: "scenario",
              scenario: "A low-priority job has priority 20 (lower numbers are more important). A stream of priority-8 jobs never stops. Aging improves a waiting job's priority by 1 for every 5 ms it waits, and ties go to the job that has waited longer.",
              prompt: "After how long does the low-priority job get the CPU?",
              options: ["30 ms", "60 ms", "100 ms", "It never runs"],
              answer: 1,
              feedback: [
                "After 30 ms the priority is 20 - 6 = 14, still worse than 8.",
                "Correct. After 60 ms it has improved by 12 to priority 8, and the tie goes to it because it has waited longest.",
                "100 ms is the time to fall all the way to priority 0, which is more than needed.",
                "Without aging it would starve, but aging guarantees it eventually catches up.",
              ],
              explain: "It needs 12 improvements to go from 20 to 8. At 5 ms each that is 60 ms, and the tie-break rule gives it the CPU then.",
            },
          ],
          resources: [
            { title: "EEVDF Scheduler (Linux kernel documentation)", url: "https://docs.kernel.org/scheduler/sched-eevdf.html", note: "Official overview of the EEVDF scheduler and its relationship to CFS" },
          ],
          takeaways: [
            "Strict priority scheduling can starve low-priority jobs; aging raises their priority until they run.",
            "MLFQ approximates shortest-job-first by demoting jobs that use their full allotment and boosting everyone periodically.",
            "Linux uses per-core run queues for affinity and scalability and load-balances between them; its fair schedulers are CFS and, from 6.6, EEVDF.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "fill",
            prompt: "Jobs are given as (arrival, burst): A (0, 6), B (1, 3), C (2, 7), D (4, 2). Under SRTF with free context switches, the average waiting time is ____.",
            accept: ["3.5", "3.50", "14/4", "7/2"],
            explain: "SRTF runs A 0-1, B 1-4, D 4-6, A 6-11 and C 11-18. Waits are A 5, B 0, C 9 and D 0, which average to 14 / 4 = 3.5.",
          },
          {
            type: "single",
            prompt: "Jobs are given as (arrival, burst): A (0, 6), B (1, 3), C (2, 7), D (4, 2). Which policy gives the best average response time when context switches are free?",
            options: ["FCFS", "SJF", "Round robin with quantum 1", "Round robin with quantum 4"],
            answer: 2,
            feedback: [
              "FCFS makes later jobs wait for every earlier job to finish: an average response time of 6.0.",
              "Non-preemptive SJF still makes each job wait for whole bursts ahead of it: an average of 4.5.",
              "Correct. With q = 1 every job starts within two units of arriving, giving an average of 0.75.",
              "A quantum of 4 is longer than some whole bursts here, so jobs wait longer for a first slice: an average of 3.75.",
            ],
            explain: "Short quanta minimise response time because no job waits long for its first slice. The cost appears in turnaround and switch overhead.",
          },
          {
            type: "scenario",
            scenario: "An overnight batch server runs hundreds of independent jobs whose lengths are known from previous nights. Nobody interacts with the jobs while they run.",
            prompt: "Which policy best minimises the average time until each job is finished?",
            options: [
              "Round robin with a small quantum so every job progresses",
              "Shortest remaining time first",
              "Strict priority by the job owner's seniority",
              "First-come, first-served by submission time",
            ],
            answer: 1,
            feedback: [
              "A small quantum helps response time, but no one is watching, and it worsens turnaround.",
              "Correct. With known lengths, shortest-remaining-first minimises average turnaround and waiting time.",
              "Seniority has nothing to do with job length, so it cannot minimise average completion time.",
              "FCFS is simple but suffers from the convoy effect when long jobs come first.",
            ],
            explain: "When burst lengths are known and only turnaround matters, the shortest-first family is optimal for averages.",
          },
          {
            type: "code",
            prompt: "Complete the waiting-time formula used in this module.",
            language: "python",
            code: "turnaround = finish - arrival\nwaiting = ____",
            accept: ["turnaround - burst", "finish - arrival - burst", "(finish - arrival) - burst"],
            explain: "Waiting time is the part of turnaround not spent running, so subtract the CPU burst.",
          },
          {
            type: "order",
            prompt: "Jobs are given as (arrival, burst): A (0, 7), B (2, 4), C (4, 1), D (5, 4). Put the segments of the SRTF Gantt chart in time order.",
            items: ["A runs for 2 units, then is preempted", "B runs for 2 units, then is preempted", "C runs until it finishes", "B runs until it finishes", "D runs until it finishes", "A runs until it finishes"],
            explain: "B (4) preempts A (5 left) at time 2, and C (1) preempts B (2 left) at time 4. At time 5 B has 2 left, less than D (4) and A (5). At time 7 D (4) beats A (5), so A finishes last, at 16.",
          },
          {
            type: "multi",
            prompt: "Which statements about MLFQ, as described by OSTEP's rules, are true? Select all that apply.",
            options: [
              "A new job starts in the highest-priority queue",
              "Jobs at the same level share the CPU in round robin",
              "MLFQ needs to know each job's burst length in advance",
              "A periodic boost moves every job back to the top queue",
              "Interactive jobs tend to stay near the top queue",
            ],
            answers: [0, 1, 3, 4],
            feedback: [
              "Correct. Rule 3: new jobs enter at the top, assumed short until proven otherwise.",
              "Correct. Rule 2: equal priorities take turns.",
              "MLFQ learns from behaviour instead of needing lengths, which is its whole point.",
              "Correct. Rule 5 prevents starvation and lets changed jobs climb back.",
              "Correct. They give up the CPU early, so they rarely use up an allotment and are seldom demoted.",
            ],
            explain: "MLFQ starts jobs high, round-robins within a level, demotes on a used-up allotment and boosts periodically.",
          },
        ],
      },
    },
    {
      id: "concurrency",
      title: "Concurrency",
      summary: "How threads share a process, why unsynchronised sharing loses updates, how locks, semaphores and condition variables restore order, and how to prevent, avoid or detect deadlock.",
      lessons: [
        {
          id: "threads-vs-processes",
          title: "Threads versus processes",
          objectives: [
            "List what threads in one process share and what each thread keeps private",
            "Compare the cost and isolation of threads and processes",
            "Explain what CPython's global interpreter lock does and does not guarantee",
          ],
          keyTerms: [
            { term: "Thread", definition: "A separate flow of execution with its own registers and stack, inside a process whose memory it shares." },
            { term: "Thread control block", definition: "The kernel's record of one thread: saved registers, stack pointer, state and scheduling information." },
            { term: "Shared state", definition: "Data reachable by more than one thread, such as globals and heap objects." },
            { term: "Global interpreter lock (GIL)", definition: "A lock in standard CPython builds that lets only one thread execute Python bytecode at a time." },
          ],
          body: `## One process, several flows of control

A process has one address space. A **thread** is a flow of execution inside it: its own program counter, its own registers and its own stack, but the same code, globals and heap as the other threads of that process. A process with four threads is like a kitchen with four cooks: separate hands, one shared set of ingredients.

\`\`\`text
 one process, two threads
 +-------------------------------------------------+
 | text (code)      shared by both threads         |
 | data (globals)   shared                         |
 | heap             shared: objects, lists, dicts  |
 | open files       shared: same descriptor table  |
 |                                                 |
 | stack T1  <- private: T1's locals, call frames  |
 | stack T2  <- private: T2's locals, call frames  |
 +-------------------------------------------------+
   registers + PC: T1's set and T2's set, saved in
   each thread's control block when it is switched out
\`\`\`

So threads share **everything reachable from a global name or from a pointer**, and keep private only their registers, their stack and any thread-local storage. A local variable is private only as long as no reference to it escapes to a shared object.

## Why use threads?

Threads are cheaper than processes in three ways.

- **Creation.** A new thread needs a stack and a control block, not a new address space and file table. On Linux both are made by the same system call, \`clone\`, with flags that choose what to share; a thread shares the address space, a new process copies it.
- **Switching.** A switch between threads of one process keeps the page table, so cached translations stay valid.
- **Communication.** Threads exchange data by writing to memory both can see, with no copying through the kernel. Processes need pipes, sockets or explicitly shared memory.

The trade-off is isolation. A bug in one thread that corrupts the heap corrupts it for every thread, and a crash in one thread kills the whole process. This is why some browsers run each site in a separate process: one tab crashing should not take the others with it. Sharing is fast because nothing stands between threads, and dangerous for exactly the same reason. The next three lessons are about controlling that danger.

## A deterministic thread example

The program below starts three real threads. Each works on its own local variable, then writes the result under its own key in a shared dictionary. Because no two threads write the same key, and the main thread waits for all of them with \`join\`, the output is the same every time.

\`\`\`python
import threading

shared = {}

def worker(name, n):
    total = 0                 # local: lives on this thread's own stack frame
    for i in range(n):
        total += i
    shared[name] = total      # shared: every thread sees the same dict

threads = [threading.Thread(target=worker, args=("t" + str(k), 1000 * (k + 1)))
           for k in range(3)]
for t in threads:
    t.start()
for t in threads:
    t.join()
print(sorted(shared.items()))
print("threads alive after join:", sum(t.is_alive() for t in threads))
\`\`\`

\`\`\`output
[('t0', 499500), ('t1', 1999000), ('t2', 4498500)]
threads alive after join: 0
\`\`\`

## Worked example

Trace which values the threads see.

1. \`shared\` is a global bound to one dict object on the heap. All three threads use that same object.
2. Thread t0 calls \`worker("t0", 1000)\`. Its \`total\` lives in t0's own frame, so t1 and t2 cannot see it or change it.
3. t0 sums 0 to 999. The sum of 0 to n - 1 is n(n - 1) / 2, so 1000 x 999 / 2 = 499,500.
4. t1 sums 0 to 1999: 2000 x 1999 / 2 = 1,999,000. t2 sums 0 to 2999: 3000 x 2999 / 2 = 4,498,500.
5. Each thread stores its result in \`shared\`. The three writes may happen in any order, but they touch different keys and \`sorted\` fixes the printed order.
6. After \`join\`, no thread is still running, so the count of live threads is 0.

If you changed the code so every thread did \`shared["total"] += total\` on one key, you would have a read-modify-write on shared data, and the next lesson shows how that can go wrong.

## Misconception: the GIL makes Python threads safe

Standard CPython builds have a **global interpreter lock**: only one thread executes Python bytecode at any instant. It is tempting to conclude that Python code cannot have races. It can. The interpreter may switch threads between bytecode instructions, and a statement like \`count += 1\` is several instructions: load, add, store. Exactly where a switch can happen is an implementation detail that changes between versions, so correct code never relies on it. The GIL protects CPython's own internal structures, not your program's invariants. It also means CPU-bound Python threads do not run in parallel on several cores in standard builds; Python 3.13 added an optional free-threaded build without the GIL. Threads remain useful in Python for I/O-bound work, because a thread waiting on the network releases the GIL.

Other runtimes differ. Java and C threads run truly in parallel on multiple cores, and JavaScript in browsers uses one thread per page plus separate Web Workers that share no ordinary objects.
`,
          exercise: {
            type: "classify",
            title: "Shared or private?",
            prompt: "Two threads run in the same process. Sort each item by whether the threads share it or each thread has its own.",
            categories: ["Shared by all threads", "Private to each thread"],
            items: [
              { text: "A global variable such as a module-level counter", category: "Shared by all threads" },
              { text: "A list object created by one thread and stored in a global dict", category: "Shared by all threads" },
              { text: "The table of open file descriptors", category: "Shared by all threads" },
              { text: "The machine code of the program", category: "Shared by all threads" },
              { text: "The program counter", category: "Private to each thread" },
              { text: "The stack holding local variables and return addresses", category: "Private to each thread" },
              { text: "The saved register values in the thread control block", category: "Private to each thread" },
            ],
            explain: "Threads share the address space: code, globals, heap objects and open files. Each thread has its own registers, program counter and stack.",
          },
          check: [
            {
              type: "single",
              prompt: "A thread creates a list in a local variable, then appends that list to a global queue. Which threads can now modify the list?",
              options: [
                "Only the thread that created it",
                "Any thread that takes it from the global queue",
                "No thread, because locals become read-only",
                "Only the main thread",
              ],
              answer: 1,
              feedback: [
                "The local name is private, but the list object lives on the shared heap and its reference has escaped.",
                "Correct. Once a reference reaches shared data, every thread that finds it can modify the object.",
                "Python has no such rule. Objects stay mutable no matter where references to them live.",
                "The main thread has no special access rights to heap objects.",
              ],
              explain: "Privacy comes from reachability. A local name is private, but an object is shared as soon as another thread can reach it.",
            },
            {
              type: "single",
              prompt: "What is the main cost of using threads instead of processes for parallel work?",
              options: [
                "Threads take far longer to create",
                "Threads cannot communicate without the kernel",
                "One thread's bug can corrupt memory for all",
                "Threads cannot run on more than one core",
              ],
              answer: 2,
              feedback: [
                "Thread creation is cheaper than process creation because there is no new address space.",
                "Threads communicate through shared memory directly; that is one of their advantages.",
                "Correct. Shared memory removes the isolation that separate address spaces provide.",
                "Kernel threads can run on different cores at the same time; only CPython's GIL limits Python bytecode.",
              ],
              explain: "Threads trade isolation for speed. Everything is shared, so a wild write or crash affects the whole process.",
            },
          ],
          takeaways: [
            "Threads share code, globals, heap and open files; each has its own registers, program counter and stack.",
            "Threads are cheaper to create, switch and connect than processes, at the cost of isolation.",
            "CPython's GIL does not make read-modify-write sequences such as count += 1 atomic.",
          ],
        },
        {
          id: "race-conditions",
          title: "Race conditions and critical sections",
          objectives: [
            "Trace an interleaving of two threads step by step and find a lost update",
            "Identify the critical section in a piece of code",
            "Explain why atomic operations or mutual exclusion are needed",
          ],
          keyTerms: [
            { term: "Race condition", definition: "A bug where the outcome depends on the order in which threads' operations interleave." },
            { term: "Interleaving", definition: "One particular ordering of the steps of several threads." },
            { term: "Critical section", definition: "A piece of code that accesses shared data and must run in only one thread at a time." },
            { term: "Atomic operation", definition: "An operation that happens all at once from the point of view of other threads, with no visible intermediate state." },
            { term: "Mutual exclusion", definition: "The guarantee that at most one thread is inside a critical section at any moment." },
          ],
          body: `## One line, three steps

\`count += 1\` looks like one operation. To the CPU, and to the Python interpreter, it is three:

1. **load** the current value of \`count\` into a register (or onto the interpreter's stack)
2. **add** 1 to that private copy
3. **store** the private copy back into \`count\`

Between any two of these steps the thread can be preempted by a timer interrupt, or another core can run the same steps at the same time. Each thread's private copy is invisible to the other.

## Tracing a lost update

Two threads, A and B, each increment \`count\` once, starting from 0. Here is one unlucky interleaving.

\`\`\`text
 step  thread  action            A.reg  B.reg  count
  1      A     load  count         0      -      0
  2      B     load  count         0      0      0
  3      B     add 1               0      1      0
  4      B     store count         0      1      1
  5      A     add 1               1      1      1
  6      A     store count         1      1      1   <- should be 2
\`\`\`

The state before: count is 0. The operations: both threads read 0 before either writes. The state after: both store 1, and B's increment is **lost**. Nothing crashed and no error was raised. The program simply produced a wrong number, which is what makes races so hard to find.

A **race condition** is any bug where the result depends on the interleaving. The code that touches the shared data, here the load-add-store, is a **critical section**. To be correct it needs **mutual exclusion**: once one thread has started the critical section, no other thread may enter until it has finished.

## How likely is it?

The program below enumerates every possible interleaving of the two threads' three steps and counts the outcomes. Each thread's steps stay in order, so an interleaving is a choice of which 3 of the 6 time slots belong to A: there are 20 of them.

\`\`\`python
from itertools import combinations

def run(schedule):
    count = 0
    regs = {"A": 0, "B": 0}
    step = {"A": 0, "B": 0}
    for t in schedule:
        kind = step[t] % 3
        if kind == 0:
            regs[t] = count          # load
        elif kind == 1:
            regs[t] += 1             # add
        else:
            count = regs[t]          # store
        step[t] += 1
    return count

outcomes = {}
for slots in combinations(range(6), 3):
    schedule = "".join("A" if i in slots else "B" for i in range(6))
    outcomes.setdefault(run(schedule), []).append(schedule)

for value, schedules in sorted(outcomes.items()):
    print(f"final count {value}: {len(schedules):>2} interleavings, e.g. {schedules[0]}")
print("the trace above:", run("ABBBAA"))
\`\`\`

\`\`\`output
final count 1: 18 interleavings, e.g. AABABB
final count 2:  2 interleavings, e.g. AAABBB
the trace above: 1
\`\`\`

## Worked example

Read the result.

1. 20 interleavings exist. Only 2 give the correct count of 2: AAABBB and BBBAAA, where one thread finishes all three steps before the other starts.
2. The other 18 lose an update. That looks like a 90% failure rate, but real interleavings are not equally likely. A timer interrupt has to land in a window of a few instructions, so on a single core this race might fail once in millions of increments.
3. That rarity is the danger. A test that runs a few thousand increments may pass every time, and the bug appears in production under heavy load, or on a machine with more cores.
4. With two threads each doing many increments, the loss can be larger than 1. If A loads 0, then B completes two whole increments (count becomes 2), then A adds and stores 1, A has wiped out both of B's updates.

## Races are not only about counters

The same pattern appears whenever a thread checks some state and then acts on it, assuming the state has not changed in between. This is called a **check-then-act** race. A classic example is a program that tests whether a file exists and then creates it: another process can create the file between the check and the create, and one of them overwrites the other's work. Security people call the file-system version a **time-of-check to time-of-use** (TOCTOU) bug. The fix is the same idea as for the counter: make the check and the action one atomic step. For files, the kernel provides this directly: opening with the \`O_CREAT | O_EXCL\` flags creates the file only if it does not already exist, as a single system call.

## Making it correct

There are two families of fixes.

- **Atomic hardware instructions.** CPUs provide instructions such as atomic fetch-and-add and **compare-and-swap** (CAS) that perform a read-modify-write on one memory word with no possible interleaving. They are fast but only cover one word.
- **Mutual exclusion with a lock.** Wrap the critical section so only one thread can be inside: \`with lock: count += 1\`. This works for any amount of code, at the cost of making other threads wait. The next lesson builds locks and other primitives.

A common misconception is that adding \`time.sleep\` or reordering lines "fixes" a race. It only changes the probability of the bad interleaving. Correctness has to hold for every interleaving, not just the likely ones. Tools can help: for C and C++, ThreadSanitizer (built into GCC and Clang as \`-fsanitize=thread\`) detects many data races while a test runs.
`,
          exercise: {
            type: "code",
            language: "python",
            title: "Replay an interleaving",
            prompt: `Write \`run_schedule(schedule, increments)\` that replays an interleaving of two threads, \`"A"\` and \`"B"\`, and returns the final value of the shared counter (starting at 0).

- Each thread performs \`increments\` increments. Each increment is three steps, in order: **load** (copy the counter into the thread's register), **add** (add 1 to the register), **store** (copy the register into the counter).
- \`schedule\` is a string such as \`"ABBBAA"\`. Each character means "that thread performs its next step".
- Each thread has its own register, starting at 0.

The schedule always contains exactly \`3 * increments\` steps for each thread.`,
            starter: `def run_schedule(schedule, increments):
    count = 0
    # replay the steps here
    return count + 2 * increments
`,
            solution: `def run_schedule(schedule, increments):
    count = 0
    regs = {"A": 0, "B": 0}
    steps = {"A": 0, "B": 0}
    for t in schedule:
        kind = steps[t] % 3
        if kind == 0:
            regs[t] = count
        elif kind == 1:
            regs[t] += 1
        else:
            count = regs[t]
        steps[t] += 1
    return count
`,
            tests: [
              { name: "serial order gives the right answer", check: "run_schedule('AAABBB', 1) == 2" },
              { name: "alternating steps lose an update", check: "run_schedule('ABABAB', 1) == 1" },
              { name: "the traced lesson example", check: "run_schedule('ABBBAA', 1) == 1" },
              { name: "two serial increments each", check: "run_schedule('AAAAAABBBBBB', 2) == 4" },
              { name: "one stale load wipes out two updates", check: "run_schedule('ABBBBBBAAAAA', 2) == 2" },
            ],
            hints: [
              "Track two things per thread: its register value and how many steps it has done.",
              "steps[t] % 3 tells you whether the next step is load (0), add (1) or store (2).",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Two threads each run `count += 1` once on a shared counter that starts at 0, with no lock. Which final values are possible?",
              options: ["Only 2", "1 or 2", "0, 1 or 2", "Only 1"],
              answer: 1,
              feedback: [
                "2 is right only when one thread's load-add-store completes before the other's load.",
                "Correct. If both loads happen before either store, one update is lost and the result is 1; otherwise it is 2.",
                "Each thread stores a value at least 1, because it adds 1 to whatever it loaded, so 0 is impossible.",
                "1 is possible but not certain; serial interleavings give 2.",
              ],
              explain: "Every store writes (loaded value + 1) with a loaded value of 0 or 1, so the outcome is 1 or 2 depending on the interleaving.",
            },
            {
              type: "scenario",
              scenario: "A developer finds that a shared counter occasionally comes out too low. Adding `time.sleep(0.001)` between threads' start-up calls makes the test pass 100 times in a row.",
              prompt: "What should you conclude?",
              options: [
                "The race is fixed because the test passes reliably",
                "The bug was in the test harness, not the counter",
                "The sleep only made the bad interleaving rarer",
                "Python's GIL now protects the counter",
              ],
              answer: 2,
              feedback: [
                "Passing tests show the bad interleaving did not occur, not that it cannot occur.",
                "Nothing here points at the harness; low counts are the signature of lost updates.",
                "Correct. The critical section still has no mutual exclusion, so the race remains under different timing.",
                "The GIL never made count += 1 atomic, with or without a sleep.",
              ],
              explain: "Correctness must hold for every interleaving. Only a lock or an atomic operation removes the race.",
            },
          ],
          takeaways: [
            "A read-modify-write such as count += 1 is several steps, and other threads can interleave between them.",
            "A race condition gives wrong results only for some interleavings, so it is rare in tests and real in production.",
            "Critical sections need mutual exclusion or atomic instructions; sleeps and reordering only change the odds.",
          ],
        },
        {
          id: "locks-semaphores-condition-variables",
          title: "Locks, semaphores and condition variables",
          objectives: [
            "Explain how a lock provides mutual exclusion and compare spinning with blocking",
            "Use semaphores to coordinate a producer-consumer bounded buffer",
            "Explain why a condition variable wait must be inside a while loop",
          ],
          keyTerms: [
            { term: "Lock (mutex)", definition: "An object with acquire and release; only one thread can hold it at a time." },
            { term: "Spinlock", definition: "A lock that waits by repeatedly checking in a loop rather than sleeping." },
            { term: "Semaphore", definition: "An integer counter with wait (decrement, blocking at zero) and signal (increment, waking a waiter) operations." },
            { term: "Condition variable", definition: "A queue of threads waiting for some condition, used together with a lock." },
            { term: "Bounded buffer", definition: "A fixed-size queue shared by producer threads that add items and consumer threads that remove them." },
          ],
          body: `## Locks

A **lock** (or mutex) has two operations. \`acquire\` waits until the lock is free and then takes it; \`release\` gives it up. Put a critical section between them and only one thread can be inside at a time.

Inside, a lock is built from an atomic instruction. With **test-and-set**, a thread atomically writes "taken" and learns what the old value was. If the old value was "free", it now owns the lock. If not, it must wait. There are two ways to wait.

- **Spin**: loop and try again. This wastes CPU time but reacts instantly. It suits very short critical sections on multicore machines, and the Linux kernel uses spinlocks heavily.
- **Block**: ask the kernel to put the thread to sleep until the lock is released. This frees the CPU but costs two system calls and a context switch.

Linux's **futex** combines both: an uncontended acquire is a single atomic instruction in user space, with no system call, and only a thread that finds the lock taken asks the kernel to sleep. Python's \`threading.Lock\` and C's \`pthread_mutex_t\` on Linux are built on this kind of mechanism.

## Semaphores

A **semaphore**, introduced by Edsger Dijkstra, is a counter with two operations:

- **wait** (also called P or down): if the value is above 0, decrement it and continue; otherwise block.
- **signal** (also called V or up): if a thread is blocked, wake it; otherwise increment the value.

A semaphore that starts at 1 can be used as a lock, although any thread may signal it, whereas a mutex should be released only by its holder. A semaphore that starts at N admits N threads at once, which is ideal for counting free slots.

## The bounded buffer

In the **producer-consumer** problem, producers add items to a fixed-size buffer and consumers remove them. Producers must wait when the buffer is full and consumers when it is empty. Three semaphores solve it:

\`\`\`text
 empty = N   counts free slots
 full  = 0   counts filled slots
 mutex = 1   protects the buffer itself

 producer: wait(empty) wait(mutex) put  signal(mutex) signal(full)
 consumer: wait(full)  wait(mutex) take signal(mutex) signal(empty)

  producer --> [ x | x | x |   |   ] --> consumer
                 filled      free
\`\`\`

The simulation below runs a producer and a consumer as generators. Each \`yield\` is a semaphore operation, and a tiny scheduler runs one step at a time, giving the producer up to 12 steps and then the consumer 4, and puts a thread to sleep when its wait would block. Because the scheduler is ordinary code, every run is identical.

\`\`\`python
from collections import deque

sems = {"empty": 2, "full": 0, "mutex": 1}
waiting = {name: deque() for name in sems}
buffer, log = [], []

def producer():
    for item in ("a", "b", "c", "d"):
        yield ("wait", "empty"); yield ("wait", "mutex")
        buffer.append(item); log.append("put " + item + " " + str(buffer))
        yield ("signal", "mutex"); yield ("signal", "full")

def consumer():
    for _ in range(4):
        yield ("wait", "full"); yield ("wait", "mutex")
        item = buffer.pop(0); log.append("got " + item + " " + str(buffer))
        yield ("signal", "mutex"); yield ("signal", "empty")

threads = {"P": producer(), "C": consumer()}
blocked = set()
order = (["P"] * 12 + ["C"] * 4) * 4
for name in order:
    if name in blocked or name not in threads:
        continue
    try:
        op, sem = next(threads[name])
    except StopIteration:
        del threads[name]; continue
    if op == "wait":
        if sems[sem] > 0:
            sems[sem] -= 1
        else:
            waiting[sem].append(name); blocked.add(name)
            log.append(name + " blocks on " + sem)
    elif waiting[sem]:
        blocked.discard(waiting[sem].popleft())
    else:
        sems[sem] += 1
print(*log, sep=chr(10))
\`\`\`

\`\`\`output
put a ['a']
put b ['a', 'b']
P blocks on empty
got a ['b']
put c ['b', 'c']
P blocks on empty
got b ['c']
put d ['c', 'd']
got c ['d']
got d []
\`\`\`

## Worked example

Follow the start of the log with a buffer of 2 slots.

1. The producer waits on \`empty\` (2 becomes 1) and \`mutex\` (1 becomes 0), puts "a", signals \`mutex\` (back to 1) and \`full\` (0 becomes 1).
2. It repeats for "b": \`empty\` drops to 0 and \`full\` rises to 2. The buffer is full.
3. For "c" the producer waits on \`empty\`, which is 0, so it **blocks**. The scheduler keeps skipping it.
4. The consumer waits on \`full\` (2 becomes 1), takes "a", and signals \`empty\`. A producer is waiting on \`empty\`, so the signal wakes it instead of incrementing. That hand-over is why a woken thread does not need to decrement again.
5. The producer resumes and puts "c", then blocks again on "d" because the buffer is full once more. Each time the consumer takes an item, its signal on \`empty\` wakes the producer. The consumer finally takes "c" and "d", and all four items have been put and taken.

The order of the two waits matters. If a producer took \`mutex\` before waiting on \`empty\`, it could sleep while holding the mutex, and the consumer could never get in to make space: a deadlock.

## Condition variables

A **condition variable** lets a thread sleep until some condition on shared state might be true. It is always used with a lock: \`wait\` atomically releases the lock and sleeps, and reacquires the lock before returning. Another thread calls \`notify\` after changing the state.

The rule: **always re-check the condition in a while loop**, as in \`while not items: cond.wait()\`. A common misconception is that a woken thread knows the condition is true. In most implementations (Mesa semantics, used by POSIX threads and Python), \`notify\` only says "something changed". Another thread may run first and consume the item, and POSIX also allows spurious wakeups. With \`if\` instead of \`while\`, the thread proceeds on a false assumption.

In Python you rarely build this yourself: \`queue.Queue(maxsize=N)\` is a ready-made bounded buffer built from a lock and condition variables.

The cost trade-off across all primitives is the same: holding a lock longer is simpler but serialises more of the program. Fine-grained locks allow more parallelism but are harder to get right.
`,
          exercise: {
            type: "code",
            language: "python",
            title: "Build a simulated semaphore",
            prompt: `Write a class \`Semaphore\` for a simulation, where threads are just names:

- \`Semaphore(value)\` stores the starting count in \`self.value\` and keeps a FIFO list of blocked thread names in \`self.waiting\`.
- \`wait(tid)\`: if \`value > 0\`, decrement it and return \`True\` (the thread proceeds). Otherwise append \`tid\` to \`waiting\` and return \`False\` (the thread blocks).
- \`signal()\`: if any thread is waiting, remove the **first** one and return its name; the count stays the same because the permit passes straight to it. If nobody is waiting, increment \`value\` and return \`None\`.`,
            starter: `class Semaphore:
    def __init__(self, value):
        self.value = value
        self.waiting = []

    def wait(self, tid):
        self.value -= 1
        return True

    def signal(self):
        self.value += 1
        return None
`,
            solution: `class Semaphore:
    def __init__(self, value):
        self.value = value
        self.waiting = []

    def wait(self, tid):
        if self.value > 0:
            self.value -= 1
            return True
        self.waiting.append(tid)
        return False

    def signal(self):
        if self.waiting:
            return self.waiting.pop(0)
        self.value += 1
        return None
`,
            tests: [
              { name: "a free permit is taken", check: "(lambda s: (s.wait('A'), s.value))(Semaphore(1)) == (True, 0)" },
              { name: "a second waiter blocks", check: "(lambda s: (s.wait('A'), s.wait('B'), s.waiting))(Semaphore(1)) == (True, False, ['B'])" },
              { name: "signal hands the permit to the first waiter", check: "(lambda s: (s.wait('A'), s.wait('B'), s.wait('C'), s.signal(), s.value, s.waiting))(Semaphore(1)) == (True, False, False, 'B', 0, ['C'])" },
              { name: "signal with no waiters increments", check: "(lambda s: (s.signal(), s.value))(Semaphore(0)) == (None, 1)" },
              { name: "counting semaphore admits N threads", check: "(lambda s: [s.wait(t) for t in 'ABC'])(Semaphore(2)) == [True, True, False]" },
            ],
            hints: [
              "wait only decrements when the value is positive; otherwise it records the thread and returns False.",
              "signal checks the waiting list first. If it is not empty, pop(0) and return that name without changing value.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why must a consumer write `while buffer_is_empty(): cond.wait()` rather than using `if`?",
              options: [
                "A while loop releases the lock faster",
                "Another thread may get there first",
                "The if version never wakes up",
                "Condition variables only work inside loops in Python",
              ],
              answer: 1,
              feedback: [
                "The loop does not change how the lock is released; wait handles that either way.",
                "Correct. A notify only hints that the state changed; by the time the thread reacquires the lock, the condition may be false again.",
                "An if version does wake up; the problem is that it then proceeds without re-checking.",
                "Python allows wait anywhere; the loop is needed for correctness, not syntax.",
              ],
              explain: "Under Mesa semantics, and with spurious wakeups allowed, a woken thread must re-check the condition before acting.",
            },
            {
              type: "scenario",
              scenario: "In a bounded buffer, a producer's code calls `wait(mutex)` and then `wait(empty)`. The buffer is full.",
              prompt: "What happens?",
              options: [
                "The producer overwrites the oldest item",
                "The producer spins until a slot is free",
                "It sleeps holding the mutex, so the system deadlocks",
                "The consumer skips the mutex and takes an item",
              ],
              answer: 2,
              feedback: [
                "Semaphores never overwrite data; the producer simply blocks.",
                "Semaphore wait blocks rather than spins, and the real problem is what it holds while waiting.",
                "Correct. The consumer needs the mutex to remove an item, so neither thread can ever proceed.",
                "The consumer obeys the protocol and waits on the mutex too, so it cannot get in.",
              ],
              explain: "Wait on the counting semaphore first, then take the mutex. Sleeping while holding a lock that the waker needs causes deadlock.",
            },
          ],
          takeaways: [
            "Locks are built on atomic instructions; spinning suits short waits, blocking suits long ones, and futexes combine both.",
            "Semaphores count permits: empty, full and mutex solve the bounded buffer when the waits are in the right order.",
            "Condition variables are used with a lock, and a waiting thread must re-check its condition in a while loop.",
          ],
        },
        {
          id: "deadlock",
          title: "Deadlock: conditions, prevention, avoidance and detection",
          objectives: [
            "State the four Coffman conditions and show how breaking one prevents deadlock",
            "Read a resource-allocation graph and find a cycle",
            "Run the banker's safety algorithm by hand and in code",
          ],
          keyTerms: [
            { term: "Deadlock", definition: "A set of threads each waiting for a resource held by another thread in the set, so none can proceed." },
            { term: "Coffman conditions", definition: "Mutual exclusion, hold and wait, no preemption and circular wait: all four must hold for deadlock." },
            { term: "Resource-allocation graph", definition: "A graph with edges from threads to resources they request and from resources to threads that hold them." },
            { term: "Safe state", definition: "A state in which some order exists that lets every process obtain its maximum need and finish." },
            { term: "Banker's algorithm", definition: "Dijkstra's avoidance algorithm, which grants a request only if the resulting state is safe." },
          ],
          body: `## The four conditions

Thread 1 holds lock A and wants lock B. Thread 2 holds B and wants A. Each waits for the other forever. This is **deadlock**, and Coffman and colleagues identified four conditions that must **all** hold for it to happen:

1. **Mutual exclusion**: a resource can be held by only one thread at a time.
2. **Hold and wait**: a thread holds one resource while waiting for another.
3. **No preemption**: a resource cannot be taken away; only its holder can release it.
4. **Circular wait**: there is a cycle of threads, each waiting for a resource the next one holds.

A **resource-allocation graph** makes this visible. Draw an arrow from a thread to a resource it requests, and from a resource to the thread holding it. When each resource has one instance, a cycle means deadlock.

\`\`\`text
   T1 ----requests----> [B]
   ^                     |
   | held by             | held by
   |                     v
  [A] <----requests---- T2

 cycle: T1 -> B -> T2 -> A -> T1   => deadlock
\`\`\`

## Three strategies

**Prevention** breaks one condition by design. Circular wait is the easiest: give every lock a global order and always acquire locks in that order. If everyone takes A before B, the cycle above cannot form. The Linux kernel checks this at run time in debug builds with **lockdep**, which records the order in which locks are taken and warns when two code paths use opposite orders, even if no deadlock happened yet. Hold-and-wait can be broken by acquiring all locks at once, and no-preemption by using "try-lock" and releasing everything on failure. Prevention costs flexibility: you must know the order in advance.

**Avoidance** lets requests through only if they keep the system **safe**. The classic method is Dijkstra's **banker's algorithm**. Each process declares its maximum need in advance. A state is **safe** if there is some order in which every process could get its remaining need, finish and return everything it holds.

**Detection and recovery** lets deadlocks happen, finds cycles periodically, and breaks them by aborting someone. Databases do this: PostgreSQL checks for a deadlock when a transaction has waited on a lock for longer than its \`deadlock_timeout\` setting, then aborts one transaction so the others can continue.

A common misconception is that any cycle of waiting means the system is stuck for good. With multiple instances of a resource, a cycle is necessary but not sufficient; the banker's algorithm checks the real availability. Another is that an unsafe state is a deadlock. It is not: unsafe means deadlock is **possible** if processes demand their maximum.

## Worked example

Five processes share three resource types with 10, 5 and 7 instances in total. This is a standard textbook example.

\`\`\`text
        Allocation   Max       Need = Max - Allocation
        A  B  C      A  B  C   A  B  C
  P0    0  1  0      7  5  3   7  4  3
  P1    2  0  0      3  2  2   1  2  2
  P2    3  0  2      9  0  2   6  0  0
  P3    2  1  1      2  2  2   0  1  1
  P4    0  0  2      4  3  3   4  3  1
  Available: 3 3 2
\`\`\`

The safety algorithm: set **work** = available. Scan processes from P0 upwards; find the first unfinished process whose need fits in work. Pretend it finishes: add its allocation to work. Restart the scan from P0. If every process finishes, the state is safe.

1. Work = (3, 3, 2). P0 needs (7, 4, 3): no. P1 needs (1, 2, 2): yes. Work becomes (3, 3, 2) + (2, 0, 0) = (5, 3, 2).
2. P0 still no. P2 needs (6, 0, 0): 6 > 5, no. P3 needs (0, 1, 1): yes. Work becomes (7, 4, 3).
3. P0 needs (7, 4, 3): fits exactly. Work becomes (7, 5, 3).
4. P2 needs (6, 0, 0): yes. Work becomes (10, 5, 5).
5. P4 needs (4, 3, 1): yes. Work becomes (10, 5, 7), which is the full system.

Safe sequence: P1, P3, P0, P2, P4. Now suppose P4 asks for (3, 3, 0). Available (3, 3, 2) can cover it, but the algorithm first pretends to grant it and tests the new state.

\`\`\`python
def is_safe(available, maximum, allocation):
    need = [[m - a for m, a in zip(mx, al)] for mx, al in zip(maximum, allocation)]
    work, done, order = list(available), [False] * len(need), []
    progress = True
    while progress:
        progress = False
        for i, row in enumerate(need):
            if not done[i] and all(n <= w for n, w in zip(row, work)):
                work = [w + a for w, a in zip(work, allocation[i])]
                done[i], progress = True, True
                order.append("P" + str(i))
                break
    return all(done), order

maximum = [[7, 5, 3], [3, 2, 2], [9, 0, 2], [2, 2, 2], [4, 3, 3]]
allocation = [[0, 1, 0], [2, 0, 0], [3, 0, 2], [2, 1, 1], [0, 0, 2]]
print("initial state:", is_safe([3, 3, 2], maximum, allocation))

after = [row[:] for row in allocation]
after[4] = [3, 3, 2]                      # pretend to grant P4 (3, 3, 0)
print("after P4's request:", is_safe([0, 0, 2], maximum, after))
\`\`\`

\`\`\`output
initial state: (True, ['P1', 'P3', 'P0', 'P2', 'P4'])
after P4's request: (False, [])
\`\`\`

After the grant, available would be (0, 0, 2), and no process's need fits, so the state is unsafe. The banker refuses and P4 waits, even though the resources are physically free. That is the price of avoidance: some safe-looking requests are delayed, every process must declare its maximum in advance, and each check costs about m x n x n steps for n processes and m resource types. Those costs are why general-purpose operating systems rarely use the banker's algorithm and rely on lock ordering and detection instead.
`,
          exercise: {
            type: "code",
            language: "python",
            title: "Banker's safety check",
            prompt: `Write \`is_safe(available, maximum, allocation)\` that returns a tuple \`(safe, order)\`:

- \`need[i][j] = maximum[i][j] - allocation[i][j]\`.
- Start with \`work = available\`. Scan processes from index 0 upwards and pick the **first** unfinished process whose need fits in work (every \`need[i][j] <= work[j]\`). Add its allocation to work, record its index, and **restart the scan from index 0**.
- Stop when no unfinished process fits. \`safe\` is \`True\` if every process finished. \`order\` is the list of process indexes in the order they finished.`,
            starter: `def is_safe(available, maximum, allocation):
    order = []
    # run the safety algorithm here
    return True, order
`,
            solution: `def is_safe(available, maximum, allocation):
    n = len(maximum)
    need = [[maximum[i][j] - allocation[i][j] for j in range(len(available))] for i in range(n)]
    work = list(available)
    done = [False] * n
    order = []
    found = True
    while found:
        found = False
        for i in range(n):
            if not done[i] and all(need[i][j] <= work[j] for j in range(len(work))):
                work = [work[j] + allocation[i][j] for j in range(len(work))]
                done[i] = True
                order.append(i)
                found = True
                break
    return all(done), order
`,
            tests: [
              { name: "textbook state is safe", check: "is_safe([3, 3, 2], [[7, 5, 3], [3, 2, 2], [9, 0, 2], [2, 2, 2], [4, 3, 3]], [[0, 1, 0], [2, 0, 0], [3, 0, 2], [2, 1, 1], [0, 0, 2]]) == (True, [1, 3, 0, 2, 4])" },
              { name: "granting P4 (3, 3, 0) is unsafe", check: "is_safe([0, 0, 2], [[7, 5, 3], [3, 2, 2], [9, 0, 2], [2, 2, 2], [4, 3, 3]], [[0, 1, 0], [2, 0, 0], [3, 0, 2], [2, 1, 1], [3, 3, 2]]) == (False, [])" },
              { name: "granting P0 (0, 2, 0) is safe with a different order", check: "is_safe([3, 1, 2], [[7, 5, 3], [3, 2, 2], [9, 0, 2], [2, 2, 2], [4, 3, 3]], [[0, 3, 0], [2, 0, 0], [3, 0, 2], [2, 1, 1], [0, 0, 2]]) == (True, [3, 1, 0, 2, 4])" },
              { name: "two processes, one resource type each", check: "is_safe([1, 0], [[2, 1], [1, 1]], [[1, 0], [0, 1]]) == (True, [1, 0])" },
              { name: "an unsafe state still lists who finished", check: "is_safe([1], [[1], [5]], [[0], [1]]) == (False, [0])" },
            ],
            hints: [
              "Compute need first. Then loop: look for the first i that is not done and whose need fits in work.",
              "After finishing a process, break out of the for loop so the scan restarts at index 0.",
              "If a full scan finds nothing, stop. The state is safe only if all processes are done.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A team makes every thread acquire the accounts lock before the audit lock. Which Coffman condition does this break?",
              options: ["Mutual exclusion", "Hold and wait", "No preemption", "Circular wait"],
              answer: 3,
              feedback: [
                "Each lock is still held by one thread at a time.",
                "Threads still hold the first lock while waiting for the second.",
                "Locks still cannot be taken away from their holders.",
                "Correct. With a single global order, no cycle of waiting threads can form.",
              ],
              explain: "Lock ordering removes circular wait, the most practical of the four conditions to break.",
            },
            {
              type: "fill",
              prompt: "In the textbook banker's example, available is (3, 3, 2) and P1 needs (1, 2, 2) and holds (2, 0, 0). After P1 finishes, work becomes (____). Write it as three numbers separated by commas.",
              accept: ["5, 3, 2", "5,3,2", "(5, 3, 2)", "(5,3,2)", "5 3 2"],
              explain: "Work starts at (3, 3, 2). P1's need fits, so pretend it finishes and returns its allocation: (3 + 2, 3 + 0, 2 + 0) = (5, 3, 2).",
            },
          ],
          takeaways: [
            "Deadlock needs all four Coffman conditions; breaking any one, usually circular wait via lock ordering, prevents it.",
            "The banker's algorithm grants a request only if a safe completion order still exists afterwards.",
            "Detection and recovery, as used by databases, accepts occasional deadlocks and aborts a victim to break the cycle.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Which of these does each thread in a process have its own copy of?",
            options: ["The heap", "Global variables", "The stack", "Open file descriptors"],
            answer: 2,
            feedback: [
              "The heap is shared by every thread of the process.",
              "Globals live in the shared data region.",
              "Correct. Each thread has its own stack for its call frames and locals.",
              "The file descriptor table belongs to the process and is shared.",
            ],
            explain: "Threads share the address space and file table; they keep private registers and stacks.",
          },
          {
            type: "fill",
            prompt: "A shared counter holds 10. Thread A runs count += 5 and thread B runs count += 3, with no lock. The steps happen in this order: A loads, B loads, B adds, B stores, A adds, A stores. The final value of the counter is ____.",
            accept: ["15", "fifteen"],
            explain: "Both threads load 10. B stores 13, then A stores its own 10 + 5 = 15 over it, so B's update is lost. The correct total would be 18.",
          },
          {
            type: "debug",
            prompt: "This consumer uses a lock and condition variable. Click the line that makes it unsafe when several consumers run.",
            language: "python",
            code: `def consume(items, cond):
    with cond:
        if not items:
            cond.wait()
        item = items.pop(0)
    return item`,
            answerLine: 3,
            fix: "        while not items:",
            explain: "After waking, another consumer may already have taken the item. The condition must be re-checked in a while loop.",
          },
          {
            type: "scenario",
            scenario: "A bank transfer function locks the source account, then the destination account. Transfer(X to Y) and Transfer(Y to X) run at the same time and both hang.",
            prompt: "Which change prevents this deadlock?",
            options: [
              "Add a short sleep between the two lock calls",
              "Always lock the account with the smaller ID first",
              "Replace both locks with one semaphore of value 2",
              "Retry the transfer if it takes more than 10 seconds",
            ],
            answer: 1,
            feedback: [
              "A sleep changes the timing, not the cycle; the deadlock can still happen.",
              "Correct. A global lock order makes the circular wait impossible.",
              "A semaphore of 2 would let both transfers modify accounts at once, breaking mutual exclusion on each account.",
              "Timeouts detect and recover, but the hung threads still hold locks until then and may deadlock again.",
            ],
            explain: "Each transfer holds one lock and waits for the other: a two-thread cycle. Ordering acquisitions by ID breaks circular wait.",
          },
          {
            type: "order",
            prompt: "Put the steps of the banker's safety algorithm in order.",
            items: [
              "Compute need = max - allocation for every process and set work to the available vector",
              "Find an unfinished process whose need fits in work",
              "Add that process's allocation to work and mark it finished",
              "Repeat until no further process fits",
              "Declare the state safe only if every process finished",
            ],
            explain: "The algorithm prepares need and work (in either order), then simulates processes finishing one at a time and returning resources, then checks whether everyone could finish.",
          },
          {
            type: "short",
            prompt: "Explain the difference between deadlock prevention and deadlock avoidance, with one example of each.",
            modelAnswer: "Prevention designs the system so that one of the four Coffman conditions can never hold, for example acquiring locks in a fixed global order to rule out circular wait. Avoidance allows all four conditions in principle but checks each request at run time and only grants it if the system stays in a safe state, for example the banker's algorithm, which needs every process's maximum demand in advance.",
            keyPoints: [
              "Prevention removes one Coffman condition by design (e.g. lock ordering removes circular wait)",
              "Avoidance decides per request at run time using knowledge of future needs",
              "The banker's algorithm is the standard avoidance example and requires declared maximum needs",
            ],
          },
        ],
      },
    },
    {
      id: "memory-management",
      title: "Memory management",
      summary: "How virtual addresses become physical ones through base and bounds, segmentation and paging, how TLBs make translation fast, and how demand paging and replacement policies stretch limited RAM.",
      lessons: [
        {
          id: "address-translation-segmentation",
          title: "Address translation, base and bounds, and segmentation",
          objectives: [
            "Translate a virtual address using base and bounds registers",
            "Translate a segmented address by splitting it into segment number and offset",
            "Distinguish internal from external fragmentation and explain why segmentation suffers the latter",
          ],
          keyTerms: [
            { term: "Address translation", definition: "The hardware step that turns every virtual address a program uses into a physical memory address." },
            { term: "MMU", definition: "Memory management unit: the part of the CPU that performs address translation and checks permissions." },
            { term: "Base and bounds", definition: "Translation using two registers: physical = base + virtual, allowed only if virtual < bounds." },
            { term: "Segmentation", definition: "Giving each logical region (code, heap, stack) its own base and bounds pair." },
            { term: "External fragmentation", definition: "Free memory split into many small holes, none big enough for a request even though their total is." },
          ],
          body: `## The goal

Every process believes its address space starts at 0 and belongs to it alone. Physical memory is one shared array of bytes. **Address translation** bridges the two: on every load, store and instruction fetch, the CPU's **memory management unit (MMU)** turns the virtual address into a physical one and checks that the access is allowed. It has to be done in hardware, because it happens billions of times per second. The OS's job is to set up the translation and step in when it fails.

## Base and bounds

The simplest scheme uses two privileged registers per running process. **Base** holds where the process's memory starts in physical memory; **bounds** holds its size.

\`\`\`text
 virtual address v                      physical memory
        |                               +----------------+ 0
        v                               |  OS            |
  v < bounds ? ---no---> fault          +----------------+ 16 KB
        | yes                           |  (free)        |
        v                               +----------------+ 32 KB = base
  physical = base + v  ---------------> |  process A     |
                                        |  16 KB         |
                                        +----------------+ 48 KB
\`\`\`

On a context switch the kernel saves the old process's base and bounds and loads the new process's values. Translation is one comparison and one addition: very fast. The process cannot touch anything outside its slot, because every address it generates is checked.

The cost is waste. The whole address space must sit in one contiguous slot, including the big unused gap between heap and stack. A process with a 16 KB address space that uses only 3 KB still occupies 16 KB. Space wasted **inside** an allocation like this is **internal fragmentation**.

## Segmentation

**Segmentation** gives each logical region its own base and bounds. The code, heap and stack each become a **segment** placed independently in physical memory, so the empty gap between heap and stack takes no physical space. The hardware has to know which segment an address belongs to. A common approach, which OSTEP uses, is to take the top bits of the virtual address as the segment number and the rest as the offset.

\`\`\`text
 16-bit virtual address:  | seg (2 bits) |   offset (14 bits)   |
 segment table:  seg  base     limit   region
                  0   0x8000   0x0800  code
                  1   0x20000  0x1000  heap
                  3   0x30000  0x0400  stack (simplified)
\`\`\`

Segments also allow sharing: two processes running the same program can map the same read-only code segment. Real stacks grow downward, so real hardware also records a growth direction for each segment. This lesson ignores that detail.

\`\`\`python
def base_bounds(v, base, bounds):
    return base + v if 0 <= v < bounds else "fault"

def seg_translate(v, table):
    seg = v >> 14              # top 2 bits of a 16-bit address
    offset = v & 0x3FFF        # low 14 bits
    if seg not in table:
        return "fault"
    base, limit = table[seg]
    return hex(base + offset) if offset < limit else "fault"

print(base_bounds(4200, 32768, 16384), base_bounds(17000, 32768, 16384))
table = {0: (0x8000, 0x0800), 1: (0x20000, 0x1000), 3: (0x30000, 0x0400)}
for v in (0x0100, 0x4010, 0x0900, 0x8000, 0xC020):
    print(hex(v), "-> segment", v >> 14, "offset", hex(v & 0x3FFF), "->", seg_translate(v, table))
\`\`\`

\`\`\`output
36968 fault
0x100 -> segment 0 offset 0x100 -> 0x8100
0x4010 -> segment 1 offset 0x10 -> 0x20010
0x900 -> segment 0 offset 0x900 -> fault
0x8000 -> segment 2 offset 0x0 -> fault
0xc020 -> segment 3 offset 0x20 -> 0x30020
\`\`\`

## Worked example

Process A has base 32 KB (32,768) and bounds 16 KB (16,384).

1. Virtual address 4,200: 4,200 < 16,384, so it is legal. Physical = 32,768 + 4,200 = 36,968.
2. Virtual address 17,000: 17,000 is not below 16,384, so the MMU raises a fault and the kernel ends the process with a segmentation fault.

Now the segmented table above with 16-bit addresses.

3. 0x4010 in binary starts with the bits 01, so the segment is 1 (heap). The offset is 0x4010 with the top two bits cleared: 0x0010. 0x0010 < 0x1000, so physical = 0x20000 + 0x10 = 0x20010.
4. 0x0900 is segment 0 with offset 0x900. The code limit is 0x800, so this is a fault, even though plenty of memory exists at 0x8900. That memory belongs to someone else.
5. 0x8000 starts with bits 10, which is segment 2. The table has no segment 2, so the access faults.

## External fragmentation

Segments come in many sizes, so physical memory fills with variable-sized blocks and the holes between them. Suppose 20 KB is free in total, but split into holes of 8 KB, 7 KB and 5 KB. A request for a 10 KB segment fails even though there is twice that much free memory. This is **external fragmentation**: waste **between** allocations. Allocation strategies such as best fit or first fit only change the shape of the holes. **Compaction**, copying segments together to merge the holes, works but is expensive, because everything must be copied and every moved segment's base updated.

A common misconception is that fragmentation is a problem of running out of memory. It is a problem of free memory existing in the wrong shape. The next lesson fixes it by making every allocation the same size: paging.

## Real systems

x86 processors still contain segment registers from their 16-bit and 32-bit history, but 64-bit operating systems such as Linux set them up as flat (base 0, maximum limit) for code and data and rely on paging instead. Segmentation survives mostly as an idea: the regions in \`/proc/self/maps\` are logical segments, implemented with pages.
`,
          exercise: {
            type: "code",
            language: "python",
            title: "Translate with base and bounds, then segments",
            prompt: `Write two functions.

1. \`base_bounds(v, base, bounds)\` returns \`base + v\` if \`0 <= v < bounds\`, otherwise the string \`"fault"\`.
2. \`seg_translate(v, table)\` treats \`v\` as a **16-bit** address. The segment number is the top 2 bits (\`v >> 14\`) and the offset is the low 14 bits (\`v & 0x3FFF\`). \`table\` maps segment numbers to \`(base, limit)\`. Return \`base + offset\` (an integer) if the segment exists and \`offset < limit\`; otherwise return \`"fault"\`.`,
            starter: `def base_bounds(v, base, bounds):
    return base + v

def seg_translate(v, table):
    return v
`,
            solution: `def base_bounds(v, base, bounds):
    if 0 <= v < bounds:
        return base + v
    return "fault"

def seg_translate(v, table):
    seg = v >> 14
    offset = v & 0x3FFF
    if seg not in table:
        return "fault"
    base, limit = table[seg]
    if offset < limit:
        return base + offset
    return "fault"
`,
            tests: [
              { name: "legal base-and-bounds address", check: "base_bounds(4200, 32768, 16384) == 36968" },
              { name: "address at the bound faults", check: "base_bounds(16384, 32768, 16384) == 'fault'" },
              { name: "segment 0 translation", check: "seg_translate(0x0100, {0: (0x8000, 0x0800)}) == 0x8100" },
              { name: "segment 1 uses its own base", check: "seg_translate(0x4010, {0: (0x8000, 0x0800), 1: (0x20000, 0x1000)}) == 0x20010" },
              { name: "offset equal to limit faults", check: "seg_translate(0x0800, {0: (0x8000, 0x0800)}) == 'fault'" },
              { name: "missing segment faults", check: "seg_translate(0xC000, {0: (0x8000, 0x0800)}) == 'fault'" },
            ],
            hints: [
              "For base and bounds, the legal range is 0 up to but not including bounds.",
              "Use v >> 14 for the segment number and v & 0x3FFF for the offset.",
              "Check that the segment is in the table before unpacking its base and limit.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Free memory totals 20 KB, in separate holes of 8 KB, 7 KB and 5 KB. A 10 KB segment cannot be placed. What is this called?",
              options: ["Internal fragmentation", "External fragmentation", "Thrashing", "A page fault"],
              answer: 1,
              feedback: [
                "Internal fragmentation is waste inside an allocated block, not gaps between blocks.",
                "Correct. Enough memory is free in total, but no single hole is large enough.",
                "Thrashing is excessive paging, covered later in this module.",
                "A page fault is an exception on an unmapped page, not an allocation failure.",
              ],
              explain: "External fragmentation is free space split into holes too small for the request. Fixed-size pages avoid it.",
            },
            {
              type: "fill",
              prompt: "A process has base 32,768 and bounds 16,384. Its virtual address 4,200 maps to physical address ____.",
              accept: ["36968", "36,968"],
              explain: "4,200 is below the bound of 16,384, so physical = 32,768 + 4,200 = 36,968.",
            },
          ],
          takeaways: [
            "The MMU translates and checks every address in hardware; the OS sets up the translation.",
            "Base and bounds is fast and simple but wastes the unused middle of the address space.",
            "Segmentation places code, heap and stack separately but causes external fragmentation.",
          ],
        },
        {
          id: "paging-and-page-tables",
          title: "Paging and page tables",
          objectives: [
            "Split a virtual address into a virtual page number and an offset",
            "Calculate the size of a linear page table from the address size, page size and entry size",
            "Explain how multi-level page tables save memory for sparse address spaces",
          ],
          keyTerms: [
            { term: "Page", definition: "A fixed-size block of virtual memory, commonly 4 KiB." },
            { term: "Frame", definition: "A fixed-size block of physical memory that holds one page." },
            { term: "Virtual page number (VPN)", definition: "The high bits of a virtual address, which select the page." },
            { term: "Page-table entry (PTE)", definition: "One page table row: the frame number plus bits such as valid, writable, user-accessible, accessed and dirty." },
            { term: "Multi-level page table", definition: "A tree of page-table pages, where empty regions of the address space need no tables at all." },
          ],
          body: `## Fixed-size pieces

**Paging** cuts the virtual address space into fixed-size **pages** and physical memory into **frames** of the same size. Any page can go in any free frame. Because every piece is the same size, there are no oddly shaped holes, so external fragmentation disappears. The price is some internal fragmentation: on average about half of the last page of each region is wasted.

A virtual address splits into two parts. With 4 KiB pages (4,096 = 2 to the power 12 bytes) the low 12 bits are the **offset** within the page and the remaining high bits are the **virtual page number (VPN)**. Translation replaces the VPN with a frame number and keeps the offset unchanged.

\`\`\`text
 32-bit virtual address, 4 KiB pages
 |        VPN (20 bits)        |  offset (12 bits) |
               |                         |
               v                         |
        page table[VPN] -> PTE           |
        | valid | R/W | U/S | frame |    |
                              |          |
                              v          v
 physical address:     | frame number | offset |
\`\`\`

Each **page-table entry (PTE)** holds the frame number plus control bits: **valid** (is this page mapped?), protection bits (writable, user-accessible), an **accessed** bit the hardware sets when the page is used, and a **dirty** bit it sets when the page is written. This module's last lesson uses the accessed and dirty bits for page replacement.

## How big is a page table?

A simple **linear** page table has one entry for every possible virtual page, whether used or not.

- Number of entries = 2^(address bits) / page size.
- Size = entries x bytes per entry.

\`\`\`python
def page_table_bytes(address_bits, page_size, pte_bytes):
    return (2 ** address_bits // page_size) * pte_bytes

def split(vaddr, page_size):
    return vaddr // page_size, vaddr % page_size

print("32-bit, 4 KiB pages, 4-byte PTEs:", page_table_bytes(32, 4096, 4), "bytes")
print("48-bit, 4 KiB pages, 8-byte PTEs:", page_table_bytes(48, 4096, 8), "bytes")

page_table = {0x00001: 0x00005, 0x00002: 0x0002A}
vaddr = 0x00001234
vpn, offset = split(vaddr, 4096)
frame = page_table[vpn]
print("vpn", hex(vpn), "offset", hex(offset), "-> physical", hex(frame * 4096 + offset))

# two-level split of the same 32-bit address: 10 + 10 + 12 bits
outer, inner, off = vaddr >> 22, (vaddr >> 12) & 0x3FF, vaddr & 0xFFF
print("outer index", outer, "inner index", inner, "offset", hex(off))
\`\`\`

\`\`\`output
32-bit, 4 KiB pages, 4-byte PTEs: 4194304 bytes
48-bit, 4 KiB pages, 8-byte PTEs: 549755813888 bytes
vpn 0x1 offset 0x234 -> physical 0x5234
outer index 0 inner index 1 offset 0x234
\`\`\`

## Worked example

1. **32-bit addresses, 4 KiB pages.** The offset needs 12 bits, so the VPN has 32 - 12 = 20 bits: 2^20 = 1,048,576 entries. At 4 bytes each that is 4,194,304 bytes, exactly 4 MiB, **per process**. A hundred processes would spend 400 MiB on page tables alone.
2. **48-bit addresses (as on x86-64), 4 KiB pages, 8-byte entries.** 2^36 entries x 8 bytes = 549,755,813,888 bytes, or 512 GiB per process. A linear table is impossible.
3. **Translating 0x00001234.** 0x1234 / 4096 gives VPN 1 and offset 0x234. The table maps VPN 1 to frame 5, so the physical address is 5 x 4096 + 0x234 = 0x5234. The offset is copied through unchanged.

The problem is that most of a linear table describes unused addresses. A typical process uses a little memory at the bottom (code, data, heap) and a little at the top (stack), and nothing in between.

## Multi-level page tables

A **multi-level page table** turns the table into a tree. On 32-bit x86 the 20-bit VPN splits into a 10-bit outer index and a 10-bit inner index. The outer table (the page directory) has 1,024 entries, each pointing to an inner table of 1,024 PTEs, so each inner table covers 1,024 x 4 KiB = 4 MiB of address space. If a 4 MiB region is entirely unused, its outer entry is marked invalid and **no inner table exists**.

4. **Sparse process.** Code and data use the first 4 MiB and the stack uses one page at the top. That needs one outer table and two inner tables: 3 x 4 KiB = 12 KiB, against 4 MiB for the linear table. That is more than 300 times smaller.

The cost is time: each translation now reads one entry per level. x86-64 Linux uses four levels for 48-bit addresses (9 bits per level, 512 eight-byte entries per 4 KiB table), and newer CPUs support a fifth level for larger address spaces. Four or five memory reads per access would be ruinous, which is why the next lesson's TLB exists.

Page size is a trade-off too. Larger pages mean fewer entries, smaller tables and fewer misses, but more internal fragmentation, because the unused tail of each region wastes up to a whole page. That is why 4 KiB remains the default on x86-64 and most ARM systems, with larger pages offered as an option.

A common misconception is that the page table lives inside the MMU. It lives in ordinary RAM, managed by the kernel. The MMU holds only a register pointing at the top-level table (CR3 on x86), which the kernel changes on every switch between processes.
`,
          exercise: {
            type: "code",
            language: "python",
            title: "Translate a paged address",
            prompt: `Write two functions.

1. \`translate(vaddr, page_table, page_size)\`: split \`vaddr\` into a VPN (\`vaddr // page_size\`) and an offset (\`vaddr % page_size\`). If the VPN is a key of the dict \`page_table\`, return \`frame * page_size + offset\`. Otherwise return the string \`"page fault"\`.
2. \`pt_bytes(address_bits, page_size, pte_bytes)\`: return the size in bytes of a linear page table.`,
            starter: `def translate(vaddr, page_table, page_size):
    return vaddr

def pt_bytes(address_bits, page_size, pte_bytes):
    return 0
`,
            solution: `def translate(vaddr, page_table, page_size):
    vpn = vaddr // page_size
    offset = vaddr % page_size
    if vpn not in page_table:
        return "page fault"
    return page_table[vpn] * page_size + offset

def pt_bytes(address_bits, page_size, pte_bytes):
    return (2 ** address_bits // page_size) * pte_bytes
`,
            tests: [
              { name: "mapped page keeps its offset", check: "translate(0x1234, {1: 5}, 4096) == 0x5234" },
              { name: "unmapped page faults", check: "translate(0x3000, {1: 5}, 4096) == 'page fault'" },
              { name: "last byte of a page", check: "translate(0x1FFF, {1: 7}, 4096) == 0x7FFF" },
              { name: "small pages", check: "translate(1000, {3: 2}, 256) == 744" },
              { name: "frame 0 is a valid frame", check: "translate(0x1234, {1: 0}, 4096) == 564" },
              { name: "32-bit linear table is 4 MiB", check: "pt_bytes(32, 4096, 4) == 4194304" },
              { name: "48-bit linear table is 512 GiB", check: "pt_bytes(48, 4096, 8) == 549755813888" },
            ],
            hints: [
              "Integer division gives the VPN; the remainder gives the offset.",
              "The physical address is frame * page_size + offset.",
              "The number of entries is 2 ** address_bits // page_size.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "With 4 KiB pages and 32-bit virtual addresses, how many bits are in the virtual page number?",
              options: ["12", "20", "22", "32"],
              answer: 1,
              feedback: [
                "12 bits is the offset, because 4 KiB is 2 to the power 12 bytes.",
                "Correct. 32 - 12 = 20 bits remain for the page number.",
                "22 would leave only 10 offset bits, which matches 1 KiB pages.",
                "That is the whole address; the offset bits are not part of the page number.",
              ],
              explain: "The offset takes log2(page size) = 12 bits, leaving 32 - 12 = 20 bits for the VPN.",
            },
            {
              type: "scenario",
              scenario: "A 32-bit process uses the first 8 MiB of its address space for code and data and one 4 KiB stack page at the very top. Pages are 4 KiB; the page table has two levels (10 + 10 + 12 bits) and each table occupies one 4 KiB page.",
              prompt: "How much memory do its page tables need?",
              options: ["4 KiB", "16 KiB", "12 KiB", "4 MiB"],
              answer: 1,
              feedback: [
                "The outer table alone is 4 KiB, but the mapped regions also need inner tables.",
                "Correct. One outer table, two inner tables for the 8 MiB at the bottom and one for the stack: 4 x 4 KiB.",
                "That counts the three inner tables but leaves out the outer table that points to them.",
                "That is the size of a full linear table, which a two-level table avoids.",
              ],
              explain: "Each inner table covers 4 MiB. The bottom 8 MiB needs two inner tables and the top page needs a third, and the outer table makes four: 16 KiB.",
            },
          ],
          takeaways: [
            "Paging uses fixed-size pages and frames, removing external fragmentation at the cost of a little internal fragmentation.",
            "A virtual address is a page number plus an offset; translation swaps the page number for a frame number.",
            "Linear page tables are huge for big address spaces; multi-level tables skip unused regions but need more memory reads per lookup.",
          ],
        },
        {
          id: "tlbs-and-effective-access-time",
          title: "TLBs and effective access time",
          objectives: [
            "Explain how a TLB hit and a TLB miss are handled",
            "Calculate effective memory access time from the hit rate and the number of page-table levels",
            "Explain how locality of reference produces high TLB hit rates",
          ],
          keyTerms: [
            { term: "TLB", definition: "Translation lookaside buffer: a small, fast hardware cache of recent VPN-to-frame translations." },
            { term: "TLB hit rate", definition: "The fraction of memory accesses whose translation is found in the TLB." },
            { term: "Page walk", definition: "Reading the page-table levels in memory to find a translation after a TLB miss." },
            { term: "Effective access time (EAT)", definition: "The average time per memory access, weighting hit and miss costs by their probabilities." },
            { term: "Locality of reference", definition: "The tendency of programs to reuse recently used data (temporal) and data near it (spatial)." },
          ],
          body: `## Translation must be nearly free

With a four-level page table, every memory access would need four extra memory reads just to find the frame. A program would run several times slower. The fix is a cache dedicated to translations: the **translation lookaside buffer (TLB)**. It sits in the MMU and holds a small number of recent VPN-to-frame mappings, typically tens to a few thousand entries across its levels.

\`\`\`text
 virtual address ---> VPN ---> TLB lookup
                                |       |
                          hit   |       |  miss
                                v       v
                  frame + offset     page walk: read each level
                                     of the page table in RAM,
                                     then insert into the TLB
                                         |
                                         v
                                  frame + offset
                                         |
                                         v
                              access the data in memory
\`\`\`

On a **hit**, translation costs a TLB lookup and the data access follows at once. On a **miss**, the hardware (on x86 and ARM) or the OS (on some other architectures) performs a **page walk**: it reads each level of the page table, then caches the result in the TLB, usually evicting an older entry. If the walk finds the page invalid, the result is a page fault, handled by the kernel.

The TLB caches translations for one address space. When the kernel switches to another process, those entries are wrong. Older designs flushed the whole TLB on every switch. Modern CPUs tag entries with an address-space identifier (PCID on x86, ASID on ARM), so entries from several processes can coexist and a switch does not empty the cache.

## Why TLBs work: locality

A small TLB is enough because programs have **locality**. Spatial locality: after touching one byte, a program usually touches nearby bytes, which are on the same page. Temporal locality: it soon touches the same data again. One 4 KiB page holds 1,024 four-byte integers, so a sequential walk over an array misses once and then hits 1,023 times.

The simulation below models a 4-entry TLB with least-recently-used replacement and compares a sequential walk with a walk that jumps a whole page each time.

\`\`\`python
from collections import OrderedDict

def tlb_hit_rate(addresses, entries=4, page_size=4096):
    tlb, hits = OrderedDict(), 0
    for a in addresses:
        vpn = a // page_size
        if vpn in tlb:
            hits += 1
            tlb.move_to_end(vpn)
        else:
            if len(tlb) == entries:
                tlb.popitem(last=False)
            tlb[vpn] = True
    return hits, len(addresses)

sequential = [4 * i for i in range(16384)]                   # 16,384 ints, in order
strided = [4096 * (i % 8) for i in range(16384)]             # one int per page, 8 pages
for name, addrs in (("sequential", sequential), ("strided", strided)):
    hits, total = tlb_hit_rate(addrs)
    print(f"{name:>10}: {total - hits:>5} misses, hit rate {hits / total:.4f}")
\`\`\`

\`\`\`output
sequential:    16 misses, hit rate 0.9990
   strided: 16384 misses, hit rate 0.0000
\`\`\`

The sequential walk touches 16 pages and misses only on the first access to each. The strided walk cycles through 8 pages with only 4 TLB entries, and LRU evicts each page just before it is needed again, so every access misses. Same number of accesses, completely different cost. This is one reason why iterating over a 2D array row by row (in a row-major language such as C) is faster than column by column. The other is the data cache: neighbouring elements share a cache line, so a column walk also misses the data caches far more often.

## Effective access time

To combine hits and misses, weight each case by its probability. In this course a TLB lookup is charged on **every** access, hit or miss:

- Hit: TLB time + one memory access for the data.
- Miss: TLB time + one memory access per page-table level + one memory access for the data.
- **EAT** = hit rate x hit time + (1 - hit rate) x miss time.

## Worked example

Assume, for illustration, a TLB lookup of 10 ns and a memory access of 100 ns.

1. **One-level page table, 80% hit rate.** Hit time = 10 + 100 = 110 ns. Miss time = 10 + 100 + 100 = 210 ns. EAT = 0.8 x 110 + 0.2 x 210 = 88 + 42 = 130 ns. Compared with 100 ns for an untranslated access, that is a 30% slowdown.
2. **Same table, 98% hit rate.** EAT = 0.98 x 110 + 0.02 x 210 = 107.8 + 4.2 = 112 ns: only 12% slower.
3. **Four-level table, 98% hit rate.** Miss time = 10 + 4 x 100 + 100 = 510 ns. EAT = 107.8 + 0.02 x 510 = 107.8 + 10.2 = 118 ns.

The hit rate dominates. Going from 80% to 98% saves more than removing levels would. A common misconception is that deeper page tables make every access slower. They only make **misses** slower, and with good locality misses are rare.

Misses also cost more than the formula shows, because a page walk's memory reads compete with the program's own reads for the caches. Measuring real programs with hardware performance counters, for example with Linux's \`perf\` tool, is the reliable way to see TLB misses.

Real systems push the hit rate up further with **huge pages**. On x86-64 a 2 MiB page lets one TLB entry cover 512 times more memory than a 4 KiB page. Linux offers them through HugeTLB and transparent huge pages, and databases and virtual machines often use them. The trade-off is more internal fragmentation and more work to find 2 MiB of contiguous physical memory.
`,
          exercise: {
            type: "predict",
            title: "Predict the effective access time",
            language: "python",
            code: `def eat(hit, tlb_ns, mem_ns, levels):
    hit_time = tlb_ns + mem_ns
    miss_time = tlb_ns + levels * mem_ns + mem_ns
    return hit * hit_time + (1 - hit) * miss_time

print(round(eat(0.9, 10, 100, 1), 1))
print(round(eat(0.99, 10, 100, 4), 1))`,
            prompt: "What does this program print? Work it out with the formula from the lesson before running anything.",
            accept: ["120.0\n114.0"],
            explain: "First line: 0.9 x 110 + 0.1 x 210 = 99 + 21 = 120.0. Second line: miss time = 10 + 400 + 100 = 510, so 0.99 x 110 + 0.01 x 510 = 108.9 + 5.1 = 114.0.",
          },
          check: [
            {
              type: "single",
              prompt: "A program walks a large array one element at a time, in order. Why is its TLB hit rate close to 100%?",
              options: [
                "The TLB stores the whole array",
                "Neighbours share a page",
                "The kernel preloads all translations at start-up",
                "Arrays bypass address translation",
              ],
              answer: 1,
              feedback: [
                "The TLB stores translations, not data, and only a handful of them.",
                "Correct. Spatial locality means one miss per page and hits for the rest of the page.",
                "Translations are cached on demand after misses, not preloaded.",
                "Every user-mode access is translated, arrays included.",
              ],
              explain: "With 4-byte elements and 4 KiB pages, 1,024 elements share one translation: one miss and 1,023 hits.",
            },
            {
              type: "fill",
              prompt: "TLB lookup 10 ns, memory access 100 ns, one-level page table, TLB hit rate 80%. Charging the TLB lookup on every access, the effective access time is ____ ns.",
              accept: ["130", "130 ns", "130.0"],
              explain: "0.8 x (10 + 100) + 0.2 x (10 + 100 + 100) = 88 + 42 = 130 ns.",
            },
          ],
          takeaways: [
            "The TLB caches recent translations so most accesses skip the page walk entirely.",
            "EAT = hit rate x hit time + miss rate x miss time; the miss time grows with the number of page-table levels.",
            "Locality makes high hit rates possible, and access patterns that jump between pages can destroy them.",
          ],
        },
        {
          id: "virtual-memory-and-replacement",
          title: "Virtual memory, page replacement and thrashing",
          objectives: [
            "Trace the steps the kernel takes to handle a page fault",
            "Count page faults for FIFO, LRU and OPT on a reference string",
            "Explain Belady's anomaly, thrashing and the working-set idea",
          ],
          keyTerms: [
            { term: "Demand paging", definition: "Loading a page into memory only when it is first accessed, instead of when the program starts." },
            { term: "Page replacement", definition: "Choosing which resident page to evict when a page must be loaded and no frame is free." },
            { term: "LRU", definition: "Least recently used: evict the page whose last use is furthest in the past." },
            { term: "OPT", definition: "The optimal policy: evict the page whose next use is furthest in the future. Unrealisable, but a useful benchmark." },
            { term: "Working set", definition: "The set of distinct pages a process used in its most recent window of references." },
          ],
          body: `## Memory larger than RAM

Paging has a bonus: a page does not have to be in RAM at all. Its PTE can be marked invalid while the data waits on disk, in a swap area or in the program's file. With **demand paging**, the kernel loads a page only when it is first touched. A program can start before all of it is loaded, and the total memory of all processes can exceed physical RAM.

## Handling a page fault

\`\`\`text
 1. CPU accesses page P; the TLB misses; the walk finds PTE invalid
 2. MMU raises a page fault -> kernel handler runs
 3. kernel checks the address: not in any valid region? -> SIGSEGV
 4. find a free frame; if none, choose a victim page
       victim dirty? -> write it to disk first
 5. read page P from disk into the frame (process sleeps)
 6. update PTE: frame number, valid = 1
 7. return from the fault and re-run the faulting instruction
\`\`\`

The state before: page P is on disk and its PTE is invalid. The operation: the kernel finds a frame, perhaps evicting another page, and reads P in. The state after: P is resident, the instruction re-runs and now succeeds. The program never sees any of this except as a delay.

That delay is enormous. Assume, for illustration, a 100 ns memory access and an 8 ms page-fault service time from a hard disk. If 1 access in 1,000 faults, EAT = 0.999 x 100 + 0.001 x 8,000,000 = 8,099.9 ns: about 81 times slower than RAM. To stay within 10% of RAM speed, fewer than one access in about 800,000 may fault. Fast SSDs shrink the service time, but it remains hundreds of times slower than RAM or worse. Page replacement policies exist to keep faults that rare.

## Three replacement policies

- **FIFO** evicts the page that has been in memory longest. It is cheap but ignores how pages are used.
- **LRU** evicts the page used least recently, betting that the recent past predicts the near future.
- **OPT** evicts the page whose next use is furthest in the future. It needs knowledge of the future, so no OS can implement it, but it gives the minimum possible number of faults and is the benchmark for the others.

\`\`\`python
def faults(refs, frames, policy):
    memory, count = [], 0
    for i, page in enumerate(refs):
        if page in memory:
            if policy == "LRU":
                memory.remove(page); memory.append(page)
            continue
        count += 1
        if len(memory) == frames:
            if policy == "OPT":
                future = refs[i + 1:]
                victim = max(memory, key=lambda p: future.index(p) if p in future else len(refs))
                memory.remove(victim)
            else:
                memory.pop(0)            # FIFO and LRU both evict the front
        memory.append(page)
    return count

refs = [7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1]
for policy in ("FIFO", "LRU", "OPT"):
    print(policy, [faults(refs, n, policy) for n in (3, 4)])

belady = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5]
print("Belady FIFO 3 frames:", faults(belady, 3, "FIFO"), " 4 frames:", faults(belady, 4, "FIFO"))
\`\`\`

\`\`\`output
FIFO [15, 10]
LRU [12, 8]
OPT [9, 8]
Belady FIFO 3 frames: 9  4 frames: 10
\`\`\`

## Worked example

Trace LRU with 3 frames on the start of the first string: 7, 0, 1, 2, 0, 3, 0, 4. Frames are listed from least to most recently used.

1. 7, 0, 1: three faults filling empty frames. Frames [7, 0, 1].
2. 2: fault. LRU is 7, so evict it. [0, 1, 2].
3. 0: hit. 0 becomes most recent. [1, 2, 0].
4. 3: fault. Evict 1. [2, 0, 3].
5. 0: hit. [2, 3, 0].
6. 4: fault. Evict 2. [3, 0, 4].

Six faults in eight references. Continuing to the end of the string gives 12 LRU faults with 3 frames, against 15 for FIFO and 9 for OPT.

## Belady's anomaly

You would expect more frames to mean fewer faults. For FIFO that is not guaranteed: on the string 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5, FIFO has 9 faults with 3 frames and **10** with 4. This is **Belady's anomaly**. LRU and OPT are stack algorithms: the pages held with n frames are always a subset of those held with n + 1, so adding frames can never hurt them.

## Real systems approximate LRU

Exact LRU would need a timestamp update on every memory access, which is far too costly. Real kernels approximate it using the **accessed bit** that the hardware sets in each PTE. The **clock** algorithm sweeps a pointer around the frames: if a page's accessed bit is set, clear it and move on (a second chance); if it is clear, evict that page. Linux uses a more elaborate scheme with active and inactive page lists, but the same idea underlies it: recently referenced pages are kept.

## Thrashing and working sets

If the pages that the running processes actively use add up to more than physical memory, every fault evicts a page that is needed again almost immediately. The system spends its time waiting for the disk and the CPU sits idle. This is **thrashing**. A common misconception is that adding more processes helps when the CPU is idle. Under thrashing it makes things worse, because each new process takes frames from the others.

The **working set** model, due to Peter Denning, explains the cure. A process's working set is the set of distinct pages it used in its last D references. For the window 2, 1, 2, 0, 1 the working set is {0, 1, 2}: three pages. If the sum of all working sets exceeds the number of frames, the OS should suspend some processes (swap them out completely) until the rest fit. Linux, when it runs out of memory entirely, has a last resort: the out-of-memory (OOM) killer ends a process to free its memory.
`,
          exercise: {
            type: "code",
            language: "python",
            title: "Count page faults for FIFO and LRU",
            prompt: `Write \`count_faults(refs, frames, policy)\` that returns the number of page faults when the reference string \`refs\` runs with \`frames\` physical frames, all initially empty.

- \`policy\` is \`"FIFO"\` (evict the page loaded earliest) or \`"LRU"\` (evict the page used least recently).
- A reference to a page already in memory is a hit. For LRU, a hit makes that page the most recently used.`,
            starter: `def count_faults(refs, frames, policy):
    return len(refs)
`,
            solution: `def count_faults(refs, frames, policy):
    memory = []
    faults = 0
    for page in refs:
        if page in memory:
            if policy == "LRU":
                memory.remove(page)
                memory.append(page)
            continue
        faults += 1
        if len(memory) == frames:
            memory.pop(0)
        memory.append(page)
    return faults
`,
            tests: [
              { name: "FIFO, 3 frames, textbook string", check: "count_faults([7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1], 3, 'FIFO') == 15" },
              { name: "LRU, 3 frames, textbook string", check: "count_faults([7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1], 3, 'LRU') == 12" },
              { name: "Belady's anomaly with 3 frames", check: "count_faults([1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5], 3, 'FIFO') == 9" },
              { name: "Belady's anomaly with 4 frames", check: "count_faults([1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5], 4, 'FIFO') == 10" },
              { name: "LRU with 4 frames on the Belady string", check: "count_faults([1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5], 4, 'LRU') == 8" },
              { name: "repeated page faults once", check: "count_faults([5, 5, 5, 5], 1, 'LRU') == 1" },
            ],
            hints: [
              "Keep memory as a list where the front is the next victim.",
              "For FIFO, a hit changes nothing. For LRU, move the hit page to the back of the list.",
              "On a fault with full memory, pop(0) removes the victim for both policies.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "On the string 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5, FIFO faults 9 times with 3 frames and 10 times with 4. What is this called?",
              options: ["Thrashing", "Belady's anomaly", "The working set", "External fragmentation"],
              answer: 1,
              feedback: [
                "Thrashing is a whole system overwhelmed by paging, not a policy getting worse with more memory.",
                "Correct. Belady's anomaly: for FIFO, more frames can mean more faults.",
                "The working set is the set of pages a process recently used.",
                "External fragmentation concerns variable-sized allocations, not page replacement.",
              ],
              explain: "FIFO is not a stack algorithm, so the pages it keeps with 4 frames need not include those it keeps with 3.",
            },
            {
              type: "scenario",
              scenario: "A server's CPU use drops to 5% while its disk is 100% busy with paging. An administrator proposes starting more worker processes to use the idle CPU.",
              prompt: "What is the best response?",
              options: [
                "Start more workers; idle CPU means spare capacity",
                "Switch the page replacement policy to FIFO",
                "Reduce the number of processes until their working sets fit in RAM",
                "Increase the scheduler's time quantum",
              ],
              answer: 2,
              feedback: [
                "More processes take frames from the others and make the thrashing worse.",
                "FIFO usually faults more than LRU-like policies and can suffer Belady's anomaly.",
                "Correct. The system is thrashing; it needs fewer active working sets, or more RAM.",
                "The quantum does not change how many pages each process needs resident.",
              ],
              explain: "Low CPU use with a saturated paging disk is the signature of thrashing. The cure is to shrink total demand below physical memory.",
            },
          ],
          takeaways: [
            "Demand paging loads pages on first touch; a fault served from storage costs hundreds to many thousands of times more than a memory access.",
            "OPT is the unbeatable benchmark, LRU approximates it well, and FIFO is simple but can suffer Belady's anomaly.",
            "When working sets exceed RAM, the system thrashes; reduce the load rather than adding processes.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "fill",
            prompt: "A linear page table for 32-bit addresses with 8 KiB pages and 4-byte entries occupies ____ bytes.",
            accept: ["2097152", "2,097,152", "2 MiB", "2MiB"],
            explain: "8 KiB is 2^13 bytes, so there are 2^32 / 2^13 = 2^19 entries. Times 4 bytes, that is 2,097,152 bytes (2 MiB).",
          },
          {
            type: "single",
            prompt: "TLB lookup 10 ns, memory access 100 ns, four-level page table, TLB hit rate 80%. Which change does most to lower the effective access time?",
            options: [
              "Remove one level from the page table",
              "Raise the hit rate to 98%",
              "Make the TLB lookup 1 ns faster",
              "Use larger page-table entries",
            ],
            answer: 1,
            feedback: [
              "Fewer levels only shorten misses: EAT falls from 190 ns to 170 ns, because misses stay frequent at 80% hits.",
              "Correct. EAT falls from 190 ns to 118 ns, because the expensive 510 ns misses become rare.",
              "Saving 1 ns per access helps far less than avoiding many 100 ns page-table reads.",
              "Entry size does not change how many memory reads a translation needs.",
            ],
            explain: "EAT is dominated by the miss term. Improving locality or TLB reach, for example with huge pages, raises the hit rate.",
          },
          {
            type: "scenario",
            scenario: "A program reads a 64 MiB matrix of 4-byte integers stored row by row. Each row is exactly 4 KiB. One version loops over rows in the outer loop; the other loops over columns in the outer loop.",
            prompt: "Why is the column-first version much slower?",
            options: [
              "It performs more arithmetic per element",
              "Each step lands on a new page",
              "Column access needs extra system calls",
              "The OS must zero each page before a column read",
            ],
            answer: 1,
            feedback: [
              "Both versions do exactly the same arithmetic on the same elements.",
              "Correct. Consecutive accesses are 4 KiB apart, each on a different page, so the TLB keeps missing. Each also needs a new cache line.",
              "Reading memory that is already mapped needs no system calls.",
              "Pages are zeroed once when first given to the process, not on every read.",
            ],
            explain: "Row-first access touches 1,024 consecutive integers per page. Column-first touches one integer per page before moving on, like the strided walk in the TLB lesson. Each access also needs a new cache line, so the data caches miss as well as the TLB; both effects slow the column-first version.",
          },
          {
            type: "order",
            prompt: "Put the kernel's steps for handling a page fault in order.",
            items: [
              "Check that the faulting address belongs to a valid region",
              "Find a free frame, or choose a victim page if there is none",
              "Write the victim to disk if it is dirty, then free its frame",
              "Read the needed page from disk into the frame",
              "Update the page-table entry and mark it valid",
              "Return and re-run the faulting instruction",
            ],
            explain: "Validate, make room (saving dirty data), load the page, fix the mapping, then retry the instruction that faulted.",
          },
          {
            type: "code",
            prompt: "Complete the expression for the virtual page number of a 32-bit address with 4 KiB pages.",
            language: "python",
            code: "vpn = vaddr ____",
            accept: [">> 12", ">>12", "// 4096", "//4096", ">> 0xC", ">>0xC", "// 0x1000", "//0x1000", "// 2**12", "// 2 ** 12"],
            explain: "4 KiB = 2^12, so shifting right by 12 bits (or integer division by 4096) discards the offset.",
          },
          {
            type: "multi",
            prompt: "Which statements about page replacement are true? Select all that apply.",
            options: [
              "OPT gives the fewest faults but needs future knowledge",
              "LRU can never fault more with more frames",
              "FIFO can fault more often when it gets more frames",
              "The clock algorithm approximates LRU with accessed bits",
              "Thrashing is solved by adding more processes",
            ],
            answers: [0, 1, 2, 3],
            feedback: [
              "Correct. OPT is optimal but unrealisable, so it serves as a benchmark.",
              "Correct. LRU is a stack algorithm and cannot show Belady's anomaly.",
              "Correct. This is Belady's anomaly: on one string FIFO faults 9 times with 3 frames and 10 with 4.",
              "Correct. Clock gives recently used pages a second chance using the hardware accessed bit.",
              "More processes add more working sets and make thrashing worse.",
            ],
            explain: "OPT is the benchmark, LRU is a well-behaved stack algorithm approximated by clock, and FIFO can behave badly.",
          },
        ],
      },
    },
    {
      id: "storage-files-protection",
      title: "Storage, files and protection",
      summary: "How the OS talks to disks and SSDs, how file systems map names to blocks, how journaling survives crashes, and how permissions, virtual machines and containers keep programs apart.",
      lessons: [
        {
          id: "disks-ssds-and-io",
          title: "Disks, SSDs and I/O",
          objectives: [
            "Estimate the time of a random hard-disk read from seek, rotation and transfer",
            "Explain how DMA and interrupts let the CPU work while I/O proceeds",
            "Compare FCFS, SSTF and SCAN disk scheduling by total head movement",
          ],
          keyTerms: [
            { term: "Seek time", definition: "Time for a hard disk's arm to move the head to the right track." },
            { term: "Rotational latency", definition: "Time waiting for the wanted sector to rotate under the head; on average half a rotation." },
            { term: "DMA", definition: "Direct memory access: a device copies data to or from memory itself and interrupts the CPU when finished." },
            { term: "Flash translation layer (FTL)", definition: "SSD firmware that maps logical block addresses to physical flash pages and spreads wear across the chips." },
            { term: "SSTF", definition: "Shortest seek time first: serve the pending request closest to the current head position." },
          ],
          body: `## Two very different devices

A **hard disk drive (HDD)** stores data on spinning magnetic platters. To read a block, an arm moves the head to the right track (**seek time**), waits for the sector to rotate underneath (**rotational latency**) and then reads it (**transfer time**). The first two are mechanical, so they take milliseconds, while the CPU works in nanoseconds.

A **solid-state drive (SSD)** stores data in flash memory with no moving parts, so a random read costs about the same as a sequential one. Flash has its own quirks. It is written in pages but erased only in much larger erase blocks, and each block survives a limited number of erase cycles. The SSD's firmware, the **flash translation layer (FTL)**, therefore never overwrites data in place. It writes new data to a fresh page, updates its mapping table, and garbage-collects old pages later, spreading writes evenly (**wear levelling**). This is why the OS tells an SSD which blocks are no longer used, with the TRIM command, so the FTL can reclaim them early.

## Worked example

How long does one random 4 KiB read take on a 7,200 RPM hard disk? The seek and transfer figures are assumptions for illustration.

1. One rotation takes 60 s / 7,200 = 8.33 ms.
2. On average the sector is half a rotation away: rotational latency = 4.17 ms.
3. Assume an average seek of 4 ms.
4. Assume a transfer rate of 100 MB/s: 4,096 bytes take 4,096 / 100,000,000 s = 0.04 ms.
5. Total = 4 + 4.17 + 0.04 = 8.21 ms per random read.
6. So the disk manages about 1,000 / 8.21 = 122 random reads per second: 122 x 4 KiB, about 0.5 MB/s.
7. Reading sequentially, the disk pays the seek and rotation once and then streams at about 100 MB/s, roughly 200 times faster.

That ratio explains decades of OS design: file systems try to place related blocks next to each other, and I/O schedulers try to turn many random requests into fewer, more sequential ones.

## How the CPU talks to devices

Devices expose registers for commands and status. The simplest way to wait for a device is **polling**: loop reading the status register until it says "done". That wastes the CPU if the device is slow. The alternative is an **interrupt**: start the operation, let the scheduler run another process, and let the device interrupt when it finishes. Interrupts have their own overhead, so very fast devices sometimes poll after all; Linux's network stack (NAPI) switches to polling when packets arrive faster than interrupts could be handled.

Copying the data itself would still keep the CPU busy byte by byte. **Direct memory access (DMA)** removes that work: the kernel tells the device "copy 4,096 bytes into memory at this address", the device's DMA engine moves the data, and one interrupt announces completion.

\`\`\`text
 CPU                    memory                 disk controller
  | 1. program DMA:        |                          |
  |    addr, length, op -->+------------------------->|
  | 2. run other process   |   3. DMA copies blocks   |
  |    ...                 |<=========================|
  |<---------------- 4. interrupt: transfer done -----|
  | 5. handler wakes the process waiting for the data |
\`\`\`

## I/O scheduling

When many requests are queued for a hard disk, their order changes the total seek distance. Take a disk with cylinders 0 to 199, the head at cylinder 53, and requests for 98, 183, 37, 122, 14, 124, 65 and 67 (a standard textbook example).

\`\`\`python
def fcfs(head, queue):
    total = 0
    for c in queue:
        total += abs(c - head); head = c
    return total, list(queue)

def sstf(head, queue):
    pending, total, order = list(queue), 0, []
    while pending:
        c = min(pending, key=lambda x: (abs(x - head), x))
        total += abs(c - head); head = c
        pending.remove(c); order.append(c)
    return total, order

def scan_down(head, queue):
    down = sorted([c for c in queue if c < head], reverse=True)
    up = sorted(c for c in queue if c >= head)
    path = down + [0] + up            # sweep to cylinder 0, then reverse
    total, h = 0, head
    for c in path:
        total += abs(c - h); h = c
    return total, path

queue = [98, 183, 37, 122, 14, 124, 65, 67]
for name, policy in (("FCFS", fcfs), ("SSTF", sstf), ("SCAN", scan_down)):
    total, order = policy(53, queue)
    print(f"{name}: {total:>3} cylinders  {order}")
\`\`\`

\`\`\`output
FCFS: 640 cylinders  [98, 183, 37, 122, 14, 124, 65, 67]
SSTF: 236 cylinders  [65, 67, 37, 14, 98, 122, 124, 183]
SCAN: 236 cylinders  [37, 14, 0, 65, 67, 98, 122, 124, 183]
\`\`\`

**FCFS** zig-zags across the disk: 640 cylinders. **SSTF** always takes the nearest request: 236 cylinders. But SSTF can starve a request at the far edge if nearby requests keep arriving, just like SJF in CPU scheduling. **SCAN**, the elevator algorithm, sweeps in one direction serving everything on the way, then reverses; here it also travels 236 cylinders and gives every request a bounded wait.

A common misconception is that I/O scheduling matters equally for SSDs. With no seek or rotation to minimise, reordering by position gains little on an SSD, and the main concerns become fairness and merging. Linux's multi-queue block layer offers several schedulers, including \`mq-deadline\`, \`bfq\`, \`kyber\` and \`none\`, and fast NVMe SSDs are often run with \`none\`.
`,
          exercise: {
            type: "code",
            language: "python",
            title: "Measure head movement",
            prompt: `Write \`head_movement(head, requests, policy)\` that returns the total number of cylinders the disk head moves while serving every request.

- \`policy\` is \`"FCFS"\` (serve requests in the given order) or \`"SSTF"\` (always serve the pending request nearest to the current head position).
- For SSTF ties (two requests at the same distance), serve the **lower** cylinder number first.
- An empty request list means no movement.`,
            starter: `def head_movement(head, requests, policy):
    return 0
`,
            solution: `def head_movement(head, requests, policy):
    pending = list(requests)
    total = 0
    while pending:
        if policy == "FCFS":
            c = pending.pop(0)
        else:
            c = min(pending, key=lambda x: (abs(x - head), x))
            pending.remove(c)
        total += abs(c - head)
        head = c
    return total
`,
            tests: [
              { name: "FCFS textbook queue", check: "head_movement(53, [98, 183, 37, 122, 14, 124, 65, 67], 'FCFS') == 640" },
              { name: "SSTF textbook queue", check: "head_movement(53, [98, 183, 37, 122, 14, 124, 65, 67], 'SSTF') == 236" },
              { name: "SSTF on a small queue", check: "head_movement(50, [10, 90, 20, 80], 'SSTF') == 120" },
              { name: "SSTF tie goes to the lower cylinder", check: "head_movement(10, [12, 8, 20], 'SSTF') == 14" },
              { name: "no requests, no movement", check: "head_movement(100, [], 'SSTF') == 0" },
            ],
            hints: [
              "Keep a list of pending requests and loop until it is empty, updating the head each time.",
              "For SSTF, use min(pending, key=lambda x: (abs(x - head), x)) so ties go to the lower cylinder.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "On a 7,200 RPM disk, what is the average rotational latency?",
              options: ["About 8.3 ms", "About 4.2 ms", "About 0.04 ms", "About 1 ms"],
              answer: 1,
              feedback: [
                "8.33 ms is a full rotation; on average the sector is only half a rotation away.",
                "Correct. One rotation is 60 / 7,200 s = 8.33 ms, and the average wait is half of that.",
                "That is the transfer time for 4 KiB at 100 MB/s, not rotation.",
                "That would need a disk spinning at about 30,000 RPM.",
              ],
              explain: "Average rotational latency is half a rotation: 8.33 ms / 2 = 4.17 ms.",
            },
            {
              type: "single",
              prompt: "What does DMA save the CPU from doing?",
              options: [
                "Choosing which request to serve next",
                "Copying each byte between the device and memory",
                "Handling any interrupt at all",
                "Checking file permissions",
              ],
              answer: 1,
              feedback: [
                "Ordering requests is the I/O scheduler's job, which DMA does not change.",
                "Correct. The device's DMA engine moves the data, and the CPU only sets up the transfer and handles one completion interrupt.",
                "DMA still raises an interrupt when the transfer completes.",
                "Permission checks happen in the kernel when a file is opened, unrelated to DMA.",
              ],
              explain: "DMA offloads the data copy, so the CPU can run other work during the transfer.",
            },
          ],
          takeaways: [
            "A random hard-disk read costs milliseconds of seek and rotation, so sequential access is far faster.",
            "SSDs have no seek cost but need an FTL for out-of-place writes and wear levelling.",
            "Interrupts and DMA free the CPU during I/O; SSTF and SCAN reduce head movement on hard disks.",
          ],
        },
        {
          id: "file-systems-and-inodes",
          title: "File systems: inodes, directories and path lookup",
          objectives: [
            "Describe what an inode stores and what a directory entry stores",
            "Trace the block reads needed to resolve a path such as /home/ana/notes.txt",
            "Calculate the maximum file size of an inode with direct and indirect pointers",
          ],
          keyTerms: [
            { term: "Inode", definition: "A record holding a file's metadata (size, owner, permissions, timestamps, link count) and pointers to its data blocks." },
            { term: "Directory", definition: "A special file whose contents are entries mapping names to inode numbers." },
            { term: "Hard link", definition: "An extra directory entry pointing to an existing inode; the file exists until its link count reaches 0." },
            { term: "Indirect block", definition: "A data block that holds pointers to further data blocks, letting an inode address large files." },
            { term: "Extent", definition: "A (start block, length) pair describing a run of contiguous blocks, used by ext4 instead of per-block pointers." },
          ],
          body: `## Separating names from files

A file system turns a disk, which is just an array of numbered blocks, into named files and folders. Unix-style file systems split the job in two.

- An **inode** (index node) describes one file: its type, size, owner, permissions, timestamps, **link count** and the locations of its data blocks. Inodes are numbered and stored in an inode table. An inode does **not** contain the file's name.
- A **directory** is a file whose content is a list of entries, each mapping a name to an inode number.

\`\`\`text
 disk layout (simplified, ext2-style)
 | super | inode  | data   | inode table      | data blocks ...      |
 | block | bitmap | bitmap | 0 1 2 3 ... n    |                      |

 inode 2 (root dir)      data block 40: "/"
 type=dir, blocks=[40] -> { "home": 12, "etc": 7 }
 inode 12 (home)         data block 51
 type=dir, blocks=[51] -> { "ana": 31 }
 inode 31 (ana)          data block 77
 type=dir, blocks=[77] -> { "notes.txt": 58 }
 inode 58 (notes.txt)    blocks=[90, 91, 92]  size=9000 bytes
\`\`\`

The **superblock** records the file system's size and layout, and two **bitmaps** record which inodes and which data blocks are free.

Because names live in directories, one inode can have several names. A **hard link** (\`ln old new\`) adds another directory entry with the same inode number and increments the link count. \`rm\` only removes a directory entry and decrements the count; the data is freed when the count reaches 0 and no process has the file open. A common misconception is that deleting a file erases its data. Usually it only drops a name, and the blocks are marked free to be overwritten later.

## Path lookup

To open \`/home/ana/notes.txt\` the kernel walks the path one component at a time, starting from the root directory, whose inode number is fixed (on ext2, ext3 and ext4 it is inode 2). It also checks that you have search permission (the x bit, covered in the last lesson of this module) on each directory it passes through.

\`\`\`python
dirs = {
    2:  {"home": 12, "etc": 7},
    12: {"ana": 31, "ben": 33},
    31: {"notes.txt": 58, "photos": 40},
    7:  {"hosts": 21},
}

def resolve(path, root=2):
    inode, reads = root, 0
    for name in [p for p in path.split("/") if p]:
        if inode not in dirs:
            return None, reads          # tried to look inside a regular file
        reads += 2                       # read the directory's inode, then its data block
        if name not in dirs[inode]:
            return None, reads
        inode = dirs[inode][name]
    return inode, reads

for path in ("/home/ana/notes.txt", "/etc/hosts", "/home/carl", "/etc/hosts/x"):
    print(path, "->", resolve(path))
\`\`\`

\`\`\`output
/home/ana/notes.txt -> (58, 6)
/etc/hosts -> (21, 4)
/home/carl -> (None, 4)
/etc/hosts/x -> (None, 4)
\`\`\`

## Worked example

Count the disk reads to open \`/home/ana/notes.txt\` with an empty cache, assuming each directory fits in one block.

1. Read inode 2 (the root) to find its data block. Read the block and find \`home\` -> 12. Two reads.
2. Read inode 12, then its block, and find \`ana\` -> 31. Two more.
3. Read inode 31, then its block, and find \`notes.txt\` -> 58. Two more: 6 so far.
4. Read inode 58 to check the file's own permissions and learn where the data lives: 7 reads before a single byte of the file is read.
5. Reading all 9,000 bytes needs 3 more block reads (blocks 90, 91, 92), because 9,000 / 4,096 rounds up to 3.

Seven reads at 8 ms each on a hard disk would be 56 ms just to open a file. Real systems avoid this with caches. Linux keeps a **dentry cache** of recently resolved names and an **inode cache**, so a second open of the same path usually needs no disk reads at all. The cost of path lookup is proportional to the depth of the path, and the trade-off is memory spent on caches.

## Finding the data blocks

How does an inode point to its data? The classic ext2 and ext3 design uses 12 **direct** pointers, then one **single indirect** pointer to a block full of pointers, one **double indirect** and one **triple indirect**. With 4 KiB blocks and 4-byte pointers, each indirect block holds 1,024 pointers.

6. Direct: 12 x 4 KiB = 48 KiB. Small files need no extra reads.
7. Single indirect: 1,024 x 4 KiB = 4 MiB.
8. Double indirect: 1,024 x 1,024 x 4 KiB = 4 GiB.
9. Triple indirect: 1,024 x 1,024 x 1,024 x 4 KiB = 4 TiB.

The pointer scheme can therefore address a little over 4 TiB. This imbalanced tree suits the fact that most files are small while most bytes live in a few large files. The cost is that a large file needs extra reads of indirect blocks. ext4 instead uses **extents**: a single (start, length) entry can describe thousands of contiguous blocks, which shrinks the metadata for big files and encourages contiguous allocation.

The trade-off between pointers and extents shows up in fragmentation: a file whose blocks are scattered needs many extents, losing most of their advantage. File systems therefore try to allocate a file's blocks close together, for example by reserving space ahead of a growing file.

You can see inode numbers with \`ls -i\` and inode details with \`stat\`. In Python, \`os.stat(path).st_ino\` and \`st_nlink\` give the inode number and link count.
`,
          exercise: {
            type: "code",
            language: "python",
            title: "Resolve a path through directories",
            prompt: `Write \`resolve(path, dirs, root=2)\` that walks an absolute path and returns the **inode number** it names, or \`None\` if the path does not exist.

- \`dirs\` maps the inode number of each directory to a dict of \`{name: inode_number}\`. Any inode that is not a key of \`dirs\` is a regular file.
- Split the path on \`"/"\` and ignore empty parts, so \`"/"\` resolves to the root and \`"//home/"\` behaves like \`"/home"\`.
- Looking up a name inside a regular file fails, so the result is \`None\`.

Then write \`max_file_bytes(direct, block_size, pointer_size)\` for an inode with \`direct\` direct pointers plus one single, one double and one triple indirect pointer.`,
            starter: `def resolve(path, dirs, root=2):
    return root

def max_file_bytes(direct, block_size, pointer_size):
    return direct * block_size
`,
            solution: `def resolve(path, dirs, root=2):
    inode = root
    for name in [part for part in path.split("/") if part]:
        if inode not in dirs or name not in dirs[inode]:
            return None
        inode = dirs[inode][name]
    return inode

def max_file_bytes(direct, block_size, pointer_size):
    per_block = block_size // pointer_size
    blocks = direct + per_block + per_block ** 2 + per_block ** 3
    return blocks * block_size
`,
            tests: [
              { name: "resolves a nested file", check: "resolve('/home/ana/notes.txt', {2: {'home': 12}, 12: {'ana': 31}, 31: {'notes.txt': 58}}) == 58" },
              { name: "root path is the root inode", check: "resolve('/', {2: {'home': 12}}) == 2" },
              { name: "missing name gives None", check: "resolve('/home/carl', {2: {'home': 12}, 12: {'ana': 31}}) is None" },
              { name: "cannot look inside a regular file", check: "resolve('/etc/hosts/x', {2: {'etc': 7}, 7: {'hosts': 21}}) is None" },
              { name: "extra slashes are ignored", check: "resolve('//home/', {2: {'home': 12}}) == 12" },
              { name: "ext2-style maximum size", check: "max_file_bytes(12, 4096, 4) == 4402345721856" },
              { name: "pointers per block depend on the block size", check: "max_file_bytes(10, 1024, 4) == 17247250432" },
            ],
            hints: [
              "Use [part for part in path.split('/') if part] to drop empty components.",
              "Before each lookup, check that the current inode is a directory (a key of dirs) and that it contains the name.",
              "Each indirect level multiplies the number of reachable blocks by block_size // pointer_size.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A file has two hard links, `a.txt` and `b.txt`. You run `rm a.txt`. What happens?",
              options: [
                "The data is erased and b.txt becomes a broken link",
                "a.txt's entry goes; link count drops to 1",
                "Both names are removed because they share one inode",
                "rm refuses because the file has another link",
              ],
              answer: 1,
              feedback: [
                "Hard links are equal names for the same inode; neither depends on the other. Broken links happen with symbolic links.",
                "Correct. The data stays reachable through b.txt and is freed only when the count reaches 0.",
                "rm removes only the directory entry you named.",
                "rm happily removes one name; the file lives on through the other.",
              ],
              explain: "Names are directory entries. Removing one decrements the inode's link count; the file disappears only when no names and no open descriptors remain.",
            },
            {
              type: "fill",
              prompt: "With an empty cache and one-block directories, opening /home/ana/notes.txt needs ____ disk reads before any file data is read.",
              accept: ["7", "seven"],
              explain: "Two reads (inode and data block) for each of /, home and ana is 6, plus one read of the file's own inode: 7.",
            },
          ],
          takeaways: [
            "Inodes hold metadata and block pointers; directories map names to inode numbers, so one file can have many names.",
            "Path lookup reads each directory along the path, which is why the kernel caches names and inodes.",
            "Direct and indirect pointers keep small files cheap and large files possible; ext4 uses extents instead.",
          ],
        },
        {
          id: "crash-consistency-journaling",
          title: "Crash consistency: fsck and journaling",
          objectives: [
            "Explain why appending to a file needs several block writes that a crash can separate",
            "Compare fsck-based recovery with journaling in speed and guarantees",
            "Order the writes of ordered (metadata) journaling and explain recovery",
          ],
          keyTerms: [
            { term: "Crash consistency", definition: "Keeping on-disk structures valid even if power fails between related writes." },
            { term: "fsck", definition: "A file system checker that scans all metadata after a crash and repairs inconsistencies." },
            { term: "Journal (write-ahead log)", definition: "A reserved area where updates are written and committed before being applied to their final locations." },
            { term: "Checkpoint", definition: "Writing journaled updates to their real locations once the transaction has committed." },
            { term: "Ordered mode", definition: "Metadata journaling in which data blocks are written to their final place before the metadata transaction commits." },
          ],
          body: `## One operation, several writes

Appending one 4 KiB block to a file seems like a single change, but three separate structures on disk must change:

1. the **data block** itself (the new bytes)
2. the file's **inode** (new size, new block pointer)
3. the **data bitmap** (that block is now in use)

The disk can only guarantee that individual sector writes complete. If the power fails, some of the three writes may have reached the disk and others not. The program below enumerates every combination and describes what the file system would look like after rebooting.

\`\`\`python
from itertools import product

def outcome(data, inode, bitmap):
    if inode and not data:
        problem = "inode points at garbage"
    elif inode and not bitmap:
        problem = "bitmap says block free: it may be given away twice"
    elif bitmap and not inode:
        problem = "space leak: block used but owned by no file"
    else:
        problem = "consistent"
    if inode and not data and not bitmap:
        problem += ", and bitmap disagrees"
    return problem

for data, inode, bitmap in product((False, True), repeat=3):
    written = [n for n, w in (("data", data), ("inode", inode), ("bitmap", bitmap)) if w]
    print(f"{' + '.join(written) or 'nothing':<22} -> {outcome(data, inode, bitmap)}")
\`\`\`

\`\`\`output
nothing                -> consistent
bitmap                 -> space leak: block used but owned by no file
inode                  -> inode points at garbage, and bitmap disagrees
inode + bitmap         -> inode points at garbage
data                   -> consistent
data + bitmap          -> space leak: block used but owned by no file
data + inode           -> bitmap says block free: it may be given away twice
data + inode + bitmap  -> consistent
\`\`\`

Two outcomes are harmless: nothing written, or everything written. If only the data reached disk, the append is lost but nothing is inconsistent. The rest break the file system's invariants: a block marked used that no file owns, a block owned by a file but marked free (so it could be handed to another file, mixing two users' data), or an inode pointing at whatever stale bytes happened to be in that block.

## Approach 1: fsck

Early Unix file systems let inconsistencies happen and repaired them at boot with **fsck**. It scans every inode, every directory and both bitmaps, rebuilds which blocks are really in use, fixes link counts and moves orphaned inodes into \`lost+found\`. It works, but its cost grows with the **size of the disk**, not the size of the damage. On a large disk that can mean a very long boot after a single crash. And fsck can only restore consistency; it cannot know whether the data in a block is the right data.

## Approach 2: journaling

**Journaling** (write-ahead logging, as databases do) describes the update in a log before making it.

\`\`\`text
 journal area                                  final locations
 +-----+--------+--------+-----+
 | TxB | inode' | bitmap'| TxE |   then ---->  inode table, bitmap
 +-----+--------+--------+-----+   (checkpoint)
   1. write the transaction begin, then the new metadata
   2. wait until it is on disk, then write TxE (commit)
   3. checkpoint: copy the metadata to its real place
   4. mark the transaction free in the journal
\`\`\`

The rule: a transaction counts only if its commit block, TxE, is on disk. After a crash, the recovery code reads the journal. Committed transactions are **replayed** (their blocks written to their final places again, which is harmless if already done); uncommitted ones are discarded. Recovery time depends on the size of the journal, not the disk.

Journaling everything, including file data, is called **data journaling**. It writes every data block twice, once to the journal and once to its home. Most systems journal only **metadata**. In **ordered mode**, the data block is written to its final location first, and only then is the metadata transaction committed. That ordering guarantees that a committed inode never points at garbage. ext4 uses ordered mode by default (\`data=ordered\`), and also supports \`data=journal\` (now deprecated, with removal planned for January 2028) and \`data=writeback\`, which drops the ordering guarantee for speed.

## Worked example

Count the block writes to append one 4 KiB block under each mode. Treat TxB and TxE as one block each.

1. **No journaling:** data + inode + bitmap = 3 writes. Fast, but every crash risks the outcomes above.
2. **Ordered metadata journaling:** data to its home (1), then TxB, inode, bitmap, TxE to the journal (4), then checkpoint inode and bitmap (2). Total 7 writes.
3. **Data journaling:** TxB, data, inode, bitmap, TxE (5), then checkpoint data, inode and bitmap (3). Total 8 writes, and the data is written twice.

So ordered mode writes each metadata block twice and adds two transaction blocks (2 metadata writes become 6), but it writes the data only once. Batching helps a lot: ext4 groups many updates into one transaction, so the TxB and TxE cost is shared by all of them, and repeated changes to the same bitmap block are checkpointed once.

Ordering is enforced with write barriers or cache-flush commands, because disks reorder writes internally for speed; without them, TxE could reach the platter before the blocks it commits.

A common misconception is that journaling means you never lose data. It means the file system's **structure** stays consistent. Data still sitting in memory when the power fails is lost, which is why programs that must be durable, like databases, call \`fsync\` to force their data to disk before reporting success. Another approach, **copy-on-write** file systems such as ZFS and Btrfs, never overwrites live blocks and switches to the new version with a single pointer update at the top of the tree.
`,
          exercise: {
            type: "order",
            title: "Ordered-mode journaling",
            prompt: "Put the steps for appending a block to a file under ordered (metadata) journaling in the correct order.",
            items: [
              "Write the new data block to its final location and, at the same time, the transaction-begin block, new inode and bitmap to the journal",
              "Wait until the data block and those journal writes are on disk",
              "Write the transaction-end (commit) block to the journal",
              "Checkpoint: write the inode and bitmap to their final locations",
              "Mark the transaction as free space in the journal",
            ],
            explain: "The data block and the journal entries may be written concurrently, but both must be durable before the commit, so committed metadata never points at garbage. The commit block is written only after the rest of the transaction is durable. Checkpointing then applies the changes, and the journal space is reclaimed.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A server with a very large disk, using a file system without a journal, loses power once. On reboot, it spends a long time checking the disk before it becomes available.",
              prompt: "Why does recovery take so long?",
              options: [
                "fsck must scan all metadata on the disk",
                "The disk must first rewrite the data that was in its cache",
                "The journal is replayed from the beginning of time",
                "The kernel compares every file with a backup copy",
              ],
              answer: 0,
              feedback: [
                "Correct. fsck cannot know where the damage is, so it checks everything.",
                "A volatile cache is lost with the power, so there is nothing left in it to rewrite.",
                "This file system has no journal; journal replay is proportional to the journal, not to history.",
                "The kernel keeps no backup copy to compare with; fsck scans metadata, not file contents.",
              ],
              explain: "Without a journal, the only way to restore consistency is a full scan, so recovery time grows with disk size.",
            },
            {
              type: "single",
              prompt: "After a crash, the journal contains a transaction with TxB, the new inode and the new bitmap, but no TxE. What does recovery do?",
              options: [
                "Replay it, because most of it reached the disk",
                "Discard it, because it never committed",
                "Run fsck on the whole disk",
                "Copy only the inode, which is safe on its own",
              ],
              answer: 1,
              feedback: [
                "Without the commit block, recovery cannot trust that the transaction is complete.",
                "Correct. Only committed transactions are replayed. The file system stays in its old, consistent state.",
                "Journaling exists precisely to avoid a full fsck.",
                "Applying part of a transaction could recreate the inconsistencies journaling prevents.",
              ],
              explain: "The commit block is the point of no return. Before it, the update is discarded; after it, the update is replayed.",
            },
          ],
          takeaways: [
            "An append changes data, inode and bitmap; a crash between those writes can leave the file system inconsistent.",
            "fsck repairs by scanning everything, so it is slow on big disks; a journal makes recovery proportional to the log.",
            "Ordered mode writes data first, then commits metadata, so committed inodes never point at garbage.",
          ],
        },
        {
          id: "protection-and-isolation",
          title: "Protection and isolation: permissions, VMs and containers",
          objectives: [
            "Decide whether a Unix permission check allows an access",
            "Explain privilege separation and the principle of least privilege",
            "Compare virtual machines and containers, including the roles of namespaces and cgroups",
          ],
          keyTerms: [
            { term: "Permission bits", definition: "Read, write and execute flags for a file's owner, its group and everyone else, often written in octal such as 754." },
            { term: "Principle of least privilege", definition: "Give each program only the access it needs for its job, nothing more." },
            { term: "Hypervisor", definition: "Software that runs virtual machines, each with its own guest kernel, on shared hardware." },
            { term: "Namespace", definition: "A Linux feature that gives a group of processes its own view of a resource, such as process IDs, mounts or network interfaces." },
            { term: "cgroup", definition: "Control group: a Linux feature that limits and accounts for the CPU, memory and other resources a group of processes uses." },
          ],
          body: `## The kernel as referee

Everything in this course rests on one idea: user programs cannot touch hardware or each other's memory directly, so the kernel can check every request. **Protection** is the set of rules the kernel enforces at those checkpoints. **Isolation** is the result: one program cannot see or disturb another unless the rules allow it.

## Unix permissions

Every file's inode records an owner, a group and nine permission bits: read, write and execute for the **owner**, the **group** and **others**. They are often written in octal, one digit per class, where read = 4, write = 2 and execute = 1. So 754 means owner rwx (7), group r-x (5), others r-- (4).

\`\`\`text
 mode 0754:     owner   group   other
                r w x   r - x   r - -
                4+2+1   4+0+1   4+0+0  =  7 5 4

 check for user U, file F:
   U is root?            -> allowed (with few exceptions)
   U owns F?             -> use the OWNER bits only
   U in F's group?       -> use the GROUP bits only
   otherwise             -> use the OTHER bits
\`\`\`

The main exception for root is running a file: at least one of the three execute bits must be set.

On a directory, r lets you list names, w (together with x) lets you add and remove entries, and x lets you pass through it. Opening \`/home/ana/notes.txt\` for reading needs x on \`/\`, \`/home\` and \`/home/ana\` as well as r on the file. So a 0644 file inside someone else's 0700 directory is out of your reach.

The kernel checks these permissions when a file is **opened**, then records the access mode in the open file descriptor. Later reads and writes check only the descriptor. That is cheap, and it is why a program can open a privileged file and then drop its privileges while keeping the descriptor.

\`\`\`python
import stat

def allowed(mode, owner, group, user, user_groups, want):
    bits = {"r": 4, "w": 2, "x": 1}[want]
    if user == "root":
        return want != "x" or bool(mode & 0o111)
    if user == owner:
        shift = 6
    elif group in user_groups:
        shift = 3
    else:
        shift = 0
    return bool((mode >> shift) & bits)

mode = 0o640
print(stat.filemode(stat.S_IFREG | mode))
for user, groups, want in (("alice", ["alice"], "w"), ("bob", ["staff"], "r"),
                           ("bob", ["staff"], "w"), ("carol", ["carol"], "r")):
    print(user, want, allowed(mode, "alice", "staff", user, groups, want))
print("owner with mode 077 reads own file:", allowed(0o077, "alice", "staff", "alice", ["staff"], "r"))
\`\`\`

\`\`\`output
-rw-r-----
alice w True
bob r True
bob w False
carol r False
owner with mode 077 reads own file: False
\`\`\`

## Worked example

The file \`report.txt\` has mode 0640, owner alice, group staff.

1. 0640 in binary per class: owner 6 = rw-, group 4 = r--, others 0 = ---. That is \`-rw-r-----\`.
2. alice writes: she is the owner, so the owner bits apply. Write (2) is in 6. Allowed.
3. bob, in group staff, reads: not the owner, but in the group, so the group bits apply. Read (4) is in 4. Allowed.
4. bob writes: group bits are 4, which has no write. Denied.
5. carol, in neither: the others bits are 0. Denied.
6. Now a file with mode 077, owned by alice. The group and others may do anything, but alice is the owner, so only the owner bits (0) count. She is denied, even though everyone else is allowed. A common misconception is that the kernel takes the most generous matching class; it takes the **first** one that matches.

## Privilege separation

The principle of **least privilege** says each component should have only the rights it needs. **Privilege separation** applies it by splitting a program into a small privileged part and a larger unprivileged part. OpenSSH's server is a well-known example: the code that parses data from the network runs in an unprivileged process, and only a small monitor process keeps the rights needed to authenticate users. A bug in the parser then gives an attacker far less. The cost is complexity: the parts must communicate, and the interface between them must itself be checked carefully. Browsers apply the same idea with sandboxed renderer processes.

## Virtual machines and containers

Sometimes you want stronger separation: whole environments with their own software, users and resource limits.

- A **virtual machine (VM)** runs a full guest operating system with its own kernel on virtual hardware provided by a **hypervisor** (for example KVM on Linux, or Xen). Modern CPUs have hardware support, such as Intel VT-x and AMD-V, so guest code runs directly on the CPU. Isolation is strong because guests share only the hypervisor. The cost is a whole kernel and its memory per VM, and boot times measured in seconds.
- A **container** is a group of ordinary processes on the **host kernel**, made to look like a separate system. Linux builds containers from two kernel features. **Namespaces** change what the processes can **see**: a PID namespace gives them their own process numbering (the first process inside sees itself as PID 1), and mount, network, UTS (hostname), IPC and user namespaces do the same for file systems, network interfaces, the hostname, IPC objects and user IDs. **cgroups** limit what the processes can **use**: CPU time, memory, I/O bandwidth and the number of processes.

Containers start in milliseconds and share one kernel, so they are cheap. The trade-off is that a kernel bug reachable from inside a container can compromise the host and every other container, while a VM adds the hypervisor as a further barrier. A common misconception is that containers are lightweight VMs. They are isolated processes; there is only one kernel. Cloud providers often run containers inside VMs to get both density and a stronger boundary between customers.
`,
          exercise: {
            type: "classify",
            title: "Namespaces or cgroups?",
            prompt: "A container is built from Linux namespaces (what processes can see) and cgroups (how much they can use). Sort each container feature.",
            categories: ["Namespaces", "cgroups"],
            items: [
              { text: "The first process in the container sees itself as PID 1", category: "Namespaces" },
              { text: "The container has its own network interfaces and IP address", category: "Namespaces" },
              { text: "The container has its own hostname", category: "Namespaces" },
              { text: "The container sees its own root file system and mounts", category: "Namespaces" },
              { text: "The container is killed or throttled if it uses more than 512 MiB of memory", category: "cgroups" },
              { text: "The container may use at most half of one CPU", category: "cgroups" },
              { text: "The container can create at most 100 processes", category: "cgroups" },
            ],
            explain: "Namespaces give a private view of IDs, mounts, network and hostname. cgroups account for and limit resources such as memory, CPU and the number of processes.",
          },
          check: [
            {
              type: "single",
              prompt: "A file has mode 0640, owner alice and group staff. bob is a member of staff. What may bob do?",
              options: ["Read and write", "Read only", "Nothing", "Execute only"],
              answer: 1,
              feedback: [
                "Write is in the owner's digit (6), not the group's (4).",
                "Correct. bob is not the owner but is in the group, so the group digit 4 (read) applies.",
                "That would apply to users in neither the owner nor the group class.",
                "No class has execute permission in 0640.",
              ],
              explain: "The kernel uses the first matching class. bob matches the group class, whose digit is 4: read only.",
            },
            {
              type: "scenario",
              scenario: "A company wants to run code uploaded by untrusted customers on shared servers. A kernel vulnerability that lets code escape its sandbox is their biggest worry.",
              prompt: "Which isolation choice best addresses that worry?",
              options: [
                "Run each customer's code as a normal user on the host",
                "Use containers only, because they start fastest",
                "Run each customer's containers inside a separate VM",
                "Use cgroups to cap each customer's memory",
              ],
              answer: 2,
              feedback: [
                "A shared kernel and a plain user account give the weakest separation here.",
                "Containers share the host kernel, so a kernel exploit can reach other customers.",
                "Correct. Each customer then has a separate guest kernel, and an escape must also defeat the hypervisor.",
                "cgroups limit resource use; they do nothing against a kernel exploit.",
              ],
              explain: "Containers share one kernel. Putting each tenant in its own VM adds a hardware-assisted boundary, at some cost in memory and start-up time.",
            },
          ],
          takeaways: [
            "Unix checks the first matching class (owner, group, others) at open time, and root bypasses most checks.",
            "Privilege separation and least privilege limit the damage a bug in one component can do.",
            "VMs isolate with separate kernels; containers are host processes isolated by namespaces and limited by cgroups.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "fill",
            prompt: "Head at cylinder 60, requests 95, 20, 72, 150, 50, 110. Under SSTF the head moves a total of ____ cylinders.",
            accept: ["240", "240 cylinders"],
            explain: "SSTF serves 50, 72, 95, 110, 150, 20: 10 + 22 + 23 + 15 + 40 + 130 = 240.",
          },
          {
            type: "single",
            prompt: "What does a directory entry in a Unix file system contain?",
            options: [
              "The file's data blocks",
              "A name and an inode number",
              "The file's size and permissions",
              "A copy of the file's inode",
            ],
            answer: 1,
            feedback: [
              "Data block pointers live in the inode, not in the directory.",
              "Correct. A directory maps names to inode numbers, and the inode holds everything else.",
              "Size and permissions are inode metadata.",
              "Several names can share one inode, so directories store only its number.",
            ],
            explain: "Separating names (in directories) from metadata (in inodes) is what makes hard links possible.",
          },
          {
            type: "scenario",
            scenario: "An ext4 file system in its default ordered mode loses power just after a program appended data. The metadata transaction committed, but the program never called fsync and the latest writes were still in the page cache.",
            prompt: "What state is the file most likely in after recovery?",
            options: [
              "Corrupted: the inode points at random blocks",
              "Consistent, possibly missing the writes still in memory",
              "Unreadable until fsck rebuilds the inode table",
              "Exactly as the program last wrote it, guaranteed",
            ],
            answer: 1,
            feedback: [
              "Ordered mode writes data before committing metadata, so committed inodes never point at garbage.",
              "Correct. Journaling keeps the structure consistent, but data never written to disk is lost.",
              "Journal replay restores consistency without a full fsck.",
              "Without fsync, nothing guarantees the most recent writes reached the disk.",
            ],
            explain: "Journaling protects structure, not unflushed data. Applications that need durability call fsync.",
          },
          {
            type: "code",
            prompt: "Complete the octal mode that gives the owner read and write, the group read, and others nothing.",
            language: "python",
            code: "os.chmod('report.txt', 0o____)",
            accept: ["640", "0640"],
            explain: "Owner rw- = 4 + 2 = 6, group r-- = 4, others --- = 0: 640.",
          },
          {
            type: "debug",
            prompt: "This permission check should use only the owner bits when the user owns the file. Click the buggy line.",
            language: "python",
            code: `def can_read(mode, owner, group, user, user_groups):
    if user == owner:
        return bool(mode & 0o004)
    if group in user_groups:
        return bool(mode & 0o040)
    return bool(mode & 0o004)`,
            answerLine: 3,
            fix: "        return bool(mode & 0o400)",
            explain: "The owner's read bit is 0o400. The buggy line tests the others' read bit (0o004), so owners get the permissions of strangers.",
          },
          {
            type: "multi",
            prompt: "Which statements about containers on Linux are true? Select all that apply.",
            options: [
              "All containers on a host share the host's kernel",
              "PID namespaces give a container its own process numbering",
              "Each container boots its own guest kernel",
              "Namespaces limit how much memory a container may use",
              "Containers need hardware virtualisation support such as VT-x",
            ],
            answers: [0, 1],
            feedback: [
              "Correct. Containers are host processes, so there is one kernel.",
              "Correct. The first process inside a new PID namespace sees itself as PID 1.",
              "Booting a guest kernel is what a virtual machine does, not a container.",
              "Namespaces control what a container sees. Limits on memory and CPU come from cgroups.",
              "Containers use ordinary kernel features; hardware virtualisation is for VMs.",
            ],
            explain: "Containers combine namespaces (what processes see) and cgroups (what they may use) on a single shared kernel.",
          },
        ],
      },
    },
  ],
  project: {
    title: "OS simulator lab: schedulers and page replacement",
    brief: `You will build a small operating-system simulator lab in Python and use it to answer a practical question: **which policies would you choose for a given workload, and what do they cost?**

The lab has two parts.

1. **A CPU scheduling simulator** with a pluggable policy. Each policy takes the same workload, a list of \`(name, arrival, burst)\` jobs with whole-number times, and produces a Gantt chart of \`(name, start, end)\` segments plus per-job and average turnaround, waiting and response times. Implement FCFS, non-preemptive SJF, SRTF, round robin and a three-level MLFQ.
2. **A paging simulator** that counts page faults for FIFO, LRU and OPT on a reference string and a number of frames.

You may reuse and adapt code from the lessons. The new work is MLFQ, one interface for all five policies, the Gantt printout, the automated checks and the analysis.

Your simulator must follow these rules exactly, so that your numbers can be checked against the test cases.

- **Ties** (FCFS, SJF, SRTF): break by earlier arrival, then by position in the input list. SJF is non-preemptive; SRTF re-decides every time unit.
- **Round robin:** jobs arriving at or before the moment a slice ends join the ready queue **before** the job that was just preempted. Jobs that arrive at the same time join in input-list order. If the queue is empty, the CPU idles until the next arrival.
- **Context-switch cost (round robin only):** when a cost c is given, add c time units each time the dispatched job differs from the job that ran last. The very first dispatch is free, and a switch after an idle gap is charged if the new job differs from the last one that ran. Response time is measured to when the job actually starts executing, after any switch cost.
- **MLFQ:** three levels with quanta 2, 4 and 8. Simulate one time unit at a time. At the start of each unit: (a) if a boost period S is set and t is a positive multiple of S, move every unfinished job to level 0 with its allotment reset, keeping queue order (level 0 first, then 1, then 2); (b) add jobs arriving at t to the tail of level 0, in input-list order; (c) run the job at the head of the highest non-empty level for one unit. Afterwards: if the job finished, record it; if it has used its level's whole quantum, move it to the tail of the next level down (level 2 stays at level 2) with its allotment reset; otherwise put it back at the **head** of its level so it keeps the CPU unless a higher level has work.
- **OPT:** evict the resident page whose next use is furthest away; a page never used again counts as furthest.

Finally, write a short analysis (about 500 words) comparing the policies on at least two workloads: which metric each policy favours, the effect of the round-robin quantum when switches have a cost, and why FIFO shows Belady's anomaly while LRU and OPT do not.`,
    requirements: [
      "A Job representation with name, arrival and burst, and a scheduler interface so a new policy can be added without changing the simulator loop",
      "FCFS, non-preemptive SJF, SRTF, round robin (with quantum and optional switch cost) and MLFQ (quanta 2, 4, 8, optional boost period) following the rules in the brief",
      "A metrics function that reports per-job finish, turnaround, waiting and response times, their averages and the makespan",
      "A text Gantt chart printout for any schedule, including idle and context-switch segments",
      "FIFO, LRU and OPT page-replacement functions that return the number of page faults for a reference string and frame count",
      "Automated checks (assert statements or unittest) reproducing every test case below",
      "A written analysis of about 500 words that uses numbers produced by your simulator to justify a policy choice",
    ],
    milestones: [
      {
        id: "workloads-and-metrics",
        title: "Workloads, Gantt charts and metrics",
        description: "Represent jobs and schedules, and compute metrics from any Gantt chart, including ones with idle gaps and split segments.",
        checks: [
          "Metrics for the FCFS schedule of the module workload give average turnaround 15.25 and average waiting 8.75",
          "Idle segments are printed in the Gantt chart and ignored by the metrics, as in the idle-gap test case",
        ],
      },
      {
        id: "classic-schedulers",
        title: "FCFS, SJF, SRTF and round robin",
        description: "Implement the four classic policies behind one interface, following the tie-break and queue-order rules.",
        checks: [
          "SJF, SRTF and round robin with quanta 2 and 4 reproduce the finish times in the test cases",
          "Round robin with quantum 1 and switch cost 1 reports 23 switches and a makespan of 49 on the module workload",
        ],
      },
      {
        id: "mlfq",
        title: "Multi-level feedback queue",
        description: "Implement MLFQ with quanta 2, 4 and 8, preemption by higher levels and an optional priority boost.",
        checks: [
          "Without a boost, the short jobs in the mixed workload finish at 6 and 13 while the long job finishes at 25",
          "With a boost period of 10, the module workload's finish times change exactly as in the test case",
        ],
      },
      {
        id: "paging",
        title: "Page-replacement simulator",
        description: "Count page faults for FIFO, LRU and OPT and demonstrate Belady's anomaly.",
        checks: [
          "The textbook reference string gives 15, 12 and 9 faults with 3 frames",
          "FIFO on the Belady string gives more faults with 4 frames than with 3",
        ],
      },
      {
        id: "analysis",
        title: "Experiments and written analysis",
        description: "Run every policy on at least two workloads, tabulate the results and explain the trade-offs.",
        checks: [
          "A table compares average turnaround, waiting and response time for all five schedulers on each workload",
          "The analysis explains, with numbers, how the round-robin quantum trades response time against switching overhead",
        ],
      },
    ],
    testCases: [
      {
        name: "Classic policies on the module workload",
        steps: "Workload W = [(A, 0, 8), (B, 1, 4), (C, 2, 9), (D, 3, 5)]. Run FCFS, SJF and SRTF with free context switches.",
        expected: "FCFS finishes A 8, B 12, C 21, D 26 (avg turnaround 15.25, avg waiting 8.75). SJF finishes A 8, B 12, D 17, C 26 (avg turnaround 14.25, avg waiting 7.75). SRTF finishes B 5, D 10, A 17, C 26 (avg turnaround 13.0, avg waiting 6.5, avg response 4.25).",
      },
      {
        name: "Round robin quanta on the module workload",
        steps: "Run round robin on W with quantum 2 and then quantum 4, switches free.",
        expected: "q = 2: finish A 22, B 12, C 26, D 23; avg turnaround 19.25, avg waiting 12.75, avg response 2.0. q = 4: finish A 20, B 8, C 26, D 25; avg turnaround 18.25, avg waiting 11.75, avg response 4.5.",
      },
      {
        name: "Round robin with switching overhead",
        steps: "Run round robin on W with quantum 1 and a context-switch cost of 1.",
        expected: "23 charged switches, makespan 49, avg turnaround 38.5, avg waiting 32.0, avg response 2.5.",
      },
      {
        name: "MLFQ finds the short jobs",
        steps: "Mixed workload X = [(A, 0, 20), (B, 4, 2), (C, 10, 3)]. Run MLFQ with quanta 2, 4, 8 and no boost, then FCFS for comparison.",
        expected: "MLFQ: Gantt A 0-4, B 4-6, A 6-10, C 10-13, A 13-25; finish A 25, B 6, C 13; avg turnaround 10.0, avg response 0.0. FCFS: finish A 20, B 22, C 25; avg turnaround 17.67.",
      },
      {
        name: "MLFQ with and without a boost",
        steps: "Run MLFQ on W with no boost, then with boost period 10.",
        expected: "No boost: finish A 23, B 14, C 26, D 21; avg turnaround 19.5, avg response 1.5. Boost every 10: finish A 20, B 14, C 26, D 23; avg turnaround 19.25, avg response 1.5.",
      },
      {
        name: "Idle gaps, ties and a list out of arrival order",
        steps: "Workload Y = [(T, 4, 3), (Q, 2, 3), (P, 2, 3), (R, 20, 2)], in that list order. Run FCFS, SJF and SRTF, then round robin with quantum 2 and a context-switch cost of 1, then MLFQ with no boost.",
        expected: "FCFS, SJF and SRTF all give idle 0-2, Q 2-5, P 5-8, T 8-11, idle 11-20, R 20-22; avg turnaround 4.5, avg waiting 1.75. Round robin: finish Q 12, P 14, T 16, R 23; 6 charged switches, one of them after the idle gap 16-20; avg turnaround 9.25, avg response 2.0. MLFQ: finish Q 9, P 10, T 11, R 22; avg turnaround 6.0, avg response 1.0.",
      },
      {
        name: "Page replacement on the textbook string",
        steps: "Reference string 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1. Count faults for FIFO, LRU and OPT with 3 and with 4 frames.",
        expected: "3 frames: FIFO 15, LRU 12, OPT 9. 4 frames: FIFO 10, LRU 8, OPT 8.",
      },
      {
        name: "Belady's anomaly",
        steps: "Reference string 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5. Count faults for each policy with 3 and with 4 frames.",
        expected: "FIFO 9 then 10 (more frames, more faults). LRU 10 then 8. OPT 7 then 6.",
      },
    ],
    rubric: [
      {
        criterion: "Correctness of the schedulers",
        levels: {
          excellent: "All five policies reproduce every scheduling test case exactly, including idle gaps, tie-breaks, switch costs and MLFQ boosts.",
          proficient: "FCFS, SJF, SRTF and round robin match the test cases; MLFQ is close but differs in an edge case such as the boost.",
          developing: "Some policies produce plausible schedules but several finish times or averages differ from the test cases.",
        },
      },
      {
        criterion: "Correctness of the paging simulator",
        levels: {
          excellent: "FIFO, LRU and OPT match all fault counts, and the code demonstrates Belady's anomaly automatically.",
          proficient: "Two of the three policies match all test cases; the third has a minor error.",
          developing: "Fault counts are wrong for at least two policies or the anomaly is not shown.",
        },
      },
      {
        criterion: "Design and testing",
        levels: {
          excellent: "Policies plug into one interface, shared code is not duplicated, and automated checks cover every test case plus extra edge cases.",
          proficient: "Policies are separate functions with a common output format, and the given test cases are automated.",
          developing: "Code is duplicated across policies and results are checked by eye.",
        },
      },
      {
        criterion: "Analysis and trade-offs",
        levels: {
          excellent: "Uses measured numbers from at least two workloads to explain which metric each policy favours, the quantum trade-off and Belady's anomaly, and makes a justified recommendation.",
          proficient: "Explains the main trade-offs with some numbers but the recommendation is only partly justified.",
          developing: "Describes the policies in general terms without using the simulator's results.",
        },
      },
    ],
    estimatedMinutes: 480,
    stretch: [
      "Add I/O to the scheduler: give jobs alternating CPU and I/O bursts, let blocked jobs give up the CPU, and show how MLFQ keeps I/O-bound jobs at high priority",
      "Simulate two CPUs with per-core run queues and a simple load balancer, and measure how many migrations it performs",
      "Add the clock (second-chance) algorithm to the paging simulator and compare its fault counts with LRU",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "single",
        prompt: "Which event lets the kernel regain the CPU from a program stuck in an infinite loop that makes no system calls?",
        options: ["A page fault", "A timer interrupt", "A system call", "A context switch"],
        answer: 1,
        feedback: [
          "A loop that touches no new memory may never fault.",
          "Correct. The kernel programs the timer before running the process, so it always comes back.",
          "The program makes none, by assumption.",
          "A context switch is what the kernel does after it regains control, not how it regains it.",
        ],
        explain: "The timer interrupt is the foundation of preemptive scheduling: limited direct execution depends on it.",
      },
      {
        type: "scenario",
        scenario: "A parent process forks three children and never calls wait. All three children have exited, and the parent is still running.",
        prompt: "What does `ps` show for the children?",
        options: [
          "Nothing; exited processes disappear at once",
          "Three zombie entries marked defunct",
          "Three orphans adopted by PID 1",
          "Three processes still using their memory",
        ],
        answer: 1,
        feedback: [
          "The kernel keeps each exit status until the parent collects it.",
          "Correct. Each child stays a zombie, holding a PID, until its parent waits for it.",
          "Children become orphans only when the parent exits, and the parent is still running.",
          "Zombies have released their memory; only the process-table entry remains.",
        ],
        explain: "Exited children whose parent has not called wait are zombies. They are cleaned up when the parent waits or exits.",
      },
      {
        type: "fill",
        prompt: "Jobs are given as (arrival, burst): A (0, 7), B (2, 4), C (4, 1), D (5, 4). Round robin runs with quantum 2 and free switches, and new arrivals join the queue before the job preempted at the same moment. Job B finishes at time ____.",
        accept: ["9"],
        explain: "The slices are A 0-2, B 2-4, A 4-6, C 6-7, B 7-9. B arrives at 2 and joins before A; C arrives at 4 and joins before B, so B's last slice runs from 7 to 9.",
      },
      {
        type: "single",
        prompt: "Which scheduling policy minimises average waiting time when every job's burst length is known in advance?",
        options: ["Round robin with a small quantum", "First-come, first-served", "Shortest remaining time first", "Priority by arrival time"],
        answer: 2,
        feedback: [
          "Round robin favours response time and worsens average waiting time.",
          "FCFS suffers the convoy effect when long jobs come first.",
          "Correct. Always running the job with the least remaining work minimises average waiting time.",
          "Ordering by arrival is just FCFS under another name.",
        ],
        explain: "SRTF is optimal for average waiting time with known bursts, which is exactly what real systems lack.",
      },
      {
        type: "multi",
        prompt: "Which of these can prevent or fix a race condition on a shared counter? Select all that apply.",
        options: [
          "Protecting the increment with a lock",
          "Splitting the increment into separate load, add and store lines",
          "Adding a sleep before the increment",
          "Giving each thread its own counter and summing at the end",
          "Running the program on a faster CPU",
        ],
        answers: [0, 3],
        feedback: [
          "Correct. Mutual exclusion makes the read-modify-write indivisible.",
          "The increment already happens in those three steps. Writing them out leaves the same gaps for another thread.",
          "A sleep only changes how likely the bad interleaving is.",
          "Correct. Without sharing there is nothing to race on; combining at the end is safe after join.",
          "Speed changes timing, not correctness.",
        ],
        explain: "Races are fixed by mutual exclusion, atomic operations or removing the sharing, never by changing timing.",
      },
      {
        type: "scenario",
        scenario: "Two resource types, three processes. Available is (2, 1). Allocations are P0 (1, 1), P1 (1, 1), P2 (1, 0). Remaining needs are P0 (2, 2), P1 (1, 1), P2 (3, 1). P0 now requests (1, 1).",
        prompt: "What does the banker's algorithm do?",
        options: [
          "Grants it, since the resources are free",
          "Refuses for now: the state is unsafe",
          "Grants it and runs deadlock detection",
          "Aborts P0 to free its resources",
        ],
        answer: 1,
        feedback: [
          "Free resources are not enough; the result must still be safe.",
          "Correct. Granting it leaves (1, 0) available, and no process's remaining need fits, so P0 waits.",
          "That describes detection and recovery, not avoidance.",
          "Avoidance delays requests; it does not abort processes.",
        ],
        explain: "The banker pretends to grant the request. Available becomes (1, 0) and the needs become P0 (1, 1), P1 (1, 1) and P2 (3, 1). None fits, so no safe sequence exists and the request must wait.",
      },
      {
        type: "debug",
        prompt: "This bounded-buffer producer uses semaphores `empty`, `full` and `mutex`. Click the line that makes the producer deadlock.",
        language: "python",
        code: `def produce(item):
    empty.wait()
    mutex.wait()
    buffer.append(item)
    mutex.wait()
    full.signal()`,
        answerLine: 5,
        fix: "    mutex.signal()",
        explain: "After the append the producer must release the mutex. Waiting on it again blocks the producer on a semaphore it already holds, so neither it nor any consumer can ever enter the critical section.",
      },
      {
        type: "fill",
        prompt: "With 4 KiB pages, a virtual address of 0x5A7C has a page offset of 0x____.",
        accept: ["A7C", "a7c", "0xA7C", "0xa7c"],
        explain: "4 KiB pages use the low 12 bits (three hex digits) as the offset: 0xA7C. The page number is 0x5.",
      },
      {
        type: "single",
        prompt: "TLB lookup 5 ns, memory access 80 ns, three-level page table, hit rate 95%. What is the effective access time, charging the TLB lookup on every access?",
        options: ["89 ns", "97 ns", "93 ns", "325 ns"],
        answer: 1,
        feedback: [
          "That is the result for a one-level page table; three levels make each miss cost more.",
          "Correct. 0.95 x 85 + 0.05 x 325 = 80.75 + 16.25 = 97 ns.",
          "That leaves out the access to the data itself after the page walk on a miss.",
          "That is the cost of a single miss, not the average.",
        ],
        explain: "Hit time is 5 + 80 = 85 ns; miss time is 5 + 3 x 80 + 80 = 325 ns. Weighted by 95% and 5%, the average is 97 ns.",
      },
      {
        type: "code",
        prompt: "Complete the LRU update: on a hit, the page must become the most recently used.",
        language: "python",
        code: `if page in memory:
    memory.remove(page)
    ____`,
        accept: ["memory.append(page)"],
        explain: "The list keeps the least recently used page at the front, so a hit moves the page to the back.",
      },
      {
        type: "order",
        prompt: "Put the steps of opening /home/ana/notes.txt with an empty cache in order.",
        items: [
          "Read the root directory's inode and data block",
          "Find the entry for home and read that directory",
          "Find the entry for ana and read that directory",
          "Find the entry for notes.txt and read its inode",
          "Check the file's permission bits and create the file descriptor",
        ],
        explain: "Path lookup walks one component at a time from the root, checking search (execute) permission on each directory as it goes, then checks the requested access on the final inode before returning a descriptor.",
      },
      {
        type: "scenario",
        scenario: "After a crash, an ext4 journal holds one transaction with TxB, an inode and a bitmap block, followed by its TxE commit block, and a second transaction with TxB and an inode but no TxE.",
        prompt: "What does recovery do?",
        options: [
          "Replays both transactions",
          "Discards both and runs fsck",
          "Replays the first, discards the second",
          "Replays the second, then discards the first",
        ],
        answer: 2,
        feedback: [
          "The second transaction never committed, so replaying it could apply a partial update.",
          "Journaling exists to avoid a full fsck, and the first transaction is safe to replay.",
          "Correct. Only committed transactions, those with TxE on disk, are replayed.",
          "The commit block decides; the first has one and the second does not.",
        ],
        explain: "The TxE commit block marks a transaction as complete. Committed ones are replayed; uncommitted ones are discarded.",
      },
      {
        type: "single",
        prompt: "What do Linux namespaces provide to a container?",
        options: [
          "A separate kernel for each container",
          "Limits on memory and CPU usage",
          "A private view of IDs and network",
          "Hardware-assisted memory encryption",
        ],
        answer: 2,
        feedback: [
          "Containers share the host kernel; a separate kernel means a VM.",
          "Resource limits come from cgroups, not namespaces.",
          "Correct. Namespaces control what the processes can see, such as PIDs, mounts and network interfaces.",
          "Namespaces are a visibility mechanism, not an encryption feature.",
        ],
        explain: "Namespaces isolate what a container sees; cgroups limit what it can use; both run on one shared kernel.",
      },
      {
        type: "short",
        prompt: "A web service runs many short requests and a few long reports on one server. Recommend a CPU scheduling approach and explain the trade-off you are accepting.",
        modelAnswer: "Use a preemptive policy that favours short work without knowing job lengths, such as MLFQ or a fair scheduler like Linux's CFS/EEVDF, possibly with a lower priority (higher nice value) for the report jobs. Short requests then get fast response because they finish within their first slices, while long reports sink to lower priority and use the remaining CPU. The trade-off is that the reports' turnaround grows, and more preemption means more context-switch overhead; a periodic boost or aging is needed so reports are not starved.",
        keyPoints: [
          "Chooses a preemptive policy that favours short jobs without needing their lengths (MLFQ or a fair scheduler)",
          "Explains that short requests get good response time while long jobs get lower priority",
          "Names a cost: longer turnaround for long jobs and/or context-switch overhead",
          "Mentions starvation prevention such as a priority boost or aging",
        ],
      },
    ],
  },
};
