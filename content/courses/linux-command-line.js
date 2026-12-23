export default {
  id: "linux-command-line",
  version: 1,
  status: "published",
  title: "Linux and Command-Line Engineering",
  subtitle: "Work confidently and safely in the shell, then automate it",
  summary: "Learn to navigate a Unix-like system, process text with pipelines, manage permissions and processes, write robust shell scripts, and troubleshoot environments, services and networks from the command line.",
  description: `Almost every DevOps task ends up in a terminal: reading a log on a server, fixing a permission error in a container, writing the script a CI pipeline runs, or finding out why a port is already in use. This course builds the command-line foundation the rest of the DevOps track relies on.

You start with what a shell actually is and how the filesystem is laid out, then learn to move, copy and delete files without accidents. Module 2 turns text streams into answers with redirection, pipes, \`grep\`, \`sed\`, \`awk\`, \`find\` and \`xargs\`. Module 3 covers users, permissions, processes, signals and exit codes, the ideas behind most "permission denied" and "it hangs" problems. Module 4 teaches shell scripting for automation: quoting, conditionals, loops, functions, argument parsing and strict mode, with its real caveats. Module 5 covers environment variables and \`PATH\`, reproducible development environments, secrets hygiene, package managers, services and logs, and a systematic troubleshooting method for networked applications.

Every lesson includes a **Try it** demonstration. Demonstrations that create or change files use a throwaway directory created with \`mktemp -d\`; the others only read information or manage processes they start. Every example is written for bash, so macOS learners, whose default shell is zsh, type \`bash\` first. Examples were run in bash on macOS (BSD tools); where GNU/Linux tools behave differently, the lesson says so. The capstone is a tested, documented command-line toolkit you can put in your portfolio.

Version control is not covered here; it has its own course, [Git and GitHub](#/course/git-and-github).`,
  school: "cs",
  track: "DevOps",
  level: "beginner",
  audience: "New developers, students and career changers who want to use the Linux command line confidently and automate everyday engineering tasks with shell scripts.",
  updated: "2026-12",
  tags: [
    "linux",
    "command line",
    "bash",
    "shell scripting",
    "terminal",
    "permissions",
    "processes",
    "pipelines",
    "grep",
    "awk",
    "environment variables",
    "troubleshooting",
    "devops",
  ],
  skills: [
    "Navigate and manage files on Unix-like systems safely",
    "Build text-processing pipelines with grep, sed, awk, sort and find",
    "Diagnose and fix permission, ownership and process problems",
    "Write robust, idempotent bash scripts with argument parsing and exit codes",
    "Set up reproducible development environments and keep secrets out of history and Git",
    "Troubleshoot services, logs and network connections from the command line",
  ],
  objectives: [
    "Explain how the terminal, shell and kernel work together, and navigate the filesystem using absolute and relative paths",
    "Combine redirection, pipes and text tools to answer real questions about logs and files",
    "Read and set file permissions in symbolic and octal form, predict the effect of a umask, and apply least privilege",
    "Inspect and control processes with signals, and use exit codes to chain commands reliably",
    "Write shell scripts that quote correctly, validate arguments, fail safely and can run twice without harm",
    "Configure PATH, environment variables, version managers and package pins for a reproducible environment",
    "Apply a layered, evidence-driven method to troubleshoot failing services and network connections",
  ],
  prerequisites: {
    courses: [],
    knowledge: [
      "Comfortable using a computer: installing an application, finding files, using a web browser",
      "Basic typing; no programming experience is required, although a little JavaScript or Python helps with the code exercises",
      "Access to a terminal: macOS Terminal, a Linux machine or virtual machine, or Windows Subsystem for Linux (WSL)",
    ],
  },
  resources: [
    {
      title: "GNU Bash Reference Manual",
      url: "https://www.gnu.org/software/bash/manual/bash.html",
      note: "The official manual for bash: quoting, expansions, redirection, builtins and shell options",
    },
    {
      title: "GNU Coreutils manual",
      url: "https://www.gnu.org/software/coreutils/manual/coreutils.html",
      note: "Reference for ls, cp, mv, rm, chmod, sort, uniq, cut, wc and the other core tools on Linux",
    },
    {
      title: "The Linux man-pages project",
      url: "https://man7.org/linux/man-pages/index.html",
      note: "Online manual pages for Linux commands, system calls and concepts such as signal(7) and hier(7)",
    },
    {
      title: "GNU Grep manual",
      url: "https://www.gnu.org/software/grep/manual/grep.html",
      note: "Patterns, options and regular expression syntax for grep",
    },
    {
      title: "GNU Awk User's Guide",
      url: "https://www.gnu.org/software/gawk/manual/gawk.html",
      note: "A thorough guide to awk fields, patterns and actions",
    },
    {
      title: "Python venv documentation",
      url: "https://docs.python.org/3/library/venv.html",
      note: "How Python virtual environments isolate project dependencies",
    },
    {
      title: "OWASP Secrets Management Cheat Sheet",
      url: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html",
      note: "Practical guidance on storing, rotating and auditing secrets",
    },
  ],
  glossary: [
    { term: "Terminal", definition: "The program that displays text and sends your keystrokes to a shell; it does not interpret commands itself." },
    { term: "Shell", definition: "A command interpreter such as bash or zsh that reads commands, expands them and starts programs." },
    { term: "Kernel", definition: "The core of the operating system that manages processes, memory, files and devices on behalf of programs." },
    { term: "Absolute path", definition: "A path that starts at the root directory, /, and means the same thing from any working directory." },
    { term: "Relative path", definition: "A path interpreted from the current working directory, such as ../logs/app.log." },
    { term: "Glob", definition: "A filename pattern such as *.log that the shell expands into matching file names before running a command." },
    { term: "Standard streams", definition: "The three default channels of a process: standard input (0), standard output (1) and standard error (2)." },
    { term: "Pipeline", definition: "Commands joined with |, where each command's standard output becomes the next command's standard input." },
    { term: "Exit status", definition: "A number from 0 to 255 a process returns when it ends; 0 means success and anything else means failure." },
    { term: "Signal", definition: "A notification the kernel delivers to a process, such as SIGTERM (please stop) or SIGKILL (stop now)." },
    { term: "Permission bits", definition: "The read, write and execute flags for a file's owner, group and others, often written in octal such as 644." },
    { term: "umask", definition: "A per-process mask of permission bits that are removed from newly created files and directories." },
    { term: "Least privilege", definition: "Giving a user, process or script only the access it needs for its task, and no more." },
    { term: "Environment variable", definition: "A named value exported by a process and inherited by the programs it starts, such as PATH or HOME." },
    { term: "PATH", definition: "An environment variable listing the directories the shell searches, in order, for a command name." },
    { term: "Idempotent", definition: "Describes an operation that gives the same end state whether it runs once or many times." },
    { term: "Strict mode", definition: "The bash options set -euo pipefail, which make many errors stop a script instead of being ignored." },
    { term: "Dotfile", definition: "A configuration file whose name starts with a dot, such as ~/.bashrc, hidden from a plain ls." },
    { term: "Lockfile", definition: "A file that records the exact dependency versions a project resolved, so every install is the same." },
    { term: "Service unit", definition: "A systemd configuration file that describes how to start, stop and restart a long-running service." },
  ],
  modules: [
    {
      id: "shell-and-filesystem",
      title: "The shell and the filesystem",
      summary: "What terminals, shells and the kernel do, how paths and the filesystem hierarchy work, how to manage files without accidents, and how to find help on your own.",
      lessons: [
        {
          id: "terminal-shell-kernel",
          title: "Terminals, shells and the kernel",
          objectives: [
            "Distinguish the roles of the terminal, the shell and the kernel",
            "Break a command line into command, options and arguments",
            "Create a disposable sandbox directory for safe practice",
          ],
          body: `You open a terminal on a new laptop, type \`ls\`, and a list of files appears. It feels like one program did that, but three separate layers cooperated, and knowing which layer does what explains a lot of later confusion.

## Three layers

The **terminal** (Terminal on macOS, GNOME Terminal, Windows Terminal) is a window that draws text and sends your keystrokes onwards. It does not understand commands. Changing the font or colour scheme changes the terminal, not how commands behave.

The **shell** is the program the terminal talks to. It prints the prompt, reads the line you type, expands things such as \`*.log\` and \`~\`, and then asks the operating system to start the programs you named. Common shells are **bash** (the default on most Linux servers and in most CI runners) and **zsh** (the default for new macOS accounts). They share most syntax; this course writes scripts for bash because that is what you will meet on servers.

The **kernel** is the core of the operating system. The shell cannot read a disk or start a process by itself; it makes *system calls* that ask the kernel to do it. The kernel enforces permissions, schedules processes and manages memory. "Linux" strictly names the kernel; the commands you type come from other projects, such as GNU coreutils on most Linux distributions and BSD-derived tools on macOS.

## Anatomy of a command line

\`\`\`bash
ls -l -a /var/log
\`\`\`

- \`ls\` is the **command**: the program (or shell builtin) to run.
- \`-l\` and \`-a\` are **options** (also called flags). Short options can usually be combined: \`ls -la\`. Long options use two dashes, such as \`--all\` on GNU \`ls\`.
- \`/var/log\` is an **argument**: what the command should act on.

The shell splits the line on spaces *before* the program runs. That is why a file called \`quarterly report.txt\` must be quoted: unquoted, \`ls\` receives two arguments, \`quarterly\` and \`report.txt\`, and looks for two files.

## Which shell am I in?

Every example in this course is for bash. **On macOS, type \`bash\` and press Return before you paste any command.** The default macOS shell, zsh, does not treat \`#\` as the start of a comment when you type at the prompt, so the words of a comment are passed to the command as extra arguments. It also treats word splitting and unmatched patterns differently.

\`\`\`bash
echo "$SHELL"     # your login shell, e.g. /bin/zsh or /bin/bash
echo "$0"         # the shell actually running this line
uname -s          # the kernel name: Linux or Darwin (macOS)
\`\`\`

\`$SHELL\` records your *login* shell, which may differ from the shell you are typing into if you started another one. When you need bash specifically, run \`bash\` to start it, and \`exit\` to return.

:::warning A common misconception
Many people think the terminal "runs Linux commands" and that closing it is harmless to everything it started. In reality the shell runs the commands, and closing the terminal usually sends a hang-up signal to the shell and the jobs it started. A long copy or a dev server started in that window will normally stop. Module 3 shows how to run work that survives.
:::

## Try it: build a sandbox

If your prompt is zsh (the macOS default), type \`bash\` first.

Demonstrations in this course that create or change files run in a throwaway directory, so that a typo cannot damage real files. \`mktemp -d\` creates a new, empty directory with a unique name in your system's temporary area and prints its path.

\`\`\`bash
SANDBOX=$(mktemp -d)
cd "$SANDBOX"
pwd                  # prints something like /tmp/tmp.k3J9xQ (Linux) or /var/folders/.../T/tmp.Ab12Cd (macOS)
touch hello.txt
ls -l
\`\`\`

\`$( ... )\` is **command substitution**: the shell runs the inner command and pastes its output into the line, so \`SANDBOX\` holds the new path. The quotes around \`"$SANDBOX"\` keep the path as a single argument even if it ever contains spaces. When you are done, \`cd\` with no argument returns you to your home directory. The operating system cleans its temporary area eventually, and in Module 4 you will learn to remove a sandbox automatically when a script ends.

## Why this matters for DevOps

CI runners, containers and cloud servers usually have no graphical interface. When a pipeline fails, the error you read was printed by a shell running commands on a kernel you never see. Knowing which layer produced a message ("command not found" comes from the shell; "Permission denied" usually comes from the kernel via the program) points you towards the fix.`,
          keyTerms: [
            { term: "Terminal", definition: "The window or device that displays text and forwards keystrokes to a shell." },
            { term: "Shell", definition: "The command interpreter, such as bash or zsh, that parses and runs your commands." },
            { term: "System call", definition: "A request from a program to the kernel, such as opening a file or starting a process." },
            { term: "Command substitution", definition: "The $( ... ) syntax, which runs a command and inserts its output into the command line." },
          ],
          exercise: {
            type: "match",
            title: "Who does what?",
            prompt: "Match each responsibility to the layer or part of the command line it belongs to.",
            pairs: [
              ["Expands *.log into a list of matching file names", "The shell"],
              ["Decides whether a process may open /etc/shadow", "The kernel"],
              ["Controls the font and colours you see", "The terminal"],
              ["The -l in ls -l /var/log", "An option"],
              ["The /var/log in ls -l /var/log", "An argument"],
            ],
            explain: "Globbing is done by the shell before any program runs. Access control is enforced by the kernel. Fonts and colours belong to the terminal. In ls -l /var/log, -l changes how ls behaves (an option) and /var/log is what it acts on (an argument).",
          },
          check: [
            {
              type: "scenario",
              scenario: "A teammate types `cat my notes.txt` and gets two errors: `cat: my: No such file or directory` and `cat: notes.txt: No such file or directory`. The file `my notes.txt` does exist in the current directory.",
              prompt: "What went wrong?",
              options: [
                "The shell split the line on the space, so cat received two separate arguments",
                "cat cannot read files whose names contain spaces, so the file must be renamed first",
                "The terminal sent the keystrokes out of order and mangled the file name on the way",
                "The kernel blocked access because file names with spaces need extra permissions",
              ],
              answer: 0,
              feedback: [
                "Correct. Word splitting happens in the shell before cat starts. Quoting, as in cat \"my notes.txt\", passes one argument.",
                "cat can read any file name it is given. The problem is that it was given two names, not one.",
                "The terminal only forwards characters; it does not reorder or split them. Splitting is the shell's job.",
                "Permissions do not depend on characters in a name. The errors say the files were not found, not that access was denied.",
              ],
              explain: "The shell splits command lines on unquoted whitespace. Quote names that contain spaces so they arrive as one argument.",
            },
            {
              type: "single",
              prompt: "You run `echo \"$SHELL\"` and see `/bin/zsh`, but a script you run starts with `#!/usr/bin/env bash`. Which shell interprets the script?",
              options: [
                "zsh, since $SHELL names the shell for everything you run",
                "bash, as named by the script's first line",
                "Whichever shell the terminal application is set to",
                "sh, since scripts always run in the POSIX shell",
              ],
              answer: 1,
              feedback: [
                "$SHELL only records your login shell. A script's interpreter comes from its first line when you run it as a program.",
                "Correct. The #! line tells the kernel which interpreter to start for the script.",
                "The terminal application does not choose interpreters for scripts; the #! line does.",
                "sh is used only if the script asks for it or is run explicitly with sh script.sh.",
              ],
              explain: "When you execute a script directly, the kernel reads its #! (shebang) line and starts that interpreter. Your interactive shell does not matter.",
            },
          ],
          takeaways: [
            "The terminal displays text, the shell interprets commands, and the kernel does the privileged work.",
            "A command line is a command, options and arguments, split on unquoted spaces by the shell.",
            "Practise in a sandbox from mktemp -d so mistakes cannot reach real files.",
          ],
        },
        {
          id: "paths-and-navigation",
          title: "Paths, navigation and the filesystem hierarchy",
          objectives: [
            "Resolve absolute and relative paths, including ., .. and ~",
            "Navigate with pwd, cd and ls and read the output of ls -la",
            "Describe what the main top-level directories on a Linux system hold",
          ],
          body: `A deployment script fails with \`No such file or directory: config/app.env\`, yet the file is right there when you look. Nine times out of ten, the script ran from a different working directory than you did. Paths are the first thing to understand properly.

## One tree, one root

Unix-like systems have a single directory tree starting at \`/\`, the **root**. Disks, USB drives and network shares are attached (*mounted*) somewhere inside that tree rather than getting drive letters.

An **absolute path** starts with \`/\` and means the same thing everywhere: \`/var/log/syslog\`. A **relative path** does not start with \`/\` and is interpreted from the **current working directory**, which every process has. Three shorthands appear constantly:

- \`.\` is the current directory.
- \`..\` is the parent directory. The parent of \`/\` is \`/\` itself.
- \`~\` is your home directory. The *shell* expands it, so it works in commands you type but not inside quotes, and not inside most configuration files.

## Moving around

\`\`\`bash
pwd                 # print working directory
cd /var/log         # absolute
cd ..               # up one level: now /var
cd -                # back to the previous directory (/var/log)
cd                  # no argument: go home
ls -la              # long listing, including hidden entries
\`\`\`

A line of \`ls -l\` output reads like this:

\`\`\`bash
-rw-r--r--  1 ana  staff  1204 Dec 16 09:12 app.env
drwxr-xr-x  3 ana  staff    96 Dec 16 09:10 config
\`\`\`

The first character is the type (\`-\` file, \`d\` directory, \`l\` symbolic link), then permissions (Module 3), link count, owner, group, size in bytes, modification time and name. \`-a\` adds entries whose names start with a dot, such as \`.env\` and \`.git\`, which a plain \`ls\` hides by convention.

## The filesystem hierarchy

Linux distributions broadly follow the Filesystem Hierarchy Standard, summarised in the \`hier(7)\` manual page. You do not need to memorise it, but recognising the main directories tells you where to look.

| Directory | What lives there |
|---|---|
| \`/etc\` | System-wide configuration files, such as \`/etc/hosts\` |
| \`/var/log\` | Log files that grow while the system runs |
| \`/home\` | Users' home directories (\`/Users\` on macOS) |
| \`/usr/bin\`, \`/bin\` | Installed programs (commands) |
| \`/tmp\` | Temporary files, often cleared on reboot |
| \`/opt\` | Optional, self-contained software packages |
| \`/proc\` | A virtual view of running processes (Linux only) |

macOS follows the same broad idea but differs in details, which is one reason teams standardise on Linux containers for builds.

## Worked example: why the script failed

\`\`\`bash
# deploy.sh lives in /home/ana/app and contains: source config/app.env
cd /home/ana/app && ./deploy.sh      # works: config/ is relative to /home/ana/app
cd /home/ana && app/deploy.sh        # fails: looks for /home/ana/config/app.env
\`\`\`

The error message is accurate: from \`/home/ana\`, the relative path \`config/app.env\` really does not exist. Relative paths inside a script are resolved from the directory the script was *started from*, not from where the script file lives. A robust script computes its own location first:

\`\`\`bash
SCRIPT_DIR=$(cd "$(dirname "$0")" && pwd)
. "$SCRIPT_DIR/config/app.env"
\`\`\`

:::warning A common misconception
"A relative path is relative to the file that mentions it." It is not. It is relative to the *process's* current working directory. This is true for shell scripts, Python's \`open()\`, Node's \`fs.readFileSync\` and most tools in a CI pipeline, which usually start in the repository root.
:::

One more habit for scripts: a failed \`cd\` does not stop a script by default, so every following command runs in the wrong directory. Write \`cd /srv/app || exit 1\` so the script stops instead of, for example, deleting files relative to wherever it happened to be.

## Try it

If your prompt is zsh (the macOS default), type \`bash\` first.

\`\`\`bash
cd "$(mktemp -d)"
mkdir -p app/config logs
cd app/config
pwd
cd ../../logs && pwd
ls -la ..
\`\`\`

Before each \`cd\`, predict the directory you will land in, then check with \`pwd\`. Notice that \`ls -la ..\` lists the sandbox itself, including the \`.\` and \`..\` entries.`,
          keyTerms: [
            { term: "Working directory", definition: "The directory a process uses to resolve relative paths; shown by pwd." },
            { term: "Absolute path", definition: "A path from the root, starting with /." },
            { term: "Relative path", definition: "A path resolved from the current working directory." },
            { term: "Hidden file", definition: "A file whose name starts with a dot; ls shows it only with -a." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Write a path resolver",
            prompt: `Shells and tools resolve paths the same way: start from the working directory (or \`/\` for absolute paths), then walk the segments. Write \`resolvePath(cwd, home, input)\` that returns the normalised absolute path.

- If \`input\` is \`~\` or starts with \`~/\`, replace that \`~\` with \`home\`. A \`~\` anywhere else is an ordinary character.
- Absolute inputs start from \`/\`; relative inputs start from \`cwd\`.
- Skip empty segments and \`.\`; \`..\` removes the last segment but never goes above \`/\`.
- Return \`/\` followed by the remaining segments joined with \`/\`.`,
            starter: `function resolvePath(cwd, home, input) {
  // 1. expand a leading ~ using home
  // 2. choose the starting point (absolute or relative to cwd)
  // 3. walk the segments, handling "", "." and ".."
  return input;
}`,
            solution: `function resolvePath(cwd, home, input) {
  let path = input;
  if (path === "~" || path.startsWith("~/")) path = home + path.slice(1);
  const full = path.startsWith("/") ? path : cwd + "/" + path;
  const parts = [];
  for (const seg of full.split("/")) {
    if (seg === "" || seg === ".") continue;
    if (seg === "..") parts.pop();
    else parts.push(seg);
  }
  return "/" + parts.join("/");
}`,
            tests: [
              { name: "relative with ..", check: `resolvePath("/home/ana/projects", "/home/ana", "../notes") === "/home/ana/notes"` },
              { name: "tilde and dot", check: `resolvePath("/tmp", "/home/ana", "~/logs/./app") === "/home/ana/logs/app"` },
              { name: "absolute input ignores cwd", check: `resolvePath("/home/ana", "/home/ana", "/var/log/../tmp") === "/var/tmp"` },
              { name: "cannot climb above root", check: `resolvePath("/home/ana", "/home/ana", "../../../..") === "/"` },
              { name: "repeated and trailing slashes", check: `resolvePath("/srv", "/root", "a//b/") === "/srv/a/b"` },
              { name: "dot is the working directory", check: `resolvePath("/etc/nginx", "/root", ".") === "/etc/nginx"` },
              { name: "a bare tilde is home", check: `resolvePath("/srv", "/home/ana", "~") === "/home/ana"` },
              { name: "a tilde elsewhere is ordinary", check: `resolvePath("/srv", "/home/ana", "backup~/x") === "/srv/backup~/x"` },
            ],
            hints: [
              "Split the full path on / and loop over the pieces, pushing and popping an array.",
              "Calling pop() on an empty array does nothing, which is exactly why .. at the root stays at the root.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "Your working directory is `/home/ana/app/src`. You run `cat ../config/../README.md`.",
              prompt: "Which file does cat try to open?",
              options: [
                "/home/ana/app/config/README.md",
                "/home/ana/app/README.md",
                "/home/ana/README.md",
                "/home/ana/app/src/README.md",
              ],
              answer: 1,
              feedback: [
                "The second .. leaves config again, so README.md is not looked for inside config.",
                "Correct. .. goes to /home/ana/app, config enters /home/ana/app/config, and .. returns to /home/ana/app.",
                "That would need two .. steps in a row from src. The config step brings you back down one level first.",
                "The path starts with .., so it leaves src immediately; nothing is looked up inside src.",
              ],
              explain: "Resolve left to right from the working directory: src → app → app/config → app, then README.md.",
            },
            {
              type: "single",
              prompt: "A script contains `source config/app.env`. It works when you run `./deploy.sh` from the project folder, but fails in CI where the job runs `scripts/deploy.sh` from the repository root. What is the most reliable fix?",
              options: [
                "Add cd ~ at the top so the script always runs from the home folder",
                "Move app.env to /etc so every user and job can find it",
                "Resolve paths from the script's own directory, using dirname \"$0\"",
                "Ask CI maintainers to run every job from inside the scripts folder",
              ],
              answer: 2,
              feedback: [
                "The home directory on a CI runner is unrelated to your repository, so this makes the path wrong everywhere.",
                "Moving project configuration into a system directory needs elevated privileges and breaks isolation between projects.",
                "Correct. Computing SCRIPT_DIR from $0 makes the path independent of where the script is started from.",
                "This hides the problem for one caller; anyone else who runs the script from elsewhere hits it again.",
              ],
              explain: "Relative paths depend on the caller's working directory. A script that locates its own directory works no matter where it is started from.",
            },
          ],
          takeaways: [
            "Relative paths are resolved from the process's working directory, not from the file that contains them.",
            ". is here, .. is the parent, and ~ is expanded by the shell to your home directory.",
            "/etc holds configuration, /var/log holds logs, and /tmp is for temporary files.",
          ],
          resources: [
            { title: "hier(7): description of the filesystem hierarchy", url: "https://man7.org/linux/man-pages/man7/hier.7.html", note: "Linux man-pages project" },
          ],
        },
        {
          id: "files-safely",
          title: "Working with files safely: copy, move, delete and globbing",
          objectives: [
            "Create, copy, move and delete files and directories with the right options",
            "Predict how the shell expands *, ? and [...] patterns",
            "Apply a preview-first routine before any destructive command",
          ],
          body: `The command line gives you no recycle bin. \`rm\` removes a directory entry immediately, and a single misplaced space can widen what it deletes. This lesson builds the everyday file commands on top of habits that keep you safe.

## The everyday commands

\`\`\`bash
mkdir -p logs/2026/12        # -p creates parents and does not fail if it already exists
touch notes.txt              # create an empty file, or update its timestamp
cp notes.txt notes.bak       # copy a file
cp -R config config.orig     # copy a directory recursively
mv notes.bak logs/           # move into a directory
mv draft.txt final.txt       # rename (a move within one directory)
rm final.txt                 # delete a file
rmdir logs/2026/12           # delete an EMPTY directory
\`\`\`

Deleting a directory and everything inside it needs \`-r\`. The example is commented out because a wrong path cannot be undone:

\`\`\`text
# rm -r build/
\`\`\`

\`cp\` and \`mv\` silently overwrite an existing destination. Add \`-i\` (interactive) to be asked first, or \`-n\` to never overwrite. \`-R\` is the portable spelling for recursion: GNU \`cp\` treats \`-r\` the same way, but the BSD manual page describes \`-r\` as a historic option whose behaviour differs between systems.

## Why there is no undo

\`rm\` does not move files anywhere. It asks the kernel to remove the directory entry, and once no entry and no running program refers to the data, the space is reused. Recovery tools sometimes work on a personal laptop, but on a busy server or a cloud disk you should assume deleted means gone. Your real safety nets are version control for source code, backups for data, and the discipline of checking a command before you run it. That is also why automation that deletes things deserves more review than automation that only reads.

## Globbing: the shell picks the files

When you type \`rm *.log\`, \`rm\` never sees the asterisk. The shell replaces the pattern with matching names *first*, then starts \`rm\` with that list. This is **globbing**.

| Pattern | Matches |
|---|---|
| \`*\` | Any run of characters, including none |
| \`?\` | Exactly one character |
| \`[abc]\`, \`[a-z]\` | One character from the set or range |
| \`[!abc]\` | One character *not* in the set |

Two rules surprise people. First, \`*\` and \`?\` do not match a leading dot, so \`rm *\` skips \`.env\`. Second, in bash, if nothing matches, the pattern is passed through unchanged. Here is a real run in a sandbox containing \`app.log\`, \`app.log.1\`, \`error.log\`, \`notes.txt\` and \`quarterly report.txt\`:

\`\`\`bash
$ echo *.log
app.log error.log
$ echo app.log.?
app.log.1
$ echo *.csv
*.csv
\`\`\`

\`echo\` is the safest way to preview a glob: it prints exactly the arguments the shell would hand to \`rm\`. (zsh differs here: by default it reports \`no matches found\` and runs nothing.)

## Quoting

Quotes stop the shell from splitting and expanding. Double quotes still allow \`$VARIABLE\` and \`$(command)\` expansion; single quotes keep everything literal.

\`\`\`bash
ls quarterly report.txt      # two arguments: both "No such file or directory"
ls "quarterly report.txt"    # one argument: works
echo '$HOME'                 # prints $HOME literally
echo "$HOME"                 # prints /home/ana
\`\`\`

## The dangerous pattern

\`\`\`text
# DANGEROUS: never run this. If BUILD_DIR is empty or unset, it becomes: rm -rf /*
# rm -rf "$BUILD_DIR/"*
\`\`\`

An unset variable expands to nothing, turning a scoped delete into an attempt to delete everything you have permission to remove. Bash can protect you: \`\${BUILD_DIR:?}\` stops with an error when the variable is unset or empty.

\`\`\`text
# The guarded form, still commented out: read it, do not paste it
# rm -rf -- "\${BUILD_DIR:?BUILD_DIR is not set}"/*
\`\`\`

The \`--\` marks the end of options, so a file named \`-rf\` cannot be mistaken for a flag.

:::warning A common misconception
"\`rm -i\` or an alias makes deleting safe." Prompts train you to press \`y\` without reading, and aliases are not active in scripts or on other machines. The habit that actually protects you is *preview, then act*: run \`ls\` or \`echo\` with the exact same pattern, read the list, then replace \`ls\` with \`rm\`. On shared systems, prefer moving files into a dated folder over deleting them until you are sure.
:::

## Try it

If your prompt is zsh (the macOS default), type \`bash\` first.

\`\`\`bash
cd "$(mktemp -d)"
touch app.log app.log.1 error.log notes.txt "quarterly report.txt" .env
echo *.log           # preview
echo *               # note: .env is not listed
echo [ae]*.log       # app.log error.log
mkdir archive && mv *.log archive/ && ls archive
\`\`\`

Then try \`ls quarterly report.txt\` with and without quotes and read both error messages carefully.`,
          keyTerms: [
            { term: "Glob", definition: "A wildcard pattern that the shell expands into matching file names." },
            { term: "Quoting", definition: "Using ' or \" so the shell treats text as one literal argument (single quotes) or one argument with variable expansion (double quotes)." },
            { term: "--", definition: "A conventional argument meaning 'end of options'; everything after it is treated as a name." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Implement a glob matcher",
            prompt: `Write \`globMatch(pattern, name)\` that returns \`true\` when a single file name matches a shell glob.

Support \`*\` (any run of characters, including none), \`?\` (exactly one character), \`[abc]\` and ranges like \`[0-9]\`, and \`[!abc]\` for negation. Like the shell, a name that starts with \`.\` only matches if the pattern also starts with \`.\`. Every other character must match exactly.

The starter handles literal characters with a recursive helper. Extend \`matchFrom\`.`,
            starter: `function globMatch(pattern, name) {
  return matchFrom(pattern, 0, name, 0);
}

function matchFrom(p, i, s, j) {
  if (i === p.length) return j === s.length;
  if (j === s.length) return false;
  return p[i] === s[j] && matchFrom(p, i + 1, s, j + 1);
}`,
            solution: `function globMatch(pattern, name) {
  if (name[0] === "." && pattern[0] !== ".") return false;
  return matchFrom(pattern, 0, name, 0);
}

function matchFrom(p, i, s, j) {
  if (i === p.length) return j === s.length;
  const c = p[i];
  if (c === "*") {
    for (let k = j; k <= s.length; k++) {
      if (matchFrom(p, i + 1, s, k)) return true;
    }
    return false;
  }
  if (j === s.length) return false;
  if (c === "?") return matchFrom(p, i + 1, s, j + 1);
  if (c === "[") {
    const end = p.indexOf("]", i + 1);
    if (end !== -1) {
      let set = p.slice(i + 1, end);
      const negate = set[0] === "!";
      if (negate) set = set.slice(1);
      let hit = false;
      for (let k = 0; k < set.length; k++) {
        if (set[k + 1] === "-" && k + 2 < set.length) {
          if (s[j] >= set[k] && s[j] <= set[k + 2]) hit = true;
          k += 2;
        } else if (set[k] === s[j]) {
          hit = true;
        }
      }
      return hit !== negate && matchFrom(p, end + 1, s, j + 1);
    }
  }
  return c === s[j] && matchFrom(p, i + 1, s, j + 1);
}`,
            tests: [
              { name: "star matches a suffix", check: `globMatch("*.log", "error.log") === true` },
              { name: "star does not cross extensions it lacks", check: `globMatch("*.log", "app.log.1") === false` },
              { name: "question mark is exactly one character", check: `globMatch("app.log.?", "app.log.1") === true && globMatch("app.log.?", "app.log.12") === false` },
              { name: "character ranges", check: `globMatch("report-[0-9].csv", "report-7.csv") === true && globMatch("report-[0-9].csv", "report-x.csv") === false` },
              { name: "negated sets", check: `globMatch("[!a]*", "backup") === true && globMatch("[!a]*", "app") === false` },
              { name: "star skips hidden files", check: `globMatch("*", ".env") === false && globMatch(".*", ".env") === true` },
              { name: "star can match nothing", check: `globMatch("notes*.txt", "notes.txt") === true` },
              { name: "dots and plus signs are ordinary characters", check: `globMatch("*.log", "errorlog") === false && globMatch("a+b.txt", "a+b.txt") === true` },
            ],
            hints: [
              "For *, try every possible split: let the star swallow 0, 1, 2, ... characters and recurse on the rest of the pattern.",
              "Check the leading-dot rule once, in globMatch, before recursing.",
              "For [...], find the closing ] with indexOf, then test the current character against the set or ranges inside.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "In a bash sandbox containing only `a.txt` and `b.txt`, you run `rm *.md`. What happens?",
              options: [
                "Nothing is removed; rm reports that no file named *.md exists",
                "rm deletes both .txt files because the pattern matched nothing useful",
                "bash refuses to run rm and prints a no matches found error first",
                "rm deletes every file whose name contains md anywhere in the folder",
              ],
              answer: 0,
              feedback: [
                "Correct. With no match, bash passes the literal string *.md to rm, which cannot find a file with that name.",
                "A glob never widens to other files when nothing matches. Unmatched patterns are left as typed in bash.",
                "That is zsh's default behaviour. Bash passes the unmatched pattern through unchanged.",
                "rm does not interpret wildcards at all; the shell does, and *.md only matches names ending in .md.",
              ],
              explain: "In bash an unmatched glob is passed literally, so rm looks for a file literally named *.md and reports it missing.",
            },
            {
              type: "scenario",
              scenario: "A cleanup script contains `rm -rf \"$CACHE_DIR\"/*`. On a new CI runner, `CACHE_DIR` was never set.",
              prompt: "What is the safest change to the line?",
              options: [
                "Add the -i flag so rm asks before deleting each file it finds",
                "Use \"${CACHE_DIR:?}\" so the script stops when the variable is empty",
                "Remove the quotes around $CACHE_DIR so an empty value disappears",
                "Add [ -d \"$CACHE_DIR\" ] as a separate line just above the rm",
              ],
              answer: 1,
              feedback: [
                "CI jobs are not interactive, so the prompt would hang or read end-of-input. It also does not fix the empty-variable path.",
                "Correct. ${VAR:?} makes bash print an error and stop instead of expanding to nothing and deleting from /.",
                "Unquoted, an empty variable still produces /* and the dangerous delete remains. Quoting is not the issue here.",
                "A test on its own line only sets an exit status. The script does not act on it, so by default the next line still runs.",
              ],
              explain: "With CACHE_DIR empty, \"$CACHE_DIR\"/* becomes /*. The :? expansion turns that into an immediate, explained failure.",
            },
          ],
          takeaways: [
            "The shell expands globs before the command runs; preview with echo or ls using the same pattern.",
            "Quote file names and variables so spaces and empty values cannot change the meaning of a command.",
            "Guard destructive commands with ${VAR:?} and -- and never escalate privileges to make a delete succeed.",
          ],
        },
        {
          id: "getting-help",
          title: "Getting help: man pages, --help and command types",
          objectives: [
            "Read a manual page's synopsis and find an option quickly",
            "Tell builtins, aliases, functions and external programs apart with type",
            "Recognise and handle differences between GNU and BSD tools",
          ],
          body: `No one memorises every option of \`find\` or \`tar\`. Engineers who seem to know everything are usually fast at looking things up locally. That matters on a locked-down server or in an incident, where you want the documentation that matches the version actually installed.

## Manual pages

\`man ls\` opens the manual page for \`ls\` in a pager. Press \`/\` and type a word to search, \`n\` for the next match, \`q\` to quit. A typical page has NAME, SYNOPSIS, DESCRIPTION, OPTIONS, EXIT STATUS and EXAMPLES sections.

The synopsis uses a compact notation. Here it is for \`cp\`, simplified from the BSD manual page:

\`\`\`bash
cp [-R] [-fi] source_file target_file
cp [-R] [-fi] source_file ... target_directory
\`\`\`

Square brackets mean optional. \`...\` means "one or more". Two synopsis lines mean two forms of the command. Here, when the last argument is a directory, \`cp\` copies all earlier arguments into it.

Manual pages are grouped into numbered **sections**. Section 1 is user commands, 5 is file formats, 7 is overviews and conventions, and 8 is administration commands. When a name exists in several sections, ask for one explicitly: \`man 5 crontab\` describes the file format, while \`man crontab\` shows the command. \`man -k keyword\` (the same as \`apropos keyword\`) searches page descriptions when you do not know the command's name.

## --help

Most GNU tools print a short summary with \`--help\`:

\`\`\`bash
grep --help | head -5
\`\`\`

Many BSD tools on macOS do not support \`--help\`. Run \`ls --help\` on macOS and you get an "unrecognized option" error followed by a one-line usage summary. The error is itself useful: it shows the options that particular \`ls\` accepts.

## What kind of command is this?

The shell looks up a name in this order: aliases, functions, builtins, then programs found on \`PATH\`. \`type\` tells you which one wins:

\`\`\`bash
$ type cd
cd is a shell builtin
$ type -t ls
file
$ type -a echo
echo is a shell builtin
echo is /bin/echo
\`\`\`

\`cd\` must be a builtin: a separate program could only change its *own* working directory, not the shell's. \`type -a\` lists every match, which explains why \`echo -e\` can behave differently in bash and in \`/bin/echo\`. Builtins are documented in the shell's own manual (\`help cd\` in bash), not in a separate man page. \`command -v name\` prints the path or name that would run, and is the portable choice inside scripts.

## GNU versus BSD

Linux distributions usually ship GNU coreutils, grep and sed; macOS ships BSD-derived versions. Most everyday options agree, but some differ. The classic example is in-place editing:

\`\`\`bash
sed -i 's/old/new/' file.txt        # GNU sed
sed -i '' 's/old/new/' file.txt     # BSD sed on macOS
\`\`\`

When a command copied from a tutorial fails on your machine, check \`man\` on that machine before assuming the tutorial is wrong. In CI, prefer the Linux behaviour, because hosted runners and most containers are Linux.

:::warning A common misconception
"If it works in my terminal, it will work in the script." Your interactive shell may have aliases (\`ls\` with colour, \`rm\` with \`-i\`), functions from your dotfiles, or be zsh rather than bash. Scripts run in a fresh, non-interactive shell without any of those. \`type\` reveals when a familiar name is really an alias.
:::

## Try it

If your prompt is zsh (the macOS default), type \`bash\` first.

\`\`\`bash
type cd ls grep
type -a echo
man -k crontab | head
help cd | head -3           # bash only
command -v python3 || echo "python3 not on PATH"
\`\`\`

Open \`man ls\`, search for \`-t\` with \`/-t\`, and work out what \`ls -lt\` sorts by. Then confirm by running it in a sandbox where you touch two files a few seconds apart.`,
          keyTerms: [
            { term: "Manual page", definition: "Local reference documentation for a command, file format or concept, read with man." },
            { term: "Builtin", definition: "A command implemented inside the shell itself, such as cd, echo or type." },
            { term: "Alias", definition: "A shortcut defined in an interactive shell that replaces a command name with other text." },
          ],
          exercise: {
            type: "predict",
            title: "Ask the shell what a name is",
            language: "bash",
            code: `#!/usr/bin/env bash
# Run as a script, so no interactive aliases are loaded.
type cd
type -t ls`,
            prompt: "What do these two lines print when run as a bash script on a typical Linux or macOS system?",
            accept: ["cd is a shell builtin\nfile", "cd is a shell builtin file"],
            explain: "cd is built into the shell, because only the shell can change its own working directory. type -t prints a single word for the kind of command; ls is an external program found on PATH, so the word is file. In an interactive shell where ls is aliased, type -t ls would print alias instead.",
          },
          check: [
            {
              type: "single",
              prompt: "A synopsis reads `tar -c [-f archive] [options] [file ...]`. What does it tell you?",
              options: [
                "-f and the file list are both mandatory for tar -c",
                "The -f option and the file names are both optional",
                "The ... means tar reads the list of names from standard input",
                "Options must come after the files in this form",
              ],
              answer: 1,
              feedback: [
                "Square brackets mark optional parts, so neither is mandatory according to this synopsis.",
                "Correct. Brackets mean optional and ... means the preceding item can repeat.",
                "The ... only means the item can be repeated. Reading from standard input would be described in the text.",
                "The synopsis shows options before files. Order in a synopsis is the expected order.",
              ],
              explain: "In synopsis notation, [ ] is optional and ... means one or more of the preceding item.",
            },
            {
              type: "scenario",
              scenario: "On your laptop `rm old.txt` always asks `remove old.txt?`. In your cleanup script the same command deletes without asking.",
              prompt: "What is the most likely explanation?",
              options: [
                "Scripts run rm with root privileges, which disables confirmation",
                "Your interactive shell aliases rm to rm -i, and scripts load no aliases",
                "rm only prompts when its output is going to a terminal window",
                "The script runs a newer rm version that dropped the prompt",
              ],
              answer: 1,
              feedback: [
                "Scripts run with the same privileges as the user who starts them, and root has nothing to do with prompting here.",
                "Correct. type rm in your terminal would show the alias. Non-interactive scripts do not read it.",
                "rm -i prompts regardless of where output goes; without -i, plain rm does not prompt for ordinary writable files.",
                "Both runs use the same /bin/rm. The difference is the alias, not the program.",
              ],
              explain: "Aliases exist only in interactive shells. Never rely on them for safety in automation.",
            },
          ],
          takeaways: [
            "man shows documentation for the version installed; search inside it with /.",
            "type reveals whether a name is an alias, function, builtin or program on PATH.",
            "GNU and BSD tools differ in places such as sed -i; check the local man page and target Linux in CI.",
          ],
          resources: [
            { title: "man(1)", url: "https://man7.org/linux/man-pages/man1/man.1.html", note: "How the manual system and its sections work" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "You are in `/srv/app/releases/42`. A colleague tells you to run `ls ../../shared/./logs`.",
            prompt: "Which directory does ls list?",
            options: [
              "/srv/app/releases/shared/logs",
              "/srv/shared/logs",
              "/srv/app/shared/logs",
              "/srv/app/releases/42/shared/logs",
            ],
            answer: 2,
            feedback: [
              "That uses only one .. step. The path climbs twice, from 42 to releases and then to app.",
              "That would need three .. steps. Two steps from 42 reach /srv/app.",
              "Correct. 42 → releases → app, then shared, . (no change), logs.",
              "The path begins with .., so nothing is looked up inside 42.",
            ],
            explain: "Two .. steps from /srv/app/releases/42 reach /srv/app; . does nothing; the rest descends into shared/logs.",
          },
          {
            type: "multi",
            prompt: "Which of these are done by the shell before the program itself starts? Select all that apply.",
            options: [
              "Expanding *.log into matching file names",
              "Replacing ~ with your home directory path",
              "Checking whether you may read the files named",
              "Splitting the command line on unquoted spaces",
              "Rejecting options the program does not have",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Correct. Globbing is a shell expansion.",
              "Correct. Tilde expansion is done by the shell, which is why ~ inside quotes is not expanded.",
              "Not the shell. The kernel checks permissions when the program tries to open each file.",
              "Correct. Word splitting is how the shell turns one line into separate arguments.",
              "Not the shell. Each program parses its own options after it has started.",
            ],
            explain: "Tilde expansion, word splitting and globbing are shell expansions. Permission checks happen in the kernel when the program opens files.",
          },
          {
            type: "fill",
            prompt: "To create `logs/2026/12` in one command, creating missing parent directories and not failing if it already exists, run `mkdir ____ logs/2026/12`.",
            accept: ["-p"],
            explain: "mkdir -p creates any missing parents and succeeds silently if the directory already exists, which also makes it safe to run twice.",
          },
          {
            type: "single",
            prompt: "In a bash sandbox you run `echo [!a]*.txt`. The directory contains `a.txt`, `b.txt`, `c.log` and `.d.txt`. What is printed?",
            options: [
              "b.txt .d.txt",
              "a.txt b.txt",
              "b.txt",
              "[!a]*.txt",
            ],
            answer: 2,
            feedback: [
              "Globs do not match a leading dot unless the pattern starts with one, so .d.txt is excluded.",
              "[!a] excludes names whose first character is a, so a.txt does not match.",
              "Correct. b.txt starts with a character other than a and ends in .txt; .d.txt is hidden from the glob and c.log has the wrong ending.",
              "The pattern is printed literally only when nothing matches, and b.txt matches.",
            ],
            explain: "[!a] matches one character other than a, * matches the rest, and hidden names are skipped unless the pattern starts with a dot.",
          },
          {
            type: "code",
            language: "text",
            prompt: "Complete the command, without a custom message, so it fails with an error instead of deleting from `/` when `OUT` is unset or empty.",
            code: "rm -rf -- \"${OUT____}\"/*",
            accept: [":?", ":?OUT is not set", ":?OUT not set"],
            explain: "${OUT:?} stops the shell with an error when OUT is unset or empty. You can add a message after the question mark.",
          },
          {
            type: "order",
            prompt: "Put these steps of a safe bulk delete in order.",
            items: [
              "Change into the intended directory and confirm it with pwd",
              "Preview the match with ls or echo and the exact pattern",
              "Read the list and check for files you need to keep",
              "Re-run the same pattern with rm instead of ls",
              "Confirm the result with ls",
            ],
            explain: "Confirm where you are, preview exactly what the pattern matches, read it, act with the identical pattern, then verify.",
          },
          {
            type: "scenario",
            scenario: "A tutorial says to run `sed -i 's/8080/9090/' app.conf`. On your Mac it fails with an error that starts `sed: 1: \"app.conf` and complains about `command a`. A colleague on Ubuntu says it works for them.",
            prompt: "What is the best next step?",
            options: [
              "Reinstall sed, because a working sed would accept the tutorial's command",
              "Check man sed locally; BSD sed needs an argument after -i, such as ''",
              "Run the command with sudo, since sed probably cannot write app.conf",
              "Rewrite the change in Python, because sed is unreliable for edits",
            ],
            answer: 1,
            feedback: [
              "Your sed is not broken; it is the BSD version, which parses -i differently from GNU sed.",
              "Correct. BSD sed takes the next argument as a backup suffix, so it treated the script as a suffix and app.conf as the script.",
              "The error is about parsing the command, not about permissions, so sudo would change nothing.",
              "sed is reliable once you use the syntax your version expects; switching languages avoids learning the real cause.",
            ],
            explain: "GNU sed -i takes an optional attached suffix; BSD sed -i requires a suffix argument, so use sed -i '' on macOS.",
          },
        ],
      },
    },
    {
      id: "text-and-pipelines",
      title: "Text, streams and pipelines",
      summary: "Redirect input and output, chain small tools into pipelines, search and transform text with grep, sed and awk, and find files safely with find and xargs.",
      lessons: [
        {
          id: "streams-and-redirection",
          title: "Standard streams and redirection",
          objectives: [
            "Explain standard input, standard output and standard error and their numbers",
            "Redirect output and errors to files, append, and discard them",
            "Predict the effect of redirection order such as > file 2>&1",
          ],
          body: `A nightly job writes its results to \`report.txt\`, but when it fails, the file is empty and nobody knows why. The error message went somewhere else. Understanding where output goes is the difference between a debuggable job and a silent one.

## Three streams

Every process starts with three open channels, identified by small numbers called **file descriptors**:

| Number | Name | Default |
|---|---|---|
| 0 | standard input (stdin) | your keyboard |
| 1 | standard output (stdout) | your terminal |
| 2 | standard error (stderr) | your terminal |

Programs write normal results to stdout and diagnostics to stderr. Both appear in your terminal, so they look the same, but the shell can send them to different places. That separation is deliberate: you can save results to a file and still see errors, or feed results to another program without errors polluting the data.

## Redirection operators

\`\`\`bash
command > out.txt       # stdout to a file (truncates it first)
command >> out.txt      # stdout appended to a file
command 2> err.txt      # stderr to a file
command > all.txt 2>&1  # stdout to a file, then stderr to wherever stdout goes
command 2>/dev/null     # discard errors
command < input.txt     # stdin from a file
\`\`\`

\`/dev/null\` is a special file that discards everything written to it. \`2>&1\` means "make descriptor 2 point to wherever descriptor 1 points *right now*".

## Worked example

Here is a real run on macOS, listing one file that exists and one that does not:

\`\`\`bash
$ ls access.log /nope > out.txt 2> err.txt
$ echo $?
1
$ cat out.txt
access.log
$ cat err.txt
ls: /nope: No such file or directory
\`\`\`

The result went to one file and the error to the other. The non-zero exit status tells you something failed even though some output was produced. macOS \`ls\` returns 1 here; GNU \`ls\` on Linux returns 2. GNU \`ls\` also words the error slightly differently (\`ls: cannot access '/nope': No such file or directory\`), so never write scripts that depend on the exact wording of an error message.

## Order matters

Redirections are processed left to right:

\`\`\`bash
ls access.log /nope > both.txt 2>&1   # both lines end up in both.txt
ls access.log /nope 2>&1 > only.txt   # error still goes to the terminal
\`\`\`

In the second line, \`2>&1\` copies stdout's destination *at that moment*, which is still the terminal. Only afterwards is stdout moved to the file. The error reaches your screen and \`only.txt\` contains just \`access.log\`.

:::warning A common misconception
"\`2>&1 > file\` and \`> file 2>&1\` are the same thing written differently." They are not, because redirections apply in order. If you want everything in one file, put the file redirection first: \`> file 2>&1\`. In CI logs, a missing \`2>&1\` is a frequent reason an error message never appears in the saved artifact.
:::

## Overwriting by accident

\`>\` truncates the target before the command even starts. \`sort data.txt > data.txt\` therefore empties \`data.txt\` first and leaves you with an empty file. Write to a new file and rename it afterwards:

\`\`\`bash
sort data.txt > data.txt.tmp && mv data.txt.tmp data.txt
\`\`\`

In an interactive shell, \`set -o noclobber\` makes \`>\` refuse to overwrite an existing file; \`>|\` overrides it when you mean it.

## Here documents

A **here document** feeds several lines to a command's stdin, which is handy for creating small configuration files in a script:

\`\`\`bash
cat > app.env <<'EOF'
APP_PORT=8080
LOG_LEVEL=info
EOF
\`\`\`

Quoting the delimiter (\`'EOF'\`) stops the shell from expanding \`$variables\` inside the block.

## Try it

If your prompt is zsh (the macOS default), type \`bash\` first.

\`\`\`bash
cd "$(mktemp -d)"
touch access.log
ls access.log /nope > out.txt 2> err.txt; echo "exit status: $?"
cat out.txt err.txt
ls access.log /nope > both.txt 2>&1; wc -l < both.txt
ls access.log /nope 2>&1 > only.txt; cat only.txt
\`\`\`

Explain each result before moving on. Then try \`echo hello >> log.txt\` three times and \`cat log.txt\`.`,
          keyTerms: [
            { term: "File descriptor", definition: "A small number a process uses to refer to an open file or stream: 0 stdin, 1 stdout, 2 stderr." },
            { term: "/dev/null", definition: "A special file that discards anything written to it and returns end-of-file when read." },
            { term: "Here document", definition: "A block of lines between <<WORD and WORD that is fed to a command's standard input." },
          ],
          exercise: {
            type: "predict",
            title: "Where did the output go?",
            language: "bash",
            code: `cd "$(mktemp -d)"
{ echo "to stdout"; echo "to stderr" >&2; } > out.txt 2>/dev/null
wc -l < out.txt
cat out.txt`,
            prompt: "What do the last two commands print? (Ignore any leading spaces wc adds.)",
            accept: ["1\nto stdout", "1 to stdout"],
            explain: "The braces group two commands so their streams can be redirected together. stdout goes to out.txt and stderr is discarded, so out.txt holds exactly one line. wc -l reads it from stdin and prints 1 (BSD wc pads the number with spaces; GNU wc does not), then cat prints the line.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A CI step runs `./build.sh 2>&1 > build.log`. The build fails, the job's saved `build.log` contains only progress lines, and the actual compiler error appears in the live console instead.",
              prompt: "Why did the error miss the log file?",
              options: [
                "build.sh must be writing its errors straight to the terminal device",
                "2>&1 was applied while stdout still pointed at the console",
                "The log was truncated by > when the failing step exited",
                "CI systems always separate stderr from saved log files",
              ],
              answer: 1,
              feedback: [
                "Scripts write errors to stderr like any program. The redirection order decided where stderr went.",
                "Correct. Redirections are applied left to right, so stderr copied the console destination before stdout moved to the file.",
                "> truncates only when the command starts, not when it exits, and the progress lines are still there.",
                "The shell, not the CI system, decides where stderr goes. Writing > build.log 2>&1 captures both.",
              ],
              explain: "Write > build.log 2>&1 so stdout is moved first and stderr then follows it into the file.",
            },
            {
              type: "single",
              prompt: "What does `sort names.txt > names.txt` leave in names.txt?",
              options: [
                "The original lines in sorted order",
                "The original lines, unchanged",
                "An empty file",
                "The lines twice, once sorted",
              ],
              answer: 2,
              feedback: [
                "sort never sees the lines: the shell truncates names.txt before sort starts reading it.",
                "The redirection does change the file; it empties it before sort runs.",
                "Correct. The shell opens names.txt for writing, truncating it, then sort reads an empty file.",
                "> truncates rather than appends, so nothing is duplicated.",
              ],
              explain: "The shell sets up > before the command runs, so the input file is already empty. Write to a temporary file and mv it back.",
            },
          ],
          takeaways: [
            "stdout (1) carries results and stderr (2) carries diagnostics; keep them separate on purpose.",
            "Redirections apply left to right: use > file 2>&1 to capture both streams in one file.",
            "> truncates before the command runs, so never redirect a command's output onto its own input.",
          ],
        },
        {
          id: "pipes-and-filters",
          title: "Pipes and filters: sort, uniq, cut, wc, head and tail",
          objectives: [
            "Build multi-stage pipelines from small single-purpose tools",
            "Use sort, uniq -c, cut, wc, head and tail to summarise text",
            "Explain why uniq needs sorted input",
          ],
          body: `Your monitoring alert says traffic spiked at 10:00, and you have an access log with thousands of lines. Which client sent the most requests? You could open the file in an editor and count, or you could answer it with one line of small tools connected by pipes.

## The Unix philosophy in one symbol

A **pipe**, \`|\`, connects the stdout of one command to the stdin of the next. Each program in a pipeline is a **filter**: it reads lines, does one job, and writes lines. Because they all speak "lines of text", you can combine them in ways their authors never planned.

These are the filters you will use most:

| Tool | What it does | Example |
|---|---|---|
| \`sort\` | Sorts lines | \`sort -n\` numeric, \`-r\` reverse, \`-k2\` by field 2 |
| \`uniq\` | Collapses *adjacent* duplicate lines | \`uniq -c\` prefixes counts |
| \`cut\` | Extracts columns | \`cut -d' ' -f1\` first space-separated field |
| \`wc\` | Counts | \`wc -l\` lines |
| \`head\`, \`tail\` | First or last lines | \`head -3\`, \`tail -f\` follows a growing file |
| \`tr\` | Translates characters | \`tr 'a-z' 'A-Z'\` |

## Worked example: busiest clients

The sample log used in this module has lines like this (the Common Log Format used by many web servers):

\`\`\`bash
203.0.113.5 - - [16/Dec/2026:10:00:01 +0000] "GET /index.html HTTP/1.1" 200 512
\`\`\`

Field 1 is the client IP address. Build the pipeline one stage at a time and look at the output after each stage:

\`\`\`bash
$ cut -d' ' -f1 access.log | head -3
203.0.113.5
203.0.113.5
198.51.100.7
$ cut -d' ' -f1 access.log | sort | uniq -c | sort -rn | head -3
   4 203.0.113.5
   3 198.51.100.7
   1 192.0.2.9
\`\`\`

Read it left to right: take the first field, sort so identical addresses are adjacent, count each run, sort the counts numerically from highest to lowest, keep the top three. The IP addresses are from ranges reserved for documentation, so they are safe to use in examples.

GNU and BSD \`uniq -c\` pad the count with different amounts of space, and when two counts tie, their order can differ between systems. Add a second sort key such as \`sort -k1,1nr -k2,2\` if you need a stable order.

## Why uniq needs sort

\`uniq\` only compares each line with the one before it. That makes it fast and able to stream huge files, but it means duplicates that are not adjacent survive:

\`\`\`bash
$ printf 'GET\\nPOST\\nGET\\n' | uniq | wc -l
3
$ printf 'GET\\nPOST\\nGET\\n' | sort | uniq | wc -l
2
\`\`\`

\`sort -u\` combines both steps when you only need distinct lines.

:::warning A common misconception
"\`uniq\` removes all duplicate lines from a file." It only removes *consecutive* duplicates. Forgetting \`sort\` gives counts that look plausible and are wrong, which is worse than an error because nothing tells you to check.
:::

## Following a live log

\`tail -f app.log\` keeps the file open and prints new lines as they are written, which is how you watch a service while you reproduce a bug. Combine it with a filter to watch only errors: \`tail -f app.log | grep ERROR\`. Press Ctrl-C to stop.

## Pipelines and failure

The exit status of a pipeline is, by default, the exit status of its *last* command. If \`cut\` fails because the file is missing but \`head\` succeeds, the whole pipeline reports success. Module 4 shows how \`set -o pipefail\` changes that in scripts, and why \`head\` then needs care on large input.

## Try it

If your prompt is zsh (the macOS default), type \`bash\` first.

Create the sample log in a sandbox (copy these eight lines into \`access.log\` with a here document), then answer each question with a pipeline:

\`\`\`bash
203.0.113.5 - - [16/Dec/2026:10:00:01 +0000] "GET /index.html HTTP/1.1" 200 512
203.0.113.5 - - [16/Dec/2026:10:00:02 +0000] "GET /missing HTTP/1.1" 404 128
198.51.100.7 - - [16/Dec/2026:10:00:03 +0000] "GET /index.html HTTP/1.1" 200 512
198.51.100.7 - - [16/Dec/2026:10:00:04 +0000] "POST /api/login HTTP/1.1" 500 64
192.0.2.9 - - [16/Dec/2026:10:00:05 +0000] "GET /index.html HTTP/1.1" 200 512
203.0.113.5 - - [16/Dec/2026:10:00:06 +0000] "GET /api/orders HTTP/1.1" 200 2048
198.51.100.7 - - [16/Dec/2026:10:00:07 +0000] "POST /api/login HTTP/1.1" 401 96
203.0.113.5 - - [16/Dec/2026:10:00:08 +0000] "GET /api/orders HTTP/1.1" 503 0
\`\`\`

1. How many requests are there? (\`wc -l < access.log\` gives 8.)
2. How many distinct clients? (Expect 3.)
3. Which path was requested most? Field 7 holds the path, so use \`cut -d' ' -f7\`.`,
          keyTerms: [
            { term: "Pipe", definition: "The | operator, which connects one command's stdout to the next command's stdin." },
            { term: "Filter", definition: "A program that reads text from stdin, transforms it, and writes text to stdout." },
            { term: "Field", definition: "One column of a line, separated by a delimiter such as a space, tab or comma." },
          ],
          exercise: {
            type: "predict",
            title: "Count HTTP methods",
            language: "bash",
            code: `printf 'GET\\nPOST\\nGET\\nGET\\nPOST\\nDELETE\\n' | sort | uniq -c | sort -rn | head -1`,
            prompt: "What does this pipeline print? (Ignore leading spaces.)",
            accept: ["3 GET"],
            explain: "sort groups the methods, uniq -c counts each run (1 DELETE, 3 GET, 2 POST), sort -rn orders by count from highest, and head -1 keeps the top line: 3 GET.",
          },
          check: [
            {
              type: "single",
              prompt: "A teammate runs `cut -d' ' -f1 access.log | uniq -c` to count requests per client and gets a separate line for the same IP address several times. What is the fix?",
              options: [
                "Use cut -f1 without -d so that cut splits each line on tabs instead",
                "Insert sort before uniq -c so equal lines become adjacent",
                "Add -u to uniq so it removes every duplicate line",
                "Replace uniq -c with wc -l to count the IP addresses",
              ],
              answer: 1,
              feedback: [
                "The log is space-separated, so splitting on tabs would return whole lines. The extraction was already right.",
                "Correct. uniq only collapses adjacent duplicates, so the input must be sorted first.",
                "uniq -u prints only lines that are not repeated at all, which removes the busy clients you want to count.",
                "wc -l counts all lines in total; it cannot count per client.",
              ],
              explain: "uniq compares neighbouring lines only. Sorting first groups identical addresses so uniq -c counts each group once.",
            },
            {
              type: "fill",
              prompt: "To keep printing new lines as they are appended to `app.log`, run `tail ____ app.log`.",
              accept: ["-f", "-F", "--follow"],
              explain: "tail -f follows the file. -F (supported by GNU and BSD tail) also re-opens the file if it is rotated and replaced.",
            },
          ],
          takeaways: [
            "Pipes pass one command's stdout to the next command's stdin; build pipelines one stage at a time.",
            "sort | uniq -c | sort -rn | head is the standard recipe for 'top N' questions.",
            "uniq only removes adjacent duplicates, so sort first.",
          ],
        },
        {
          id: "grep-sed-awk",
          title: "Searching and transforming text with grep, sed and awk",
          objectives: [
            "Search text with grep using fixed strings and extended regular expressions",
            "Make substitutions with sed and print line ranges",
            "Use awk to select lines by field values and compute totals",
          ],
          body: `During an incident, the questions are always concrete: how many server errors in the last hour, which endpoints, which clients? \`grep\`, \`sed\` and \`awk\` answer them directly from logs, on any server, without installing anything.

## grep: find lines

\`grep PATTERN FILE\` prints lines that match. The options you will use daily:

\`\`\`bash
grep -i error app.log           # case-insensitive
grep -v '" 200 ' access.log     # invert: lines that do NOT match
grep -c ' 500 ' access.log      # count matching lines
grep -n POST access.log         # show line numbers
grep -r 'TODO' src/             # search a directory recursively
grep -F 'a.b' notes.txt         # fixed string: . is not a wildcard
grep -E '" [45][0-9]{2} ' access.log   # extended regex: any 4xx or 5xx status
\`\`\`

On the sample log from the previous lesson, the last command matches 4 lines. Patterns are **regular expressions**: \`.\` matches any character, \`[45]\` one character from a set, \`{2}\` repeats the previous item twice, \`^\` and \`$\` anchor to the start and end of the line. Quote patterns in single quotes so the shell does not expand them first. The surrounding \`"\` and spaces in that pattern matter: they stop a response size such as \`4096\` from matching as if it were a status code.

## sed: edit streams

\`sed\` applies editing commands to each line as it streams past. Its most common command is substitution:

\`\`\`bash
sed 's/http:/https:/' links.txt          # first match on each line
sed 's/http:/https:/g' links.txt         # every match on each line
sed -n '2,3p' access.log                 # print only lines 2 to 3
sed -E 's/^([0-9]+\\.){3}[0-9]+/x.x.x.x/' access.log   # mask IPv4 addresses
\`\`\`

The last example is a privacy habit worth keeping: mask client addresses before pasting logs into a ticket. By default \`sed\` writes to stdout and leaves the file alone. In-place editing uses \`-i\`, whose syntax differs between GNU and BSD (Lesson 4), so in scripts that must run on both, write to a temporary file and \`mv\` it into place.

## awk: work with fields

\`awk\` splits each line into fields \`$1\`, \`$2\`, ... (on whitespace by default) and runs \`pattern { action }\` rules. An \`END\` block runs after the last line.

\`\`\`bash
$ awk '$9 >= 500 { n++ } END { print n+0 }' access.log
2
$ awk '{ bytes += $10 } END { print bytes }' access.log
3872
$ awk '$9 ~ /^5/ { print $1, $7, $9 }' access.log
198.51.100.7 /api/login 500
203.0.113.5 /api/orders 503
\`\`\`

The first counts server errors (status 500 or above). \`n+0\` prints \`0\` instead of an empty line when nothing matched. The second sums response sizes. The third prints client, path and status for every 5xx line. Use \`-F\` to change the separator, for example \`awk -F: '{ print $1 }' /etc/passwd\` to list account names.

## Choosing the tool

| Question | Reach for |
|---|---|
| Which lines contain X? | \`grep\` |
| Change X to Y as text streams through | \`sed\` |
| Compare, count or sum by column | \`awk\` |

When a one-liner grows past what you can read at a glance, move it into a script with comments, or into Python. The pipeline was a tool for thinking, not a monument.

:::warning A common misconception
"\`grep 500 access.log\` finds server errors." It finds every line containing the characters 500 anywhere: a response size of 5000, a path such as \`/orders/1500\`, or a timestamp. Match the *field* instead, with \`awk '$9 == 500'\` or a pattern that includes the surrounding quote and spaces. Loose patterns produce confident, wrong numbers.
:::

## Try it

If your prompt is zsh (the macOS default), type \`bash\` first.

Using the sample \`access.log\`:

\`\`\`bash
grep -c '" 200 ' access.log                       # 4
grep -v '" 200 ' access.log | awk '{ print $9 }'  # the non-200 statuses
awk '$6 == "\\"POST" { print $7 }' access.log | sort | uniq -c
\`\`\`

The last line counts POST requests by path. Field 6 includes the opening quote, which is why the pattern matches \`"POST\`. Then, in the Python exercise below, write the same status-code count as a function you could unit test.`,
          keyTerms: [
            { term: "Regular expression", definition: "A pattern language for matching text, such as ^ERROR or [45][0-9]{2}." },
            { term: "Substitution", definition: "The sed command s/pattern/replacement/flags, which replaces matching text." },
            { term: "awk field", definition: "A whitespace-separated part of a line in awk, numbered $1, $2 and so on; $0 is the whole line." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Count HTTP status codes from a log",
            prompt: `Monitoring tools do what your \`awk\` one-liners do, but as tested code. Write two functions for Common Log Format lines.

- \`count_statuses(lines)\` returns a dict mapping each status code (a string such as \`"200"\`) to how many lines had it. Split each line on whitespace; the status is the 9th field (index 8). **Skip** malformed lines: fewer than 10 fields, or a status that is not exactly three digits.
- \`error_rate(lines)\` returns the fraction of *valid* lines whose status starts with \`5\`, rounded to 2 decimal places. Return \`0.0\` when there are no valid lines.`,
            starter: `def count_statuses(lines):
    counts = {}
    # split each line, validate it, then count field 9
    return counts


def error_rate(lines):
    return 0.0
`,
            solution: `def count_statuses(lines):
    counts = {}
    for line in lines:
        fields = line.split()
        if len(fields) < 10:
            continue
        status = fields[8]
        if len(status) != 3 or not status.isdigit():
            continue
        counts[status] = counts.get(status, 0) + 1
    return counts


def error_rate(lines):
    counts = count_statuses(lines)
    total = sum(counts.values())
    if total == 0:
        return 0.0
    errors = sum(n for code, n in counts.items() if code.startswith("5"))
    return round(errors / total, 2)
`,
            tests: [
              { name: "counts each status", check: `count_statuses(['1.2.3.4 - - [x +0] "GET / HTTP/1.1" 200 5', '1.2.3.4 - - [x +0] "GET /a HTTP/1.1" 404 9', '1.2.3.4 - - [x +0] "GET / HTTP/1.1" 200 5']) == {"200": 2, "404": 1}` },
              { name: "skips short or malformed lines", check: `count_statuses(['garbage', '', '1.2.3.4 - - [x +0] "GET / HTTP/1.1" OK 5', '1.2.3.4 - - [x +0] "GET / HTTP/1.1" 2000 5']) == {}` },
              { name: "nine fields is too few", check: `count_statuses(['1.2.3.4 - - [x +0] "GET / HTTP/1.1" 200']) == {}` },
              { name: "error rate of mixed traffic", check: `error_rate(['a - - [x +0] "GET / H" 200 1', 'a - - [x +0] "GET / H" 503 0', 'a - - [x +0] "GET / H" 500 0', 'a - - [x +0] "GET / H" 404 0']) == 0.5` },
              { name: "error rate ignores malformed lines", check: `error_rate(['oops', 'a - - [x +0] "GET / H" 500 0', 'a - - [x +0] "GET / H" 200 1', 'a - - [x +0] "GET / H" 200 1']) == 0.33` },
              { name: "no valid lines gives 0.0", check: `error_rate([]) == 0.0 and error_rate(['bad line']) == 0.0` },
            ],
            hints: [
              "line.split() with no argument splits on any run of whitespace and drops empty strings.",
              "str.isdigit() plus a length check rejects values such as OK and 2000.",
              "Reuse count_statuses inside error_rate so both functions agree about which lines are valid.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "You need the number of HTTP 404 responses in a Common Log Format file. A colleague suggests `grep -c 404 access.log`. The log contains a path `/products/404-page-design` and response sizes such as `14040`.",
              prompt: "Which command gives a trustworthy count?",
              options: [
                "grep -cw 404 access.log",
                "awk '$9 == 404' access.log | wc -l",
                "grep 404 access.log | sort | uniq | wc -l",
                "sed -n '/404/p' access.log | wc -l",
              ],
              answer: 1,
              feedback: [
                "-w only accepts 404 as a whole word, but the hyphen in /products/404-page-design counts as a word boundary, so that path still matches.",
                "Correct. Comparing the status field exactly ignores 404 appearing anywhere else on the line.",
                "Sorting and removing duplicate lines does not make the match more precise; it still keys on 404 anywhere in a line.",
                "This is the same loose substring match as grep, written with sed.",
              ],
              explain: "Match the field, not the substring. awk compares field 9 exactly, so paths and sizes containing 404 are not counted.",
            },
            {
              type: "single",
              prompt: "What does `sed 's/debug/info/' app.conf` do to app.conf?",
              options: [
                "Replaces every occurrence of debug with info inside app.conf",
                "Replaces the first debug in the file and saves it",
                "Prints the edited text and leaves the file unchanged",
                "Creates app.conf.bak and edits the original file",
              ],
              answer: 2,
              feedback: [
                "Without the g flag only the first match on each line changes, and without -i the file is not written at all.",
                "sed works line by line, and without -i it never saves anything back to the file.",
                "Correct. sed writes the result to stdout. The original file changes only with -i or a redirect-and-move.",
                "Backups are made only by -i with a suffix, such as sed -i.bak.",
              ],
              explain: "By default sed is a filter: it reads the file and writes edited lines to stdout, leaving the file as it was.",
            },
          ],
          takeaways: [
            "grep selects lines, sed transforms text as it streams, awk reasons about fields and totals.",
            "Match fields or anchored patterns, not loose substrings, when the count matters.",
            "Quote patterns in single quotes and prefer writing to a new file over in-place edits in portable scripts.",
          ],
        },
        {
          id: "find-and-xargs",
          title: "Finding files and acting on them safely: find and xargs",
          objectives: [
            "Search for files by name, type, age and size with find",
            "Run a command on found files with -exec ... + or xargs",
            "Handle file names containing spaces with -print0 and xargs -0",
          ],
          body: `A disk-full alert fires on a build server. Somewhere under \`/var/log/app\` old logs have piled up. You need to list them, check them and compress or remove only the right ones, and some file names contain spaces. This is the job of \`find\`.

## First, measure

Before deleting anything, confirm what is actually full. \`df -h\` shows free space per mounted filesystem, and \`du -sh DIR\` totals the size of a directory. On a server, \`du -sh /var/log/* | sort -h\` (GNU \`sort -h\` understands sizes like \`12M\` and \`3G\`; recent BSD \`sort\` does too) quickly shows the biggest offenders. Fixing the wrong directory frees no space and may destroy evidence you need later.

## find: search by properties

\`find\` walks a directory tree and tests each entry against **expressions**. All tests must pass (they are joined by an implicit AND).

\`\`\`bash
find logs -type f -name '*.log'          # regular files ending in .log
find logs -type d -name 'old*'           # directories starting with old
find logs -type f -mtime +30             # last modified at least 31 days ago (see below)
find logs -type f -size +100M            # bigger than 100 MiB
find . -maxdepth 1 -type f               # do not descend into subdirectories
\`\`\`

\`find\` counts age in whole days and rounds down, so \`-mtime +30\` means more than 30 full days: at least 31.

Quote the \`-name\` pattern. Unquoted, the shell may expand \`*.log\` in the *current* directory before \`find\` ever sees it, which silently changes the search.

## Doing something with the results

\`find\` can run a command on what it finds:

\`\`\`bash
find logs -type f -name '*.log' -mtime +30 -exec gzip {} +
\`\`\`

\`{}\` is replaced by file names. Ending with \`+\` passes many names to one \`gzip\` call; ending with \`\\;\` runs \`gzip\` once per file, which is slower but sometimes required. Because \`find\` hands names directly to the program, spaces and other odd characters are safe.

\`xargs\` is the other common approach: it reads names from stdin and builds command lines from them. Its default splitting on whitespace is the trap. Here is a real run in a sandbox with \`logs/app.log\` and \`logs/old/web 1.log\`:

\`\`\`bash
$ find logs -name '*.log' | xargs ls
logs/app.log
ls: 1.log: No such file or directory
ls: logs/old/web: No such file or directory
$ find logs -name '*.log' -print0 | xargs -0 ls
logs/app.log
logs/old/web 1.log
\`\`\`

\`-print0\` separates names with a NUL byte, the one byte that cannot appear in a Unix path, and \`xargs -0\` splits on it. Use the pair whenever names come from \`find\`.

## Deleting with find

\`find\` has a \`-delete\` action. It is efficient and dangerous, because its position matters: actions run in order, so \`find . -delete -name '*.tmp'\` deletes *everything* before the name test is reached. Use the same preview habit as with \`rm\`:

\`\`\`bash
find build -type f -name '*.tmp' -mtime +7 -print     # 1. preview
find build -type f -name '*.tmp' -mtime +7 -print | wc -l   # 2. count
\`\`\`

Only when the list and the count are right, repeat the same tests with \`-delete\` last:

\`\`\`text
# find build -type f -name '*.tmp' -mtime +7 -delete
\`\`\`

Keep the tests identical, put \`-delete\` at the very end, and always give an explicit starting directory rather than relying on the current one.

:::warning A common misconception
"\`find ... | xargs rm\` is the standard way to delete files." It works only until a name contains a space, quote or newline, and then \`rm\` may receive fragments of names, which can match *other* files. Prefer \`-exec rm -- {} +\` or \`-print0 | xargs -0 rm --\`, and preview first.
:::

## GNU and BSD notes

Both GNU and BSD \`find\` support everything in this lesson. GNU \`find\` allows omitting the starting directory (it defaults to \`.\`); BSD \`find\` on macOS requires it. Writing the directory explicitly is portable and clearer.

## Try it

If your prompt is zsh (the macOS default), type \`bash\` first.

\`\`\`bash
cd "$(mktemp -d)"
mkdir -p logs/old
touch logs/app.log "logs/old/web 1.log" logs/notes.txt
touch -t 202611010000 logs/old/*.log        # pretend it is old
find logs -type f -name '*.log'
find logs -type f -name '*.log' -mtime +30
find logs -name '*.log' | xargs ls          # watch it break
find logs -name '*.log' -print0 | xargs -0 ls
\`\`\`

\`touch -t\` sets a file's timestamp, which lets you test age-based rules without waiting a month. The \`-mtime +30\` result depends on today's date; with the timestamp above it matches from early December 2026 onwards.`,
          keyTerms: [
            { term: "find expression", definition: "Tests such as -name and -mtime, and actions such as -print and -exec, evaluated left to right for each file." },
            { term: "NUL separator", definition: "The zero byte used by -print0 and xargs -0 to separate names safely, since it cannot occur in paths." },
            { term: "xargs", definition: "A tool that reads items from stdin and runs a command with them as arguments." },
          ],
          exercise: {
            type: "order",
            title: "Clean up old logs safely",
            prompt: "A build server's `/srv/ci/logs` is filling up. Put these steps in the safest order to compress logs last modified at least 15 days ago.",
            items: [
              "Check usage with du -sh /srv/ci/logs and confirm which directory is large",
              "Preview: find /srv/ci/logs -type f -name '*.log' -mtime +14 -print",
              "Count the matches with the same expression piped to wc -l and sanity-check the number",
              "Run the same expression with -exec gzip {} + at the end",
              "Re-check usage with du -sh and spot-check that recent logs are untouched",
            ],
            explain: "Measure first so you know the problem, preview and count with the exact expression you will act on, act with the same tests, then verify the outcome.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A cleanup job runs `find /srv/uploads -name '*.part' | xargs rm`. One upload is named `holiday photo.part`, and a separate file named `photo.part` also exists in the current directory of the job.",
              prompt: "What can go wrong?",
              options: [
                "Nothing, because find always quotes names before printing them",
                "rm gets the name in two pieces and may delete the wrong photo.part",
                "xargs will refuse to run rm when any name contains a space",
                "find skips names with spaces unless you add -print explicitly",
              ],
              answer: 1,
              feedback: [
                "find prints names raw, one per line, without any quoting.",
                "Correct. xargs splits on whitespace, so rm receives /srv/uploads/holiday and photo.part, and photo.part is an unrelated file in the job's directory.",
                "xargs does not refuse; it splits silently, which is what makes it dangerous.",
                "find matches names with spaces normally; -print is the default action.",
              ],
              explain: "Use find ... -print0 | xargs -0 rm -- or find ... -exec rm -- {} + so each name stays intact.",
            },
            {
              type: "single",
              prompt: "What does `find build -delete -name '*.tmp'` do?",
              options: [
                "Deletes only the .tmp files under build",
                "Deletes everything under build, including build itself if it can",
                "Fails with an error, because -delete is only allowed as the very last expression",
                "Prints the .tmp files and asks before deleting",
              ],
              answer: 1,
              feedback: [
                "Expressions run left to right, so -delete runs before the name test ever filters anything.",
                "Correct. -delete comes first, so every entry is deleted; the -name test afterwards is irrelevant.",
                "find accepts this order without complaint, which is why it is so dangerous.",
                "find never prompts unless you use -ok instead of -exec.",
              ],
              explain: "find evaluates expressions in order. Put all tests first and -delete last, and preview with -print before using it.",
            },
          ],
          takeaways: [
            "find filters by name, type, age and size; quote -name patterns so the shell does not expand them.",
            "Use -exec ... {} + or -print0 | xargs -0 so names with spaces stay intact.",
            "Preview with -print, keep the same tests, and put -delete last.",
          ],
          resources: [
            { title: "find(1)", url: "https://man7.org/linux/man-pages/man1/find.1.html", note: "GNU find manual page" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            language: "bash",
            prompt: "This nightly script should save both the output and any errors of the backup command in backup.log, but errors keep appearing in the cron email instead. Click the faulty line.",
            code: `#!/usr/bin/env bash
cd /srv/app || exit 1
echo "backup started" >> backup.log
./backup.sh 2>&1 >> backup.log
echo "backup finished" >> backup.log`,
            answerLine: 4,
            fix: "./backup.sh >> backup.log 2>&1",
            explain: "Redirections apply left to right. 2>&1 copied stdout's destination before stdout was pointed at backup.log, so stderr still went to cron. Put the file redirection first.",
          },
          {
            type: "single",
            prompt: "You want the three most requested paths (field 7) from access.log, most frequent first. Which stages should follow `cut -d' ' -f7 access.log |`?",
            options: [
              "uniq -c | sort -rn | head -3",
              "sort | uniq -c | sort -rn | head -3",
              "sort -rn | uniq -c | head -3",
              "sort | uniq -c | sort -k2,2 | head -3",
            ],
            answer: 1,
            feedback: [
              "Without sort before uniq, repeated paths that are not adjacent are counted separately.",
              "Correct: extract, group, count, order by count, take three.",
              "Sorting paths numerically does not group them by frequency; you still need to sort by the counts afterwards.",
              "sort -k2,2 orders the counted lines by the path text, not by the counts, so you get the first three paths alphabetically.",
            ],
            explain: "The top-N recipe is extract | sort | uniq -c | sort -rn | head -N.",
          },
          {
            type: "fill",
            prompt: "Complete the command so file names with spaces survive: `find . -name '*.bak' ____ | xargs -0 rm --`",
            accept: ["-print0"],
            explain: "-print0 separates names with NUL bytes, and xargs -0 splits on them, so no name is broken apart.",
          },
          {
            type: "scenario",
            scenario: "You want the number of requests that returned any 5xx status. The status is field 9 of each line in access.log.",
            prompt: "Which command answers this correctly?",
            options: [
              "grep -c 5 access.log",
              "awk '$9 ~ /^5/' access.log | wc -l",
              "grep -c '^5' access.log",
              "awk '{ print $9 }' access.log | grep -c 500",
            ],
            answer: 1,
            feedback: [
              "This counts every line containing the digit 5 anywhere, including dates and sizes.",
              "Correct. awk prints only lines whose field 9 starts with 5, and wc -l counts them.",
              "^ anchors to the start of the line, which is the client address, not the status.",
              "This counts only status 500 and misses 502, 503 and the other server errors.",
            ],
            explain: "Test the status field itself. awk's $9 ~ /^5/ matches 500, 502, 503 and so on, and only in field 9.",
          },
          {
            type: "multi",
            prompt: "Which commands leave the original file `data.txt` unchanged? Select all that apply.",
            options: [
              "sort data.txt > sorted.txt",
              "sed 's/a/b/g' data.txt",
              "sort data.txt > data.txt",
              "grep -v '^#' data.txt | wc -l",
              "sed -i.bak 's/a/b/g' data.txt",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Correct. The output goes to a new file; data.txt is only read.",
              "Correct. Without -i, sed prints the result and does not touch the file.",
              "This truncates data.txt before sort reads it, leaving it empty.",
              "Correct. Both commands only read data.txt.",
              "This edits data.txt in place. The untouched copy is the new file, data.txt.bak.",
            ],
            explain: "Only redirecting onto the input file (or using in-place options such as sed -i) changes data.txt.",
          },
          {
            type: "order",
            prompt: "Order the stages of a pipeline that lists the client IPs (field 1) that received a 500 status, with a count for each, busiest first.",
            items: [
              "awk '$9 == 500 { print $1 }' access.log",
              "sort",
              "uniq -c",
              "sort -rn",
            ],
            explain: "Select and project with awk, group with sort, count each group with uniq -c, then order by count.",
          },
          {
            type: "single",
            prompt: "Why should `find` patterns be written as `-name '*.log'` rather than `-name *.log`?",
            options: [
              "find only understands patterns that are wrapped in quotes",
              "The shell could expand *.log in the current directory before find runs",
              "Quotes make the match case-insensitive, which catches .LOG files too",
              "Unquoted patterns make find search hidden directories it should skip",
            ],
            answer: 1,
            feedback: [
              "find never sees the quotes; the shell removes them. They only stop the shell from expanding the pattern first.",
              "Correct. If app.log exists here, the shell turns the test into -name app.log and find searches for that one name.",
              "Case-insensitive matching is -iname; quoting does not change case rules.",
              "Hidden directories are searched either way; quoting only affects shell expansion.",
            ],
            explain: "Quotes protect the pattern from the shell so that find receives *.log and applies it to every file it visits.",
          },
        ],
      },
    },
    {
      id: "users-permissions-processes",
      title: "Users, permissions and processes",
      summary: "Who can do what on a system, how permission bits and the umask work, how to inspect and stop processes with signals, and how exit codes let commands report success or failure.",
      lessons: [
        {
          id: "users-groups-sudo",
          title: "Users, groups and least privilege",
          objectives: [
            "Read user and group information with id, whoami and /etc/passwd",
            "Explain why root and sudo are powerful and how to limit their use",
            "Apply least privilege when choosing which account runs a service or script",
          ],
          body: `A web application is deployed and runs as \`root\` "to avoid permission problems". Months later, a bug in a file-upload handler lets an attacker write a file anywhere on the server. Because the process was root, "anywhere" really meant anywhere. The user a process runs as is a security decision, not a convenience setting.

## Users and groups

Every process runs as a **user** and with one or more **groups**. The kernel identifies them by number: a **UID** for the user and **GIDs** for groups. Names are just labels looked up in system files.

\`\`\`bash
$ whoami
ana
$ id
uid=1000(ana) gid=1000(ana) groups=1000(ana),27(sudo),998(docker)
\`\`\`

That output is from an Ubuntu machine; numbers and group names vary by system (macOS users typically start at UID 501). Groups let several users share access to files. Membership of powerful groups matters: on many Linux systems, members of \`sudo\` (Debian, Ubuntu) or \`wheel\` (Fedora, RHEL) may run commands as root, and membership of the \`docker\` group is effectively root-equivalent too, because it allows starting containers that mount the host filesystem.

## /etc/passwd

Local accounts are listed in \`/etc/passwd\`, one per line, with seven colon-separated fields:

\`\`\`bash
ana:x:1000:1000:Ana Silva:/home/ana:/bin/bash
www-data:x:33:33:www-data:/var/www:/usr/sbin/nologin
\`\`\`

Name, password placeholder (the real hashes live in \`/etc/shadow\`, readable only by root), UID, primary GID, a comment, home directory and login shell. A shell of \`/usr/sbin/nologin\` or \`/bin/false\` marks a **service account**: it exists so a program can own files and run processes, but nobody can log in as it. Directory services can add accounts that do not appear in this file; \`getent passwd ana\` queries all configured sources.

## root and sudo

UID 0, **root**, bypasses ordinary permission checks. That is why it is needed for installing system packages or binding to ports below 1024, and why mistakes as root are so costly.

\`sudo\` runs a single command as another user, root by default, after checking a policy in \`/etc/sudoers\`. Using \`sudo\` per command, rather than staying in a root shell, keeps privileged moments short and recorded in the system's authentication log.

\`\`\`bash
sudo apt-get update              # only this command runs as root
sudo -u postgres psql            # run as another, unprivileged account
\`\`\`

## Least privilege in practice

**Least privilege** means granting only the access a task needs:

- Run each service as its own unprivileged account (\`www-data\`, \`postgres\`, \`app\`), never as root.
- Give that account write access only to the directories it must write, such as its data and log directories.
- In containers, set a non-root user; in CI, grant tokens only the permissions a job needs.
- When something fails with "Permission denied", find out *which* access is missing and grant exactly that, rather than escalating.

:::warning A common misconception
"If a command fails with Permission denied, put \`sudo\` in front of it." Sometimes that is right, for example when installing a system package. Often it creates new problems: files created as root in your project directory that your normal user can no longer edit, or a script that now has the power to damage the whole system. Treat the error as information about *which* user needs *which* access.
:::

## Try it

If your prompt is zsh (the macOS default), type \`bash\` first.

These commands only read information and are safe on any machine:

\`\`\`bash
whoami
id
groups
getent passwd "$(whoami)" 2>/dev/null || grep "^$(whoami):" /etc/passwd
awk -F: '$3 == 0 { print $1 }' /etc/passwd          # accounts with UID 0
awk -F: '$7 !~ /(nologin|false)$/ { print $1, $7 }' /etc/passwd   # accounts with a login shell
\`\`\`

On macOS, ordinary user accounts come from the Directory Service rather than \`/etc/passwd\`, so the file lists many system accounts but not your own, and \`getent\` is not available. On a Linux machine or container, compare how many accounts have a real login shell with how many are service accounts.`,
          keyTerms: [
            { term: "UID", definition: "The numeric user ID the kernel uses for permission checks; root is UID 0." },
            { term: "Service account", definition: "A non-login account that exists only to own files and run a specific program." },
            { term: "sudo", definition: "A tool that runs one command as another user, usually root, according to a policy." },
            { term: "Least privilege", definition: "Granting each user, process or token only the access its task requires." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Audit /etc/passwd",
            prompt: `Security audits often start by parsing \`/etc/passwd\`. Write three functions that take the file's text as a string.

- \`parse_passwd(text)\` returns a list of dicts with keys \`name\`, \`uid\` (int), \`gid\` (int), \`home\` and \`shell\`. Skip blank lines and lines starting with \`#\`, and skip any line that does not have exactly 7 colon-separated fields.
- \`root_accounts(text)\` returns the names of accounts with UID 0, in file order.
- \`login_accounts(text)\` returns the names of accounts whose shell does **not** end in \`nologin\` or \`false\`, in file order.`,
            starter: `def parse_passwd(text):
    accounts = []
    return accounts


def root_accounts(text):
    return []


def login_accounts(text):
    return []
`,
            solution: `def parse_passwd(text):
    accounts = []
    for line in text.splitlines():
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        parts = line.split(":")
        if len(parts) != 7:
            continue
        accounts.append({
            "name": parts[0],
            "uid": int(parts[2]),
            "gid": int(parts[3]),
            "home": parts[5],
            "shell": parts[6],
        })
    return accounts


def root_accounts(text):
    return [a["name"] for a in parse_passwd(text) if a["uid"] == 0]


def login_accounts(text):
    return [
        a["name"]
        for a in parse_passwd(text)
        if not (a["shell"].endswith("nologin") or a["shell"].endswith("false"))
    ]
`,
            tests: [
              { name: "parses fields and types", check: `parse_passwd("ana:x:1000:1000:Ana:/home/ana:/bin/bash") == [{"name": "ana", "uid": 1000, "gid": 1000, "home": "/home/ana", "shell": "/bin/bash"}]` },
              { name: "skips comments, blanks and malformed lines", check: `len(parse_passwd("# local accounts\\n\\nbroken:line\\nroot:x:0:0:root:/root:/bin/bash")) == 1` },
              { name: "skips lines with too many fields", check: `parse_passwd("ana:x:1000:1000:Ana:/home/ana:/bin/bash:extra") == []` },
              { name: "finds every UID 0 account", check: `root_accounts("root:x:0:0:root:/root:/bin/bash\\nana:x:1000:1000::/home/ana:/bin/bash\\ntoor:x:0:0::/root:/bin/sh") == ["root", "toor"]` },
              { name: "excludes nologin and false shells", check: `login_accounts("root:x:0:0:root:/root:/bin/bash\\nwww-data:x:33:33::/var/www:/usr/sbin/nologin\\nsync:x:4:65534::/bin:/bin/false\\nana:x:1000:1000::/home/ana:/bin/zsh") == ["root", "ana"]` },
            ],
            hints: [
              "text.splitlines() gives one string per line; line.split(':') gives the fields.",
              "Convert the UID and GID with int() so comparisons with 0 work.",
              "Build root_accounts and login_accounts on top of parse_passwd so the skipping rules live in one place.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A developer's build fails with `EACCES: permission denied, open '/home/dev/app/node_modules/.cache/x'`. They run `sudo npm install`, which works. The next day, plain `npm run build` fails with a similar error on other files.",
              prompt: "What is the underlying problem?",
              options: [
                "npm needs root for builds and installs, so sudo should become the default for every npm command",
                "sudo created root-owned files in the project that the normal user can no longer modify",
                "The node_modules folder was corrupted by the failed build and has to be recreated from scratch",
                "sudo reset the permissions of the developer's own account, so later commands are denied",
              ],
              answer: 1,
              feedback: [
                "Project builds should never need root. Running everything with sudo spreads the problem and the risk.",
                "Correct. Files created under sudo belong to root, so later commands as the normal user hit permission errors. Fix ownership and stop using sudo for project commands.",
                "Recreating the folder as root would repeat the cause. The errors are about ownership, not corruption.",
                "sudo changes who runs one command, not what the developer's account may do. The new files simply belong to root.",
              ],
              explain: "Using sudo inside a user's project creates root-owned files. Restore ownership of the project to the user, then run project commands without sudo.",
            },
            {
              type: "single",
              prompt: "Which account should a public web application's process normally run as?",
              options: [
                "root, so that it can always read any configuration file it might need",
                "The deploying engineer's own account, which makes debugging much easier",
                "A dedicated unprivileged service account with a nologin shell",
                "Any account that belongs to the sudo or wheel group",
              ],
              answer: 2,
              feedback: [
                "A bug in a root process can affect the whole system. Grant access to specific files instead.",
                "A personal account usually has far more access than the service needs, including your SSH keys and other projects.",
                "Correct. A dedicated account limits what a compromised process can read or change, and nobody can log in as it.",
                "Those groups exist to grant root access, which is the opposite of what a service should have.",
              ],
              explain: "Least privilege: give each service its own account with only the file access it needs.",
            },
          ],
          takeaways: [
            "Processes run as a user and groups; the kernel checks access using numeric IDs.",
            "Use sudo for single commands that truly need root, never as a reflex fix for Permission denied.",
            "Run services as dedicated unprivileged accounts with only the access they need.",
          ],
        },
        {
          id: "file-permissions-umask",
          title: "File permissions, chmod and the umask",
          objectives: [
            "Read permission strings and convert between symbolic and octal forms",
            "Explain what read, write and execute mean for files and for directories",
            "Predict the mode of new files from a umask and choose safe modes for secrets",
          ],
          body: `A script you just wrote fails with \`Permission denied\` even though you own it. A config file containing a database password is readable by every user on the server. Both problems come down to nine bits that are easy to read once you know the pattern.

## Reading the permission string

\`\`\`bash
-rwxr-x---  1 ana  devs  2048 Dec 16 09:30 deploy.sh
\`\`\`

After the type character come three groups of three: the **owner** (\`rwx\`), the **group** (\`r-x\`) and **others** (\`---\`). Each slot is either the letter or a dash. Here the owner \`ana\` can read, write and execute; members of \`devs\` can read and execute; everyone else has no access. The kernel checks only one class: if you are the owner, only the owner bits apply, even if the group bits would allow more.

## Files versus directories

The same letters mean different things on a directory:

| Bit | On a file | On a directory |
|---|---|---|
| \`r\` | Read the contents | List the names inside |
| \`w\` | Change the contents | Create, delete or rename entries inside |
| \`x\` | Run it as a program | Enter it and access entries by name |

That table explains two surprises. Deleting a file needs write permission on the *directory*, not the file. And a directory with \`r\` but not \`x\` lets you see names but not open anything inside. In a sandbox on macOS, \`chmod 600 d\` made \`cat d/f\` fail with \`Permission denied\` while \`ls d\` still printed the name \`f\` (along with an error); with \`chmod 300 d\`, \`ls d\` failed but \`cat d/f\` worked, because the name was known.

## Octal notation

Each group of three bits is a number from 0 to 7: read is 4, write is 2, execute is 1, and you add them. \`rwx\` is 7, \`r-x\` is 5, \`r--\` is 4, \`---\` is 0. So \`rwxr-x---\` is **750**.

| Mode | Typical use |
|---|---|
| 644 | Ordinary files: owner edits, everyone reads |
| 755 | Programs and directories others may use |
| 600 | Secrets: private keys, \`.env\` files with credentials |
| 700 | Private directories such as \`~/.ssh\` |

## chmod

\`\`\`bash
chmod 600 .env                 # set all bits at once (octal)
chmod u+x deploy.sh            # add execute for the owner (symbolic)
chmod go-w shared.txt          # remove write from group and others
\`\`\`

With \`-R\`, \`chmod\` changes a directory and everything below it. A wrong path does wide damage, so this example is commented out. Check the path with \`ls\` before you use the form yourself:

\`\`\`text
# chmod -R u+rwX,go-rwx private/   (capital X adds x to directories and to files that already have an x)
\`\`\`

Symbolic mode is \`who\` (\`u\` user/owner, \`g\` group, \`o\` others, \`a\` all), an operator (\`+\`, \`-\`, \`=\`) and the bits. Ownership is changed with \`chown user:group file\`, which normally requires root.

## The umask

New files do not start at 777. Programs usually request 666 for files and 777 for directories, and the process's **umask** removes bits from that request. With the common umask \`022\`, write is removed for group and others, giving 644 files and 755 directories. With \`027\`, a real run produced:

\`\`\`bash
$ umask 027; touch f; mkdir d; ls -ld f d | cut -c1-10
drwxr-x---
-rw-r-----
\`\`\`

That is 640 for the file and 750 for the directory. The umask is a mask, not a subtraction: each bit set in the umask is cleared from the request. Set a strict umask such as \`077\` at the top of a script that writes secrets.

:::warning A common misconception
"\`chmod -R 777\` fixes permission problems." It makes every file writable, and every file and directory executable, by every user, including a compromised web process. It hides the real question (which user needs which access?) and creates a security hole. Fix the owner with \`chown\`, or grant the one missing bit to the right class.
:::

## Try it

If your prompt is zsh (the macOS default), type \`bash\` first.

\`\`\`bash
cd "$(mktemp -d)"
printf '#!/bin/sh\\necho deployed\\n' > deploy.sh
./deploy.sh                    # Permission denied: no x bit yet
chmod u+x deploy.sh && ./deploy.sh
touch .env && chmod 600 .env && ls -l .env
(umask 077; touch secret.txt; ls -l secret.txt)
\`\`\`

The parentheses run the commands in a **subshell**, so the stricter umask does not stick to your interactive session.`,
          keyTerms: [
            { term: "Permission string", definition: "The ten-character field from ls -l, such as -rw-r--r--: a type, then owner, group and other permissions." },
            { term: "Octal mode", definition: "Permissions written as three digits where read=4, write=2 and execute=1 are added per class, such as 640." },
            { term: "umask", definition: "Bits removed from the permissions programs request when creating files and directories." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Permission converter and umask calculator",
            prompt: `Write three functions that work with three-digit octal modes as strings.

- \`toSymbolic("754")\` returns \`"rwxr-xr--"\`.
- \`toOctal("rw-r-----")\` returns \`"640"\`.
- \`applyUmask(requested, umask)\` returns the resulting mode, for example \`applyUmask("666", "027")\` is \`"640"\`. Remember the umask *clears* bits; it does not subtract digits.`,
            starter: `function toSymbolic(octal) {
  return "";
}

function toOctal(symbolic) {
  return "";
}

function applyUmask(requested, umask) {
  return requested;
}`,
            solution: `function toSymbolic(octal) {
  return octal
    .split("")
    .map((d) => {
      const n = Number(d);
      return (n & 4 ? "r" : "-") + (n & 2 ? "w" : "-") + (n & 1 ? "x" : "-");
    })
    .join("");
}

function toOctal(symbolic) {
  let out = "";
  for (let i = 0; i < 9; i += 3) {
    const part = symbolic.slice(i, i + 3);
    const n = (part[0] === "r" ? 4 : 0) + (part[1] === "w" ? 2 : 0) + (part[2] === "x" ? 1 : 0);
    out += String(n);
  }
  return out;
}

function applyUmask(requested, umask) {
  let out = "";
  for (let i = 0; i < 3; i++) {
    out += String(Number(requested[i]) & ~Number(umask[i]) & 7);
  }
  return out;
}`,
            tests: [
              { name: "octal to symbolic", check: `toSymbolic("754") === "rwxr-xr--" && toSymbolic("600") === "rw-------"` },
              { name: "symbolic to octal", check: `toOctal("rw-r-----") === "640" && toOctal("rwxr-xr-x") === "755"` },
              { name: "round trip", check: `toOctal(toSymbolic("751")) === "751"` },
              { name: "common umask on files and directories", check: `applyUmask("666", "022") === "644" && applyUmask("777", "022") === "755"` },
              { name: "umask clears bits rather than subtracting", check: `applyUmask("666", "027") === "640" && applyUmask("666", "077") === "600"` },
              { name: "umask bits not in the request change nothing", check: `applyUmask("644", "033") === "644"` },
            ],
            hints: [
              "Use the bitwise AND operator: n & 4 is non-zero when the read bit is set.",
              "Clearing bits is requested & ~umask. Mask with & 7 to keep the result to three bits.",
              "Subtraction gives the wrong answer when the umask has a bit the request does not: 6 - 7 is negative, but 6 & ~7 is 0.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A file is `-rw-r-----` and owned by `ana:devs`. User `ben`, a member of `devs`, runs `echo x >> file`. What happens?",
              options: [
                "It succeeds: ben belongs to the file's group",
                "It fails: the group may read but not write",
                "It succeeds: others have no restrictions",
                "It fails: only root may append to files",
              ],
              answer: 1,
              feedback: [
                "Group membership gives ben the group bits, which are r-- here: read only.",
                "Correct. ben matches the group class, whose bits are r--, so writing is denied.",
                "Others have --- here, and ben is checked as group anyway.",
                "Any user with the w bit in their class may append; root is not required.",
              ],
              explain: "The kernel picks one class (owner, group or others) and applies only its bits. ben's class is group, which has read only.",
            },
            {
              type: "scenario",
              scenario: "A deployment writes `config/.env` containing an API key. `ls -l` shows `-rw-r--r--`. The server has several other user accounts.",
              prompt: "What is the most appropriate fix?",
              options: [
                "chmod 777 config/.env so the deploy step can never fail on it again",
                "chmod 600 config/.env, and set umask 077 before the deploy writes it",
                "chmod 644 config/.env, which is the normal and expected mode for configuration",
                "chmod 400 on the config directory itself so that nobody else can enter it",
              ],
              answer: 1,
              feedback: [
                "This makes the secret readable and writable by every account on the server.",
                "Correct. 600 limits access to the owner, and a strict umask ensures the file is never created readable in the first place.",
                "644 is the current mode, which lets every user on the server read the API key.",
                "Without x, even the owner cannot open files inside the directory, which breaks the application.",
              ],
              explain: "Secrets should be owner-only (600) from the moment they are created. A umask of 077 in the deploy script prevents a window where the file is world-readable.",
            },
          ],
          takeaways: [
            "rwx per owner, group and others; read=4, write=2, execute=1, so rw-r----- is 640.",
            "On directories, x means enter and w means create or delete entries.",
            "Secrets are 600 and private directories 700; never fix problems with chmod 777.",
          ],
          resources: [
            { title: "chmod(1)", url: "https://man7.org/linux/man-pages/man1/chmod.1.html", note: "Symbolic and numeric modes" },
            { title: "umask(2)", url: "https://man7.org/linux/man-pages/man2/umask.2.html", note: "How the file mode creation mask is applied" },
          ],
        },
        {
          id: "processes-and-signals",
          title: "Processes, jobs and signals",
          objectives: [
            "Inspect running processes with ps and top and identify parent-child relationships",
            "Run, list and control background jobs",
            "Choose between SIGTERM, SIGINT and SIGKILL and explain the consequences",
          ],
          body: `A local development server will not start because "address already in use". An earlier copy is still running somewhere, perhaps in a terminal tab you closed. To fix it you need to find the process and ask it to stop, ideally in a way that lets it clean up.

## What a process is

A **process** is a running program: its code, memory, open files, current directory, environment and the user it runs as. Each has a **PID** (process ID) and a **PPID**, the PID of the parent that started it. When you type a command, your shell is the parent.

\`\`\`bash
ps -o pid,ppid,stat,comm         # processes started from this terminal
ps aux | grep '[n]ode'           # every process, filtered for node
top                              # live view; press q to quit
\`\`\`

\`ps aux\` works on both Linux and macOS. The \`[n]ode\` trick stops \`grep\` from matching its own command line, because the pattern matches the text \`node\`, while \`grep\`'s own command line contains \`[n]ode\`. \`pgrep -fl node\` is a tidier alternative on both systems. On Linux, \`/proc/<PID>/\` exposes details such as the command line and open files.

## Foreground and background jobs

\`\`\`bash
sleep 300 &        # start in the background; the shell prints the job number and PID
jobs               # list this shell's jobs
fg %1              # bring job 1 to the foreground
# Ctrl-Z           # suspend the foreground job
bg %1              # let a suspended job continue in the background
\`\`\`

\`$!\` holds the PID of the most recent background job, which scripts use to stop what they started. Jobs belong to the shell: closing the terminal usually sends them the hang-up signal, \`SIGHUP\`. \`nohup command &\` ignores that signal, but for real services you should use a service manager (Module 5) or a terminal multiplexer such as \`tmux\`.

## Signals

A **signal** is a small asynchronous message delivered by the kernel. The ones you will use:

| Signal | Number | Sent by | Default effect |
|---|---|---|---|
| \`SIGINT\` | 2 | Ctrl-C | Interrupt; programs may clean up |
| \`SIGTERM\` | 15 | \`kill PID\` (the default) | Polite request to terminate |
| \`SIGKILL\` | 9 | \`kill -9 PID\` | Immediate termination; cannot be caught |
| \`SIGHUP\` | 1 | Terminal closing | Hang up; daemons often reload config |
| \`SIGTSTP\` | 20 on Linux, 18 on macOS | Ctrl-Z | Suspend |

Numbers for some signals differ between systems, which is one reason to use names: \`kill -TERM 4321\`, \`kill -s TERM 4321\`.

Well-written programs catch \`SIGTERM\` and \`SIGINT\` to finish writing files, close database connections and remove temporary files. \`SIGKILL\` gives them no chance: the process disappears mid-operation, which can leave corrupted output, stale lock files and half-finished transactions.

When a process is ended by a signal, the shell reports an exit status of 128 plus the signal number. In a real run, \`sleep 300 & kill $!; wait $!; echo $?\` printed \`143\` (128 + 15), and the same with \`kill -9\` printed \`137\` (128 + 9). You will see 137 in container platforms when a process was killed, often for using too much memory.

## Scripts can clean up too

\`\`\`bash
#!/usr/bin/env bash
tmp=$(mktemp -d)
trap 'rm -rf -- "$tmp"' EXIT     # runs however the script exits, including after SIGINT or SIGTERM
\`\`\`

\`trap\` registers a command to run when the shell receives a signal or, with \`EXIT\`, when it exits for any reason except \`SIGKILL\`.

:::warning A common misconception
"\`kill -9\` is the reliable way to stop a process." It is the *last resort*. Send \`SIGTERM\` first and give the process a few seconds; use \`SIGKILL\` only if it does not exit. Reaching for \`-9\` first trades a slow shutdown for possible data loss and a mess to clean up.
:::

## Try it

If your prompt is zsh (the macOS default), type \`bash\` first.

\`\`\`bash
sleep 300 &
jobs
ps -o pid,ppid,comm -p $!       # the parent is your shell
kill $!                         # SIGTERM
wait $!; echo "exit status: $?"  # 143
\`\`\`

Then start \`sleep 300\` in the foreground, press Ctrl-Z, run \`jobs\`, \`bg\`, and finally \`kill %1\`.`,
          keyTerms: [
            { term: "PID", definition: "The process ID, a number the kernel assigns to each running process." },
            { term: "Job", definition: "A command or pipeline started from an interactive shell and managed with jobs, fg and bg." },
            { term: "SIGTERM", definition: "Signal 15, the default from kill: a request to terminate that a program can handle." },
            { term: "SIGKILL", definition: "Signal 9: immediate termination that cannot be caught, blocked or cleaned up after." },
          ],
          exercise: {
            type: "match",
            title: "Signals and their effects",
            prompt: "Match each situation to the signal involved.",
            pairs: [
              ["You press Ctrl-C in the terminal", "SIGINT"],
              ["You run kill 4321 with no options", "SIGTERM"],
              ["A process must stop and cannot run any cleanup code", "SIGKILL"],
              ["You close the terminal window running a dev server", "SIGHUP"],
              ["You press Ctrl-Z to pause a long command", "SIGTSTP"],
            ],
            explain: "Ctrl-C sends SIGINT and Ctrl-Z sends SIGTSTP to the foreground job. kill defaults to SIGTERM. SIGKILL cannot be handled, so no cleanup runs. Closing a terminal sends SIGHUP to its shell and jobs.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A data import process is not responding to requests. A colleague suggests `kill -9` on its PID straight away.",
              prompt: "What should you do first?",
              options: [
                "Send kill -9 at once, as SIGKILL is the only signal that a hung process will still obey",
                "Send SIGTERM, wait a few seconds, and use SIGKILL only if it is still running",
                "Reboot the server, since a reboot is the only reliable way to stop a hung process",
                "Send SIGHUP, as it forces the process to restart cleanly from scratch",
              ],
              answer: 1,
              feedback: [
                "Many apparently hung processes still handle SIGTERM. Killing an import with -9 can leave half-written data.",
                "Correct. SIGTERM gives the program a chance to stop cleanly; SIGKILL is the fallback.",
                "A reboot affects everything on the machine and gives the import no more chance to clean up than SIGKILL.",
                "SIGHUP's meaning depends on the program: many terminate, some reload configuration, and none are forced to restart.",
              ],
              explain: "Escalate: SIGTERM first, then SIGKILL after a timeout. Service managers and container platforms do exactly this when stopping things.",
            },
            {
              type: "fill",
              prompt: "A container exits with status 137. That is 128 plus signal number ____, which is SIGKILL.",
              accept: ["9"],
              explain: "Shells and most platforms report death by signal as 128 + the signal number; 137 - 128 = 9, SIGKILL.",
            },
          ],
          takeaways: [
            "Each process has a PID, a parent, a user and its own environment; ps and top show them.",
            "Stop processes with SIGTERM first and SIGKILL only as a last resort.",
            "An exit status of 128 + n means the process was ended by signal n, for example 143 and 137.",
          ],
          resources: [
            { title: "signal(7)", url: "https://man7.org/linux/man-pages/man7/signal.7.html", note: "Overview of Linux signals and default actions" },
          ],
        },
        {
          id: "exit-codes-and-chaining",
          title: "Exit codes and chaining commands",
          objectives: [
            "Read and use exit statuses with $?",
            "Predict which commands run in a chain built with &&, || and ;",
            "Explain how a pipeline's exit status is decided and how pipefail changes it",
          ],
          body: `A deploy pipeline runs \`npm test; npm run deploy\`. Tests fail, and the broken code is deployed anyway. One character, \`;\` instead of \`&&\`, decided that. Exit codes are how programs tell the shell, CI systems and each other whether they succeeded.

## Exit status

Every command finishes with an **exit status** from 0 to 255. The convention is simple: **0 means success** and anything else means failure. The special parameter \`$?\` holds the status of the most recent command.

\`\`\`bash
$ ls /etc/hosts > /dev/null; echo $?
0
$ ls /nope 2> /dev/null; echo $?     # 1 on macOS, 2 on Linux
1
\`\`\`

Some values have conventional meanings that help when you read logs:

| Status | Usual meaning |
|---|---|
| 0 | Success |
| 1 | General failure |
| 2 | Incorrect usage, such as a bad option (for many tools and bash builtins), or a serious error (GNU \`ls\`, \`grep\`) |
| 126 | Found but not executable (for example, missing x bit) |
| 127 | Command not found |
| 128 + n | Killed by signal n (130 for Ctrl-C, 143 for SIGTERM) |

\`grep\` is a useful exception to remember: it returns 1 when nothing matched, which is not an error, and 2 for real errors. Read a tool's EXIT STATUS section in its manual before treating 1 as a failure.

## Chaining

- \`a ; b\` runs \`b\` always.
- \`a && b\` runs \`b\` only if \`a\` succeeded (status 0).
- \`a || b\` runs \`b\` only if \`a\` failed (status not 0).
- \`! a\` runs \`a\` and inverts its status.

\`&&\` and \`||\` have *equal* precedence and are evaluated left to right. Each operator looks at the status of whatever ran most recently; a command that was skipped leaves the previous status in place. Work through \`false || echo a && echo b\`: \`false\` fails, so \`echo a\` runs and succeeds, so \`echo b\` runs. A real run prints \`a\` then \`b\`.

## The A && B || C trap

\`\`\`bash
make build && echo "built" || echo "build failed"
\`\`\`

This looks like if-then-else, but it is not. If \`make build\` succeeds and then \`echo "built"\` fails (for example, because stdout is a closed pipe), the "failed" message runs too. For real branching, use \`if\`:

\`\`\`bash
if make build; then
  echo "built"
else
  echo "build failed" >&2
  exit 1
fi
\`\`\`

\`if\` tests the exit status of a command directly. You do not need \`[ $? -eq 0 ]\` after running something; write \`if grep -q ERROR app.log; then ...\`.

## Pipelines

By default the status of a pipeline is the status of its **last** command:

\`\`\`bash
$ false | true; echo $?
0
$ set -o pipefail; false | true; echo $?
1
\`\`\`

With \`pipefail\`, the pipeline fails if any stage fails (it reports the last non-zero status). This matters for commands like \`curl ... | tar -xz\` or \`cut -f1 missing.log | sort\`, where an early failure is otherwise masked by a successful final stage. Module 4 makes \`pipefail\` part of every script.

:::warning A common misconception
"A script that printed an error message has failed." CI systems and other scripts look only at the exit status. A script that prints \`ERROR: tests failed\` and then reaches its end returns the status of its last command, often 0, and the pipeline goes green. Exit explicitly with a non-zero status when something goes wrong: \`echo "tests failed" >&2; exit 1\`.
:::

## Try it

If your prompt is zsh (the macOS default), type \`bash\` first.

\`\`\`bash
true; echo $?
false; echo $?
nosuchcommand; echo $?            # 127
false && echo "not printed"; echo "status: $?"
grep -q root /etc/passwd && echo "found root"
false | true; echo $?
bash -c 'set -o pipefail; false | true; echo $?'
\`\`\`

The last line starts a separate bash so that \`pipefail\` does not stay switched on in your interactive shell.`,
          keyTerms: [
            { term: "$?", definition: "A special parameter holding the exit status of the most recently completed command." },
            { term: "&&", definition: "Runs the next command only if the previous one succeeded." },
            { term: "||", definition: "Runs the next command only if the previous one failed." },
            { term: "pipefail", definition: "A bash option that makes a pipeline fail if any of its commands fails." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Evaluate a command chain",
            prompt: `Model how the shell runs a chain like \`build && test || notify\`. The chain is an array alternating between steps and operators:

\`\`\`javascript
[{ cmd: "build", status: 0 }, "&&", { cmd: "test", status: 1 }, "||", { cmd: "notify", status: 0 }]
\`\`\`

Write \`runChain(chain)\` that returns \`{ ran: [...names of steps that ran], status: finalStatus }\`.

- The first step always runs.
- \`;\` always runs the next step. \`&&\` runs it only if the current status is 0. \`||\` runs it only if the current status is not 0.
- A skipped step does not change the current status.
- Operators are evaluated left to right with equal precedence, exactly like bash.`,
            starter: `function runChain(chain) {
  const ran = [];
  let status = 0;
  // walk the array: steps at even indexes, operators at odd indexes
  return { ran, status };
}`,
            solution: `function runChain(chain) {
  const ran = [chain[0].cmd];
  let status = chain[0].status;
  for (let i = 1; i < chain.length; i += 2) {
    const op = chain[i];
    const step = chain[i + 1];
    const shouldRun = op === ";" || (op === "&&" && status === 0) || (op === "||" && status !== 0);
    if (shouldRun) {
      ran.push(step.cmd);
      status = step.status;
    }
  }
  return { ran, status };
}`,
            tests: [
              { name: "&& stops after a failure", check: `JSON.stringify(runChain([{ cmd: "test", status: 1 }, "&&", { cmd: "deploy", status: 0 }])) === JSON.stringify({ ran: ["test"], status: 1 })` },
              { name: "; always continues", check: `JSON.stringify(runChain([{ cmd: "test", status: 1 }, ";", { cmd: "deploy", status: 0 }])) === JSON.stringify({ ran: ["test", "deploy"], status: 0 })` },
              { name: "|| runs the fallback", check: `JSON.stringify(runChain([{ cmd: "build", status: 0 }, "&&", { cmd: "test", status: 1 }, "||", { cmd: "notify", status: 0 }])) === JSON.stringify({ ran: ["build", "test", "notify"], status: 0 })` },
              { name: "false || echo a && echo b runs both echoes", check: `runChain([{ cmd: "false", status: 1 }, "||", { cmd: "echo a", status: 0 }, "&&", { cmd: "echo b", status: 0 }]).ran.length === 3` },
              { name: "skipped steps keep the previous status", check: `JSON.stringify(runChain([{ cmd: "lint", status: 2 }, "&&", { cmd: "test", status: 0 }, "&&", { cmd: "deploy", status: 0 }])) === JSON.stringify({ ran: ["lint"], status: 2 })` },
              { name: "A && B || C runs C when B fails", check: `runChain([{ cmd: "make", status: 0 }, "&&", { cmd: "echo built", status: 1 }, "||", { cmd: "echo failed", status: 0 }]).ran.includes("echo failed")` },
              { name: "a skipped && step does not end the chain", check: `JSON.stringify(runChain([{ cmd: "false", status: 1 }, "&&", { cmd: "one", status: 0 }, "||", { cmd: "two", status: 0 }])) === JSON.stringify({ ran: ["false", "two"], status: 0 })` },
              { name: "a skipped || step does not end the chain", check: `JSON.stringify(runChain([{ cmd: "true", status: 0 }, "||", { cmd: "one", status: 0 }, "&&", { cmd: "two", status: 3 }])) === JSON.stringify({ ran: ["true", "two"], status: 3 })` },
            ],
            hints: [
              "Start with the first step's status, then loop i = 1, 3, 5... where chain[i] is the operator and chain[i + 1] the next step.",
              "Only update status when a step actually runs.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "In bash, what does `false && echo one || echo two` print?",
              options: [
                "one",
                "two",
                "one, then two",
                "Nothing at all",
              ],
              answer: 1,
              feedback: [
                "echo one is skipped because false failed and && needs success.",
                "Correct. false fails, so echo one is skipped; the status is still non-zero, so || runs echo two.",
                "echo one never runs, so only one line can be printed.",
                "|| sees the failure that the skipped && step left behind and runs echo two.",
              ],
              explain: "Operators are evaluated left to right. A skipped command leaves the previous status unchanged, so || still sees false's failure.",
            },
            {
              type: "scenario",
              scenario: "A CI step runs `./run-tests.sh | tee test-output.txt`. run-tests.sh exits with status 1 when tests fail, yet the step is marked as passed.",
              prompt: "Why, and what fixes it?",
              options: [
                "tee resets the exit code of whatever it reads from; use cat instead",
                "The pipeline's status is tee's status; set -o pipefail makes the test failure count",
                "CI systems ignore exit codes in pipelines; add an explicit exit 1 after tee",
                "run-tests.sh should print FAILED in capitals so that the CI system notices it",
              ],
              answer: 1,
              feedback: [
                "tee does not change anyone's status; the issue is which stage's status the shell reports. cat would have the same problem.",
                "Correct. Without pipefail, only tee's successful status is reported. With it, the failing first stage makes the pipeline fail.",
                "CI uses the exit status the shell gives it. An unconditional exit 1 would fail even passing runs.",
                "CI systems decide pass or fail from exit statuses, not from words in the output.",
              ],
              explain: "A pipeline reports its last command's status unless pipefail is set. Some CI configurations enable it for you (GitHub Actions does when a step sets shell: bash explicitly), but scripts should set it themselves.",
            },
          ],
          takeaways: [
            "0 means success; 126, 127 and 128 + n have conventional meanings worth recognising.",
            "Use && to continue only on success and if/else for real branching; never rely on A && B || C.",
            "A pipeline reports its last command's status unless set -o pipefail is enabled.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "fill",
            prompt: "The permission string `rwxr-x---` in octal is ____.",
            accept: ["750", "0750"],
            explain: "Owner rwx = 4+2+1 = 7, group r-x = 4+1 = 5, others --- = 0.",
          },
          {
            type: "single",
            prompt: "Your umask is 027. A program creates a directory, requesting mode 777. What mode does the directory get?",
            options: [
              "750",
              "755",
              "740",
              "777",
            ],
            answer: 0,
            feedback: [
              "Correct. 7 & ~0 = 7, 7 & ~2 = 5, 7 & ~7 = 0.",
              "That would be the result of umask 022. 027 also removes all access for others.",
              "Removing 2 from the group's 7 leaves 5 (r-x), not 4.",
              "The umask applies to newly created directories as well as files, so some bits are cleared.",
            ],
            explain: "Each bit set in the umask is cleared from the request: 777 with 027 cleared gives 750.",
          },
          {
            type: "scenario",
            scenario: "User `deploy` owns `/srv/app/releases` with mode `drwxr-xr-x`. User `ci` needs to delete old files inside it. The files themselves are `-rw-rw-rw-`.",
            prompt: "Why does `rm` as `ci` fail, and what is the least-privilege fix?",
            options: [
              "The files need mode 777, so chmod them recursively to give everyone full access",
              "Deleting needs write on the directory; grant a shared group write access to it",
              "rm always needs root inside /srv, so give ci passwordless sudo for all commands",
              "The files are owned by deploy, so ci must first chown them to itself before rm",
            ],
            answer: 1,
            feedback: [
              "File permissions do not control deletion, and 777 opens the files to every user.",
              "Correct. Removing an entry changes the directory, so ci needs w (and x) on releases, for example through a group shared with deploy.",
              "Blanket sudo gives ci the power to change anything on the system to solve one narrow problem.",
              "Only root can give files away with chown, and ownership of the files is not what blocks deletion.",
            ],
            explain: "Creating, deleting and renaming entries are operations on the directory. Grant the directory's write bit to a group that both accounts share.",
          },
          {
            type: "single",
            prompt: "A script ends with `echo \"Deploy failed\"` inside its error branch and no `exit` statement. What exit status does the script return after taking that branch?",
            options: [
              "1, the usual status for a failure",
              "0, the status of the successful echo",
              "2, the status of the failed deploy step",
              "127, the status of a missing command",
            ],
            answer: 1,
            feedback: [
              "The shell does not read messages. The script returns the status of the last command it ran.",
              "Correct. The last command was echo, which succeeded, so the script reports success.",
              "The failing step's status was overwritten by every command that ran afterwards.",
              "127 means a command was not found, which is not what happened here.",
            ],
            explain: "Without an explicit exit, a script returns the status of its last command. Add exit 1 after reporting an error.",
          },
          {
            type: "order",
            prompt: "Put these steps in order to stop a misbehaving process gracefully.",
            items: [
              "Find its PID with pgrep -fl or ps aux",
              "Send SIGTERM with kill PID",
              "Wait a few seconds and check whether it is still running",
              "Send SIGKILL with kill -9 PID only if it is still running",
            ],
            explain: "Identify the process, ask it politely to stop, give it time to clean up, and only then force it.",
          },
          {
            type: "multi",
            prompt: "Which of these exit statuses usually indicate that something went wrong? Select all that apply.",
            options: [
              "127 after running a script",
              "0 after running make",
              "137 after a nightly batch job",
              "1 from grep -q when nothing matched",
              "143 after you stop a server with kill",
            ],
            answers: [0, 2],
            feedback: [
              "Correct. 127 means a command was not found, often a missing tool or a typo.",
              "0 is success.",
              "Correct. 137 is 128 + 9: something killed the job with SIGKILL, often for using too much memory, before it could finish.",
              "For grep, 1 simply means no match. It is an answer, not an error.",
              "143 is 128 + 15, ended by SIGTERM. You asked the server to stop, and that is how a requested stop is reported.",
            ],
            explain: "127 means not found, and 137 means killed by SIGKILL. 0 is success, grep's 1 means no match, and 143 is the normal result of a SIGTERM you sent yourself. A status needs its context.",
          },
          {
            type: "debug",
            language: "bash",
            prompt: "This CI script should stop and fail the job if the tests fail. Instead, broken builds are deployed. Click the faulty line.",
            code: `#!/usr/bin/env bash
npm ci || exit 1
npm run lint || exit 1
npm test; ./deploy.sh
echo "pipeline complete"`,
            answerLine: 4,
            fix: "npm test || exit 1; ./deploy.sh || exit 1",
            explain: "; runs deploy.sh whatever npm test returned. Guard each step with || exit 1, as the lines above do, so a failure stops the job.",
          },
        ],
      },
    },
    {
      id: "shell-scripting",
      title: "Shell scripting for automation",
      summary: "Turn command sequences into reliable scripts: variables and quoting, conditionals and loops, functions and argument parsing, strict mode and its caveats, and scripts that are safe to run twice.",
      lessons: [
        {
          id: "scripts-variables-quoting",
          title: "Scripts, variables and quoting",
          objectives: [
            "Create and run an executable script with a shebang line",
            "Assign and expand variables, including defaults and path trimming",
            "Explain word splitting and quote every expansion by default",
          ],
          body: `You have typed the same five commands to rotate a log every Friday. Putting them in a file makes the task repeatable, reviewable and runnable by a scheduler or CI job. Most script bugs, though, come from one topic beginners skip: how the shell expands and splits variables.

## A first script

\`\`\`bash
#!/usr/bin/env bash
# rotate.sh: compress the current log and start a new one
log_dir="/srv/app/logs"
stamp=$(date +%Y-%m-%dT%H%M%S)
archive="$log_dir/app-$stamp.log.gz"
if [ -e "$archive" ]; then
  echo "$archive already exists" >&2
  exit 1
fi
if ! gzip -c "$log_dir/app.log" > "$archive"; then
  echo "compression failed; app.log left untouched, ignore $archive" >&2
  exit 1
fi
: > "$log_dir/app.log" || exit 1
echo "rotated to \${archive##*/}"
\`\`\`

The first line, the **shebang**, tells the kernel which interpreter to run. \`#!/usr/bin/env bash\` finds bash on \`PATH\`, which works on systems where bash is not at \`/bin/bash\`. Make the file executable once with \`chmod u+x rotate.sh\` and run it as \`./rotate.sh\`. You can also run \`bash rotate.sh\`, which ignores the shebang and the execute bit. \`: > file\` truncates a file to zero length; \`:\` is a builtin that does nothing and succeeds.

The two \`if\` blocks protect the data, and the next lesson explains their syntax. The time in the name means a second run on the same day does not overwrite the first archive, and \`[ -e ]\` stops the script if the name is somehow taken. If \`gzip\` fails, for example because the disk is full, the script stops before it empties the log. Lines the application writes between compressing and emptying the log can still be lost, which is one reason production servers use a dedicated tool such as \`logrotate\`.

## Variables

\`\`\`bash
name="web-01"          # no spaces around =
echo "$name"           # expand with $
echo "\${name}-backup"  # braces separate the name from following text
count=$((count + 1))   # arithmetic expansion
today=$(date +%F)      # command substitution
\`\`\`

\`name = "web-01"\` (with spaces) is a classic error: the shell runs a command called \`name\` with two arguments. Shell variables are strings; \`$(( ))\` does integer arithmetic.

**Parameter expansion** can transform values without calling other programs. These came from a real run with \`path=/var/log/app/error.log\`:

| Expression | Result | Meaning |
|---|---|---|
| \`\${path##*/}\` | \`error.log\` | Remove the longest match of \`*/\` from the front (like basename) |
| \`\${path%/*}\` | \`/var/log/app\` | Remove the shortest match of \`/*\` from the end (like dirname) |
| \`\${path%.log}.gz\` | \`/var/log/app/error.gz\` | Swap an extension |
| \`\${PORT:-8080}\` | \`8080\` if PORT is unset or empty | Default value |
| \`\${TOKEN:?}\` | stops the script if TOKEN is unset or empty | Required value |

## Word splitting: why you quote

After expanding an **unquoted** variable, the shell splits the result on spaces, tabs and newlines and then expands any glob characters in it. Quoting with double quotes prevents both:

\`\`\`bash
file="quarterly report.txt"
ls $file        # ls receives two arguments: quarterly, report.txt
ls "$file"      # ls receives one argument: quarterly report.txt
\`\`\`

With \`rm\` in place of \`ls\`, the first form would try to delete two other files.

The rule that prevents most bugs: **double-quote every expansion**, \`"$var"\` and \`"$(cmd)"\`, unless you specifically want splitting. \`"$@"\` expands to all of a script's arguments, each one kept intact; \`$*\` and unquoted \`$@\` re-split them.

Single quotes make everything literal, including \`$\`. Use them for fixed strings such as \`awk\` programs and \`grep\` patterns; use double quotes when you need a variable's value.

:::warning A common misconception
"Quotes are only needed when a value contains spaces." The value you test with today may not have spaces, but a user's home directory, an uploaded file name or an empty variable will eventually arrive. An unquoted empty variable vanishes entirely, which shifts arguments and can turn \`rm -rf "$dir/"*\`-style commands dangerous. Quoting by default costs nothing. Static analysis tools such as ShellCheck flag unquoted expansions for this reason.
:::

## Seeing what the shell really runs

When a script misbehaves, run it with tracing: \`bash -x ./rotate.sh\`. Before each command, bash prints the command *after* expansion, prefixed with \`+\`. You see exactly which arguments \`gzip\` received, which is the fastest way to spot a missing quote or an empty variable. Inside a script, \`set -x\` turns tracing on from that point and \`set +x\` turns it off. Be careful in CI: tracing prints variable values, so never enable it around commands that handle secrets.

## Try it

If your prompt is zsh (the macOS default), type \`bash\` first.

\`\`\`bash
cd "$(mktemp -d)"
cat > greet.sh <<'EOF'
#!/usr/bin/env bash
who="\${1:-world}"
echo "Hello, $who"
echo "You passed $# argument(s)"
EOF
chmod u+x greet.sh
./greet.sh
./greet.sh "Ana Silva"
./greet.sh Ana Silva
\`\`\`

\`$1\` is the first argument and \`$#\` the number of arguments. Compare the last two runs: quoting at the *call site* decides how many arguments the script receives.`,
          keyTerms: [
            { term: "Shebang", definition: "The #! first line of a script naming the interpreter that should run it." },
            { term: "Parameter expansion", definition: "The ${...} forms that read and transform variables, such as ${var:-default} and ${path##*/}." },
            { term: "Word splitting", definition: "The shell's splitting of unquoted expansion results on whitespace into separate arguments." },
            { term: "\"$@\"", definition: "All of a script's or function's arguments, each preserved as a separate word." },
          ],
          exercise: {
            type: "predict",
            title: "Quoted versus unquoted loops",
            language: "bash",
            code: `file="quarterly report.txt"
for word in $file; do echo "[$word]"; done
for word in "$file"; do echo "[$word]"; done`,
            prompt: "What do these lines print, in order?",
            accept: ["[quarterly]\n[report.txt]\n[quarterly report.txt]", "[quarterly] [report.txt] [quarterly report.txt]"],
            explain: "Unquoted, $file is split on the space, so the first loop runs twice. Quoted, it stays one word, so the second loop runs once with the whole name.",
          },
          check: [
            {
              type: "single",
              prompt: "A script contains `backup_dir = /srv/backups`. What happens when it runs?",
              options: [
                "backup_dir is set to /srv/backups, as spaces around = are ignored",
                "The shell tries to run a command named backup_dir with two arguments",
                "backup_dir is set to an empty string and the path is ignored",
                "bash treats the line as a comparison and returns true or false",
              ],
              answer: 1,
              feedback: [
                "Assignments must have no spaces around =. With spaces, it is not an assignment at all.",
                "Correct. The line is parsed as the command backup_dir with arguments = and /srv/backups, usually giving command not found.",
                "No assignment happens, so the variable keeps whatever value it had, usually none.",
                "Comparisons need test, [ ] or [[ ]]. A bare line is always a command.",
              ],
              explain: "Shell assignments are written name=value with no spaces. Anything else is parsed as a command.",
            },
            {
              type: "code",
              language: "text",
              prompt: "Complete the expansion so that `log` holds just the file name, without its directory, when `path=/var/log/app/error.log`: `log=\"${path____}\"`",
              code: "log=\"${path____}\"",
              accept: ["##*/"],
              explain: "${path##*/} removes the longest prefix matching */, leaving error.log, the same result as basename.",
            },
          ],
          takeaways: [
            "Start scripts with #!/usr/bin/env bash and make them executable with chmod u+x.",
            "Assign with name=value (no spaces) and transform values with parameter expansion.",
            "Double-quote every expansion, and pass arguments on with \"$@\".",
          ],
        },
        {
          id: "conditionals-and-loops",
          title: "Conditionals, tests and loops",
          objectives: [
            "Write if and case statements using test, [ ] and [[ ]] correctly",
            "Distinguish string comparisons from numeric comparisons",
            "Loop over files and over lines of input safely",
          ],
          body: `A health-check script should restart a service only if its PID file exists and the process is not running, and it should process every line of a host list, even lines with spaces. This lesson covers the decisions and repetition that turn a list of commands into a program.

## if tests exit statuses

\`if\` runs a command and takes the \`then\` branch when that command exits with 0. The commands \`test\` and its synonym \`[\` exist to produce exit statuses from comparisons:

\`\`\`bash
if [ -f /srv/app/app.pid ]; then
  echo "pid file exists"
elif [ -d /srv/app ]; then
  echo "app directory exists, no pid file"
else
  echo "app is not installed" >&2
fi
\`\`\`

A PID file can outlive its process, so its existence proves nothing. To ask whether the process is alive, use \`kill -0\`, which sends no signal and only reports through its exit status:

\`\`\`bash
pid=$(cat /srv/app/app.pid)
if kill -0 "$pid" 2>/dev/null; then
  echo "running"
else
  echo "not running, or owned by another user"
fi
\`\`\`

\`kill -0\` also fails when the process belongs to another user, so run this check as the service's own account, or as root, before you let a script restart anything.

\`[\` is a command, so spaces around the brackets are required: \`[-f file]\` fails with "command not found". Common tests:

| Test | True when |
|---|---|
| \`-f path\` / \`-d path\` / \`-e path\` | regular file / directory / anything exists |
| \`-r\`, \`-w\`, \`-x path\` | readable, writable, executable by you |
| \`-z "$s"\` / \`-n "$s"\` | string is empty / not empty |
| \`"$a" = "$b"\` / \`"$a" != "$b"\` | strings are equal / differ |
| \`"$x" -eq 3\`, \`-ne\`, \`-lt\`, \`-le\`, \`-gt\`, \`-ge\` | integer comparisons |

## Strings versus numbers

\`=\`, \`<\` and \`>\` compare **strings**; \`-lt\`, \`-gt\` and friends, or \`(( ))\`, compare **integers**. Mixing them up gives answers that look reasonable and are wrong, because "10" sorts before "9" as text.

For arithmetic conditions, \`(( ))\` is the most readable form in bash: \`(( retries < 5 ))\` or \`(( usage > 80 ))\`. Inside it, variables need no \`$\` and the operators mean what they mean in maths.

## [ ] versus [[ ]]

\`[[ ... ]]\` is a bash keyword (also in zsh and ksh, not in plain \`sh\`). It does not word-split variables, supports \`&&\` and \`||\` inside the test, and offers pattern matching: \`[[ $file == *.log ]]\`. In bash scripts, \`[[ ]]\` is the safer choice; in scripts that must run under \`/bin/sh\`, use \`[ ]\` and quote everything.

The quoting matters with \`[ ]\`. With \`answer=""\`, the test \`[ $answer = yes ]\` becomes \`[ = yes ]\`, and a real run printed \`[: =: unary operator expected\` and returned status 2. Writing \`[ "$answer" = yes ]\` returns 1 (false) as intended.

## Guard clauses

Deeply nested \`if\` blocks are hard to follow. Check preconditions at the top and leave early instead:

\`\`\`bash
[ -n "\${1:-}" ] || { echo "usage: $0 HOSTFILE" >&2; exit 2; }
[ -r "$1" ]      || { echo "cannot read $1" >&2; exit 1; }
\`\`\`

Each line states one requirement and what happens if it is not met. The rest of the script can then assume valid input, which keeps the main logic flat and easy to review.

## case

\`case\` matches a value against glob patterns and is clearer than long \`elif\` chains:

\`\`\`bash
case "$1" in
  start|up)   start_service ;;
  stop|down)  stop_service ;;
  *.conf)     load_config "$1" ;;
  *)          echo "unknown command: $1" >&2; exit 2 ;;
esac
\`\`\`

## Loops

\`\`\`bash
for f in /srv/app/logs/*.log; do        # let the shell glob; never parse ls
  [ -e "$f" ] || continue               # no match: skip the literal pattern
  gzip -- "$f"
done

while IFS= read -r host; do             # one line at a time, preserved exactly
  echo "checking $host"
done < hosts.txt

for i in 1 2 3; do echo "attempt $i"; done
\`\`\`

\`IFS=\` keeps leading and trailing spaces and \`-r\` keeps backslashes, so each line arrives exactly as written. \`break\` leaves a loop, and \`continue\` skips to the next iteration.

:::warning A common misconception
"\`for f in $(ls *.log)\` is how you loop over files." The output of \`ls\` is split on whitespace and re-globbed, so \`web 1.log\` becomes two items, and \`ls\` may format names differently from how they are stored. A glob in the \`for\` list gives you each name exactly. For recursive searches, use \`find ... -print0\` with \`while IFS= read -r -d '' f\`.
:::

## Try it

If your prompt is zsh (the macOS default), type \`bash\` first.

\`\`\`bash
cd "$(mktemp -d)"
touch "web 1.log" api.log notes.txt
for f in *.log; do echo "[$f]"; done
for f in $(ls *.log); do echo "[$f]"; done     # see the difference
printf 'alpha\\n  beta with spaces\\n' > hosts.txt
while IFS= read -r h; do echo "<$h>"; done < hosts.txt
answer=""; [ $answer = yes ]; echo $?
answer=""; [ "$answer" = yes ]; echo $?
\`\`\``,
          keyTerms: [
            { term: "test / [", definition: "A command that evaluates a condition and exits 0 (true) or 1 (false)." },
            { term: "[[ ]]", definition: "A bash keyword for conditions that avoids word splitting and supports pattern matching." },
            { term: "IFS", definition: "The internal field separator: the characters bash uses to split words, and read uses to split lines." },
          ],
          exercise: {
            type: "predict",
            title: "Text or number?",
            language: "bash",
            code: `a=10; b=9
if [[ $a < $b ]]; then echo "string: $a first"; else echo "string: $b first"; fi
if (( a < b )); then echo "number: $a smaller"; else echo "number: $b smaller"; fi`,
            prompt: "What do the two if statements print?",
            accept: ["string: 10 first\nnumber: 9 smaller", "string: 10 first number: 9 smaller"],
            explain: "Inside [[ ]], < compares strings character by character, and \"1\" sorts before \"9\", so 10 comes first. Inside (( )), < compares integers, and 9 is smaller.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A script checks disk usage with `usage=$(df -P / | awk 'NR==2 { sub(/%/, \"\", $5); print $5 }')` and then `if [[ $usage > 80 ]]; then alert; fi`. At 9% usage it raises an alert; at 100% it does not.",
              prompt: "What is wrong?",
              options: [
                "df reports usage in blocks rather than percentages, so the awk program extracts the wrong column",
                "[[ ]] with > compares strings, so \"9\" sorts after \"80\" and \"100\" before it",
                "The awk program leaves the % sign on the value, so the comparison never succeeds",
                "if cannot test the result of a command substitution, so the variable is always empty",
              ],
              answer: 1,
              feedback: [
                "With -P, column 5 is the capacity percentage, and the awk program strips the % sign.",
                "Correct. Use a numeric comparison: (( usage > 80 )) or [ \"$usage\" -gt 80 ].",
                "sub(/%/, \"\", $5) removes the % sign before printing, so the value is a bare number.",
                "The variable holds the number; the problem is the kind of comparison applied to it.",
              ],
              explain: "> inside [[ ]] is a lexical comparison. For numbers, use (( )) or the -gt family.",
            },
            {
              type: "single",
              prompt: "Which loop processes every `.log` file in `/srv/logs` correctly, including names with spaces?",
              options: [
                "for f in $(ls /srv/logs/*.log); do gzip \"$f\"; done",
                "for f in /srv/logs/*.log; do gzip -- \"$f\"; done",
                "for f in \"$(ls /srv/logs)\"; do gzip $f; done",
                "ls /srv/logs/*.log | while read f; do gzip $f; done",
              ],
              answer: 1,
              feedback: [
                "The output of ls is split on whitespace, so a name with a space becomes two items.",
                "Correct. The glob yields each file name intact, and quoting \"$f\" keeps it that way.",
                "Quoting the whole ls output makes it one huge item, and the unquoted $f is then split again.",
                "read without -r and IFS=, plus unquoted $f, still mangles some names.",
              ],
              explain: "Loop over a glob, not over ls output, and quote the loop variable.",
            },
          ],
          takeaways: [
            "if tests exit statuses; [ ] and [[ ]] turn comparisons into exit statuses.",
            "Use = for strings and -lt/-gt or (( )) for numbers.",
            "Loop over globs and read lines with while IFS= read -r; never parse ls.",
          ],
        },
        {
          id: "functions-and-arguments",
          title: "Functions, arguments and getopts",
          objectives: [
            "Write functions with local variables that report success through exit statuses",
            "Handle positional arguments safely with $1, \"$@\", shift and $#",
            "Parse options with getopts and return conventional exit codes for usage errors",
          ],
          body: `A script that only its author can run is a liability. A good command-line tool explains itself with \`-h\`, rejects invalid input with a clear message and a non-zero status, and has a \`--dry-run\`-style option so people can see what it would do. Functions and \`getopts\` are how you build that in bash.

## Functions

\`\`\`bash
log() {
  printf '%s %s\\n' "$(date -u +%H:%M:%S)" "$*" >&2
}

is_port_number() {
  local value=$1
  [[ $value =~ ^[1-9][0-9]{0,4}$ ]] && (( value <= 65535 ))
}

if is_port_number "$PORT"; then log "using port $PORT"; else log "bad port: $PORT"; exit 2; fi
\`\`\`

Functions take arguments the same way scripts do (\`$1\`, \`$2\`, \`"$@"\`, \`$#\`). Their "return value" is an exit status: the last command's status, or an explicit \`return N\`. To return data, print it and capture it with \`$( )\`. Declare working variables with \`local\`, otherwise they overwrite global variables of the same name. Sending log messages to stderr, as \`log\` does here, keeps stdout clean for real output. The pattern in \`is_port_number\` allows no leading zero, because \`(( ))\` would read \`010\` as octal 8.

Larger scripts often put the top-level logic in a \`main\` function and finish with the single line \`main "$@"\`. Every function is then defined before anything runs, and the overall flow is readable in one place.

## Positional arguments

| Expression | Meaning |
|---|---|
| \`$0\` | The script's name as it was called |
| \`$1\`, \`$2\` ... | Individual arguments |
| \`$#\` | Number of arguments |
| \`"$@"\` | All arguments, each kept intact |
| \`shift\` | Drop \`$1\` and move the rest down |

## getopts

\`getopts\` is a bash builtin (also in POSIX \`sh\`) that parses short options such as \`-n\`, \`-v\` and \`-o FILE\`. It handles combined flags like \`-nv\` and attached values like \`-ofile.txt\`.

\`\`\`bash
#!/usr/bin/env bash
usage() { echo "Usage: \${0##*/} [-n] [-o OUTFILE] FILE..."; }

dry_run=0
outfile=""
while getopts ":no:h" opt; do
  case $opt in
    n) dry_run=1 ;;
    o) outfile=$OPTARG ;;
    h) usage; exit 0 ;;
    :) echo "option -$OPTARG needs a value" >&2; usage >&2; exit 2 ;;
    \\?) echo "unknown option -$OPTARG" >&2; usage >&2; exit 2 ;;
  esac
done
shift $((OPTIND - 1))           # what remains in "$@" are the operands
[ $# -ge 1 ] || { usage >&2; exit 2; }
\`\`\`

In the option string \`":no:h"\`, a letter followed by \`:\` takes a value, delivered in \`$OPTARG\`. The leading \`:\` turns on *silent* error reporting so your \`case\` handles errors: \`?\` for an unknown option and \`:\` for a missing value. In a real run, \`-n -o out.txt file1 file2\` set dry-run, set the output file and left \`file1 file2\` as operands. Adding \`-x\` before \`file1\` printed \`unknown option -x\` and the usage line, and exited 2. Parsing stops at the first non-option argument or at \`--\`, so an option typed after an operand is treated as another operand.

Requested help is a result, so \`-h\` prints usage to stdout. After a mistake, the same text goes to stderr with \`usage >&2\`.

\`getopts\` does not handle long options like \`--dry-run\`. Many scripts add a small \`case\` loop for those, or document short options only. That is a reasonable trade-off for a portable tool.

## Exit code conventions for tools

- \`0\`: success, including \`-h\`.
- \`1\`: the task failed (a file was missing, a command failed).
- \`2\`: the user called the tool wrongly (unknown option, missing argument), as many standard tools do.

CI systems and other scripts can then tell "fix your invocation" from "something broke".

:::warning A common misconception
"Error messages should go to stdout so people see them." Both streams appear in a terminal, but stdout is often piped into another program or a file. Errors on stdout corrupt that data and can be silently discarded. Errors and logs go to stderr (\`>&2\`), results go to stdout, and the exit status tells callers which happened.
:::

## Try it

If your prompt is zsh (the macOS default), type \`bash\` first.

Save the getopts example above as \`opts.sh\` in a sandbox, add \`echo "dry_run=$dry_run outfile=$outfile operands=$*"\` at the end, make it executable, then run:

\`\`\`bash
./opts.sh -n -o out.txt a.log b.log; echo "status $?"
./opts.sh -nofile.txt a.log; echo "status $?"
./opts.sh -o; echo "status $?"
./opts.sh -x a.log; echo "status $?"
./opts.sh -- -n; echo "status $?"
\`\`\`

The last run shows \`--\`: after it, \`-n\` is an operand, not an option.`,
          keyTerms: [
            { term: "Positional parameters", definition: "The arguments $1, $2 ... of a script or function; $# counts them and \"$@\" lists them." },
            { term: "local", definition: "A bash builtin that declares a variable visible only inside the current function." },
            { term: "getopts", definition: "A shell builtin that parses short command-line options one at a time." },
            { term: "OPTIND", definition: "The index of the next argument getopts will process; shift $((OPTIND - 1)) drops the parsed options." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Model getopts",
            prompt: `Write \`parseArgs(args, spec)\` that parses short options the way \`getopts\` does. \`spec\` is an option string like \`"no:v"\`, where a letter followed by \`:\` takes a value.

Return \`{ opts, operands, error }\`:

- \`opts\` is an object: flags map to \`true\`, options with values map to the value.
- Parse from the start; stop at the first argument that does not start with \`-\` (or is just \`-\`), and treat everything from there on as \`operands\`. A \`--\` argument ends option parsing and is itself dropped.
- Support combined flags (\`-nv\`), attached values (\`-ofile.txt\`) and separate values (\`-o file.txt\`).
- On an unknown option return \`error: "unknown option -x"\`; on a missing value return \`error: "option -o needs a value"\`. Otherwise \`error\` is \`null\`. Stop parsing at the first error, as most scripts exit with a usage message there.`,
            starter: `function parseArgs(args, spec) {
  const opts = {};
  let i = 0;
  // loop over args while they look like options
  return { opts, operands: args.slice(i), error: null };
}`,
            solution: `function parseArgs(args, spec) {
  const opts = {};
  let i = 0;
  while (i < args.length) {
    const arg = args[i];
    if (arg === "--") { i++; break; }
    if (!arg.startsWith("-") || arg === "-") break;
    for (let j = 1; j < arg.length; j++) {
      const letter = arg[j];
      const pos = spec.indexOf(letter);
      if (letter === ":" || pos === -1) return { opts, operands: [], error: "unknown option -" + letter };
      if (spec[pos + 1] === ":") {
        const rest = arg.slice(j + 1);
        if (rest !== "") {
          opts[letter] = rest;
        } else if (i + 1 < args.length) {
          i++;
          opts[letter] = args[i];
        } else {
          return { opts, operands: [], error: "option -" + letter + " needs a value" };
        }
        break;
      }
      opts[letter] = true;
    }
    i++;
  }
  return { opts, operands: args.slice(i), error: null };
}`,
            tests: [
              { name: "flags, value and operands", check: `JSON.stringify(parseArgs(["-n", "-o", "out.txt", "a.log", "b.log"], "no:v")) === JSON.stringify({ opts: { n: true, o: "out.txt" }, operands: ["a.log", "b.log"], error: null })` },
              { name: "combined flags", check: `JSON.stringify(parseArgs(["-nv", "x"], "no:v").opts) === JSON.stringify({ n: true, v: true })` },
              { name: "attached value", check: `parseArgs(["-nofile.txt", "a"], "no:v").opts.o === "file.txt" && parseArgs(["-nofile.txt", "a"], "no:v").opts.n === true` },
              { name: "-- ends options", check: `JSON.stringify(parseArgs(["-n", "--", "-v"], "no:v").operands) === JSON.stringify(["-v"])` },
              { name: "stops at first operand", check: `JSON.stringify(parseArgs(["a.log", "-n"], "no:v").operands) === JSON.stringify(["a.log", "-n"])` },
              { name: "a lone - is an operand", check: `JSON.stringify(parseArgs(["-n", "-", "-v"], "no:v")) === JSON.stringify({ opts: { n: true }, operands: ["-", "-v"], error: null })` },
              { name: "a value may start with a dash", check: `JSON.stringify(parseArgs(["-o", "-n"], "no:v")) === JSON.stringify({ opts: { o: "-n" }, operands: [], error: null })` },
              { name: "unknown option", check: `parseArgs(["-x"], "no:v").error === "unknown option -x"` },
              { name: "missing value", check: `parseArgs(["-n", "-o"], "no:v").error === "option -o needs a value"` },
            ],
            hints: [
              "Loop over arguments with an index so you can consume the next argument as a value.",
              "Inside one argument like -nofile.txt, walk the letters; when you meet a letter that takes a value, the rest of the argument (if any) is the value.",
              "Look the letter up with spec.indexOf(letter) and check whether spec[pos + 1] is ':'.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A function `get_version` should give the caller a version string such as `1.4.2`. How should it return it?",
              options: [
                "return 1.4.2 at the end of the function",
                "echo 1.4.2, and call it with v=$(get_version)",
                "Set a local variable named version to 1.4.2",
                "exit 1.4.2 so the caller reads it from $?",
              ],
              answer: 1,
              feedback: [
                "return only accepts an integer exit status from 0 to 255, not a string.",
                "Correct. Functions return data by printing it; command substitution captures it.",
                "local makes the variable invisible to the caller once the function returns.",
                "exit ends the whole script, and exit statuses are integers only.",
              ],
              explain: "In shell, a function's return value is an exit status. Data is passed back by printing to stdout and capturing it with $( ).",
            },
            {
              type: "scenario",
              scenario: "Your backup tool is run as `./backup.sh -z /data` by mistake, using an option it does not support.",
              prompt: "What is the best behaviour?",
              options: [
                "Ignore -z and run the backup, as the user clearly wants one",
                "Print an error and usage to stderr, then exit with status 2",
                "Print the usage text to stdout and then exit with status 0",
                "Prompt the user interactively to choose a valid option",
              ],
              answer: 1,
              feedback: [
                "Silently ignoring options means a typo such as a dry-run flag could run a real backup.",
                "Correct. The message explains the mistake, stdout stays clean, and status 2 signals a usage error to callers.",
                "Exit status 0 tells scripts and CI that everything worked when it did not.",
                "Tools often run unattended in cron or CI, where nobody is there to respond to a prompt.",
              ],
              explain: "Reject invalid input loudly: message and usage on stderr, conventional usage-error status 2.",
            },
          ],
          takeaways: [
            "Functions use $1 and \"$@\" like scripts, return statuses, and print data for $( ) to capture.",
            "Parse options with getopts, then shift $((OPTIND - 1)) to leave the operands.",
            "Errors go to stderr; exit 0 for success, 1 for failure and 2 for usage errors.",
          ],
        },
        {
          id: "strict-mode-and-idempotency",
          title: "Strict mode, cleanup and idempotent scripts",
          objectives: [
            "Use set -euo pipefail and explain where set -e does not protect you",
            "Clean up temporary files reliably with mktemp and trap",
            "Make scripts idempotent so they are safe to run more than once",
          ],
          body: `By default, bash keeps going after a command fails. A script that fails to \`cd\` into a directory and then runs \`rm -rf ./*\` deletes the files of whatever directory it happens to be in. Strict mode makes failures stop the script, but it has sharp edges you need to know about.

## Strict mode

\`\`\`bash
#!/usr/bin/env bash
set -euo pipefail
\`\`\`

- \`-e\` (errexit): exit when a command fails.
- \`-u\` (nounset): treat expanding an unset variable as an error. A real run of \`echo "$UNDEFINED_VAR"\` stopped with \`UNDEFINED_VAR: unbound variable\`.
- \`-o pipefail\`: a pipeline fails if any stage fails, not just the last one.

Together they turn many silent failures into immediate, visible ones. Use \`\${VAR:-}\` when a variable is genuinely optional, so \`-u\` does not stop the script.

## Where set -e does not help

\`set -e\` has deliberate exceptions, and they surprise experienced engineers:

1. **Conditions.** Commands tested by \`if\`, \`while\`, \`&&\` or \`||\` do not trigger an exit, because their failure is being handled. \`set -e; false && true; echo "still running"\` prints the message.
2. **Functions called in a condition.** \`set -e\` is ignored *throughout* such a function. In a real run, \`f() { false; echo still-here; }; if f; then echo ok; fi\` printed \`still-here\` and then \`ok\`.
3. **local hides failures.** \`local out=$(false)\` succeeds, because the status is that of \`local\`, not of the substitution. A real run printed \`masked, status 0\`. Declare first, then assign: \`local out; out=$(false)\` does stop the script.

## Where strict mode stops a healthy script

- **Readers that stop early.** In \`sort -rn | head -3\`, \`head\` quits after three lines. On large input, \`sort\` is then killed by SIGPIPE, \`pipefail\` makes the pipeline return 141 (128 + 13), and \`set -e\` ends the script. A real run on a 60,000-line log did exactly that, although a short log worked. In strict-mode scripts, end with a stage that reads everything: \`sort -rn | awk 'NR <= 3'\`.
- **No match.** \`grep\` returns 1 when nothing matches, which also counts as a failure. When no match is acceptable, write \`grep -c ERROR app.log || [ $? -eq 1 ]\`. That accepts status 1 but still stops on a real error, status 2.

So \`set -e\` is a safety net, not error handling. For steps that matter, check explicitly: \`cd "$dir" || { echo "cannot cd to $dir" >&2; exit 1; }\`.

## Cleanup with mktemp and trap

\`\`\`bash
work=$(mktemp -d)
trap 'rm -rf -- "$work"' EXIT
curl -fsS -o "$work/release.tar.gz" "$RELEASE_URL"
tar -xzf "$work/release.tar.gz" -C "$work"
\`\`\`

\`mktemp -d\` creates a private, uniquely named directory, so two runs never collide and other users cannot predict the path. The \`EXIT\` trap removes it whether the script succeeds, fails under \`set -e\` or is interrupted with Ctrl-C.

## Archives, and paths that do not exist yet

\`tar\` creates archives with \`-c\` and lists them with \`-t\`. \`-C\` changes directory first, so the names inside the archive start at \`site/\` instead of repeating the full path:

\`\`\`bash
tar -czf site.tar.gz -C /srv/app site    # create a gzip-compressed archive of /srv/app/site
tar -tzf site.tar.gz                     # list its contents without extracting
\`\`\`

A backup script should refuse to write inside the directory it is copying, so it needs both absolute paths *before* it creates anything. \`cd DIR && pwd\` fails when \`DIR\` does not exist yet. Instead, walk up to the nearest directory that does exist, resolve that, and append the rest:

\`\`\`bash
resolve_path() {
  local dir=$1 rest="" base full
  [ -n "$dir" ] || return 1              # an empty path is a mistake
  [ "$dir" = / ] || dir=\${dir%/}        # drop one trailing slash
  case "$dir" in /*) ;; *) dir="./$dir" ;; esac
  while [ ! -d "$dir" ]; do
    [ ! -L "$dir" ] || return 1          # refuse a symbolic link to something missing
    base=$(basename -- "$dir")
    [ "$base" != ".." ] || return 1      # refuse .. in the part that does not exist
    rest="/$base$rest"
    dir=$(dirname -- "$dir")
  done
  dir=$(cd -- "$dir" && pwd -P) || return 1   # -P also resolves symbolic links
  full="\${dir%/}$rest"
  printf '%s\\n' "\${full:-/}"
}
\`\`\`

Bash switches \`set -e\` off inside \`$( )\`, so without \`|| return 1\` a directory you cannot enter would give a wrong path and status 0. Every caller must check the status too, before it uses the result:

\`\`\`bash
src=$(resolve_path "$1") || { echo "cannot resolve $1" >&2; exit 1; }
dest=$(resolve_path "$2") || { echo "cannot resolve $2" >&2; exit 1; }
if [[ "$dest/" == "\${src%/}/"* ]]; then
  echo "refusing: $dest is inside $src" >&2
  exit 1
fi
\`\`\`

The comparison uses a trailing slash. Without it, \`/srv/site-backups\` would look as if it were inside \`/srv/site\`.

## Idempotency

An **idempotent** script reaches the same end state no matter how many times it runs. Automation retries, people re-run jobs after partial failures, and configuration tools run on a schedule. Scripts must cope.

- \`mkdir logs\` fails the second time. Use \`mkdir -p logs\`.
- \`echo 'export EDITOR=vim' >> ~/.bashrc\` adds a duplicate line on every run. Guard it: \`grep -qxF 'export EDITOR=vim' ~/.bashrc || echo 'export EDITOR=vim' >> ~/.bashrc\`.
- \`ln -s target link\` fails if the link exists. \`ln -sfn target link\` replaces it.
- \`useradd app\` fails if the user exists. Check first: \`id app >/dev/null 2>&1 || useradd app\`.
- Copying a config file and restarting a service on every run causes needless restarts. Compare with \`cmp -s new.conf app.conf\` and restart only when the file changed.

In a sandbox, appending the \`EDITOR\` line twice with the guarded form left one line; the unguarded form left two.

The pattern is the same each time: *check the current state, change it only if it differs from the desired state*.

:::warning A common misconception
"With \`set -e\` my script will stop on every error." It will not stop for failures inside conditions, inside functions called from conditions, or behind \`local\`, and it cannot detect a command that "succeeds" while doing the wrong thing. Treat strict mode as one layer, alongside explicit checks, quoting, and static analysis with a tool such as ShellCheck.
:::

## Try it

If your prompt is zsh (the macOS default), type \`bash\` first.

\`\`\`bash
cd "$(mktemp -d)"
bash -c 'set -e; false && true; echo "still running"'
bash -c 'set -e; f() { false; echo still-here; }; if f; then echo ok; fi'
bash -c 'set -e; f() { local out=$(false); echo "masked, status $?"; }; f'
bash -c 'set -u; echo "$UNDEFINED_VAR"'; echo "exit: $?"
for i in 1 2; do grep -qxF 'export EDITOR=vim' rc 2>/dev/null || echo 'export EDITOR=vim' >> rc; done
wc -l < rc
\`\`\``,
          keyTerms: [
            { term: "errexit (set -e)", definition: "A shell option that exits when an unhandled command fails, with documented exceptions." },
            { term: "nounset (set -u)", definition: "A shell option that treats expanding an unset variable as an error." },
            { term: "trap", definition: "A builtin that runs a command when the shell receives a signal or exits." },
            { term: "Idempotent", definition: "Producing the same end state whether run once or many times." },
          ],
          exercise: {
            type: "classify",
            title: "Safe to run twice?",
            prompt: "Classify each command by whether running it a second time leaves the system in the same state as running it once.",
            categories: ["Idempotent", "Not idempotent"],
            items: [
              { text: "mkdir -p /srv/app/logs", category: "Idempotent" },
              { text: "echo 'PATH=$HOME/bin:$PATH' >> ~/.profile", category: "Not idempotent" },
              { text: "ln -sfn /srv/app/releases/42 /srv/app/current", category: "Idempotent" },
              { text: "chmod 600 ~/.ssh/config", category: "Idempotent" },
              { text: "openssl rand -hex 16 > /srv/app/session.key", category: "Not idempotent" },
              { text: "grep -qxF 'vm.swappiness=10' sysctl.conf || echo 'vm.swappiness=10' >> sysctl.conf", category: "Idempotent" },
              { text: "counter=$(cat runs); echo $((counter + 1)) > runs", category: "Not idempotent" },
            ],
            explain: "Commands that set a state (create if missing, point a link, set a mode, append only if absent) are idempotent. Appending unconditionally, generating a new random key and incrementing a counter change the result each time they run.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A script starts with `set -euo pipefail`. It contains `deploy() { cp app.conf /srv/app/; systemctl restart app; }` and later `if deploy; then echo deployed; fi`. The cp fails because /srv/app is missing.",
              prompt: "What happens?",
              options: [
                "The script exits at the failed cp, because set -e is on",
                "systemctl restart still runs, and deployed is printed if it succeeds",
                "The if statement sees the cp failure, so the function stops there and deployed is not printed",
                "bash refuses to run a function that can fail when it is used as an if condition",
              ],
              answer: 1,
              feedback: [
                "set -e is ignored inside a function while it is being run as an if condition.",
                "Correct. Inside the condition, errexit is suspended, so execution continues past cp and the function's status is that of the last command.",
                "The function's status comes from its last command, systemctl, not from the earlier cp.",
                "bash runs it without complaint; this is documented errexit behaviour.",
              ],
              explain: "set -e does not apply within a function called as a condition. Check each critical step explicitly, for example cp ... || return 1.",
            },
            {
              type: "single",
              prompt: "Why is `trap 'rm -rf -- \"$work\"' EXIT` placed right after `work=$(mktemp -d)`?",
              options: [
                "So it also removes files that earlier commands created elsewhere",
                "So the directory is removed even if a later command fails",
                "So rm runs immediately and frees the disk space early",
                "Because mktemp requires a trap or it will refuse to run",
              ],
              answer: 1,
              feedback: [
                "The trap removes only the directory in $work. Files made elsewhere are left alone.",
                "Correct. Registering cleanup immediately means a later failure or Ctrl-C still removes the temporary directory.",
                "An EXIT trap runs when the shell exits, not when it is registered.",
                "mktemp works without a trap; the trap is about cleaning up afterwards.",
              ],
              explain: "Register cleanup as soon as the resource exists, so every exit path after that point releases it.",
            },
          ],
          takeaways: [
            "Start scripts with set -euo pipefail, and know its exceptions: conditions, functions in conditions and local.",
            "With pipefail, a reader that stops early, such as head, can end the script; finish with awk 'NR <= 3' instead.",
            "Create temporary space with mktemp -d and remove it with an EXIT trap.",
            "Make scripts idempotent: check the current state and change it only if needed.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            language: "bash",
            prompt: "This script should copy every upload into the archive, but files with spaces in their names fail. Click the line that causes it.",
            code: `#!/usr/bin/env bash
set -euo pipefail
src=/srv/uploads
dest=/srv/archive
for f in "$src"/*; do
  cp -- $f "$dest/"
done`,
            answerLine: 6,
            fix: "  cp -- \"$f\" \"$dest/\"",
            explain: "The glob delivers each name intact, but the unquoted $f is split on spaces again before cp runs. Quote it.",
          },
          {
            type: "single",
            prompt: "With `answer=\"\"`, what does `[ $answer = yes ]` do in bash?",
            options: [
              "Returns 1, because an empty string is never equal to the word yes",
              "Prints an error and returns status 2",
              "Returns 0, as unset variables are ignored in tests",
              "Waits for input, as the test has a missing operand",
            ],
            answer: 1,
            feedback: [
              "That is what happens when $answer is quoted. Unquoted, the empty value disappears.",
              "Correct. The test becomes [ = yes ], which is malformed, so [ prints unary operator expected and returns status 2.",
              "The variable is set but empty; it vanishes from the command, which breaks the test.",
              "[ never reads input; it reports the malformed expression.",
            ],
            explain: "Unquoted empty variables vanish, leaving [ = yes ]. Quote it, or use [[ ]], which does not word-split.",
          },
          {
            type: "fill",
            prompt: "To make expansion of an unset variable an error, and to make a pipeline fail when any stage fails, a script starts with `set -e____ pipefail`.",
            accept: ["uo", "u -o", "ou"],
            explain: "set -euo pipefail combines -e (errexit), -u (nounset) and -o pipefail.",
          },
          {
            type: "scenario",
            scenario: "A provisioning script runs `echo '10.0.0.5 db.internal' >> /etc/hosts` every time the server boots. After a month, the file has 30 identical lines.",
            prompt: "Which change makes the step idempotent?",
            options: [
              "Use > instead of >> so that the file is replaced by the single entry on every boot of the server",
              "grep -qxF '10.0.0.5 db.internal' /etc/hosts || echo '10.0.0.5 db.internal' >> /etc/hosts",
              "grep -qxF '10.0.0.5 db.internal' /etc/hosts && echo '10.0.0.5 db.internal' >> /etc/hosts",
              "Add set -e so the script stops once the entry has already been added",
            ],
            answer: 1,
            feedback: [
              "> would erase every other entry in /etc/hosts, including localhost, on each boot.",
              "Correct. It checks for the exact line and appends only when it is missing.",
              "&& appends only when the line is already there, so the entry is never added to a new machine and is duplicated on an old one.",
              "Appending a duplicate line succeeds, so set -e never triggers.",
            ],
            explain: "Check the current state and change it only if it differs: grep -qxF tests for the exact whole line.",
          },
          {
            type: "order",
            prompt: "Order the parts of a robust script skeleton from top to bottom, so that strict mode covers everything after it and a usage error creates nothing on disk.",
            items: [
              "#!/usr/bin/env bash",
              "set -euo pipefail",
              "usage() and other function definitions",
              "Parse options with getopts, then shift $((OPTIND - 1))",
              "Validate the remaining arguments and exit 2 if they are wrong",
              "work=$(mktemp -d) followed by trap 'rm -rf -- \"$work\"' EXIT",
              "Do the work, reporting errors to stderr with a non-zero exit",
            ],
            explain: "Interpreter, strict mode, definitions, input parsing and validation, then resources with their cleanup registered, then the actual work.",
          },
          {
            type: "multi",
            prompt: "With `set -e` active, which of these failures will NOT stop the script? Select all that apply.",
            options: [
              "false && echo done",
              "local v=$(false)",
              "cp missing.txt /tmp/",
              "if grep -q x missing.txt; then echo y; fi",
              "grep -q x missing.txt",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Correct. A failure on the left of && is treated as handled.",
              "Correct. The status is that of local, which succeeds, masking the failed substitution.",
              "A plain failing command outside any condition stops the script under set -e.",
              "Correct. Commands tested by if never trigger errexit.",
              "With no if, && or || around it, this is a plain failing command, so errexit stops the script.",
            ],
            explain: "errexit ignores failures in conditions and && / || lists, and local hides substitution failures. A plain failing command does stop the script.",
          },
        ],
      },
    },
    {
      id: "systems-and-troubleshooting",
      title: "Environments, services and troubleshooting",
      summary: "Control the environment programs run in, build reproducible development setups without leaking secrets, manage packages and services, and troubleshoot network problems with a systematic method.",
      lessons: [
        {
          id: "environment-and-path",
          title: "Environment variables, PATH and dotfiles",
          objectives: [
            "Distinguish shell variables from exported environment variables",
            "Explain how PATH decides which program runs, and fix command not found errors",
            "Choose the right dotfile for a setting and keep shell configuration predictable",
          ],
          body: `"It works on my machine" is often an environment problem: a different \`python3\` found first on \`PATH\`, a variable set in one terminal but not in the CI job, or a setting that only exists in your personal shell configuration. Knowing how the environment flows from process to process lets you reason about all of these.

## Shell variables versus environment variables

Every process has an **environment**: a list of \`NAME=value\` strings it received from its parent. A plain shell assignment creates a **shell variable** that stays inside the current shell. \`export\` marks it for the environment, so programs started from that shell inherit a copy.

\`\`\`bash
$ GREETING=hello
$ bash -c 'echo "child sees: [$GREETING]"'
child sees: []
$ export GREETING
$ bash -c 'echo "child sees: [$GREETING]"'
child sees: [hello]
\`\`\`

Inheritance only flows *downwards*. A child can change its copy, but the parent never sees the change. That is why a script that runs \`export API_URL=...\` cannot set the variable in the terminal that ran it. To change the current shell, you must **source** the file instead: \`. ./env.sh\` or \`source ./env.sh\`.

For a one-off, put the assignment before the command: \`LOG_LEVEL=debug ./server\`. Only that process and its children see it. \`env\` and \`printenv\` list the environment; \`env -i\` starts a command with an empty one, which is a quick way to test whether something depends on your personal settings.

## PATH

\`PATH\` is a colon-separated list of directories. When you type a name without a \`/\`, the shell searches those directories **in order** and runs the first executable match.

\`\`\`bash
echo "$PATH"
# /home/ana/.local/bin:/usr/local/bin:/usr/bin:/bin
command -v python3        # which one will run
type -a python3           # every match, in order
\`\`\`

This explains several common problems:

- **command not found (127)**: the program is not installed, or its directory is not on \`PATH\`. Tools installed per user often land in \`~/.local/bin\` or a version manager's directory.
- **The wrong version runs**: an earlier directory contains another copy. \`type -a\` shows the order.
- **Works in your terminal, fails in cron or CI**: those environments start with a minimal \`PATH\` and do not read your dotfiles. Use absolute paths or set \`PATH\` explicitly in the job.

Add a directory by prepending or appending: \`export PATH="$HOME/.local/bin:$PATH"\`. Never put \`.\` (the current directory) on \`PATH\`: running a command inside an untrusted directory could then execute a program planted there.

## Dotfiles

Shells read configuration files at start-up:

| File | Read by |
|---|---|
| \`~/.bash_profile\` or \`~/.profile\` | bash login shells (for example, SSH sessions) |
| \`~/.bashrc\` | interactive bash shells that are not login shells |
| \`~/.zshrc\` | interactive zsh shells, the macOS default |

Non-interactive scripts read none of these by default. Keep dotfiles small and versioned in a repository of their own, put environment settings such as \`PATH\` where both login and interactive shells pick them up (many people source \`~/.bashrc\` from \`~/.bash_profile\`), and never put secrets in them.

:::warning A common misconception
"Running \`export VAR=value\` inside a script sets it for my terminal." The script runs in a child process; its environment disappears when it exits. Source the file to affect your current shell, or have the script print the values and let the caller decide.
:::

## Try it

If your prompt is zsh (the macOS default), type \`bash\` first.

\`\`\`bash
cd "$(mktemp -d)"
printf 'export APP_ENV=sandbox\\n' > env.sh
bash env.sh; echo "after bash: [\${APP_ENV:-}]"
. ./env.sh; echo "after source: [$APP_ENV]"
type -a python3
env -i /bin/sh -c 'echo "PATH in a clean environment: $PATH"'
\`\`\`

The last line shows how little a process inherits when it starts with an empty environment. Exactly what it prints depends on your system's \`sh\`.`,
          keyTerms: [
            { term: "Environment", definition: "The set of NAME=value strings a process receives from its parent and passes to its children." },
            { term: "export", definition: "A builtin that marks a shell variable for inclusion in the environment of child processes." },
            { term: "source (.)", definition: "Runs a file's commands in the current shell, so its variable changes persist." },
            { term: "PATH", definition: "A colon-separated list of directories searched in order for commands." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Resolve a command on PATH",
            prompt: `Write \`resolveCommand(name, pathValue, executables)\`, which returns the full path the shell would run, or \`null\`.

- \`executables\` is an array of full paths that exist and are executable, for example \`["/usr/bin/python3", "/home/ana/.local/bin/python3"]\`.
- If \`name\` contains a \`/\`, PATH is not searched: return \`name\` if it is in \`executables\`, otherwise \`null\`.
- Otherwise split \`pathValue\` on \`:\` and check each directory **in order**, returning the first \`dir + "/" + name\` found in \`executables\`.
- Skip empty entries (some shells treat them as the current directory, which is unsafe, so this model ignores them).`,
            starter: `function resolveCommand(name, pathValue, executables) {
  return null;
}`,
            solution: `function resolveCommand(name, pathValue, executables) {
  if (name.includes("/")) return executables.includes(name) ? name : null;
  for (const dir of pathValue.split(":")) {
    if (dir === "") continue;
    const candidate = dir.endsWith("/") ? dir + name : dir + "/" + name;
    if (executables.includes(candidate)) return candidate;
  }
  return null;
}`,
            tests: [
              { name: "first match wins", check: `resolveCommand("python3", "/home/ana/.local/bin:/usr/bin", ["/usr/bin/python3", "/home/ana/.local/bin/python3"]) === "/home/ana/.local/bin/python3"` },
              { name: "order matters", check: `resolveCommand("python3", "/usr/bin:/home/ana/.local/bin", ["/usr/bin/python3", "/home/ana/.local/bin/python3"]) === "/usr/bin/python3"` },
              { name: "not found gives null", check: `resolveCommand("node", "/usr/bin:/bin", ["/usr/bin/python3"]) === null` },
              { name: "names with a slash skip PATH", check: `resolveCommand("./deploy.sh", "/usr/bin", ["./deploy.sh"]) === "./deploy.sh" && resolveCommand("bin/tool", "/bin", ["/bin/bin/tool"]) === null` },
              { name: "empty entries are ignored", check: `resolveCommand("tool", ":/opt/bin:", ["/tool", "/opt/bin/tool"]) === "/opt/bin/tool"` },
              { name: "trailing slash on a directory", check: `resolveCommand("jq", "/usr/local/bin/", ["/usr/local/bin/jq"]) === "/usr/local/bin/jq"` },
            ],
            hints: [
              "pathValue.split(':') gives the directories in search order.",
              "Return as soon as you find a match; that is what makes order matter.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "`deploy.sh` runs `aws s3 sync ...`. It works in your terminal, but the nightly cron job fails with `aws: command not found` (status 127). The aws tool is installed in `/home/ana/.local/bin`.",
              prompt: "What is the most likely cause?",
              options: [
                "cron runs jobs as root, and root is not allowed to run tools installed in a user's home",
                "cron's minimal PATH lacks ~/.local/bin, and it never reads your dotfiles",
                "Status 127 means aws ran but could not reach the network at the time",
                "The aws tool only works when it is run from an interactive terminal session",
              ],
              answer: 1,
              feedback: [
                "User crontabs run as that user, and root could run the tool if it were on root's PATH.",
                "Correct. Set PATH at the top of the script or call /home/ana/.local/bin/aws explicitly.",
                "127 means the shell could not find the command at all; network errors come from the program itself.",
                "Command-line tools work non-interactively; the problem is finding the program.",
              ],
              explain: "Scheduled and CI environments start with a minimal PATH. Make scripts set what they need instead of relying on your interactive shell.",
            },
            {
              type: "single",
              prompt: "`setup.sh` contains `export API_URL=http://localhost:3000`. You run `./setup.sh` and then `echo \"$API_URL\"` in the same terminal. What is printed?",
              options: [
                "http://localhost:3000",
                "An empty line",
                "An error that API_URL is unset",
                "The literal text $API_URL",
              ],
              answer: 1,
              feedback: [
                "The export happened in the child process running setup.sh, and that environment ended with it.",
                "Correct. Your shell never received the variable. Run . ./setup.sh to apply it to the current shell.",
                "Interactive shells normally do not use set -u, so an unset variable expands to nothing.",
                "Inside double quotes, $API_URL is expanded; it just has no value.",
              ],
              explain: "Environment changes flow from parent to child only. Sourcing runs the file in the current shell instead.",
            },
          ],
          takeaways: [
            "export passes a variable to child processes; children can never change the parent's environment.",
            "PATH is searched in order; command -v and type -a show which program will run.",
            "Cron, CI and scripts do not read your dotfiles, so set what they need explicitly.",
          ],
          resources: [
            { title: "environ(7)", url: "https://man7.org/linux/man-pages/man7/environ.7.html", note: "The process environment and common variables" },
          ],
        },
        {
          id: "reproducible-environments-and-secrets",
          title: "Reproducible development environments and secrets hygiene",
          objectives: [
            "Pin language runtimes and isolate project dependencies with version files and virtual environments",
            "Use .env files safely, with an example file committed and the real one ignored",
            "Keep secrets out of shell history, process listings and logs",
          ],
          body: `A new teammate clones the project and spends a day fixing errors that nobody else sees: a newer Node.js release, a Python package installed globally in a different version, a missing environment variable. Meanwhile, a database password sits in someone's shell history. Both problems come from treating the environment as something informal.

## Pin the runtime

Projects record the language version they need in a small file at the repository root, which version managers read automatically when you enter the directory:

\`\`\`bash
cat .nvmrc            # 22        (read by nvm and some other Node.js version managers)
cat .python-version   # 3.12      (read by pyenv)
cat .tool-versions    # nodejs 22.11.0
                      # python 3.12.7   (read by asdf and mise)
\`\`\`

Commit these files. Then everyone, including CI, can install the same version, and a mismatch shows up as a clear message rather than a strange failure.

## Isolate project dependencies

Installing libraries globally makes every project share one version of each package. Instead, give each project its own environment. For Python, the standard library's \`venv\` module does this:

\`\`\`bash
python3 -m venv .venv
. .venv/bin/activate                 # prepends .venv/bin to PATH
python -c 'import sys; print(sys.prefix != sys.base_prefix)'   # True inside a venv
python -m pip install -r requirements.txt
deactivate
\`\`\`

Activation is just the \`PATH\` mechanism from the previous lesson: \`.venv/bin\` comes first, so \`python\` and \`pip\` resolve to the project's copies. Node.js projects get the same isolation from \`node_modules\` in the project directory. Never commit \`.venv\` or \`node_modules\`; commit the files that describe them (\`requirements.txt\`, \`package.json\` and the lockfile), and let each machine rebuild them.

## Configuration in .env files

Settings that differ between machines, such as a port, a database URL or an API key, belong in the environment rather than in code. During development, many tools load them from a \`.env\` file:

\`\`\`bash
# .env.example  (committed: documents every variable, with safe placeholder values)
APP_PORT=8080
DATABASE_URL=postgres://app:example-password@localhost:5432/app_dev
PAYMENTS_API_KEY=example-not-a-real-key
\`\`\`

The real \`.env\` is created from the example, protected with \`chmod 600 .env\` before any real value goes in, filled in, and **ignored by Git**:

\`\`\`bash
cp .env.example .env && chmod 600 .env
printf '.env\\n.venv/\\n' >> .gitignore
\`\`\`

Add the ignore rule before the file is ever committed. Once a secret has been pushed, deleting it in a later commit is not enough: it remains in history and in every clone, so the only safe response is to **revoke and rotate** the secret.

## Secrets and the shell

Commands you type are saved to a history file such as \`~/.bash_history\` or \`~/.zsh_history\`. Command-line arguments are also visible to other users through \`ps\` while the program runs. So:

- Do not type secrets as arguments: avoid \`curl -H "Authorization: Bearer abc123..."\` with a literal token.
- Read them without echoing: \`read -rs TOKEN\` prompts silently. Pass them through the environment or a file with mode 600 instead of an argument.
- In bash, \`HISTCONTROL=ignorespace\` (zsh: \`setopt HIST_IGNORE_SPACE\`) skips history for commands that start with a space. It is a safety net, not a strategy.
- Disable tracing (\`set +x\`) around code that handles secrets, and never print them in CI logs.

:::warning A common misconception
"A secret in a private repository or an environment variable is safe." Private repositories get forked, cloned onto laptops and shared with tools. Environment variables are inherited by every child process and can be read by the same user (on Linux, from \`/proc/<PID>/environ\`). The environment is a delivery mechanism, not a vault. Production secrets belong in a secrets manager or your CI system's encrypted secrets, with access limited and audited.
:::

## Try it

If your prompt is zsh (the macOS default), type \`bash\` first.

\`\`\`bash
cd "$(mktemp -d)"
python3 -m venv .venv && . .venv/bin/activate
command -v python            # points inside the sandbox
deactivate
printf 'APP_PORT=8080\\nAPI_KEY=example-not-a-real-key\\n' > .env.example
cp .env.example .env && chmod 600 .env && ls -l .env
read -rs DEMO_TOKEN; echo "read \${#DEMO_TOKEN} characters"   # type anything; nothing is shown
\`\`\`

\`\${#VAR}\` gives the length of a value, which lets you confirm input without printing it.`,
          keyTerms: [
            { term: "Version file", definition: "A file such as .nvmrc or .tool-versions that records the runtime version a project expects." },
            { term: "Virtual environment", definition: "An isolated Python installation for one project, created with python3 -m venv." },
            { term: ".env.example", definition: "A committed template listing every configuration variable with safe placeholder values." },
            { term: "Secret rotation", definition: "Replacing a credential with a new one and revoking the old one, for example after a leak." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Parse and check a .env file",
            prompt: `Write two functions used by a start-up check that refuses to run with incomplete configuration.

- \`parse_env(text)\` returns a dict. Ignore blank lines and lines starting with \`#\`. Allow an optional \`export \` prefix. Split on the **first** \`=\` only, strip spaces around the key and value, and remove one pair of matching surrounding quotes (\`"..."\` or \`'...'\`) from the value. Skip lines without \`=\`.
- \`missing_keys(example_text, env_text)\` returns a sorted list of keys present in the example but missing, or set to an empty value, in the real file.`,
            starter: `def parse_env(text):
    values = {}
    return values


def missing_keys(example_text, env_text):
    return []
`,
            solution: `def parse_env(text):
    values = {}
    for raw in text.splitlines():
        line = raw.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        if line.startswith("export "):
            line = line[len("export "):]
        key, value = line.split("=", 1)
        key = key.strip()
        value = value.strip()
        if len(value) >= 2 and value[0] == value[-1] and value[0] in "\\"'":
            value = value[1:-1]
        values[key] = value
    return values


def missing_keys(example_text, env_text):
    expected = parse_env(example_text)
    actual = parse_env(env_text)
    return sorted(k for k in expected if actual.get(k, "") == "")
`,
            tests: [
              { name: "basic pairs", check: `parse_env("APP_PORT=8080\\nLOG_LEVEL=info") == {"APP_PORT": "8080", "LOG_LEVEL": "info"}` },
              { name: "comments, blanks and export", check: `parse_env("# settings\\n\\nexport APP_ENV=dev") == {"APP_ENV": "dev"}` },
              { name: "split on the first = only", check: `parse_env("DATABASE_URL=postgres://u:p@h/db?sslmode=require")["DATABASE_URL"] == "postgres://u:p@h/db?sslmode=require"` },
              { name: "quotes removed, spaces trimmed", check: `parse_env("GREETING = \\"hello world\\"\\nNAME='ana'") == {"GREETING": "hello world", "NAME": "ana"}` },
              { name: "missing and empty keys reported, sorted", check: `missing_keys("B=\\nA=x\\nC=y", "A=1\\nC=") == ["B", "C"]` },
              { name: "nothing missing", check: `missing_keys("A=x", "A=real") == []` },
              { name: "lines without = are skipped", check: `parse_env("garbage\\nA=1") == {"A": "1"}` },
              { name: "only one matching pair of quotes is removed", check: `parse_env("A=\\"'x'\\"\\nB=it's'") == {"A": "'x'", "B": "it's'"}` },
            ],
            hints: [
              "line.split('=', 1) splits on the first = only, so values may contain = signs.",
              "Check value[0] == value[-1] and that the character is a quote before slicing it off.",
              "In missing_keys, treat a key that is absent and a key with an empty value the same way.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A developer accidentally committed `.env` with a real payments API key and pushed it to a private repository an hour ago. They have since deleted the file in a new commit.",
              prompt: "What is the most important next step?",
              options: [
                "Nothing more, since the repository is private and the file is deleted",
                "Revoke and rotate the key, then add .env to .gitignore",
                "Add .env to .gitignore, which removes it from earlier commits",
                "Rewrite history without the file, then keep using the same key",
              ],
              answer: 1,
              feedback: [
                "The key is still in the repository's history and in any clone or fork made in the last hour.",
                "Correct. Assume the key is compromised: revoke it, issue a new one, and prevent a repeat with .gitignore.",
                ".gitignore only affects untracked files; it never changes existing commits.",
                "Rewriting history does not reach clones or copies made in the last hour, so the key must still be treated as exposed.",
              ],
              explain: "Deleting a file does not remove it from Git history. Rotate any secret that has been committed, then prevent recurrence.",
            },
            {
              type: "single",
              prompt: "Why does `. .venv/bin/activate` make `python` refer to the project's interpreter?",
              options: [
                "It rewrites the system python executable for the session",
                "It prepends .venv/bin to PATH so that copy is found first",
                "It copies project packages into the global site-packages",
                "It sets an alias that only works in the zsh shell",
              ],
              answer: 1,
              feedback: [
                "Nothing outside .venv is modified; deactivating restores the original behaviour.",
                "Correct. Activation is a PATH change, which is why it must be sourced rather than run.",
                "The point of a virtual environment is to keep packages out of the global installation.",
                "activate works in bash and zsh and uses PATH, not an alias.",
              ],
              explain: "Activation adjusts PATH (and a few variables) in the current shell, which is why you source it with . rather than executing it.",
            },
          ],
          takeaways: [
            "Commit version files and lockfiles; never commit .venv, node_modules or real .env files.",
            "Commit .env.example with placeholders; keep the real .env at mode 600 and in .gitignore.",
            "A committed secret must be rotated; keep secrets out of arguments, history and logs.",
          ],
          resources: [
            { title: "gitignore documentation", url: "https://git-scm.com/docs/gitignore", note: "How ignore patterns work, and why they do not affect tracked files" },
          ],
        },
        {
          id: "packages-and-services",
          title: "Package managers, dependency pinning and services",
          objectives: [
            "Install and query packages with apt, dnf and Homebrew, and pin versions where the tool supports it",
            "Explain how lockfiles make dependency installs reproducible",
            "Inspect a systemd service and its logs with systemctl and journalctl",
          ],
          body: `Your staging server works; production, built from the same instructions a month later, does not. A package that was not pinned moved to a new version in between. Managing what is installed, and keeping long-running programs supervised, is a core part of operating any system.

## System package managers

Each Linux family has its own package manager, and macOS users commonly add Homebrew:

| Task | Debian/Ubuntu (apt) | Fedora/RHEL (dnf) | macOS (Homebrew) |
|---|---|---|---|
| Refresh package lists | \`sudo apt-get update\` | automatic | \`brew update\` |
| Install | \`sudo apt-get install -y jq\` | \`sudo dnf install -y jq\` | \`brew install jq\` |
| Show versions available | \`apt-cache policy jq\` | \`dnf list --showduplicates jq\` | \`brew info jq\` |
| Remove | \`sudo apt-get remove jq\` | \`sudo dnf remove jq\` | \`brew uninstall jq\` |

\`apt-get\` is preferred over \`apt\` in scripts because its output and behaviour are stable for automation. System packages need root because they change shared directories; language packages for a project should not.

## Pinning and lockfiles

"Install jq" gives whatever version is current on the day you run it. For reproducibility, record exact versions:

- **System packages**: \`apt-get install -y jq=<version>\` pins a specific version string as shown by \`apt-cache policy\`. With dnf, use \`dnf install -y jq-<version>\` and a version shown by \`dnf list --showduplicates jq\`. Container base images are usually pinned by tag or digest as well.
- **Python**: pin with \`==\` in \`requirements.txt\`, for example \`requests==2.34.2\`. Tools such as pip-tools generate a fully pinned file, including dependencies of dependencies, optionally with hashes checked by \`pip install --require-hashes\`.
- **Node.js**: \`package.json\` states acceptable ranges; \`package-lock.json\` records the exact tree that was resolved. \`npm ci\` installs exactly what the lockfile says and fails if it disagrees with \`package.json\`, which is what CI and production builds should use.
- **Homebrew**: a \`Brewfile\` records which tools to install, not their versions. \`brew bundle\` installs whatever is current and has no lockfile, so do not rely on it for reproducible builds.

Pinning does not mean never upgrading. It means upgrades happen deliberately, in a reviewed change that updates the lockfile and runs the tests, rather than silently during a deploy.

## Services with systemd

Most Linux distributions use **systemd** to start and supervise long-running programs. Each service is described by a **unit file**:

\`\`\`ini
# /etc/systemd/system/inventory-api.service  (example)
[Unit]
Description=Inventory API
Wants=network-online.target
After=network-online.target

[Service]
User=inventory
WorkingDirectory=/srv/inventory-api
EnvironmentFile=/etc/inventory-api/env
ExecStart=/srv/inventory-api/.venv/bin/python -m inventory_api
Restart=on-failure

[Install]
WantedBy=multi-user.target
\`\`\`

\`User=\` applies least privilege, \`EnvironmentFile=\` keeps configuration and secrets out of the unit, and \`Restart=on-failure\` restarts the process if it crashes. The commands you use:

\`\`\`bash
systemctl status inventory-api            # running? recent log lines, main PID
sudo systemctl restart inventory-api      # SIGTERM, then start again
sudo systemctl enable --now inventory-api # start now and at every boot
sudo systemctl daemon-reload              # after editing a unit file
journalctl -u inventory-api --since "1 hour ago"
journalctl -u inventory-api -f            # follow, like tail -f
\`\`\`

When systemd stops a service, it sends \`SIGTERM\`, waits (90 seconds by default), then sends \`SIGKILL\`, the escalation you learned in Module 3. macOS uses a different service manager, \`launchd\`, so practise these commands in a Linux virtual machine or a disposable Linux container, never on a production server.

:::warning A common misconception
"If the service is running, it is healthy." \`active (running)\` only means the process exists. It may be failing every request, stuck in a restart loop or logging errors continuously. Check the logs with \`journalctl -u\` and test the service's actual function (the next lesson shows how) before declaring it fixed.
:::

## Try it

If your prompt is zsh (the macOS default), type \`bash\` first.

On macOS or any machine without systemd, practise the package side safely:

\`\`\`bash
cd "$(mktemp -d)"
python3 -m venv .venv && . .venv/bin/activate
python -m pip --version
printf 'requests==2.34.2\\n' > requirements.txt
cat requirements.txt
deactivate
\`\`\`

Installing from that file needs network access, so do it only if you are allowed to download packages on your machine. If you have a Linux virtual machine, run \`systemctl list-units --type=service --state=running\` and pick one service to inspect with \`systemctl status\` and \`journalctl -u\`. These commands only read information.`,
          keyTerms: [
            { term: "Package manager", definition: "A tool such as apt, dnf or Homebrew that installs, upgrades and removes software and its dependencies." },
            { term: "Version pin", definition: "An exact version recorded for a dependency so that every install gets the same one." },
            { term: "Lockfile", definition: "A generated file, such as package-lock.json, recording the exact resolved dependency tree." },
            { term: "systemd unit", definition: "A configuration file describing how systemd should run and supervise a service." },
          ],
          exercise: {
            type: "classify",
            title: "Reproducible or drifting?",
            prompt: "Classify each dependency instruction by whether two installs a month apart will get the same versions.",
            categories: ["Reproducible", "Can drift"],
            items: [
              { text: "npm ci with a committed package-lock.json", category: "Reproducible" },
              { text: "npm install with no lockfile committed", category: "Can drift" },
              { text: "requests==2.34.2 in requirements.txt, with every transitive dependency also pinned", category: "Reproducible" },
              { text: "requests>=2.0 in requirements.txt", category: "Can drift" },
              { text: "apt-get install -y jq", category: "Can drift" },
              { text: "A container base image referenced by its sha256 digest", category: "Reproducible" },
              { text: "pip install flask, typed directly in a deploy script", category: "Can drift" },
            ],
            explain: "Exact versions, lockfiles and content digests reproduce the same result. Ranges, unpinned installs and \"latest\" resolve to whatever is newest when the command runs.",
          },
          check: [
            {
              type: "single",
              prompt: "Which command should a CI job use to install Node.js dependencies for a project with a committed package-lock.json?",
              options: [
                "npm install, so that the newest compatible versions are tested",
                "npm ci, which installs exactly what the lockfile records",
                "npm update, so that known security fixes are always picked up",
                "sudo npm install -g, so that every job shares one cache",
              ],
              answer: 1,
              feedback: [
                "npm install may update the lockfile, so CI might test a different tree from the one developers used.",
                "Correct. npm ci installs the exact tree in package-lock.json and fails if it does not match package.json.",
                "Upgrades should arrive through a reviewed change to the lockfile, not silently in CI.",
                "Global installs with root affect the whole machine and do not use the project's lockfile.",
              ],
              explain: "npm ci gives reproducible installs from the lockfile, which is what you want in CI and production builds.",
            },
            {
              type: "scenario",
              scenario: "After you edit `/etc/systemd/system/inventory-api.service` to add an environment variable, `systemctl restart inventory-api` succeeds, but the application still does not see the variable.",
              prompt: "What did you most likely miss?",
              options: [
                "Running sudo systemctl daemon-reload first",
                "Exporting the variable in your own shell before the restart",
                "Rebooting the server, the only way unit changes take effect",
                "Running systemctl start, which re-reads the unit file each time",
              ],
              answer: 0,
              feedback: [
                "Correct. systemd caches unit files; daemon-reload makes it read your edit, then restart applies it.",
                "Services do not inherit your shell's environment; systemd starts them with the environment defined in the unit.",
                "A reboot would work, but it is unnecessary and disruptive; daemon-reload is enough.",
                "start does nothing to a service that is already running, and it does not make systemd re-read an edited unit file.",
              ],
              explain: "After changing unit files, run systemctl daemon-reload so systemd re-reads them, then restart the service.",
            },
          ],
          takeaways: [
            "Use the system package manager for system tools and project-local environments for project libraries.",
            "Pin versions and commit lockfiles so installs are reproducible; upgrade deliberately.",
            "systemctl manages services and journalctl reads their logs; running is not the same as healthy.",
          ],
          resources: [
            { title: "systemctl(1)", url: "https://man7.org/linux/man-pages/man1/systemctl.1.html", note: "Controlling systemd services" },
            { title: "journalctl(1)", url: "https://man7.org/linux/man-pages/man1/journalctl.1.html", note: "Querying the systemd journal" },
          ],
        },
        {
          id: "network-troubleshooting",
          title: "Networking from the command line and a troubleshooting method",
          objectives: [
            "Test HTTP endpoints with curl and interpret status codes and curl exit codes",
            "Find which process is listening on a port with lsof or ss",
            "Apply a layered, evidence-driven troubleshooting method",
          ],
          body: `"The site is down" is not a diagnosis. Is the name not resolving, is nothing listening, is a firewall dropping packets, or is the application returning errors? Each has a different fix, and a few commands tell them apart in under a minute.

## A local lab

Everything in this lesson can be practised against a server on your own machine, bound to \`127.0.0.1\` so nothing outside can reach it:

\`\`\`bash
cd "$(mktemp -d)" && echo ok > index.html
python3 -m http.server 8765 --bind 127.0.0.1 &
\`\`\`

## curl: talk HTTP

\`\`\`bash
$ curl -sS -o /dev/null -w '%{http_code}\\n' http://127.0.0.1:8765/
200
$ curl -sS -o /dev/null -w '%{http_code}\\n' http://127.0.0.1:8765/missing
404
$ curl -fsS -o /dev/null http://127.0.0.1:8765/missing; echo "exit $?"
curl: (22) The requested URL returned error: 404
exit 22
$ curl -sS -I http://127.0.0.1:8765/ | head -1
HTTP/1.0 200 OK
\`\`\`

\`-s\` hides the progress bar and \`-S\` still shows errors; \`-o /dev/null\` discards the body; \`-w\` prints chosen details; \`-I\` requests headers only. Without \`-f\` (\`--fail\`), curl exits 0 even for a 404 or 500, because the HTTP exchange itself worked. In scripts and health checks, use \`-f\` so HTTP errors become non-zero exit statuses.

curl's own exit codes map neatly onto network layers. These are documented in the curl manual:

| curl exit | Meaning | Layer to investigate |
|---|---|---|
| 6 | Could not resolve host | DNS: name, \`/etc/hosts\`, resolver |
| 7 | Failed to connect | Nothing listening, wrong port, or connection refused |
| 28 | Operation timed out | Firewall, routing, or a server that never answers |
| 22 | HTTP error (with \`-f\`) | The application: read its logs |

After stopping the lab server, a real run of \`curl -sS http://127.0.0.1:8765/\` failed with \`curl: (7) Failed to connect\`. That is the "nothing is listening" signature.

## Who is using that port?

Starting a second server on the same port failed with \`OSError: [Errno 48] Address already in use\` (macOS; Linux reports errno 98). Find the owner:

\`\`\`bash
lsof -nP -iTCP:8765 -sTCP:LISTEN     # macOS and Linux: command, PID, address
ss -ltnp                             # Linux: listening TCP sockets with processes
\`\`\`

Without root, these tools usually show process details only for your own processes. If the service runs as another user, use \`sudo lsof ...\` or \`sudo ss -ltnp\`. An empty \`lsof\` result without \`sudo\` does not prove that the port is free.

\`-n\` and \`-P\` skip name and port lookups, so the output is fast and shows raw numbers. Seeing \`127.0.0.1:8765\` versus \`*:8765\` also tells you whether a service accepts connections only from the same machine or from the network, a frequent cause of "works locally, unreachable from outside", for example inside containers.

## Names

\`dig +short example.com\` and \`nslookup example.com\` query DNS directly. \`/etc/hosts\` overrides DNS for names listed in it. On a machine where \`dig\` is not installed, \`getent hosts example.com\` (Linux) shows what the system resolver returns.

## A troubleshooting method

1. **Reproduce and record** the exact symptom: the command, the full error, the time.
2. **Work up the layers**: does the name resolve? Can you connect to the port? Does the service return the expected status? Is the response correct?
3. **Read the evidence** at the layer that fails: \`journalctl -u\`, application logs, \`lsof\` or \`ss\`.
4. **Form one hypothesis and change one thing**, then re-test with the same command.
5. **Write down the cause and fix**, so the next person (or you, next month) is faster.

:::warning A common misconception
"If \`ping\` works, the service is fine" or "if \`ping\` fails, the server is down." ping uses ICMP, which many networks and cloud providers block, and it says nothing about whether a TCP port is open or the application works. Test the thing you actually care about: connect to the port, and request the endpoint with curl.
:::

## Try it

If your prompt is zsh (the macOS default), type \`bash\` first.

Start the lab server above, then work through: a 200, a 404 with and without \`-f\`, the listening process with \`lsof\`, a second server on the same port, and finally \`kill %1\` followed by curl again to see exit code 7. Write one line for each step saying which layer it tested.`,
          keyTerms: [
            { term: "Port", definition: "A number that identifies a specific service on a host, such as 443 for HTTPS." },
            { term: "Listening socket", definition: "A port a process has opened to accept incoming connections." },
            { term: "Loopback address", definition: "127.0.0.1, an address that always refers to the local machine." },
            { term: "DNS", definition: "The Domain Name System, which translates host names into IP addresses." },
          ],
          exercise: {
            type: "order",
            title: "Diagnose a failing endpoint",
            prompt: "Users report that `https://inventory.example.com/health` fails. Put the investigation steps in a sensible layered order.",
            items: [
              "Reproduce: run curl -fsS against the URL and record the exact error and exit code",
              "Check the name resolves with dig +short inventory.example.com",
              "Check that something is listening on the expected port on the server with ss -ltnp",
              "Check the service state with systemctl status inventory-api",
              "Read recent application logs with journalctl -u inventory-api --since \"15 min ago\"",
              "Change one thing, re-run the same curl command, and record the cause and fix",
            ],
            explain: "Start with a precise, repeatable symptom, then move up the layers (name, connection, service, application) so each step narrows the cause, and finish with a single controlled change and a record.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A health-check script runs `curl -sS https://api.example.com/health && echo healthy`. The API is returning HTTP 503, yet the script prints `healthy`.",
              prompt: "Why?",
              options: [
                "-sS hides HTTP errors, so curl cannot tell the script about them",
                "Without -f, curl exits 0 when it receives any HTTP response at all",
                "503 counts as a success code for health-check endpoints",
                "&& only checks whether curl printed something to stdout",
              ],
              answer: 1,
              feedback: [
                "-s hides progress and -S shows transfer errors; neither decides whether an HTTP 503 counts as failure.",
                "Correct. The HTTP exchange worked, so curl reports success. Add -f so 4xx and 5xx responses exit with 22.",
                "503 means Service Unavailable, a server error.",
                "&& checks the exit status, not the output.",
              ],
              explain: "curl's exit status reflects the transfer unless you pass -f (--fail), which turns HTTP error statuses into a non-zero exit.",
            },
            {
              type: "single",
              prompt: "`curl http://127.0.0.1:3000/` fails immediately with `curl: (7) Failed to connect`. What is the most likely situation?",
              options: [
                "The name 127.0.0.1 could not be resolved by the configured DNS server",
                "No process is listening on port 3000 on this machine",
                "The application crashed while handling this request",
                "A firewall silently dropped the outgoing packets",
              ],
              answer: 1,
              feedback: [
                "127.0.0.1 is an IP address, so no DNS lookup happens; a DNS failure would be exit 6.",
                "Correct. An immediate refusal on the loopback address means nothing accepted the connection. Check with lsof or ss.",
                "If the app had accepted the connection and then failed, you would get an HTTP error or an empty reply, not a connect failure.",
                "Silently dropped packets usually cause a timeout (exit 28), not an immediate refusal.",
              ],
              explain: "Exit 7 with an immediate failure points to connection refused: no listener on that address and port.",
            },
          ],
          takeaways: [
            "Use curl -fsS in scripts so HTTP errors produce non-zero exit codes.",
            "curl exit codes 6, 7, 28 and 22 point to DNS, connection, timeout and application layers.",
            "Troubleshoot layer by layer, change one thing at a time, and record what you found.",
          ],
          resources: [
            { title: "curl man page", url: "https://curl.se/docs/manpage.html", note: "Options and the full list of exit codes" },
            { title: "ss(8)", url: "https://man7.org/linux/man-pages/man8/ss.8.html", note: "Inspecting sockets on Linux" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "`PATH` is `/usr/local/bin:/usr/bin`. Both `/usr/bin/python3` (3.10) and `/usr/local/bin/python3` (3.12) exist. Which runs when you type `python3`?",
            options: [
              "3.10, as /usr/bin holds the system default",
              "3.12, as /usr/local/bin comes first on PATH",
              "The newer one, as the shell compares versions",
              "Neither, as the shell reports an ambiguity",
            ],
            answer: 1,
            feedback: [
              "The shell has no notion of a system default; it searches PATH in order.",
              "Correct. The first directory on PATH that contains the name wins.",
              "The shell does not look at versions at all.",
              "There is no ambiguity error; the first match always runs.",
            ],
            explain: "PATH is searched left to right and the first match runs. type -a python3 lists every match in order.",
          },
          {
            type: "multi",
            prompt: "Which belong in a project's Git repository? Select all that apply.",
            options: [
              ".env.example with placeholder values",
              "package-lock.json",
              ".env with the real API keys",
              ".venv/ virtual environment directory",
              ".python-version",
            ],
            answers: [0, 1, 4],
            feedback: [
              "Correct. It documents required configuration without exposing secrets.",
              "Correct. The lockfile is what makes installs reproducible.",
              "Real secrets never go into the repository, private or not.",
              "Environments are rebuilt on each machine from requirements files; they are large and machine-specific.",
              "Correct. It tells version managers and teammates which Python to use.",
            ],
            explain: "Commit descriptions of the environment (version files, lockfiles, example configuration), not the environments or secrets themselves.",
          },
          {
            type: "scenario",
            scenario: "A teammate needs to call an API in a sandbox and types `curl -H \"Authorization: Bearer $(cat token.txt)\" https://api.example.com/v1/me`. Another teammate suggests pasting the token directly into the command instead, to save time.",
            prompt: "Why is the pasted-token version worse?",
            options: [
              "curl only accepts tokens that come from files or other commands",
              "The literal token is saved in shell history, unlike the file read",
              "Pasted tokens are sent unencrypted even over an HTTPS connection",
              "Bearer tokens must always be base64-encoded before you paste them",
            ],
            answer: 1,
            feedback: [
              "curl accepts header values from anywhere; the issue is where the secret ends up.",
              "Correct. History records the command as typed, so the literal token would be stored in a file on disk. Both versions still expose it briefly in ps.",
              "HTTPS encrypts the header either way.",
              "Bearer tokens are sent as issued; there is no such encoding rule.",
            ],
            explain: "The substitution keeps the secret out of history. Better still is a file or environment variable read by the tool itself, so it never appears in argv either.",
          },
          {
            type: "fill",
            prompt: "In a health-check script, add the curl option that makes HTTP 4xx and 5xx responses return a non-zero exit status: `curl ____ -sS https://example.com/health`.",
            accept: ["-f", "--fail", "--fail-with-body"],
            explain: "-f (--fail) makes curl exit with status 22 for HTTP error responses instead of 0.",
          },
          {
            type: "order",
            prompt: "Order the layers you check when a web endpoint is unreachable, from the bottom up.",
            items: [
              "Does the host name resolve to an address?",
              "Can a TCP connection be opened to the port?",
              "Does the endpoint return the expected HTTP status?",
              "Is the response body correct?",
            ],
            explain: "Each step depends on the one before: name, connection, HTTP status, content. If the connection fails, check on the server whether a process is listening.",
          },
          {
            type: "single",
            prompt: "`systemctl status app` shows `active (running)`, but users get errors. What should you check next?",
            options: [
              "Nothing more; active (running) confirms that the service is healthy",
              "journalctl -u app for errors, and a curl request to the endpoint",
              "Reboot the server so that every service starts again from a clean state",
              "Reinstall the package so that its files are restored to defaults",
            ],
            answer: 1,
            feedback: [
              "It confirms only that the process exists, not that it handles requests correctly.",
              "Correct. Logs explain what the process is doing, and a real request tests the behaviour users see.",
              "Rebooting destroys evidence and may not fix anything.",
              "Reinstalling is a guess; gather evidence first.",
            ],
            explain: "A running process can still fail every request. Read the logs and test the actual function before changing anything.",
          },
        ],
      },
    },
  ],
  project: {
    title: "logkit: a tested log-analysis and backup toolkit",
    brief: `You are joining a small team that runs a web application on Linux servers. Every incident starts the same way: someone SSHs in, greps the access log by hand, and makes an ad-hoc copy of the site directory "just in case". Your job is to replace that with **logkit**, a single, documented, tested bash command-line tool that anyone on the team can run safely.

logkit has two subcommands:

- \`logkit report LOGFILE\` summarises a Common Log Format access log: total requests, a count per HTTP status code, and the three most requested paths.
- \`logkit backup SOURCE_DIR\` creates a timestamped \`.tar.gz\` archive of a directory in a destination folder (\`-o DIR\`, default \`./backups\`), with a dry-run mode (\`-n\`) that prints what would happen and changes nothing.

Build and test it **only inside a sandbox directory** (for example, one created with \`mktemp -d\`) using sample data you create yourself; the sample log from Module 2 is a good start. Do not point it at real servers, real user data or system directories. Publish it as a small repository with a README, so a reviewer can clone it and run your tests in under a minute.

You will use almost everything in the course: pipelines with \`awk\`, \`sort\` and \`uniq\`; quoting and file names with spaces; permissions and the umask; exit codes; \`getopts\`; \`set -euo pipefail\`; \`mktemp\` and \`trap\`; and a methodical approach to testing and troubleshooting.`,
    requirements: [
      "Usage is logkit [-n] [-o DIR] SUBCOMMAND ARG, with options before the subcommand; a missing or extra operand is a usage error (exit 2)",
      "The script starts with #!/usr/bin/env bash and set -euo pipefail, and runs under bash 3.2 (macOS) as well as bash 5 (Linux)",
      "Options are parsed with getopts: -h prints usage to stdout and exits 0; -n enables dry run; -o DIR sets the backup destination; unknown options or a missing option value print an error and usage to stderr and exit 2",
      "The first line of logkit report is requests: N, the total number of requests; it then prints a count per HTTP status code (ignoring malformed lines), and the top three paths by request count",
      "logkit report works on large logs as well as small ones, so no stage of a pipeline may stop reading early under pipefail",
      "logkit report exits 1 with a clear message on stderr when the log file is missing or unreadable",
      "logkit backup creates SOURCE-YYYYMMDDTHHMMSSZ.tar.gz (UTC timestamp) in the destination and preserves file names containing spaces",
      "logkit backup refuses, with exit status 1, to write into a destination inside the source directory, and creates nothing when it refuses",
      "In dry-run mode logkit backup prints the archive it would create and makes no changes to the filesystem, including not creating the destination directory",
      "Every variable expansion is quoted, results go to stdout and errors go to stderr",
      "A tests/run-tests.sh script creates its own temporary directory, removes it with an EXIT trap, checks outputs and exit codes, and exits non-zero if any check fails",
      "A README explains installation, usage with examples, exit codes, safety behaviour and how to run the tests",
    ],
    milestones: [
      {
        id: "skeleton-and-arguments",
        title: "Skeleton, usage and argument parsing",
        description: "Create the repository layout (logkit.sh, tests/, README.md, sample data). Write the shebang, strict mode, a usage function, a die function that prints to stderr with a chosen exit code, and getopts parsing for -h, -n and -o. Dispatch to report or backup functions that are still empty.",
        checks: [
          "./logkit.sh -h prints usage and exits 0",
          "./logkit.sh -z report x prints an error and usage on stderr and exits 2",
          "./logkit.sh with no arguments exits 2; ./logkit.sh -o prints that -o needs a value and exits 2",
          "./logkit.sh backup site -n exits 2, because options come before the subcommand",
        ],
      },
      {
        id: "report-command",
        title: "The report command",
        description: "Implement report with awk, sort and uniq. Validate the input file first. Match the status code field exactly rather than searching for digits anywhere on the line, and handle a log containing malformed lines. Remember what pipefail does to sort | head on a large log.",
        checks: [
          "On the eight-line sample log from Module 2, the output shows 8 requests, 4 responses with status 200 and /index.html as the top path with 3 requests",
          "A missing log file produces an error on stderr and exit status 1",
          "Adding a line of garbage to the log does not add a bogus status code to the summary",
        ],
      },
      {
        id: "backup-command",
        title: "The backup command with dry run and safety checks",
        description: "Implement backup with tar, using -C so the archive holds relative names. Resolve the source and destination to absolute paths without creating anything (the strict mode lesson shows how), stop with status 1 if either cannot be resolved, refuse destinations inside the source, honour -n, and create the destination only when a real backup runs.",
        checks: [
          "./logkit.sh -n -o bk backup site prints the archive name and leaves no bk directory behind",
          "./logkit.sh -o bk backup site creates exactly one .tar.gz, and tar -tzf lists a file whose name contains a space",
          "./logkit.sh -o site/inner backup site exits 1 and site/inner does not exist afterwards",
          "With a directory you made and set to mode 000 (as a normal user, not root), ./logkit.sh -o locked/x backup site exits 1 and creates nothing",
        ],
      },
      {
        id: "tests-and-docs",
        title: "Automated tests and documentation",
        description: "Write tests/run-tests.sh using a small check helper that compares expected and actual values, covering success paths, every documented exit code and the safety rules. Write the README, then ask someone else to follow it from a fresh clone.",
        checks: [
          "tests/run-tests.sh prints one ok or FAIL line per check and a summary, and exits 0 only when all checks pass",
          "Deliberately breaking the status-code logic makes at least one test fail",
          "A reviewer can run the tests from a fresh clone by following only the README",
        ],
      },
      {
        id: "hardening-and-review",
        title: "Hardening and review",
        description: "Review the script for the pitfalls from Module 4: unquoted expansions, set -e exceptions, local masking command substitution failures, and non-idempotent steps. If you can install ShellCheck in your own environment, run it and fix or justify each warning. Record known limitations in the README.",
        checks: [
          "Every expansion is quoted or the README explains why it is not",
          "Running the backup twice in the same second either produces distinct names or fails clearly, and the README documents which",
          "The README lists at least two known limitations, such as log formats that are not supported",
        ],
      },
    ],
    testCases: [
      {
        name: "Report on the sample log",
        steps: "In a sandbox, save the eight-line sample access log from Module 2 as access.log and run ./logkit.sh report access.log.",
        expected: "Exit status 0. The first line is requests: 8. The status section lists 200 with a count of 4 and one each for 401, 404, 500 and 503. The top path is /index.html with 3 requests.",
      },
      {
        name: "Report on a large log",
        steps: "Generate 60,000 lines with distinct paths: awk 'BEGIN { for (i = 1; i <= 60000; i++) printf \"192.0.2.1 - - [16/Dec/2026:10:00:00 +0000] \\\"GET /p/%d HTTP/1.1\\\" 200 1\\n\", i }' > big.log. Then run ./logkit.sh report big.log; echo $?",
        expected: "Exit status 0, not 141. The first line is requests: 60000, status 200 has a count of 60000, and three paths are listed.",
      },
      {
        name: "Usage errors",
        steps: "Run ./logkit.sh -z report access.log, then ./logkit.sh frobnicate x, then ./logkit.sh -o, then ./logkit.sh backup site -n, checking $? after each.",
        expected: "Each prints an error and usage on stderr, nothing on stdout, and exits with status 2. The last one creates no archive.",
      },
      {
        name: "Missing input",
        steps: "Run ./logkit.sh report does-not-exist.log; echo $?",
        expected: "An error naming the missing file on stderr and exit status 1.",
      },
      {
        name: "Dry run changes nothing",
        steps: "Create site/ with a file in a subdirectory whose name contains a space. Run ./logkit.sh -n -o bk backup site, then ls -d bk.",
        expected: "Exit status 0 and a line naming the archive that would be created; ls reports that bk does not exist.",
      },
      {
        name: "Real backup preserves names",
        steps: "Run ./logkit.sh -o bk backup site, then tar -tzf bk/*.tar.gz.",
        expected: "Exit status 0, exactly one archive in bk/, and the listing includes the file whose name contains a space.",
      },
      {
        name: "Destination inside source is refused",
        steps: "Run ./logkit.sh -o site/inner backup site; echo $?; ls site",
        expected: "An error on stderr, exit status 1, and no inner directory inside site.",
      },
    ],
    rubric: [
      {
        criterion: "Correctness of report and backup",
        levels: {
          excellent: "All test cases pass, including malformed log lines and names with spaces; output is exactly as documented.",
          proficient: "Main paths work; one edge case, such as malformed lines, is handled imperfectly.",
          developing: "Counts are wrong for some inputs, or backups lose or mangle files.",
        },
      },
      {
        criterion: "Safety and robustness",
        levels: {
          excellent: "Strict mode with its exceptions handled, all expansions quoted, dry run changes nothing, unsafe destinations refused, temporary files cleaned up with trap.",
          proficient: "Strict mode and quoting are used consistently; one safety rule is missing or only partly enforced.",
          developing: "Unquoted expansions or unchecked commands could act on the wrong files, or dry run still makes changes.",
        },
      },
      {
        criterion: "Command-line interface design",
        levels: {
          excellent: "Clear usage text, getopts parsing, conventional exit codes 0, 1 and 2, errors on stderr and results on stdout throughout.",
          proficient: "Usage and exit codes are present but some errors go to stdout or some codes are inconsistent.",
          developing: "Invalid input is ignored or crashes with unexplained errors and status 0.",
        },
      },
      {
        criterion: "Automated tests",
        levels: {
          excellent: "The test script is self-contained, covers every requirement including failure paths, cleans up after itself and fails when the code is broken.",
          proficient: "Tests cover the main success paths and some failure paths, and exit non-zero on failure.",
          developing: "Tests are manual, depend on files outside the repository, or pass even when the code is broken.",
        },
      },
      {
        criterion: "Documentation and portfolio quality",
        levels: {
          excellent: "The README lets a stranger install, use and test the tool in minutes, and states safety behaviour, exit codes and known limitations.",
          proficient: "The README covers usage and tests but omits exit codes or limitations.",
          developing: "Documentation is missing or does not match the tool's behaviour.",
        },
      },
    ],
    estimatedMinutes: 720,
    stretch: [
      "Add a -s SINCE option that only counts log lines on or after a given date",
      "Add long options (--dry-run, --output) alongside the short ones without breaking getopts parsing",
      "Add a prune subcommand that keeps the newest N archives, with a mandatory dry-run preview",
      "Run the test script automatically on every push with a CI workflow (see the CI/CD with GitHub Actions course)",
      "Write a man-page-style help section and install the tool into ~/.local/bin with a Makefile",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "From `/home/ana/projects/site`, you run `cp ../../notes.txt ./docs/`.",
        prompt: "Which file is copied, and where to?",
        options: [
          "/home/notes.txt into /home/ana/projects/site/docs/",
          "/home/ana/notes.txt into /home/ana/projects/site/docs/",
          "/home/ana/projects/notes.txt into /home/ana/projects/docs/",
          "/home/ana/notes.txt into /home/ana/docs/",
        ],
        answer: 1,
        feedback: [
          "Two .. steps from site reach /home/ana, not /home.",
          "Correct. site → projects → ana for the source; ./docs is relative to the working directory, site.",
          "That needs only one .. step, and the destination ./docs is inside site, not projects.",
          "The source is right, but ./docs is resolved from the working directory, which is still site.",
        ],
        explain: "Both paths are resolved from the working directory /home/ana/projects/site.",
      },
      {
        type: "single",
        prompt: "In a bash sandbox containing `.env`, `app.js` and `readme.md`, what does `echo *` print?",
        options: [
          "app.js readme.md",
          ".env app.js readme.md",
          "*",
          "app.js",
        ],
        answer: 0,
        feedback: [
          "Correct. * matches every name that does not start with a dot, and bash lists the matches in sorted order.",
          "Globs skip names starting with a dot unless the pattern itself starts with a dot.",
          "The pattern is left as * only when nothing matches, and two names match here.",
          "* is not limited to names with a particular extension.",
        ],
        explain: "* matches all non-hidden names. Use .* or a specific pattern to match dotfiles.",
      },
      {
        type: "code",
        language: "text",
        prompt: "Complete the command so that both standard output and standard error of `./build.sh` end up in build.log.",
        code: "./build.sh > build.log ____",
        accept: ["2>&1"],
        explain: "After stdout points at build.log, 2>&1 makes stderr point to the same place. The order matters.",
      },
      {
        type: "scenario",
        scenario: "You need to know how many distinct client IP addresses (field 1) appear in access.log.",
        prompt: "Which command answers that?",
        options: [
          "cut -d' ' -f1 access.log | uniq | wc -l",
          "cut -d' ' -f1 access.log | sort -u | wc -l",
          "grep -c '^[0-9]' access.log",
          "awk '{ print $1 }' access.log | uniq -c | wc -l",
        ],
        answer: 1,
        feedback: [
          "uniq only removes adjacent duplicates, so a client that appears at different points is counted more than once.",
          "Correct. sort -u leaves one line per distinct address, and wc -l counts them.",
          "This counts lines that start with a digit, which is every request, not distinct clients.",
          "uniq -c counts adjacent runs, so without sorting, a returning client still produces extra lines to count.",
        ],
        explain: "Distinct values need grouping: sort -u (or sort | uniq) before counting.",
      },
      {
        type: "multi",
        prompt: "Which commands handle file names containing spaces correctly? Select all that apply.",
        options: [
          "find . -name '*.log' -exec gzip -- {} +",
          "find . -name '*.log' | xargs gzip",
          "find . -name '*.log' -print0 | xargs -0 gzip --",
          "for f in $(find . -name '*.log'); do gzip \"$f\"; done",
        ],
        answers: [0, 2],
        feedback: [
          "Correct. find passes each name directly as a separate argument.",
          "xargs splits on whitespace by default, breaking names apart.",
          "Correct. NUL separators cannot appear in names, so nothing is split.",
          "The command substitution is split on whitespace before the loop starts, so quoting $f is too late.",
        ],
        explain: "Keep names intact by letting find pass them directly, or by separating them with NUL bytes.",
      },
      {
        type: "fill",
        prompt: "To make a private SSH key readable and writable by its owner only, run `chmod ____ ~/.ssh/id_ed25519`.",
        accept: ["600", "0600", "u=rw,go=", "u=rw,g=,o="],
        explain: "600 is rw for the owner and nothing for group or others. SSH refuses to use private keys that others can read.",
      },
      {
        type: "single",
        prompt: "With umask 077, a program creates a file requesting mode 666. What mode does the file get?",
        options: [
          "600",
          "644",
          "666",
          "700",
        ],
        answer: 0,
        feedback: [
          "Correct. 077 clears every group and other bit, leaving rw for the owner.",
          "644 is the result of the common umask 022, not 077.",
          "The umask always clears bits from new files' requested modes.",
          "The program did not request execute permission, and a umask never adds bits.",
        ],
        explain: "666 with 077 cleared leaves 600. A umask only removes bits.",
      },
      {
        type: "scenario",
        scenario: "A Kubernetes pod's container repeatedly exits with status 137.",
        prompt: "What does that status tell you?",
        options: [
          "The program called exit(137) itself after it found an error in its configuration file",
          "It was killed by SIGKILL (signal 9), often for exceeding its memory limit",
          "The shell inside the container could not find the program it was told to run",
          "The process received SIGTERM and shut down cleanly when it was asked to",
        ],
        answer: 1,
        feedback: [
          "Programs can choose any status, but 137 = 128 + 9 is the conventional report of death by SIGKILL.",
          "Correct. 128 + 9 = 137. Memory-limit kills and forced stops after a grace period both use SIGKILL.",
          "Command not found is 127.",
          "SIGTERM would give 143 (128 + 15).",
        ],
        explain: "Statuses above 128 mean death by signal: 137 is SIGKILL, 143 is SIGTERM.",
      },
      {
        type: "debug",
        language: "bash",
        prompt: "This cleanup script works in testing but fails on a server where some log directories contain spaces in their names. Click the faulty line.",
        code: `#!/usr/bin/env bash
set -euo pipefail
log_dir="\${1:?usage: clean.sh LOG_DIR}"
find "$log_dir" -type f -name '*.log' -mtime +30 -print0 |
  xargs rm --`,
        answerLine: 5,
        fix: "  xargs -0 rm --",
        explain: "find separates names with NUL bytes because of -print0, but xargs without -0 still splits on whitespace, so a name with a space reaches rm as fragments. Both sides of the pipe must agree: -print0 with xargs -0.",
      },
      {
        type: "single",
        prompt: "A script uses `name = \"$1\"`. What actually happens?",
        options: [
          "name is set to the first argument",
          "The shell runs a command called name",
          "The shell compares name with $1",
          "name is exported to child processes",
        ],
        answer: 1,
        feedback: [
          "Assignments need no spaces around =.",
          "Correct. With spaces, the line is the command name with arguments = and the value of $1.",
          "Comparisons need test, [ ] or [[ ]].",
          "Nothing is assigned, let alone exported.",
        ],
        explain: "Shell assignment is name=value, written without spaces.",
      },
      {
        type: "order",
        prompt: "Put the lines of a minimal robust script header in order.",
        items: [
          "#!/usr/bin/env bash",
          "set -euo pipefail",
          "work=$(mktemp -d)",
          "trap 'rm -rf -- \"$work\"' EXIT",
        ],
        explain: "The interpreter line comes first, then strict mode, then the temporary directory, with cleanup registered immediately after it is created.",
      },
      {
        type: "scenario",
        scenario: "A script contains `export APP_ENV=staging`. You run it with `./configure.sh`, then run `./server` in the same terminal, and the server reports `APP_ENV` as unset.",
        prompt: "What is the right fix?",
        options: [
          "Add sudo to the export so that the setting applies system-wide",
          "Source it with . ./configure.sh so the export happens in your shell",
          "Run ./configure.sh twice, since the first run only prepares the value",
          "Rename the variable, since APP_ENV is reserved by the operating system",
        ],
        answer: 1,
        feedback: [
          "sudo would run the export in yet another child process; nothing becomes system-wide.",
          "Correct. Sourcing runs the commands in the current shell, whose children, including ./server, then inherit APP_ENV.",
          "Each run is a new child process whose environment disappears when it exits.",
          "APP_ENV has no special meaning to the operating system.",
        ],
        explain: "A child process cannot change its parent's environment. Source configuration files that should affect your shell.",
      },
      {
        type: "multi",
        prompt: "Which practices keep secrets out of places they should not be? Select all that apply.",
        options: [
          "Commit .env.example with placeholders and add .env to .gitignore",
          "Pass tokens as command-line arguments so they are easy to see in scripts",
          "Read a token with read -rs instead of typing it into a command",
          "Rotate a key that was pushed to Git, even if the commit was later reverted",
        ],
        answers: [0, 2, 3],
        feedback: [
          "Correct. The template documents configuration without exposing values.",
          "Arguments are visible in ps and saved in shell history.",
          "Correct. The value is not echoed or stored in history.",
          "Correct. Reverting does not remove the secret from history or existing clones.",
        ],
        explain: "Keep secrets out of Git, history and argv, and rotate anything that has been exposed.",
      },
      {
        type: "single",
        prompt: "A health check runs `curl -fsS http://127.0.0.1:8080/health`. It exits with status 7. Which layer should you investigate first?",
        options: [
          "The DNS resolution of the host name in the URL",
          "Whether anything is listening on port 8080",
          "The application's own handling of the /health route",
          "The TLS certificate of the service",
        ],
        answer: 1,
        feedback: [
          "There is no name to resolve; 127.0.0.1 is an address. DNS failures are exit 6.",
          "Correct. Exit 7 means the connection could not be made, typically because no process is listening.",
          "An application error would arrive as an HTTP status, exit 22 with -f.",
          "The URL uses plain http, so no TLS is involved.",
        ],
        explain: "Exit 7 is a connection failure. Check the listener with sudo lsof -nP -iTCP:8080 -sTCP:LISTEN or sudo ss -ltnp, then the service state. Without sudo you may not see a process that another user owns.",
      },
      {
        type: "short",
        prompt: "Your team's CI job sometimes fails with `jq: command not found`, but only on some runners. Describe how you would investigate and fix it so it cannot recur.",
        modelAnswer: "Reproduce by checking the failing runners' environment: run command -v jq and echo \"$PATH\" in the job, compare with a passing runner, and check the exit status 127 in the logs. The cause is either that jq is not installed on some runner images or that it is installed in a directory missing from PATH in non-interactive shells. Fix it by making the job declare its dependency explicitly: install a pinned jq version as a job step or use a pinned image that includes it, and refer to it with a known PATH. Add a guard at the top of the script, such as command -v jq >/dev/null || { echo 'jq is required' >&2; exit 1; }, so a missing tool fails fast with a clear message, and document the requirement in the README.",
        keyPoints: [
          "Recognise status 127 as command not found and compare PATH and installed tools between passing and failing runners",
          "Do not rely on interactive dotfiles or whatever happens to be installed on a runner",
          "Declare and pin the dependency (install step or pinned image) so every run is the same",
          "Fail fast with a clear message using a command -v guard",
        ],
      },
    ],
  },
};
