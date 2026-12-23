export default {
  id: "git-and-github",
  version: 1,
  status: "published",
  title: "Git and GitHub",
  subtitle: "Track, share and publish your work with version control",
  summary:
    "Learn how Git records your project's history, how to branch, merge and undo safely, and how to collaborate and publish with GitHub pull requests, Pages and Actions.",
  description: `Every software team uses version control, and Git is by far the most common choice. This course builds an accurate mental model of how Git works, so commands stop feeling like spells and start being predictable.

You will start with the core ideas (snapshots, the staging area, commits and branches), then practise the everyday commands with realistic terminal output. From there you will branch and merge, resolve conflicts calmly, undo mistakes without making them worse, and collaborate on GitHub with remotes, pull requests, issues and forks.

The last module covers the habits that keep a repository healthy: ignoring the right files, keeping secrets out of history, documenting and licensing your work, and publishing a site with GitHub Pages and an automated check with GitHub Actions. The capstone puts everything together in one small, real project.`,
  school: "programming",
  level: "beginner",
  audience: "Beginners who write code or web pages and want to track, share and publish their work properly.",
  updated: "2026-12",
  tags: ["git", "github", "version control", "branches", "merge conflicts", "pull requests", "github pages", "github actions", "gitignore", "code review"],
  skills: [
    "Record project history with focused, well-described Git commits",
    "Inspect changes with git status, git diff and git log",
    "Branch, merge and resolve merge conflicts",
    "Undo mistakes safely with restore, revert and reset",
    "Collaborate on GitHub with remotes, pull requests, issues and forks",
    "Keep repositories clean and free of secrets",
    "Publish a static site with GitHub Pages and add a CI check with GitHub Actions",
  ],
  objectives: [
    "Explain Git's model of the working tree, staging area, commits, branches and HEAD",
    "Use init, status, add, commit, log, diff and restore confidently, and read their output",
    "Write small, focused commits with clear messages",
    "Create branches, merge them, and resolve merge conflicts without losing work",
    "Choose the right way to undo a change, and explain why shared history should not be rewritten",
    "Work with a GitHub remote: clone, fetch, pull, push, open and review pull requests",
    "Respond correctly to a leaked secret and keep generated files out of a repository",
    "Publish a site with GitHub Pages and run an automated check with GitHub Actions",
  ],
  prerequisites: {
    courses: [],
    knowledge: [
      "Comfortable creating, renaming and editing files and folders on your computer",
      "Able to open a terminal and type a command (no experience with Git needed)",
    ],
  },
  resources: [
    { title: "Pro Git (2nd edition)", url: "https://git-scm.com/book/en/v2", note: "The free official book about Git, by Scott Chacon and Ben Straub" },
    { title: "Git reference manual", url: "https://git-scm.com/docs", note: "Official documentation for every Git command and option" },
    { title: "GitHub Docs: Pull requests", url: "https://docs.github.com/en/pull-requests", note: "Creating, reviewing and merging pull requests" },
    { title: "GitHub Docs: GitHub Pages", url: "https://docs.github.com/en/pages", note: "Publishing static sites from a repository" },
    { title: "GitHub Docs: GitHub Actions", url: "https://docs.github.com/en/actions", note: "Workflows, triggers and automated checks" },
  ],
  glossary: [
    { term: "Version control", definition: "Software that records the history of a set of files so you can see, compare and restore earlier versions and combine work from several people." },
    { term: "Repository", definition: "A project folder whose history Git tracks; the history itself lives in a hidden .git folder." },
    { term: "Working tree", definition: "The ordinary files and folders you see and edit in your project." },
    { term: "Staging area (index)", definition: "Git's proposal for the next commit. You add content to it with git add." },
    { term: "Commit", definition: "A saved snapshot of all tracked files, with an author, date, message and a link to its parent commit." },
    { term: "Hash", definition: "The long hexadecimal ID Git computes for each commit from its contents and history." },
    { term: "Branch", definition: "A movable name that points at a commit and moves forward as you commit on it." },
    { term: "HEAD", definition: "Git's marker for where you are: normally it points at the current branch." },
    { term: "Merge", definition: "Combining the work of one branch into another." },
    { term: "Fast-forward", definition: "A merge where the receiving branch has no new commits, so Git simply moves its pointer forward." },
    { term: "Merge conflict", definition: "A situation where two branches changed the same part of a file differently and Git needs a person to decide the result." },
    { term: "Remote", definition: "Another copy of the repository, usually on a hosting service, that you exchange commits with." },
    { term: "origin", definition: "The conventional name for the remote a repository was cloned from or first pushed to." },
    { term: "Pull request", definition: "A GitHub proposal to merge one branch into another, with a place to discuss and review the change." },
    { term: "Fork", definition: "Your own copy, on GitHub, of someone else's repository." },
    { term: "Revert", definition: "A new commit that undoes the changes of an earlier commit without removing it from history." },
    { term: ".gitignore", definition: "A file listing patterns for files Git should not track." },
    { term: "Continuous integration (CI)", definition: "Automatically running checks on every push or pull request so problems are caught before merging." },
  ],
  modules: [
    {
      id: "version-control-basics",
      title: "Version control and Git's model",
      summary: "Why version control exists, how Git thinks about your files, and how to record your first commits.",
      lessons: [
        {
          id: "why-version-control",
          title: "Why version control exists",
          objectives: [
            "Explain three problems version control solves: snapshots, history and collaboration",
            "Distinguish Git, the tool, from GitHub, the hosting service",
            "Configure Git with your name, email and default branch name",
          ],
          body: `Every project changes. You add a page, fix a bug, rewrite a paragraph, then realise the old version was better. Without a system, people cope by copying folders: \`site-final\`, \`site-final-2\`, \`site-final-REALLY\`. That works until you need to answer a simple question, such as "what changed between Tuesday and today, and why?"

**Version control** is software that records the history of a set of files so you can answer questions like that. It gives you three things that copied folders can't.

## 1. Snapshots you can return to

A version control system lets you save a **snapshot**: a record of exactly what every tracked file looked like at one moment, with a short message describing it. If a change breaks something, you can find the last good snapshot and get back to it, instead of guessing which folder copy is the right one.

## 2. A history that explains itself

Each snapshot records who made it, when, and why. That turns the project's history into documentation. Months later you can find the exact change that introduced a bug, read the reason it was made, and see every file it touched.

## 3. Collaboration without overwriting each other

When two people edit the same files, emailing copies back and forth guarantees that someone's work gets lost. Version control tracks each person's changes separately and combines them. When two changes really do clash, it stops and asks a person to decide, rather than silently keeping one and throwing the other away.

## Git and GitHub are not the same thing

**Git** is a version control system: a program that runs on your computer. Git works entirely offline, and every copy of a Git project contains its full history.

**GitHub** is a website that hosts Git repositories online and adds collaboration features around them: pull requests, code review, issues, website hosting and automation. Other services, such as GitLab and Bitbucket, offer similar features.

A common misconception is that you need GitHub to use Git, or that "pushing to GitHub" is how you save your work. In fact you record history locally with Git. GitHub is where you *share* that history, and it also acts as an off-site backup once you push to it.

| | Git | GitHub |
|---|---|---|
| What it is | A program on your computer | A hosting service on the web |
| Works offline | Yes | No |
| Records history | Yes, in your project folder | Stores the history you push to it |
| Pull requests and issues | No | Yes |

## Setting up Git once

You will type Git commands in a **terminal** (also called the command line): a window where you type commands and read their text output.

## Installing Git

- **Windows:** download Git for Windows from git-scm.com/download/win and run the installer. It adds **Git Bash**, a terminal for every command in this course, and Git Credential Manager, which signs you in to GitHub.
- **macOS:** open Terminal and run \`git --version\`. If Git is missing, macOS offers to install the Xcode Command Line Tools, which include it. Accept, then run the command again.
- **Linux:** use your distribution's package manager, for example \`sudo apt install git-all\` on Debian or Ubuntu, or \`sudo dnf install git-all\` on Fedora.

Then check that Git is installed:

\`\`\`console
$ git --version
git version 2.47.1
\`\`\`

Your version number will probably differ. This course uses commands available in Git 2.28 and later, including \`git switch\` and \`git restore\`, which were added in Git 2.23.

Next, tell Git who you are, because every snapshot records an author:

\`\`\`bash
git config --global user.name "Sam Lee"
git config --global user.email "sam@example.com"
git config --global init.defaultBranch main
git config --global core.editor "nano"
git config --global pull.rebase false
\`\`\`

The third line sets the name of the first branch in new repositories. Depending on your Git version and configuration, that branch is called \`main\` or \`master\`. GitHub uses \`main\` for new repositories, so this course does too. If you see \`master\` in your own output, everything in the course still applies.

The fourth line chooses the text editor Git opens when it needs a message from you, for example for a commit without \`-m\` or a merge. Without it, Git usually falls back to Vim, which surprises many beginners. nano is a simple terminal editor. If you prefer Visual Studio Code, or your system has no nano, set \`"code --wait"\` instead, where \`--wait\` makes Git wait until you close the file. The last line tells \`git pull\` to merge when your branch and the remote have both changed. Without it, recent Git versions stop with "fatal: Need to specify how to reconcile divergent branches."

:::warning Your email address becomes public
The name and email are stored in every commit you make, and anyone who can see the repository can read them. GitHub provides a private "noreply" address you can use as your commit email instead; its documentation on setting your commit email address explains how.
:::

## Finding what broke the menu

Sam is building a recipe website. On Monday the home page works. On Wednesday, after "tidying up" three files, the navigation menu has disappeared.

With copied folders, Sam opens several copies side by side and compares files by eye. With Git, Sam lists the snapshots made since Monday, sees one called "Rename CSS classes for consistency", views exactly which lines it changed, and spots the renamed class that the menu depended on. The fix takes minutes, because the history already contains the answer.

That is the rhythm of this course: make a change, record a snapshot with a clear message, and rely on the history when something goes wrong.`,
          keyTerms: [
            { term: "Version control", definition: "Software that records the history of files so you can compare, restore and combine versions." },
            { term: "Git", definition: "A version control system that runs on your computer and works offline." },
            { term: "GitHub", definition: "A web service that hosts Git repositories and adds pull requests, issues, Pages and Actions." },
            { term: "Terminal", definition: "A text window where you type commands and read their output." },
          ],
          exercise: {
            type: "reflect",
            title: "Terminal task: set up Git",
            prompt: `Install Git using the steps for your operating system, then run the five \`git config --global\` commands from this lesson with your own name and email. Finally, run these two commands and paste their output into the box:

\`\`\`bash
git --version
git config --global --list
\`\`\``,
            guidance: `Compare your output with this checklist:

- **A version line** such as \`git version 2.47.1\`. Any version from 2.28 onwards works for this course.
- **Five settings**, one per line: \`user.name\`, \`user.email\`, \`init.defaultbranch=main\`, \`core.editor\` and \`pull.rebase=false\`. Git prints setting names in lower case, so \`init.defaultBranch\` appears as \`init.defaultbranch\`.
- **Your own name and email** (or your GitHub noreply address), not the example values.

If the terminal says \`git\` isn't found, close it, open a new terminal and try again; if that fails, the installation didn't finish. If a setting is missing, run its \`git config --global\` line again. Extra settings from an earlier installation are fine.`,
            modelAnswer: `\`\`\`console
$ git --version
git version 2.47.1
$ git config --global --list
user.name=Sam Lee
user.email=sam@example.com
init.defaultbranch=main
core.editor=nano
pull.rebase=false
\`\`\``,
          },
          check: [
            {
              type: "scenario",
              scenario: "Sam has used Git for a month and commits several times a day, but has never pushed the repository anywhere. Sam's laptop is stolen.",
              prompt: "What happens to the project's history?",
              options: [
                "It is lost with the laptop, because the only copy of the repository was on it",
                "It is safe, because Git automatically uploads every commit to GitHub",
                "It is safe, because commits are stored on Git's central server",
                "Only the latest commit is lost; earlier commits are stored elsewhere",
              ],
              answer: 0,
              feedback: [
                "Correct: Git stores history in the project's .git folder. Without a pushed copy, it goes wherever the laptop goes.",
                "Git never uploads anything on its own. You have to push to a remote deliberately.",
                "Git has no central server. Every repository is a complete, independent copy.",
                "All commits live in the same local .git folder, so all of them are lost together.",
              ],
              explain: "Git is local. Pushing to a remote such as GitHub is what creates a second copy that survives a lost or broken computer.",
            },
            {
              type: "single",
              prompt: "Why might your first branch be called master instead of main?",
              options: [
                "It depends on your Git version and the init.defaultBranch setting",
                "master is the name Git uses for private repositories, and main for public ones",
                "Git renames your first branch to main when you first push it to GitHub",
                "master means the repository was created incorrectly and should be recreated",
              ],
              answer: 0,
              feedback: [
                "Correct: the initial branch name comes from configuration, and older defaults used master.",
                "Repository visibility has nothing to do with branch names.",
                "Pushing never renames your local branches, whichever host you push to.",
                "Both names are just labels. Nothing is wrong with a repository that uses master.",
              ],
              explain: "Branch names are labels. The initial one is set by init.defaultBranch, or by your Git version's default if that setting is absent.",
            },
          ],
          takeaways: [
            "Version control gives you restorable snapshots, a self-explaining history and safe collaboration.",
            "Git records history locally and works offline; GitHub hosts and shares repositories and adds collaboration tools.",
            "Set user.name, user.email and init.defaultBranch once before you start, and remember your commit email is visible.",
          ],
          resources: [
            { title: "Pro Git: First-Time Git Setup", url: "https://git-scm.com/book/en/v2/Getting-Started-First-Time-Git-Setup", note: "Configuring your identity and editor" },
          ],
        },
        {
          id: "how-git-thinks",
          title: "How Git thinks: working tree, staging area and commits",
          objectives: [
            "Describe the working tree, staging area and repository, and how content moves between them",
            "Explain why a commit is a snapshot with a parent, not a list of changes",
            "Explain what branches and HEAD point to",
          ],
          body: `Most Git confusion comes from not having a picture of where your files live. Git has three places that matter, and almost every command moves content between them.

## The three areas

1. **Working tree.** The ordinary files and folders you see and edit in your project folder.
2. **Staging area**, also called the **index**. Git's proposal for your next snapshot. You decide what goes into it with \`git add\`.
3. **Repository.** The permanent history of snapshots, stored in a hidden \`.git\` folder at the top of your project.

Content flows in one direction when you record work:

\`\`\`text
working tree  --git add-->  staging area  --git commit-->  repository
\`\`\`

Why have a middle step? Because your working tree is often messy. You might have fixed a bug and also started an unrelated experiment. The staging area lets you commit only the bug fix, so each snapshot tells one clear story.

A common misconception is that the staging area holds only "the changes". It actually holds a complete proposed snapshot of every tracked file. Straight after a commit, the staging area matches that commit exactly. \`git add file\` replaces that file's entry with its current contents from the working tree.

## A commit is a snapshot, not a list of changes

A **commit** is Git's name for a saved snapshot. Many people believe a commit stores a *diff*: only the lines that changed. It doesn't. Conceptually, each commit records the complete contents of every tracked file at that moment, plus:

- the author and the date,
- a message,
- a link to its **parent**, the commit that came before it.

Git keeps this efficient. If a file didn't change, the new commit simply refers to the same stored content as before, so unchanged files cost almost nothing. Git also compresses its storage internally, but that is a storage detail, not the model you work with. When you ask "what changed?", Git *computes* the difference on demand by comparing two snapshots. That is why Git can compare any two commits, not just neighbouring ones.

Each commit is identified by a **hash**: a 40-character hexadecimal ID that Git computes from the commit's contents, such as \`3f2a1c9e8b7d6a5f4e3d2c1b0a9f8e7d6c5b4a39\`. Repositories created with the newer SHA-256 format use 64-character IDs instead; everything else works the same. You'll usually see a shortened form like \`3f2a1c9\`. Because the hash covers the contents *and* the parent link, changing any old commit gives it a different hash, and every commit after it changes too. Keep that in mind for the lesson on undoing things.

## Parents make a history

Commits link backwards through their parents:

\`\`\`text
A <-- B <-- C
\`\`\`

C's parent is B, and B's parent is A. The very first commit in a repository is the **root commit**, and it has no parent. Later you'll meet merge commits, which have two parents.

## Branches and HEAD are pointers

A **branch** is a movable name that points at one commit. When you commit on a branch, Git creates the new commit with the branch's current commit as its parent, then moves the branch name forward to the new commit.

**HEAD** is Git's answer to "where am I?". Normally HEAD points at a branch name, and that branch points at a commit:

\`\`\`text
A <-- B <-- C  <-- main  <-- HEAD
\`\`\`

You can see this for yourself. The file \`.git/HEAD\` usually contains a single line such as \`ref: refs/heads/main\`. Looking is fine, but never edit files inside \`.git\` by hand: Git manages them.

## Putting it together

Suppose you edit both \`index.html\` and \`style.css\`, then run \`git add index.html\` and \`git commit\`. The new commit contains the new \`index.html\` and the *previously committed* \`style.css\`, because that is what the staging area held. Your edit to \`style.css\` is still in the working tree, waiting to be staged. Nothing is lost; it just isn't part of that snapshot.

Hold this three-area picture in your head and every command in the rest of the course becomes predictable: \`add\` moves content into the staging area, \`commit\` records the staging area as a snapshot, and branches and HEAD tell Git where the next snapshot belongs.`,
          keyTerms: [
            { term: "Working tree", definition: "The files you see and edit in your project folder." },
            { term: "Staging area (index)", definition: "A complete proposed snapshot for the next commit, filled with git add." },
            { term: "Parent", definition: "The commit a commit was built on. The root commit has none; a merge commit has two." },
            { term: "HEAD", definition: "Git's marker for your current position, normally pointing at a branch name." },
          ],
          exercise: {
            type: "match",
            title: "Match Git's building blocks",
            prompt: "Match each term with what it means in Git.",
            pairs: [
              ["Working tree", "The files you see and edit in your project folder"],
              ["Staging area", "The proposed contents of the next commit"],
              ["Commit", "A saved snapshot of all tracked files with a message and a parent"],
              ["Parent", "The commit that a new commit was built on top of"],
              ["Branch", "A movable name pointing at one commit"],
              ["HEAD", "Git's marker for where you are, usually pointing at a branch"],
            ],
            explain:
              "You edit in the working tree, stage with git add, and record a commit that links to its parent. Branches name commits, and HEAD says which branch you are on.",
          },
          check: [
            {
              type: "single",
              prompt: "Which statement about what a Git commit records is accurate?",
              options: [
                "It records a snapshot of every tracked file, reusing unchanged content",
                "It records only the lines that changed since the previous commit, as a patch",
                "It records only the files you changed, and other files are lost",
                "It records a copy of the entire working tree, including files you never added",
              ],
              answer: 0,
              feedback: [
                "Correct: commits are snapshots. Unchanged files point at content Git already stored, which keeps them cheap.",
                "This is the common 'commits are diffs' misconception. Git computes diffs on demand by comparing snapshots.",
                "Unchanged tracked files are still part of every snapshot; Git just doesn't store them twice.",
                "Untracked files are never included. A commit records what was in the staging area.",
              ],
              explain: "A commit is a snapshot of the staging area with a link to its parent. Diffs are calculated when you ask for them.",
            },
            {
              type: "scenario",
              scenario: "You edit `about.html` and `menu.html`. You run `git add about.html`, then `git commit -m \"Update opening hours\"`.",
              prompt: "What does the new commit contain for menu.html?",
              options: [
                "The version from the previous commit, because your edit was never staged",
                "Your new edit, because Git commits every modified file",
                "Nothing: menu.html is removed from the snapshot",
                "A conflict marker, because the file is half-staged",
              ],
              answer: 0,
              feedback: [
                "Correct: the commit records the staging area, which still held the old menu.html. Your edit waits in the working tree.",
                "git commit records only what is staged. Unstaged edits stay in the working tree.",
                "Tracked files stay in every snapshot. Not staging an edit doesn't delete the file.",
                "Conflict markers only appear during merges. Nothing is half-staged here.",
              ],
              explain: "The staging area holds a full proposed snapshot. Unstaged edits remain in the working tree until you add them.",
            },
          ],
          takeaways: [
            "Content moves from the working tree to the staging area with git add, and into the repository with git commit.",
            "A commit is a full snapshot with a parent link, not a stored diff; Git computes differences on demand.",
            "A branch is a pointer to a commit, and HEAD normally points at the current branch.",
          ],
          resources: [
            { title: "Pro Git: Branches in a Nutshell", url: "https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell", note: "Diagrams of commits, snapshots, branches and HEAD" },
          ],
        },
        {
          id: "first-repository",
          title: "Your first repository: init, status, add, commit and log",
          objectives: [
            "Create a repository and record commits with init, add and commit",
            "Read git status output and explain untracked, staged and modified files",
            "Read commit history with git log",
          ],
          body: `Time to make a repository. A **repository**, or "repo", is a project folder whose history Git tracks. You'll use five commands, and one of them, \`git status\`, you will run constantly.

## Create the repository

\`\`\`console
$ mkdir recipes
$ cd recipes
$ git init
Initialized empty Git repository in /home/sam/recipes/.git/
\`\`\`

\`git init\` creates the hidden \`.git\` folder, and nothing else changes: your files are still ordinary files. If you skipped the \`init.defaultBranch\` setting from the first lesson, Git may also print a hint about the initial branch name. It is harmless.

## Ask Git what it sees

\`git status\` reports the state of the working tree and the staging area. It never changes anything, so run it whenever you're unsure.

\`\`\`console
$ git status
On branch main

No commits yet

nothing to commit (create/copy files and use "git add" to track)
\`\`\`

Now create a file called \`index.html\` with a heading in it, and ask again:

\`\`\`console
$ git status
On branch main

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
\tindex.html

nothing added to commit but untracked files present (use "git add" to track)
\`\`\`

**Untracked** means Git can see the file but has never recorded it. Git does not start tracking files on its own; you decide what belongs in the project.

## Stage and commit

\`\`\`console
$ git add index.html
$ git status
On branch main

No commits yet

Changes to be committed:
  (use "git rm --cached <file>..." to unstage)
\tnew file:   index.html

$ git commit -m "Add home page with site title"
[main (root-commit) 3f2a1c9] Add home page with site title
 1 file changed, 12 insertions(+)
 create mode 100644 index.html
\`\`\`

Read the commit output piece by piece: the branch (\`main\`), the fact that this is the first commit (\`root-commit\`), its short hash (\`3f2a1c9\`), your message, and a summary of what changed. The \`-m\` option supplies the message on the command line. Without it, Git opens a text editor for you to write one: the editor you set with \`core.editor\` in the first lesson. Git continues when you save the message and close the editor.

:::tip Stuck in Vim?
If Git opened Vim because no editor was set, press Esc, type \`:wq\` and press Enter to save and quit. Type \`:q!\` instead to quit without saving your changes. Then set \`core.editor\` as shown in the first lesson so it doesn't happen again.
:::

Notice the hint lines in brackets. They change with the situation: in a repository with no commits, Git suggests \`git rm --cached\` to unstage, and once commits exist it suggests \`git restore --staged\`. Reading the hints is a reliable way to learn the right next command.

## Change, stage, commit again

Edit \`index.html\` to add a paragraph, then check:

\`\`\`console
$ git status
On branch main
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
\tmodified:   index.html

no changes added to commit (use "git add" and/or "git commit -a")
\`\`\`

**Modified** means the file differs from the last commit, but the new version isn't staged. A frequent beginner mistake is to run \`git commit\` at this point and be surprised when Git replies "no changes added to commit". The edit is in the working tree, not the staging area, so stage it first:

\`\`\`console
$ git add index.html
$ git commit -m "Add introduction paragraph"
[main 8b1e4d2] Add introduction paragraph
 1 file changed, 1 insertion(+)
$ git status
On branch main
nothing to commit, working tree clean
\`\`\`

**Working tree clean** means everything agrees: nothing is modified and nothing is waiting in the staging area.

## Read the history

\`\`\`console
$ git log
commit 8b1e4d2a7c9f0e1d3b5a6c8e9f0a1b2c3d4e5f60 (HEAD -> main)
Author: Sam Lee <sam@example.com>
Date:   Fri Dec 4 10:15:32 2026 +0000

    Add introduction paragraph

commit 3f2a1c9e8b7d6a5f4e3d2c1b0a9f8e7d6c5b4a39
Author: Sam Lee <sam@example.com>
Date:   Fri Dec 4 09:58:07 2026 +0000

    Add home page with site title
\`\`\`

The newest commit comes first. \`(HEAD -> main)\` shows that HEAD points at \`main\`, which points at that commit. If the log fills the screen, it opens in a scrolling viewer; press \`q\` to leave. For a compact view, use one line per commit:

\`\`\`console
$ git log --oneline
8b1e4d2 (HEAD -> main) Add introduction paragraph
3f2a1c9 Add home page with site title
\`\`\`

## The everyday loop

1. Edit files.
2. Run \`git status\` to see what changed.
3. \`git add\` the files that belong in this snapshot.
4. \`git commit -m "..."\` with a message that explains the change.

## One repository per project

Run \`git init\` inside the project folder, not in your home folder or desktop. Git treats everything below the folder containing \`.git\` as part of the repository, so a repository created too high up would see every file you own as untracked. If \`git status\` ever lists hundreds of unrelated files, check where the \`.git\` folder is.

:::tip Status is free
\`git status\` only reads. Running it before and after other commands is the fastest way to build an accurate picture of what Git is doing.
:::`,
          keyTerms: [
            { term: "Untracked file", definition: "A file Git can see in the working tree but has never recorded." },
            { term: "Staged", definition: "Added to the staging area, so it will be included in the next commit." },
            { term: "Modified", definition: "Changed since the last commit but not yet staged." },
            { term: "Root commit", definition: "The first commit in a repository, which has no parent." },
          ],
          exercise: {
            type: "predict",
            title: "Predict git status",
            language: "bash",
            code: `$ git init
$ echo "Pancakes" > pancakes.txt
$ git add pancakes.txt
$ git commit -m "Add pancake recipe"
$ echo "Waffles" > waffles.txt
$ git status`,
            prompt: "Under which heading does `git status` list `waffles.txt`? Type the heading exactly as Git prints it, without the colon.",
            accept: ["Untracked files", "Untracked files:", "untracked"],
            explain:
              "waffles.txt was created after the commit and never added, so Git can see it but has never recorded it. git status lists it under \"Untracked files:\". pancakes.txt isn't listed at all, because it is committed and unchanged.",
          },
          check: [
            {
              type: "debug",
              language: "text",
              prompt: "This sequence should create a repository and record notes.txt in its first commit. Click the line that fails.",
              code: `git init
git status
git add notes.txt
git commit "Add first notes"`,
              answerLine: 4,
              fix: `git commit -m "Add first notes"`,
              explain:
                "Without -m, Git treats \"Add first notes\" as a file path and reports that the pathspec did not match any files. The message must follow -m (or be written in the editor Git opens).",
            },
            {
              type: "single",
              prompt: "`git status` ends with \"nothing to commit, working tree clean\". What does that tell you?",
              options: [
                "No tracked file differs from the last commit, and nothing is staged",
                "The repository has no commits yet",
                "All your committed changes have been uploaded to GitHub, so the remote matches",
                "Git has deleted any untracked files",
              ],
              answer: 0,
              feedback: [
                "Correct: the working tree, staging area and latest commit all agree.",
                "A repository with no commits says \"No commits yet\" instead.",
                "git status describes your local repository. It doesn't contact the remote, and pushing is a separate step.",
                "Git never deletes untracked files on its own. If any existed, status would list them.",
              ],
              explain: "A clean status means there is nothing new to stage or commit. It says nothing about any remote.",
            },
          ],
          takeaways: [
            "git init creates a repository; git status shows untracked, modified and staged files without changing anything.",
            "Stage with git add, then record with git commit -m; an unstaged edit is not included in a commit.",
            "git log lists history newest first; git log --oneline gives a compact view.",
          ],
          resources: [
            { title: "Pro Git: Recording Changes to the Repository", url: "https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository", note: "Tracking, staging and committing files" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A teammate says: \"We don't need Git. Our shared cloud folder already keeps the latest version of every file.\"",
            prompt: "Which benefit of version control does a shared folder that keeps only the latest version NOT provide?",
            options: [
              "Restorable snapshots with messages, and safe combining of two people's edits",
              "Access to the same up-to-date files from several computers, kept in sync for you",
              "Automatic saving of files as you type",
              "A place to store large video files",
            ],
            answer: 0,
            feedback: [
              "Correct: version control records why each change was made, lets you return to any snapshot, and combines concurrent work instead of overwriting it.",
              "A shared folder already does this. It isn't what version control adds.",
              "Autosave is an editor feature, and Git deliberately does not record anything until you commit.",
              "Storing large media isn't Git's strength, and it isn't the benefit being asked about.",
            ],
            explain: "Version control's value is meaningful, restorable history and safe merging of concurrent work, not file storage or syncing.",
          },
          {
            type: "multi",
            prompt: "Which statements about Git commits are true? Select all that apply.",
            options: [
              "Each commit records a snapshot of all tracked files",
              "Every commit except the root commit has at least one parent",
              "Changing an old commit's contents gives it a different hash",
              "A commit stores only the lines that changed",
              "You can edit a commit in place and keep the same hash",
            ],
            answers: [0, 1, 2],
            feedback: [
              "True: commits are snapshots, with unchanged files sharing stored content.",
              "True: the root commit has none, ordinary commits have one and merge commits have two.",
              "True: the hash is computed from the contents, so any change produces a new hash.",
              "False: this is the 'commits are diffs' misconception. Diffs are computed when you ask.",
              "False: commits can't be edited. 'Changing' one really creates a replacement with a new hash.",
            ],
            explain: "Commits are immutable snapshots linked to their parents. Their hashes depend on their contents, so any change makes a new commit.",
          },
          {
            type: "fill",
            prompt: "A file that Git can see in your project folder but has never recorded is described as ____.",
            accept: ["untracked", "an untracked file", "untracked file"],
            explain: "git status lists such files under \"Untracked files\" until you git add them.",
          },
          {
            type: "code",
            language: "text",
            prompt: "Complete the command that shows the history compactly: one commit per line, with a short hash and the summary line.",
            code: "git log ____",
            accept: ["--oneline"],
            explain: "git log --oneline prints each commit's short hash and summary line on a single line. --pretty=oneline also prints one line per commit, but with the full 40-character hash.",
          },
          {
            type: "order",
            prompt: "Put these steps in order to start tracking a new project and record its first snapshot.",
            items: [
              "mkdir recipes, cd recipes, then git init",
              "Create index.html inside the new recipes folder",
              "git status (index.html is listed as untracked)",
              "git add index.html",
              "git commit -m \"Add home page\"",
              "git log --oneline",
            ],
            explain: "You create the folder and the repository inside it, create a file, confirm Git sees it, stage it, commit it, and then check the history.",
          },
          {
            type: "single",
            prompt: "The file `.git/HEAD` contains `ref: refs/heads/main`. What does that mean?",
            options: [
              "You are on main, so your next commit will move main forward",
              "main is the one branch that exists in this repository right now",
              "The repository is in an error state",
              "main has been pushed to GitHub and is in sync with origin/main",
            ],
            answer: 0,
            feedback: [
              "Correct: HEAD points at the branch name main, so commits are added to main.",
              "HEAD names the current branch only. Other branches may also exist.",
              "This is the normal state of a repository.",
              "HEAD is purely local and says nothing about remotes.",
            ],
            explain: "HEAD normally points at a branch name. That branch is the one that moves when you commit.",
          },
          {
            type: "short",
            prompt: "In two or three sentences, explain why Git has a staging area between your working tree and your commits.",
            modelAnswer:
              "Your working tree often contains several unrelated changes at once. The staging area lets you choose exactly what goes into the next snapshot, so you can commit one logical change at a time. Each commit then tells a single clear story that is easier to review and undo.",
            keyPoints: [
              "The working tree can contain several unrelated changes",
              "Staging lets you choose exactly what the next commit contains",
              "This produces focused commits that are easier to review and undo",
            ],
          },
        ],
      },
    },
    {
      id: "everyday-git",
      title: "Everyday Git: inspecting, committing and undoing",
      summary: "Read diffs and history, write commits other people can use, and pick the safe way to undo a mistake.",
      lessons: [
        {
          id: "inspecting-changes",
          title: "Seeing exactly what changed: diff, log and show",
          objectives: [
            "Read a unified diff, including its hunk headers",
            "Choose between git diff, git diff --staged and git diff HEAD",
            "Inspect history and individual commits with git log and git show",
          ],
          body: `Before you commit, you should know exactly what you're committing. Before you trust a commit someone else made, you should be able to see it. Three commands give you that view: \`git diff\`, \`git log\` and \`git show\`.

## git diff: what have I changed but not staged?

\`\`\`console
$ git diff
diff --git a/index.html b/index.html
index 5d3c1e2..a7f9b04 100644
--- a/index.html
+++ b/index.html
@@ -9,5 +9,6 @@
 <body>
   <h1>Sam's Recipes</h1>
   <p>Simple food, written down.</p>
+  <p>Contact: sam@example.com</p>
 </body>
 </html>
\`\`\`

Here is how to read it:

- \`--- a/index.html\` is the old version and \`+++ b/index.html\` is the new one.
- \`@@ -9,5 +9,6 @@\` is a **hunk header**. A hunk is one section of changes. This one starts at line 9 and covers 5 lines in the old version and 6 in the new one: the added line plus up to three unchanged lines on each side.
- Lines starting with \`+\` were added and lines starting with \`-\` were removed. Lines starting with a space are unchanged **context**, shown to help you find your place.

Git compares whole lines. If you change one word, the diff shows the old line with \`-\` and the new line with \`+\`.

## git diff --staged: what will my next commit contain?

This is where many people get confused. After \`git add index.html\`, plain \`git diff\` shows *nothing* for that file. The change hasn't vanished. Plain \`git diff\` compares the working tree with the staging area, and after \`git add\` they match. To compare the staging area with the last commit, which is exactly what \`git commit\` would record, use:

\`\`\`console
$ git diff --staged
\`\`\`

\`--cached\` is an older name for the same option, and you will see it in many tutorials.

| Command | Compares | Answers |
|---|---|---|
| \`git diff\` | working tree with staging area | What have I changed but not staged? |
| \`git diff --staged\` | staging area with last commit | What will my next commit contain? |
| \`git diff HEAD\` | working tree with last commit | What have I changed in total? |

## git log: what happened, and when?

You met \`git log\` and \`git log --oneline\` in the last module. A few more options make it a search tool:

- \`git log -n 5\` shows only the five most recent commits.
- \`git log -- style.css\` shows only commits that changed \`style.css\`. The \`--\` separates options from file paths.
- \`git log -p\` shows each commit followed by its diff.

## git show: what did one commit do?

\`\`\`console
$ git show 8b1e4d2
commit 8b1e4d2a7c9f0e1d3b5a6c8e9f0a1b2c3d4e5f60
Author: Sam Lee <sam@example.com>
Date:   Fri Dec 4 10:15:32 2026 +0000

    Add introduction paragraph

diff --git a/index.html b/index.html
index 9a1b2c3..5d3c1e2 100644
--- a/index.html
+++ b/index.html
@@ -8,5 +8,6 @@
 </head>
 <body>
   <h1>Sam's Recipes</h1>
+  <p>Simple food, written down.</p>
 </body>
 </html>
\`\`\`

\`git show\` with no argument shows the commit HEAD points at. You can name a commit by its short hash, by a branch name, or relative to HEAD: \`HEAD~1\` is the parent of HEAD, and \`HEAD~2\` is its grandparent.

## A worked example: where did the bug come from?

The recipe cards on Sam's site suddenly have no spacing between them. Sam runs \`git log --oneline -- style.css\` and sees three recent commits that touched the stylesheet. \`git show\` on the newest one reveals a line \`-  margin-bottom: 1rem;\` that was removed while "tidying up" unrelated rules. The cause took two commands to find, and the commit message explains what the author was trying to do, which helps Sam fix it without undoing the useful part.

## A habit worth building

Before every commit, run \`git diff --staged\` and read it. You will catch leftover debugging lines, accidental whitespace changes and files you didn't mean to include, while they are still cheap to fix. Reviewers will read the same diff later. Reading it first is the simplest courtesy you can offer them.

:::tip Leaving the pager
Long output from \`git log\`, \`git diff\` and \`git show\` opens in a **pager**, a scrolling viewer. Use the arrow keys or the space bar to move, and \`q\` to quit.
:::`,
          keyTerms: [
            { term: "Diff", definition: "A line-by-line listing of the differences between two versions of files." },
            { term: "Hunk", definition: "One section of a diff, introduced by a header such as @@ -8,3 +8,4 @@." },
            { term: "HEAD~1", definition: "The parent of the commit HEAD points at." },
          ],
          exercise: {
            type: "match",
            title: "Which command answers the question?",
            prompt: "Match each command with the question it answers.",
            pairs: [
              ["git diff", "What have I changed but not staged yet?"],
              ["git diff --staged", "What exactly will my next commit contain?"],
              ["git log --oneline", "What is the recent history, one commit per line?"],
              ["git log -- style.css", "Which commits changed style.css?"],
              ["git show HEAD~1", "What did the commit before the latest one change?"],
              ["git status", "Which files are untracked, modified or staged?"],
            ],
            explain:
              "git diff compares the working tree with the staging area, and --staged compares the staging area with the last commit. git log lists history, optionally filtered to a path. git show displays one commit and its diff. git status summarises file states without showing line-level changes.",
          },
          check: [
            {
              type: "code",
              language: "text",
              prompt: "You've staged your changes and want to read exactly what `git commit` will record. Complete the command.",
              code: "git diff ____",
              accept: ["--staged", "--cached"],
              explain: "git diff --staged (or its older name --cached) compares the staging area with the last commit, which is what the next commit will contain.",
            },
            {
              type: "scenario",
              scenario: "You edit `menu.html`, run `git add menu.html`, then run `git diff`. It prints nothing.",
              prompt: "Why?",
              options: [
                "Plain git diff compares against the staging area, which now matches",
                "git add moved the edit out of the working tree, leaving nothing to compare",
                "git add also committed the change, so it no longer counts as a difference",
                "git diff compares your branch with the remote, which updates when you push",
              ],
              answer: 0,
              feedback: [
                "Correct: plain git diff compares the working tree with the staging area. Your change is staged, so use git diff --staged to see it.",
                "git add copies your changes into the staging area; the working tree keeps them.",
                "Only git commit creates commits. The change is staged, not committed.",
                "git diff is entirely local. Plain git diff compares the working tree with the staging area.",
              ],
              explain: "After staging, the working tree and staging area agree, so plain git diff is empty. git diff --staged shows the staged change.",
            },
          ],
          takeaways: [
            "In a diff, + lines were added, - lines were removed, and hunk headers give line positions.",
            "git diff shows unstaged changes; git diff --staged shows what the next commit will contain.",
            "git log -- path and git show help you find which commit changed something and why.",
          ],
          resources: [
            { title: "git-diff reference", url: "https://git-scm.com/docs/git-diff", note: "All the ways to compare commits, the index and the working tree" },
          ],
        },
        {
          id: "good-commits",
          title: "Writing commits other people can use",
          objectives: [
            "Split work into small, focused commits using the staging area",
            "Write a commit message with a clear summary line and a body that explains why",
          ],
          body: `A commit is a message to the future: to teammates, to reviewers, and to you in six months when something breaks. Two things make commits useful: what goes *into* each commit, and how the message describes it.

## Small and focused

A good commit makes **one logical change**. "Add search box" is one change. "Add search box, fix footer typo, reformat CSS and upgrade a library" is four changes sharing one message.

Focused commits pay off in three ways:

- **Review.** A reviewer can genuinely understand a 30-line focused change. A 600-line mixed change gets skimmed.
- **Finding bugs.** When a problem appears, a focused commit points straight at the cause.
- **Undoing.** You can undo one focused commit (next lesson) without also losing unrelated work that was bundled with it.

Many beginners wait to commit once, when a feature or a day's work is finished. Commits are local and cheap. Commit whenever the project reaches a small, coherent, working state. You can always share them later.

## Using the staging area to split work

If your working tree contains two unrelated changes, stage and commit them separately:

\`\`\`console
$ git status --short
 M about.html
 M style.css
$ git add about.html
$ git commit -m "Fix broken link to contact page"
$ git add style.css
$ git commit -m "Increase body text size for readability"
\`\`\`

\`git status --short\` prints a compact two-column view. The first column is the staging area and the second is the working tree, so \` M\` means "modified, not staged". When unrelated changes are in the *same* file, \`git add -p\` (patch mode) shows each hunk and asks whether to stage it.

Be careful with shortcuts. \`git add .\` stages everything in the current folder, and \`git commit -a\` stages every modified tracked file. Both are convenient, and both make it easy to commit something you didn't intend. Check \`git status\` first.

## Anatomy of a good message

This convention is described in the Pro Git book and used by most projects:

\`\`\`text
Add search box to recipe list

Visitors with more than a few dozen recipes could not find
anything without scrolling. The box filters the list by
title as you type. Matching ignores upper and lower case.

Closes #14
\`\`\`

- **Summary line.** About 50 characters, no full stop, written in the **imperative mood**: "Add", "Fix", "Remove". A useful test is that it completes the sentence "If applied, this commit will…". Many tools, including \`git log --oneline\` and GitHub's commit lists, show only this line.
- **Blank line.** Git and other tools use it to separate the summary from the body.
- **Body (optional).** Wrapped at about 72 characters. It explains **why** the change was needed and anything surprising. The diff already shows *what* changed; the message is the only place to record the reason.
- **References.** On GitHub, a line such as \`Closes #14\` links the commit to issue 14. You'll learn about issues in module 4.

For a message with a body, run \`git commit\` without \`-m\` and Git opens your text editor (the one set by \`core.editor\`; see "Stuck in Vim?" in the first-repository lesson if it's Vim).

Some teams add their own rules, such as **Conventional Commits**, which prefix the summary with a type like \`fix:\` or \`feat:\`. Follow whatever your project already uses. Consistency matters more than any particular style.

## Before and after

| Weak message | Better message |
|---|---|
| \`stuff\` | \`Add vegetarian filter to recipe list\` |
| \`fixed it\` | \`Fix crash when a recipe has no ingredients\` |
| \`Update index.html\` | \`Add opening hours to home page\` |
| \`changes\` | \`Rename .btn class to .button across site\` |

"Update index.html" is a typical weak message: it names the file, which the diff already shows, but not the change or the reason.

## Splitting an afternoon into commits

Sam spent an afternoon on the site and now has: a new recipe page, a fixed typo on the home page, and an experimental colour change that isn't finished. Instead of \`git add .\` and a commit called "afternoon work", Sam commits the typo fix alone ("Fix spelling of 'aubergine' on home page"), then the recipe page ("Add shakshuka recipe page"), and leaves the colour experiment uncommitted until it works. If the new page later causes a problem, it can be found and undone without touching the typo fix.`,
          keyTerms: [
            { term: "Atomic commit", definition: "A commit that makes exactly one logical change, so it can be reviewed and undone on its own." },
            { term: "Imperative mood", definition: "Writing a summary as a command, such as \"Add search box\", rather than \"Added\" or \"Adds\"." },
            { term: "Patch mode", definition: "git add -p, which lets you stage individual hunks of a file." },
          ],
          exercise: {
            type: "classify",
            title: "Judge the commit messages",
            prompt: "Sort these summary lines: is each one clear and focused, or does it need rewriting?",
            categories: ["Clear and focused", "Needs rewriting"],
            items: [
              { text: "Fix crash when a recipe has no ingredients", category: "Clear and focused" },
              { text: "Add dark mode toggle to site header", category: "Clear and focused" },
              { text: "Remove unused images from assets folder", category: "Clear and focused" },
              { text: "stuff", category: "Needs rewriting" },
              { text: "Update index.html", category: "Needs rewriting" },
              { text: "Fix bug, add footer, change colours and edit README", category: "Needs rewriting" },
              { text: "asdfgh", category: "Needs rewriting" },
            ],
            explain:
              "Good summaries state one change in the imperative mood, so a reader knows what the commit does without opening it. Vague messages, file names alone, and lists of unrelated changes all fail that test, and a list of changes also signals that the commit should be split.",
          },
          check: [
            {
              type: "scenario",
              scenario: "You've fixed a typo in `about.html` and you're halfway through a new feature in `search.js` that doesn't work yet. A teammate needs the typo fix today.",
              prompt: "What should you commit?",
              options: [
                "Stage and commit only about.html, with a message describing the typo fix",
                "Run git add . and commit everything as \"Typo fix and search\"",
                "Wait until the search feature works, then commit both together",
                "Commit search.js first so the unfinished work is saved",
              ],
              answer: 0,
              feedback: [
                "Correct: the staging area lets you record the finished fix on its own and leave the experiment uncommitted.",
                "This bundles broken, unrelated work into the fix, so sharing the fix also shares a half-built feature.",
                "That delays a fix someone needs and creates a mixed commit later.",
                "Committing broken work first gains nothing here, and the fix is what's needed.",
              ],
              explain: "Commit one logical, working change at a time. Stage only the files that belong to it.",
            },
            {
              type: "single",
              prompt: "What belongs in the body of a commit message?",
              options: [
                "Why the change was needed and anything surprising about it",
                "A line-by-line list of everything the diff changed, file by file",
                "The names of all the modified files, so reviewers know where to look",
                "Nothing: the summary line is enough for any change",
              ],
              answer: 0,
              feedback: [
                "Correct: the reason is the one thing the diff can't tell a future reader.",
                "The diff already shows this precisely. Repeating it adds nothing.",
                "git show and git log --stat already list the files.",
                "The body is optional, but for non-obvious changes it's the best place to record your reasoning.",
              ],
              explain: "The diff shows what changed. The message, especially its body, should explain why.",
            },
          ],
          takeaways: [
            "Make each commit one logical change, using the staging area to separate unrelated work.",
            "Write a short imperative summary line, a blank line, then a body explaining why.",
            "Check git status before using shortcuts like git add . or git commit -a.",
          ],
          resources: [
            { title: "Pro Git: Contributing to a Project (commit guidelines)", url: "https://git-scm.com/book/en/v2/Distributed-Git-Contributing-to-a-Project", note: "Includes the classic advice on commit message format" },
          ],
        },
        {
          id: "undoing-safely",
          title: "Undoing things safely",
          objectives: [
            "Discard or unstage uncommitted changes with git restore",
            "Compare git revert and git reset, including reset's --soft, --mixed and --hard modes",
            "Explain why commits that have been shared should not be rewritten",
          ],
          body: `Everyone makes mistakes with Git. The skill is choosing the undo that fixes your problem without creating a bigger one. The right tool depends on one question: **has the mistake been committed, and has that commit been shared with anyone?**

## Not committed yet: git restore

To throw away your edits to a file and go back to the last staged or committed version:

\`\`\`console
$ git restore index.html
\`\`\`

To unstage a file but keep your edits in the working tree:

\`\`\`console
$ git restore --staged index.html
\`\`\`

\`git restore\` arrived in Git 2.23. Older tutorials do the same jobs with \`git checkout -- <file>\` and \`git reset HEAD <file>\`. Those still work, but \`restore\` says what it does.

:::warning Uncommitted work has no safety net
\`git restore index.html\` overwrites your edits, and Git can't bring them back because they were never recorded. Does Git keep everything you ever typed? No: Git keeps what you commit.
:::

## Committed, but only on your machine

If you've just committed and spotted a typo in the message, or forgot to include a file:

\`\`\`console
$ git add recipe-card.css
$ git commit --amend -m "Add recipe card styles"
\`\`\`

\`--amend\` doesn't edit the last commit. It *replaces* it with a new commit that has a new hash.

To move a branch back by whole commits, use \`git reset\`. \`HEAD~1\` means "the commit before HEAD":

| Command | Branch moves back | Changes from the undone commit |
|---|---|---|
| \`git reset --soft HEAD~1\` | Yes | Kept, and still staged |
| \`git reset HEAD~1\` (\`--mixed\`, the default) | Yes | Kept in the working tree, unstaged |
| \`git reset --hard HEAD~1\` | Yes | **Discarded**, along with any other uncommitted edits |

\`--hard\` destroys uncommitted work. If you reset away a *commit* by mistake, you can often recover it with \`git reflog\`, which lists where HEAD has recently pointed, newest first:

\`\`\`console
$ git reflog
3f2a1c9 (HEAD -> main) HEAD@{0}: reset: moving to HEAD~1
8b1e4d2 HEAD@{1}: commit: Add introduction paragraph
$ git reset --hard HEAD@{1}
HEAD is now at 8b1e4d2 Add introduction paragraph
\`\`\`

\`HEAD@{1}\` means "where HEAD was one move ago", here the commit you lost. Its hash works too. Run \`git status\` first, because this \`--hard\` also discards uncommitted edits. The reflog is local to your machine and its entries expire after a while, so don't rely on it as a plan.

## Already shared: git revert

Once you've pushed commits that other people may have pulled, don't remove them. Use \`git revert\`, which creates a **new** commit that undoes an earlier one:

\`\`\`console
$ git revert 8b1e4d2
[main 6e0f2b7] Revert "Add introduction paragraph"
 1 file changed, 1 deletion(-)
$ git log --oneline
6e0f2b7 (HEAD -> main) Revert "Add introduction paragraph"
8b1e4d2 Add introduction paragraph
3f2a1c9 Add home page with site title
\`\`\`

By default Git opens your editor (set by \`core.editor\`) so you can add a reason to the suggested message; \`--no-edit\` accepts it as it is. Both the mistake and its undo stay in history. That's a feature: anyone who already has \`8b1e4d2\` simply pulls the revert and stays in sync.

## Why not rewrite shared history?

Remember from module 1 that a commit's hash depends on its contents and its parent. \`reset\`, \`--amend\` and similar commands create replacement commits with new hashes and move your branch to them. If a teammate has already built work on the old commits, their history and yours now disagree.

To publish a rewrite, you would have to **force-push**, which overwrites the branch on the remote. That can silently throw away commits other people pushed in the meantime, and it forces everyone with a copy to repair their history. The rule is simple: **rewrite only what you haven't shared; revert what you have.** If you must force-push a branch that only you use, prefer \`git push --force-with-lease\`, which refuses to overwrite the remote branch if it has commits you haven't fetched.

## Undoing a pushed commit

Sam pushed a commit to \`main\` that broke the navigation menu, and Alex has already pulled it. Sam's first instinct is \`git reset --hard HEAD~1\`, but that would remove a commit Alex already has, and the next push would be rejected or would need a force-push. Instead Sam runs \`git revert HEAD\`, checks the site, and pushes. Alex pulls the revert like any other commit, and history records exactly what happened.

## Choosing quickly

1. Unwanted edit, not staged: \`git restore <file>\`
2. Staged by mistake: \`git restore --staged <file>\`
3. Last commit wrong and not pushed: \`git commit --amend\` or \`git reset\`
4. Commit already shared: \`git revert <commit>\``,
          keyTerms: [
            { term: "Revert", definition: "A new commit that undoes the changes made by an earlier commit." },
            { term: "Reset", definition: "Moving the current branch to a different commit, optionally changing the staging area and working tree." },
            { term: "Force-push", definition: "Overwriting a remote branch with your local history, discarding remote commits you don't have." },
            { term: "Reflog", definition: "A local, expiring record of where HEAD and branches have pointed, useful for recovering commits." },
          ],
          exercise: {
            type: "reflect",
            title: "Terminal task: stage, inspect and undo",
            prompt: `In a terminal (Git Bash on Windows), run these commands one at a time:

\`\`\`bash
mkdir undo-practice
cd undo-practice
git init
echo "<h1>Recipes</h1>" > index.html
echo "body { color: black; }" > style.css
git add index.html style.css
git commit -m "Add home page and styles"
echo "<p>Soup</p>" >> index.html
echo "a { color: red; }" >> style.css
git add index.html
git status --short
git diff --staged
git commit -m "Add soup recipe"
git revert --no-edit HEAD
git log --oneline
\`\`\`

Then discard the unstaged edit with \`git restore style.css\` and run \`git status --short\` again. Finally, practise a recovery: remove the newest commit, find it in the reflog and bring it back.

\`\`\`bash
git reset --hard HEAD~1
git reflog
git reset --hard HEAD@{1}
git log --oneline
\`\`\`

Paste the output of the three inspection commands, the status after the restore, and the reflog and final log. Add one sentence on why \`git revert\` would still be the right undo if you had already pushed the soup commit.`,
            guidance: `Check your output against these points:

- The first \`git status --short\` shows \`M  index.html\` (the M in the first column means staged) and \` M style.css\` (the M in the second column means changed but not staged). Only index.html goes into the next commit.
- \`git diff --staged\` shows one added line, \`+<p>Soup</p>\`, and nothing from style.css.
- \`git log --oneline\` lists three commits, newest first: \`Revert "Add soup recipe"\`, \`Add soup recipe\` and \`Add home page and styles\`. Your hashes will differ.
- After \`git restore style.css\`, \`git status --short\` prints nothing: the working tree matches the last commit.
- The top two \`git reflog\` lines are the reset to \`HEAD~1\` and, below it, the revert. \`HEAD@{1}\` means where HEAD was one move ago, so the second reset brings the revert commit back and the last log lists three commits again.
- A strong sentence says that revert adds a new commit instead of removing one, so anyone who already pulled the original commit stays in sync. Keep the practice folder: you'll push it in module 4.`,
            modelAnswer: `\`\`\`console
$ git status --short
M  index.html
 M style.css
$ git diff --staged
diff --git a/index.html b/index.html
index 5ab67a1..95087a0 100644
--- a/index.html
+++ b/index.html
@@ -1 +1,2 @@
 <h1>Recipes</h1>
+<p>Soup</p>
$ git log --oneline
178d5fb Revert "Add soup recipe"
a2f0e67 Add soup recipe
92088a2 Add home page and styles
$ git restore style.css
$ git status --short
$ git reset --hard HEAD~1
HEAD is now at a2f0e67 Add soup recipe
$ git reflog
a2f0e67 HEAD@{0}: reset: moving to HEAD~1
178d5fb HEAD@{1}: revert: Revert "Add soup recipe"
a2f0e67 HEAD@{2}: commit: Add soup recipe
92088a2 HEAD@{3}: commit (initial): Add home page and styles
$ git reset --hard HEAD@{1}
HEAD is now at 178d5fb Revert "Add soup recipe"
$ git log --oneline
178d5fb Revert "Add soup recipe"
a2f0e67 Add soup recipe
92088a2 Add home page and styles
\`\`\`

git revert adds a commit that undoes the soup change, so nobody who already has the original commit has to repair their copy.`,
          },
          check: [
            {
              type: "debug",
              language: "text",
              prompt: "A broken commit is at the tip of the shared main branch, and teammates have already pulled it. This sequence is meant to undo it safely. Click the line that should change.",
              code: `git switch main
git pull
git reset --hard HEAD~1
git push`,
              answerLine: 3,
              fix: "git revert HEAD",
              explain:
                "reset removes a commit others already have, so the push would be rejected or would need a force-push that disrupts everyone. git revert HEAD adds a new commit that undoes the broken one and can be pushed normally.",
            },
            {
              type: "single",
              prompt: "You staged `secrets-notes.txt` by mistake, but you want to keep the file and your edits. Which command fits?",
              options: [
                "git restore --staged secrets-notes.txt",
                "git restore secrets-notes.txt",
                "git reset --hard",
                "git revert secrets-notes.txt",
              ],
              answer: 0,
              feedback: [
                "Correct: it removes the file from the staging area and leaves your working tree alone.",
                "Without --staged, restore discards your working-tree edits, which you wanted to keep.",
                "--hard discards all uncommitted changes in every file.",
                "revert works on commits, not files, and nothing has been committed yet.",
              ],
              explain: "git restore --staged unstages without touching your edits.",
            },
          ],
          takeaways: [
            "git restore discards working-tree edits; git restore --staged unstages. Uncommitted work can't be recovered.",
            "Use amend or reset only on commits you haven't shared; reset --hard also destroys uncommitted edits.",
            "Use git revert for shared commits: it adds an undo commit instead of rewriting history.",
          ],
          resources: [
            { title: "Pro Git: Undoing Things", url: "https://git-scm.com/book/en/v2/Git-Basics-Undoing-Things", note: "restore, amend and unstaging, with warnings" },
            { title: "git-revert reference", url: "https://git-scm.com/docs/git-revert", note: "Options for reverting one or more commits" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "code",
            language: "text",
            prompt: "You staged `notes.txt` by mistake. Complete the command that unstages it but keeps your edits.",
            code: "git restore ____ notes.txt",
            accept: ["--staged", "-S"],
            explain: "git restore --staged (short form -S) removes the file from the staging area without changing the working tree.",
          },
          {
            type: "scenario",
            scenario: "Yesterday you pushed a commit to the team's shared `main` branch. Today you learn it introduced a bug. Two teammates have already pulled.",
            prompt: "What is the safest way to undo it?",
            options: [
              "git revert the commit, then push the new revert commit",
              "git reset --hard to the commit before it, then force-push",
              "git commit --amend to change the commit, then push",
              "Delete the repository on GitHub and push a fresh copy",
            ],
            answer: 0,
            feedback: [
              "Correct: revert adds a new commit, so everyone's history stays compatible.",
              "This rewrites shared history and can discard teammates' work or force them to repair their copies.",
              "amend replaces a commit too, with the same problem as reset. It also only affects the latest commit.",
              "That destroys issues, pull requests and history, and it still doesn't fix teammates' clones.",
            ],
            explain: "Shared commits should be undone with git revert, which adds history instead of rewriting it.",
          },
          {
            type: "multi",
            prompt: "Which features make a commit message useful? Select all that apply.",
            options: [
              "A short summary line in the imperative mood, such as \"Fix footer link\"",
              "A body that explains why the change was needed",
              "A blank line between the summary and the body",
              "A list of every file changed, so readers don't need the diff",
              "A summary that covers several unrelated changes at once",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: a short imperative summary is what log views and GitHub show.",
              "Yes: the reason is the one thing the diff can't show.",
              "Yes: tools rely on it to separate summary from body.",
              "No: git already records and displays the files changed.",
              "No: a summary covering several changes signals that the commit should be split.",
            ],
            explain: "Good messages have a short imperative summary, a blank line, and a body explaining why, for one focused change.",
          },
          {
            type: "debug",
            language: "text",
            prompt: "You want to commit only your fix to `footer.html` and keep your unfinished experiment in `theme.css` out of the commit. Click the line that defeats that goal.",
            code: `git status
git add .
git diff --staged
git commit -m "Fix broken link in footer"`,
            answerLine: 2,
            fix: "git add footer.html",
            explain: "git add . stages every change in the folder, including theme.css. Staging footer.html by name keeps the commit focused.",
          },
          {
            type: "single",
            prompt: "You run `git reset --hard HEAD~1` on a commit you haven't pushed. What happens?",
            options: [
              "The branch moves back one commit, discarding its changes and any uncommitted edits",
              "The branch moves back one commit, and that commit's changes are left staged for you to recommit",
              "Git adds a new commit that undoes the last one, so the original stays in history",
              "Nothing happens until you push",
            ],
            answer: 0,
            feedback: [
              "Correct: --hard resets the staging area and working tree too. The commit itself may still be found via git reflog for a while; uncommitted edits cannot.",
              "That describes --soft.",
              "That describes git revert.",
              "reset acts on your local repository immediately.",
            ],
            explain: "--hard moves the branch and makes the staging area and working tree match, discarding changes.",
          },
          {
            type: "fill",
            prompt: "To replace your most recent, unpushed commit (for example to fix its message), run git commit --____.",
            accept: ["amend", "--amend"],
            explain: "git commit --amend replaces the last commit with a new one. Only do this for commits you haven't shared.",
          },
          {
            type: "short",
            prompt: "Explain in two or three sentences why rewriting commits that others have already pulled causes problems.",
            modelAnswer:
              "Rewriting creates replacement commits with new hashes, so your history no longer matches the copies your teammates have. Publishing it needs a force-push, which can discard commits others pushed and forces everyone to repair their history. Reverting avoids this by adding a new commit instead.",
            keyPoints: [
              "Rewritten commits get new hashes, so histories diverge",
              "Publishing needs a force-push that can discard others' work",
              "git revert adds history instead of rewriting it",
            ],
          },
        ],
      },
    },
    {
      id: "branching-and-merging",
      title: "Branches, merging and conflicts",
      summary: "Work on parallel lines of development, bring them back together, and resolve conflicts without losing anything.",
      lessons: [
        {
          id: "branches",
          title: "Branches: parallel lines of work",
          objectives: [
            "Create, list and switch branches with git switch and git branch",
            "Explain why creating a branch is instant and does not copy files",
            "Predict what happens to your files when you switch branches",
          ],
          body: `Real work rarely happens in a straight line. You start a new feature, then an urgent typo report arrives, then a teammate wants to try a redesign. **Branches** let these lines of work exist side by side without getting in each other's way.

## A branch is just a pointer

From module 1: a branch is a movable name that points at one commit. What would creating a branch cost in a huge project, if it copied your project folder? Nothing like that happens. Git stores a branch as a tiny reference containing one commit hash. That's why creating a branch is instant, even in a huge project, and why Git users create one for every piece of work.

## Creating and switching

\`\`\`console
$ git switch -c add-search
Switched to a new branch 'add-search'
\`\`\`

\`git switch -c <name>\` creates a branch at your current commit and switches to it (\`-c\` is short for \`--create\`). To move between branches that already exist:

\`\`\`console
$ git switch main
Switched to branch 'main'
\`\`\`

To list branches:

\`\`\`console
$ git branch
  add-search
* main
\`\`\`

The \`*\` marks the current branch, the one HEAD points at.

\`git switch\` arrived in Git 2.23. Older material uses \`git checkout -b add-search\` to create a branch and \`git checkout main\` to switch. Those still work, but \`checkout\` does several unrelated jobs, which is why \`switch\` and \`restore\` were split out of it.

## What happens when you commit on a branch

Suppose Sam creates \`add-search\` and makes two commits on it. A graph of all branches shows where each one points:

\`\`\`console
$ git log --oneline --graph --all
* 7d3e9f1 (HEAD -> add-search) Filter recipe list as you type
* 2b6a0c4 Add search box markup
* 8b1e4d2 (main) Add introduction paragraph
* 3f2a1c9 Add home page with site title
\`\`\`

Only \`add-search\` moved forward. \`main\` still points at \`8b1e4d2\`, because new commits move only the branch HEAD points at.

Now Sam runs \`git switch main\`. Git updates the working tree to match \`main\`'s snapshot, so the search box disappears from \`index.html\` and \`search.js\` vanishes from the folder. Beginners often panic here, but nothing is lost. The work is safely recorded on \`add-search\`, and \`git switch add-search\` brings it straight back. Switching branches changes which snapshot your working tree shows; it never deletes commits.

## Switching with uncommitted changes

If you have uncommitted edits, Git carries them with you when it can do so safely. If switching would overwrite them, Git refuses and lists the affected files. You then have two good options:

- Commit the work on the branch it belongs to, then switch.
- Set it aside with \`git stash -u\`, which saves your uncommitted changes, including new untracked files, and cleans the working tree. Plain \`git stash\` leaves untracked files where they are. Later, \`git stash pop\` brings the changes back.

## Naming branches

Use short, descriptive, lowercase names with hyphens, such as \`add-search\` or \`fix-footer-link\`. Branch names can't contain spaces. Some teams add prefixes like \`feature/\` or \`fix/\`. As always, follow your project's convention.

## Deleting a finished branch

Once a branch's work has been merged (next lesson), delete the name:

\`\`\`console
$ git branch -d add-search
Deleted branch add-search (was 7d3e9f1).
\`\`\`

Deleting a merged branch removes only the pointer. The commits stay in history, reachable through the branch they were merged into. \`-d\` refuses to delete a branch whose commits aren't merged into its upstream branch (or into your current branch, if it has no upstream), which protects you from losing work. \`-D\` deletes it anyway, so use it only when you really mean to abandon those commits.

## Pausing a feature for an urgent fix

Sam is halfway through \`add-search\` when Alex reports a broken footer link. Sam commits the search work so far ("Add search box markup"), runs \`git switch main\`, then \`git switch -c fix-footer-link\`, fixes the link and commits. The fix can now be merged and published on its own, without waiting for the unfinished search feature, and Sam returns to \`add-search\` exactly where it was left.`,
          keyTerms: [
            { term: "Branch", definition: "A movable pointer to a commit; creating one copies no files." },
            { term: "git switch -c", definition: "Create a new branch at the current commit and switch to it." },
            { term: "Stash", definition: "A temporary store for uncommitted changes, used with git stash and git stash pop. Add -u to include untracked files." },
          ],
          exercise: {
            type: "predict",
            title: "Which branch are you on?",
            language: "bash",
            code: `$ git switch -c fix-footer
# edit footer.html
$ git commit -am "Fix footer link"
$ git switch main
$ git switch -c add-search
$ git branch`,
            prompt: "`git branch` lists three branches. Which one is marked with `*`? Type just the branch name.",
            accept: ["add-search", "* add-search"],
            explain:
              "The * marks the branch HEAD points at, and the last command created add-search and switched to it. git branch lists branches alphabetically, so the output is \"* add-search\", then \"  fix-footer\", then \"  main\".",
          },
          check: [
            {
              type: "code",
              language: "text",
              prompt: "Complete the command that creates a branch called fix-typo and switches to it in one step.",
              code: "git switch ____ fix-typo",
              accept: ["-c", "--create"],
              explain: "git switch -c (or --create) creates the branch at the current commit and switches to it.",
            },
            {
              type: "scenario",
              scenario: "You commit two changes on `add-search`, then run `git switch main`. The search box disappears from `index.html`.",
              prompt: "What has happened to your search work?",
              options: [
                "It is safe on add-search; the working tree now shows main's snapshot",
                "It was deleted because you switched branches before merging into main",
                "It was moved into the staging area, waiting for you to commit it again",
                "It was copied into main automatically",
              ],
              answer: 0,
              feedback: [
                "Correct: switching shows a different snapshot. git switch add-search brings your work back.",
                "Switching never deletes commits. Unmerged branches keep their commits.",
                "Committed work lives in the repository, not the staging area.",
                "Only merging brings commits from one branch into another.",
              ],
              explain: "Branches keep their own commits. Switching changes which snapshot your working tree shows.",
            },
          ],
          takeaways: [
            "A branch is a lightweight pointer to a commit; creating one copies no files.",
            "git switch -c creates and switches; git switch changes branch; git branch lists branches.",
            "Switching changes the working tree to the other branch's snapshot without deleting any commits.",
          ],
          resources: [
            { title: "git-switch reference", url: "https://git-scm.com/docs/git-switch", note: "Options for creating and switching branches" },
          ],
        },
        {
          id: "merging",
          title: "Merging: fast-forward and merge commits",
          objectives: [
            "Merge one branch into another and read the output",
            "Explain when Git performs a fast-forward and when it creates a merge commit",
            "Follow a safe routine before and after merging",
          ],
          body: `Merging brings the work from one branch into another. You always merge *into* the branch you are on: switch to the receiving branch, then name the branch you want to bring in.

\`\`\`console
$ git switch main
$ git merge add-search
\`\`\`

Depending on how the two branches relate, Git does one of two quite different things.

## Case 1: fast-forward

Suppose nobody committed to \`main\` while \`add-search\` was being built. Then \`main\`'s commit is an ancestor of \`add-search\`'s, so there's nothing to combine. Git simply moves the \`main\` pointer forward:

\`\`\`console
$ git merge add-search
Updating 8b1e4d2..7d3e9f1
Fast-forward
 index.html | 12 ++++++++++++
 search.js  | 18 ++++++++++++++++++
 2 files changed, 30 insertions(+)
 create mode 100644 search.js
\`\`\`

\`Updating 8b1e4d2..7d3e9f1\` tells you \`main\` moved from one commit to the other. No new commit was created, and history stays a straight line.

## Case 2: a merge commit

Now suppose both branches moved on. While Alex added a footer on \`add-footer\`, Sam fixed a typo directly on \`main\`. Neither branch contains the other's work, so Git performs a **three-way merge**. It finds the **merge base**, the most recent commit both branches share, works out what each side changed since then, and combines the two sets of changes. It records the result in a **merge commit** with two parents.

\`\`\`console
$ git merge add-footer
Merge made by the 'ort' strategy.
 footer.html | 6 ++++++
 1 file changed, 6 insertions(+)
 create mode 100644 footer.html
\`\`\`

Before printing this, Git opens your editor with a ready-made message, \`Merge branch 'add-footer'\`. Save and close it to finish; if Vim opens, press Esc and type \`:wq\`. (\`ort\` is the name of Git's default merge strategy since version 2.34; older versions say \`recursive\`.) The graph now shows two lines of history joining:

\`\`\`console
$ git log --oneline --graph
*   e4f5a6b (HEAD -> main) Merge branch 'add-footer'
|\\
| * c3d4e5f (add-footer) Add footer with contact details
* | a1b2c3d Fix typo in site title
|/
* 7d3e9f1 Filter recipe list as you type
\`\`\`

Seeing a merge commit in the log doesn't mean something went wrong. It simply records that two lines of work were joined. Conflicts are a separate situation, covered in the next lesson.

## Which is better?

Neither is "correct". Fast-forwards keep history linear. Merge commits preserve the fact that a piece of work happened on its own branch, and they can be undone as a unit with \`git revert -m 1 <merge-commit>\`. If you want a merge commit even when a fast-forward is possible, use \`git merge --no-ff <branch>\`. GitHub's "Create a merge commit" button for pull requests always creates one. Teams choose a style, and you follow it.

## A safe merging routine

1. Commit or stash your work, so you start with a clean working tree.
2. \`git switch\` to the receiving branch, usually \`main\`.
3. \`git merge <branch>\`.
4. Read the output: \`Fast-forward\`, a merge commit, or \`CONFLICT\`.
5. Check the result. Run \`git log --oneline --graph\`, then open the site or run the tests. A merge without conflicts can still be wrong.
6. Delete the merged branch with \`git branch -d <branch>\`.

## One fast-forward, one merge commit

Sam merges \`add-search\` into \`main\` and gets a fast-forward. Then Sam merges \`add-footer\`, but because \`main\` has moved on in the meantime, Git creates a merge commit instead. Both merges succeed without conflicts, but Sam still opens the site to check that the footer and the search box both appear. Then Sam deletes both branch names. Their commits remain in \`main\`'s history.`,
          keyTerms: [
            { term: "Fast-forward", definition: "A merge that just moves the receiving branch's pointer forward, because it has no new commits of its own." },
            { term: "Merge base", definition: "The most recent commit that two branches have in common." },
            { term: "Merge commit", definition: "A commit with two parents that records the joining of two branches." },
          ],
          exercise: {
            type: "predict",
            title: "Predict the merge",
            language: "bash",
            code: `$ git switch -c fix-typo
# edit index.html
$ git commit -am "Fix typo in heading"
$ git switch main
$ git merge fix-typo`,
            prompt: "Nobody committed to main in the meantime. The merge output's first line is `Updating ...`. What does its second line say?",
            accept: ["Fast-forward", "fast forward", "fastforward"],
            explain:
              "main had no new commits after fix-typo was created, so main's commit is an ancestor of fix-typo's. Git just moves main forward and prints \"Fast-forward\". No merge commit is created.",
          },
          check: [
            {
              type: "fill",
              prompt: "A merge commit created by a three-way merge has ____ parents.",
              accept: ["two", "2"],
              explain: "It has one parent from the receiving branch and one from the branch being merged in.",
            },
            {
              type: "scenario",
              scenario: "You created `add-footer` from `main` and made two commits on it. Meanwhile a teammate pushed a commit to `main`, which you pulled. You now run `git merge add-footer` on main, and nobody touched the same lines.",
              prompt: "What will Git do?",
              options: [
                "Perform a three-way merge and create a merge commit with two parents",
                "Fast-forward main to add-footer",
                "Stop with a merge conflict, because both branches changed",
                "Refuse to merge until you delete the teammate's commit",
              ],
              answer: 0,
              feedback: [
                "Correct: both branches have commits the other lacks, so Git combines them in a merge commit.",
                "A fast-forward is only possible when the receiving branch has no commits of its own since the split.",
                "Conflicts happen only when both sides changed the same part of a file differently.",
                "Git combines diverged branches; it never requires you to delete commits.",
              ],
              explain: "Diverged branches are joined by a merge commit. Conflicts arise only from overlapping edits.",
            },
          ],
          takeaways: [
            "Switch to the receiving branch, then git merge the branch you want to bring in.",
            "If the receiving branch hasn't moved, Git fast-forwards; otherwise it creates a two-parent merge commit.",
            "A merge commit is normal, not an error; always check the result after merging.",
          ],
          resources: [
            { title: "Pro Git: Basic Branching and Merging", url: "https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging", note: "Fast-forwards, merge commits and basic conflicts" },
          ],
        },
        {
          id: "merge-conflicts",
          title: "Resolving merge conflicts calmly",
          objectives: [
            "Explain what causes a merge conflict and what the conflict markers mean",
            "Resolve a conflict, mark it resolved and complete the merge",
            "Abort a merge, and test a merge result even when no conflict occurred",
          ],
          body: `A **merge conflict** happens when two branches changed the same part of the same file in different ways, and Git can't know which version you want. Git doesn't guess. It stops, marks the disagreement in the file, and asks you to decide.

A common misconception is that a conflict means the repository is damaged or work has been lost. Neither is true. Both versions are sitting in the file, every commit is still intact, and you can cancel the whole merge at any time.

## How a conflict starts

On \`main\`, Sam changed the site title to "Sam's Recipe Book". On the branch \`rename-title\`, Alex changed the same line to "Sam's Kitchen". Sam merges:

\`\`\`console
$ git merge rename-title
Auto-merging index.html
CONFLICT (content): Merge conflict in index.html
Automatic merge failed; fix conflicts and then commit the result.
\`\`\`

Everything that *could* be combined automatically has been. Only the overlapping part needs you.

## Read the status

\`\`\`console
$ git status
On branch main
You have unmerged paths.
  (fix conflicts and run "git commit")
  (use "git merge --abort" to abort the merge)

Unmerged paths:
  (use "git add <file>..." to mark resolution)
\tboth modified:   index.html

no changes added to commit (use "git add" and/or "git commit -a")
\`\`\`

Git lists every conflicted file under "Unmerged paths" and tells you both ways forward.

## Read the markers

Open \`index.html\` and you'll find:

\`\`\`html
<body>
<<<<<<< HEAD
  <h1>Sam's Recipe Book</h1>
=======
  <h1>Sam's Kitchen</h1>
>>>>>>> rename-title
  <p>Simple food, written down.</p>
\`\`\`

- \`<<<<<<< HEAD\` starts the conflict. The lines below it are the version on your current branch, the one you are merging into.
- \`=======\` divides the two versions.
- \`>>>>>>> rename-title\` ends the conflict. The lines above it are the version from the branch being merged in.

## Resolve it

Edit the file into the final content you want. That can be one side, the other, or a combination of both. Then **delete all three marker lines**:

\`\`\`html
<body>
  <h1>Sam's Kitchen</h1>
  <p>Simple food, written down.</p>
\`\`\`

Then tell Git the file is resolved, and finish the merge:

\`\`\`console
$ git add index.html
$ git commit
\`\`\`

\`git add\` is how you mark a conflict as resolved. \`git commit\` without \`-m\` opens your editor (set by \`core.editor\`) with a prepared message, \`Merge branch 'rename-title'\`; save and close it to finish. Many code editors highlight conflict markers and offer buttons such as "Accept Current" or "Accept Incoming". Those buttons simply edit the text for you; you still stage and commit afterwards.

If you'd rather start again, \`git merge --abort\` returns everything to how it was before you ran \`git merge\`.

## A calm checklist

1. Read the merge output: which files conflict?
2. Run \`git status\` and work through each file under "Unmerged paths".
3. In each file, search for \`<<<<<<<\` to find every conflict.
4. Understand what *both* sides intended. If you're unsure, ask the other author: a conflict is a conversation, not a contest.
5. Edit to the correct result and remove every marker line.
6. Test the result: open the page or run the code.
7. \`git add\` each resolved file, then \`git commit\`.

## No conflict doesn't mean correct

Git merges text, not meaning. Imagine one branch renames the CSS class \`.card\` to \`.recipe-card\` in \`style.css\`, while another branch adds new HTML that uses \`class="card"\`. The branches touched different lines, so Git merges them cleanly, and the new HTML is unstyled. Always check the result of a merge, conflicts or not.

## Fewer conflicts next time

- Keep branches short-lived and merge them soon.
- Make small, focused commits.
- Don't mix large reformatting with feature work, because reformatting touches many lines that others are likely to edit too.`,
          keyTerms: [
            { term: "Merge conflict", definition: "Overlapping, different edits to the same part of a file that Git cannot combine automatically." },
            { term: "Conflict markers", definition: "The <<<<<<<, ======= and >>>>>>> lines Git writes into a file to show both versions." },
            { term: "git merge --abort", definition: "Cancels an in-progress merge and restores the state before it started." },
          ],
          exercise: {
            type: "reflect",
            title: "Terminal task: create and resolve a conflict",
            prompt: `Make a conflict on purpose, then resolve it. In a terminal (Git Bash on Windows):

\`\`\`bash
mkdir conflict-practice
cd conflict-practice
git init
echo "<h1>Recipes</h1>" > index.html
git add index.html
git commit -m "Add title"
git switch -c rename-title
echo "<h1>Sam's Recipes</h1>" > index.html
git commit -am "Rename title"
git switch main
echo "<h1>Family Recipes</h1>" > index.html
git commit -am "Change title"
git merge rename-title
\`\`\`

Open index.html, choose the final title and delete every marker line. Check the file, stage it with \`git add index.html\`, and finish the merge with \`git commit\`. Then practise setting unfinished work aside:

\`\`\`bash
echo "<p>Draft</p>" >> index.html
echo "ideas" > notes.txt
git stash -u
git status --short
git stash pop
git status --short
git restore index.html
rm notes.txt
\`\`\`

Paste the output of \`git merge rename-title\`, of \`git log --oneline --graph\` and of both \`git status --short\` commands.`,
            guidance: `Check your work against these points:

- The merge stops with \`CONFLICT (content): Merge conflict in index.html\` and \`Automatic merge failed; fix conflicts and then commit the result.\`
- Before you edit, main's version sits between \`<<<<<<< HEAD\` and \`=======\`, and the rename-title version between \`=======\` and \`>>>>>>> rename-title\`. \`git status --short\` lists the file as \`UU index.html\`.
- After resolving, the file has one \`<h1>\` line and no \`<<<<<<<\`, \`=======\` or \`>>>>>>>\` lines. Check the result before you stage it, because staging is how you tell Git the conflict is resolved.
- \`git commit\` opens your editor with the message \`Merge branch 'rename-title'\`; save and close it to finish.
- \`git log --oneline --graph\` shows two lines of history joining at a merge commit.
- The first \`git status --short\` after the stash prints nothing, because \`-u\` took the new file too. After \`git stash pop\` it shows \` M index.html\` and \`?? notes.txt\`. The last two commands discard that practice work.`,
            modelAnswer: `\`\`\`console
$ git merge rename-title
Auto-merging index.html
CONFLICT (content): Merge conflict in index.html
Automatic merge failed; fix conflicts and then commit the result.
$ git log --oneline --graph
*   aabf295 Merge branch 'rename-title'
|\\
| * 9de0212 Rename title
* | 03caccc Change title
|/
* af3470d Add title
$ git stash -u
Saved working directory and index state WIP on main: aabf295 Merge branch 'rename-title'
$ git status --short
$ git stash pop
On branch main
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
\tmodified:   index.html

Untracked files:
  (use "git add <file>..." to include in what will be committed)
\tnotes.txt

no changes added to commit (use "git add" and/or "git commit -a")
Dropped refs/stash@{0} (12dc0290c7b5e4eed9da0377a194eab715a5f072)
$ git status --short
 M index.html
?? notes.txt
\`\`\`

I kept both ideas as \`<h1>Sam's Family Recipes</h1>\`, deleted the three marker lines, checked the file, then ran git add and git commit. The stash emptied the working tree, and popping it brought both changes back.`,
          },
          check: [
            {
              type: "debug",
              language: "text",
              prompt: "This sequence should complete a merge that stopped with a conflict in index.html. Click the line that's wrong.",
              code: `git merge rename-title
# edit index.html: keep the new title, delete the markers
git restore index.html
git commit -m "Merge branch 'rename-title'"`,
              answerLine: 3,
              fix: "git add index.html",
              explain:
                "You mark a conflict as resolved by staging the file with git add. git restore isn't the way to resolve it: during a merge it refuses to touch an unmerged file, and in general it discards working-tree edits, which here would be your resolution.",
            },
            {
              type: "single",
              prompt: "In a conflict, what do the lines between `=======` and `>>>>>>> rename-title` contain?",
              options: [
                "The version from the branch being merged in",
                "The version on your current branch, the one HEAD points at",
                "The common ancestor's version, from before either branch changed it",
                "Git's suggested combination of both sides' versions",
              ],
              answer: 0,
              feedback: [
                "Correct: the closing marker names the incoming branch, and its version sits just above it.",
                "Your current branch's version sits between <<<<<<< HEAD and =======.",
                "The merge base version isn't shown in the default marker style.",
                "Git never invents a combination; it shows both sides and lets you decide.",
              ],
              explain: "The top section is HEAD (your current branch); the bottom section is the branch named after >>>>>>>.",
            },
          ],
          takeaways: [
            "A conflict means overlapping edits need a human decision; nothing is lost and git merge --abort cancels.",
            "Between <<<<<<< HEAD and ======= is your branch; between ======= and >>>>>>> is the incoming branch.",
            "Edit, remove all markers, test, git add, then git commit; and test even conflict-free merges.",
          ],
          resources: [
            { title: "git-merge reference: How conflicts are presented", url: "https://git-scm.com/docs/git-merge", note: "Conflict markers, --abort and merge options" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "You create `add-tags` from `main`, make three commits on it, and run `git switch main` then `git merge add-tags`. No one has committed to main since you branched.",
            prompt: "What does the merge do?",
            options: [
              "Fast-forwards main, creating no new commit",
              "Creates a merge commit with two parents, recording where the branches joined",
              "Stops with a conflict in each file the branch changed",
              "Copies the three commits and gives them new hashes",
            ],
            answer: 0,
            feedback: [
              "Correct: main has nothing of its own to combine, so its pointer just moves forward to add-tags' latest commit.",
              "A merge commit is only needed when both branches have new commits, or when you ask for one with --no-ff.",
              "Conflicts need overlapping edits on both sides. main has no new edits.",
              "A fast-forward reuses the existing commits unchanged.",
            ],
            explain: "When the receiving branch hasn't moved, Git fast-forwards it.",
          },
          {
            type: "multi",
            prompt: "Which statements about branches are true? Select all that apply.",
            options: [
              "Creating a branch is fast because it only creates a pointer to a commit",
              "New commits move only the branch that HEAD points at",
              "Switching branches updates your working tree to that branch's snapshot",
              "Creating a branch copies the whole project folder",
              "Deleting a merged branch with git branch -d deletes its commits",
            ],
            answers: [0, 1, 2],
            feedback: [
              "True: a branch is a small reference to one commit.",
              "True: other branches stay where they were.",
              "True: the files change to match the commit the branch points at.",
              "False: no files are copied. This is a common misconception.",
              "False: only the name is removed. The commits stay in the history of the branch they were merged into.",
            ],
            explain: "Branches are lightweight pointers. Committing moves the current one, and switching shows another snapshot.",
          },
          {
            type: "code",
            language: "text",
            prompt: "A merge has stopped with conflicts and you want to cancel it and get back to where you started. Complete the command.",
            code: "git merge ____",
            accept: ["--abort"],
            explain: "git merge --abort restores the state from before the merge began.",
          },
          {
            type: "debug",
            language: "html",
            prompt: "Sam resolved a conflict in this file and is about to commit. Click the line that shows the resolution is not finished.",
            code: `<body>
  <h1>Sam's Kitchen</h1>
>>>>>>> rename-title
  <p>Simple food, written down.</p>
</body>`,
            answerLine: 3,
            fix: "(delete this leftover conflict marker line)",
            explain: "Every marker line must be removed before you stage the file. A leftover >>>>>>> line would be committed and shown on the page.",
          },
          {
            type: "order",
            prompt: "Put this feature-branch workflow in order.",
            items: [
              "git switch -c add-tags",
              "Edit files and commit the tag feature",
              "git switch main",
              "git merge add-tags",
              "Check the merged result in the browser",
              "git branch -d add-tags",
            ],
            explain: "Create the branch and commit on it, switch to the receiving branch, merge, verify, then delete the merged branch name.",
          },
          {
            type: "single",
            prompt: "Two branches merge with no conflicts, but the page is now unstyled. How is that possible?",
            options: [
              "Git merges lines of text, not meaning, so separate edits can still clash",
              "Git reports a conflict whenever a merge breaks something",
              "The merge failed silently, leaving half of each branch's changes in place",
              "Merge commits remove CSS files by default",
            ],
            answer: 0,
            feedback: [
              "Correct: for example, one branch renames a CSS class while another adds HTML using the old name.",
              "Git can't know whether code works. It only detects overlapping edits.",
              "The merge succeeded exactly as designed; the combined content is the problem, not a partial merge.",
              "Merges never remove files unless one branch deleted them.",
            ],
            explain: "A clean merge only means the edits didn't overlap. Testing tells you whether the result works.",
          },
          {
            type: "short",
            prompt: "A teammate sees conflict markers for the first time and wants to delete their branch and start again. In two or three sentences, explain what a conflict is and how to handle it calmly.",
            modelAnswer:
              "A conflict means both branches changed the same lines differently, so Git needs a person to choose the result. Nothing is lost: both versions are in the file and git merge --abort cancels the merge. You edit the file to the intended result, remove the markers, test, then git add and git commit.",
            keyPoints: [
              "Both branches changed the same part of a file differently",
              "No work is lost, and git merge --abort cancels",
              "Edit, remove markers, test, then git add and git commit",
            ],
          },
        ],
      },
    },
    {
      id: "collaborating-on-github",
      title: "Collaborating on GitHub",
      summary: "Connect to remotes, propose and review changes with pull requests, and contribute through issues and forks.",
      lessons: [
        {
          id: "remotes",
          title: "Remotes: clone, fetch, pull and push",
          objectives: [
            "Clone a repository and connect a local repository to GitHub",
            "Explain origin, remote-tracking branches and upstream branches",
            "Choose between fetch, pull and push, and recover from a rejected push",
          ],
          body: `So far everything has lived on your computer. A **remote** is another copy of the repository, usually on a hosting service such as GitHub, that you exchange commits with. Every clone is a complete repository with full history. The remote is simply the copy everyone agrees to share work through.

## Two ways to start

**Clone an existing repository.** Cloning downloads the full history, names the remote \`origin\`, and checks out the default branch:

\`\`\`console
$ git clone https://github.com/sam-example/recipes.git
Cloning into 'recipes'...
\`\`\`

Git prints a few progress lines after this, then you have a \`recipes\` folder ready to use.

**Connect a local repository to a new GitHub repository.** Create an empty repository on GitHub, without adding a README, licence or \`.gitignore\` there, so the two histories don't start out different. GitHub then shows commands like these:

\`\`\`bash
git remote add origin https://github.com/sam-example/recipes.git
git push -u origin main
\`\`\`

\`origin\` is only a conventional name. To see your remotes:

\`\`\`console
$ git remote -v
origin\thttps://github.com/sam-example/recipes.git (fetch)
origin\thttps://github.com/sam-example/recipes.git (push)
\`\`\`

## Signing in to GitHub from Git

Your first push needs to prove who you are. GitHub doesn't accept your account password for Git over HTTPS, so pick one of these routes.

**HTTPS with a sign-in helper (simplest).** On Windows, Git Credential Manager comes with Git for Windows: on your first push a browser window opens, you sign in to GitHub, and Git remembers you. On macOS or Linux, install the GitHub CLI and run \`gh auth login\`. Choose HTTPS as the protocol and answer yes when it asks to authenticate Git with your GitHub credentials. Without a helper, Git asks for a password, and you must paste a **personal access token** instead.

**SSH keys.** Create a key pair, pressing Enter to accept the default file name:

\`\`\`bash
ssh-keygen -t ed25519 -C "sam@example.com"
\`\`\`

If it asks to overwrite an existing key, answer \`n\` and use the key you already have. Choose a passphrase when asked. The command writes a private key, \`~/.ssh/id_ed25519\`, which never leaves your computer, and a public key, \`~/.ssh/id_ed25519.pub\`. On GitHub, open **Settings**, then **SSH and GPG keys**, choose **New SSH key** and paste the contents of the \`.pub\` file. Then test the connection. The first time, SSH shows the fingerprint of GitHub's key. Compare it with the fingerprints published in GitHub's documentation before you type \`yes\`.

\`\`\`console
$ ssh -T git@github.com
Hi sam-example! You've successfully authenticated, but GitHub does not provide shell access.
\`\`\`

SSH uses a different URL form. The same repository is \`https://github.com/sam-example/recipes.git\` over HTTPS and \`git@github.com:sam-example/recipes.git\` over SSH. To switch an existing remote, run \`git remote set-url origin git@github.com:sam-example/recipes.git\`.

GitHub also requires accounts that contribute code to turn on two-factor authentication. Set it up when GitHub asks you to.

## Remote-tracking branches

Your repository keeps **remote-tracking branches** such as \`origin/main\`. Each one records where that branch was on the remote *the last time you communicated with it*. A common misconception is that \`origin/main\` is a live view of GitHub. It isn't: it only updates when you fetch, pull or push.

A local branch can also have an **upstream**: the remote branch it's linked to. The \`-u\` option (long form \`--set-upstream\`) on your first push sets it. After that, plain \`git push\` and \`git pull\` know where to go, and \`git status\` compares your branch with it:

\`\`\`console
$ git status
On branch main
Your branch is ahead of 'origin/main' by 2 commits.
  (use "git push" to publish your local commits)

nothing to commit, working tree clean
\`\`\`

## The four commands

| Command | What it does |
|---|---|
| \`git clone <url>\` | Copies a remote repository, with full history, to your computer |
| \`git fetch\` | Downloads new commits and updates \`origin/*\`; doesn't touch your branches or files |
| \`git pull\` | Runs \`git fetch\`, then integrates the upstream branch into your current branch |
| \`git push\` | Uploads your branch's new commits and moves the remote branch to match |

\`git fetch\` is always safe, so you can look before you integrate. After fetching, \`git log --oneline main..origin/main\` lists the commits on the remote that your \`main\` doesn't have yet.

When your branch and the remote have *both* gained new commits, recent Git versions refuse to guess how to combine them unless you've chosen a default:

\`\`\`console
$ git pull
hint: You have divergent branches and need to specify how to reconcile them.
...
fatal: Need to specify how to reconcile divergent branches.
\`\`\`

\`git config --global pull.rebase false\`, from the first lesson's setup, chooses merging, which is what this course uses. Run it if you skipped it, then pull again: Git merges and opens your editor for the merge message. Rebasing is an alternative you'll meet in more advanced material.

## When a push is rejected

\`\`\`console
$ git push
To https://github.com/sam-example/recipes.git
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs to 'https://github.com/sam-example/recipes.git'
\`\`\`

Git also prints hints explaining that the remote contains work you don't have. Accepting your push would throw that work away, so Git refuses. The fix is to integrate first: \`git pull\`, resolve any conflicts, test, then \`git push\` again. Reaching for \`--force\` here would overwrite your teammate's commits.

## A daily rhythm

Start a session with \`git switch main\` and \`git pull\`, so you build on the latest work. End it by committing and pushing your branch. Pushing is also your off-site backup: until you push, your commits exist only on your computer.`,
          keyTerms: [
            { term: "Remote", definition: "Another copy of the repository that you fetch from and push to." },
            { term: "origin", definition: "The conventional name for the remote you cloned from or first pushed to." },
            { term: "Remote-tracking branch", definition: "A local record, such as origin/main, of where a remote branch was when you last communicated." },
            { term: "Upstream branch", definition: "The remote branch a local branch is linked to, used by plain git push and git pull." },
          ],
          exercise: {
            type: "reflect",
            title: "Terminal task: push to GitHub",
            prompt: `Create an empty repository on GitHub called git-practice, without a README, licence or .gitignore. Then, inside your undo-practice folder from module 2 (or any practice repository on its main branch), connect it and push. Use the URL GitHub shows you, HTTPS or SSH:

\`\`\`bash
git remote add origin https://github.com/YOUR-USERNAME/git-practice.git
git push -u origin main
git remote -v
git status
\`\`\`

Sign in when asked, using one of the routes in this lesson. Paste the output of the last three commands, then refresh the repository page on GitHub.`,
            guidance: `Check your output against these points:

- \`git push -u origin main\` ends with \`* [new branch]      main -> main\` and \`branch 'main' set up to track 'origin/main'.\`
- \`git remote -v\` lists \`origin\` twice, for fetch and for push, with your repository's URL.
- \`git status\` says \`Your branch is up to date with 'origin/main'.\`
- On GitHub, the repository page now shows your files and commits.

If Git asks for a password, use a sign-in helper or a personal access token, not your account password. \`Permission denied (publickey)\` means your SSH key isn't on your GitHub account yet. \`error: remote origin already exists.\` means the remote is already set: check it with \`git remote -v\` and fix it with \`git remote set-url origin <url>\`.`,
            modelAnswer: `\`\`\`console
$ git push -u origin main
To https://github.com/sam-example/git-practice.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
$ git remote -v
origin	https://github.com/sam-example/git-practice.git (fetch)
origin	https://github.com/sam-example/git-practice.git (push)
$ git status
On branch main
Your branch is up to date with 'origin/main'.

nothing to commit, working tree clean
\`\`\`

Git Credential Manager opened a browser window the first time, and the three commits from module 2 now appear on GitHub.`,
          },
          check: [
            {
              type: "code",
              language: "text",
              prompt: "Complete the first push of a new branch so it's also linked to its upstream, letting later `git push` and `git pull` work without arguments.",
              code: "git push ____ origin main",
              accept: ["-u", "--set-upstream"],
              explain: "-u (--set-upstream) pushes the branch and records origin/main as its upstream.",
            },
            {
              type: "scenario",
              scenario: "You run `git push` and Git replies with `! [rejected] main -> main (fetch first)`.",
              prompt: "What should you do?",
              options: [
                "git pull, resolve any conflicts and test, then git push again",
                "git push --force, because your version is the newest",
                "Delete your local repository and clone it again",
                "Wait a few minutes and retry the same push",
              ],
              answer: 0,
              feedback: [
                "Correct: the remote has commits you don't have, so integrate them first.",
                "Forcing would overwrite the commits your teammate pushed.",
                "That throws away your unpushed commits.",
                "The rejection isn't temporary. It persists until you integrate the remote's commits.",
              ],
              explain: "A rejected push means the remote moved on. Pull, integrate, test, then push.",
            },
            {
              type: "code",
              language: "text",
              prompt: "Sam's origin remote uses the HTTPS URL https://github.com/sam-example/recipes.git. Sam has added an SSH key to GitHub. Complete the command that switches origin to the SSH form of the same repository's URL.",
              code: "git remote set-url origin ____",
              accept: ["git@github.com:sam-example/recipes.git", "ssh://git@github.com/sam-example/recipes.git"],
              explain: "SSH remote URLs take the form git@github.com:owner/repository.git, with a colon after the host. The HTTPS form is https://github.com/owner/repository.git.",
            },
          ],
          takeaways: [
            "A remote is another full copy of the repository; origin is the conventional name for the main one.",
            "origin/main is a snapshot from your last fetch, not a live view; -u links a branch to its upstream.",
            "fetch downloads, pull fetches and integrates, push uploads; a rejected push means pull first, never force.",
          ],
          resources: [
            { title: "Pro Git: Working with Remotes", url: "https://git-scm.com/book/en/v2/Git-Basics-Working-with-Remotes", note: "Adding remotes, fetching, pulling and pushing" },
          ],
        },
        {
          id: "pull-requests",
          title: "Pull requests and code review",
          objectives: [
            "Open a pull request from a branch, with a useful description",
            "Respond to review feedback by pushing more commits",
            "Give and receive code review respectfully and usefully",
          ],
          body: `A **pull request** (PR) proposes merging one branch into another, and gives everyone a place to discuss and review the change before it lands. Pull requests are a feature of GitHub, not of Git itself. GitLab offers the same idea under the name "merge request".

Why not just push to \`main\`? Review catches bugs while they're cheap to fix, spreads knowledge of the code across the team, and leaves a record of why a change was made. Automated checks can also run on every pull request (module 5). Even when you work alone, a PR gives you a deliberate moment to read your whole change before it reaches \`main\`.

## From branch to pull request

\`\`\`console
$ git switch main
$ git pull
$ git switch -c fix-footer-link
$ git add footer.html
$ git commit -m "Fix broken link to contact page in footer"
$ git push -u origin fix-footer-link
\`\`\`

(The edit to \`footer.html\` happens before \`git add\`.) After the push, GitHub shows a **Compare & pull request** button on the repository page. A pull request has:

- a **base** branch: where the change should go, usually \`main\`,
- a **compare** branch: your branch,
- a title and a description.

If you use the GitHub CLI, \`gh pr create\` opens a pull request from the terminal instead. If the work isn't ready for review yet, you can open it as a **draft pull request** to share progress without asking for approval.

## Writing a good description

A reviewer should understand your PR without asking you anything. Cover:

- **What** changes, in a sentence or two, and **why**.
- **How you tested it**: what you clicked, ran or checked.
- **Screenshots** for visual changes.
- **The issue it resolves**, for example \`Closes #12\`. When the PR is merged into the default branch, GitHub closes issue 12 automatically.

## The review

Reviewers read the **Files changed** tab, which is the same diff you learned to read in module 2. They can comment on specific lines, then submit a review that either leaves comments, **approves** the change, or **requests changes**.

You don't need a new pull request to respond to feedback. Make the fix on the same branch, commit, and \`git push\`. The pull request updates automatically and reviewers see the new commits.

Repositories can add rules on top of this. For example, a protected branch can require an approving review and passing checks before anything is merged.

## Etiquette for authors

- **Keep PRs small.** A focused 50-line change gets a careful review. A 1,000-line change gets a rubber stamp.
- **Review your own diff first.** You'll catch leftovers and typos before anyone else spends time on them.
- **Respond to every comment**, even if only to say "Done" or to explain why you disagree.
- **Remember what is being reviewed**: the code, not you.

## Etiquette for reviewers

- **Comment on the code, not the person.** Compare "This runs a search for every keystroke; could we wait until typing pauses?" with "Why would you do it like this?"
- **Explain your reasoning**, and ask questions when you're unsure rather than asserting.
- **Separate blocking issues from suggestions.** Many teams prefix minor, optional points with "nit:".
- **Say what's good**, and review promptly. A PR waiting days for review blocks the author.

## Merging and tidying up

GitHub's merge button can offer three methods, depending on the repository's settings: **Create a merge commit** (keeps every commit and adds a merge commit), **Squash and merge** (combines the PR's commits into one), and **Rebase and merge** (replays the commits onto the base branch without a merge commit). After merging, GitHub offers to delete the branch on the remote. Locally:

\`\`\`console
$ git switch main
$ git pull
$ git branch -d fix-footer-link
\`\`\`

If the PR was squashed or rebased, the commits on \`main\` have different hashes from yours. \`git branch -d\` may then warn that the branch isn't merged to \`HEAD\`, or refuse to delete it once the deleted remote branch has been pruned from your repository (\`git fetch --prune\`). Once you've confirmed the PR was merged, \`git branch -D\` deletes it.`,
          keyTerms: [
            { term: "Pull request", definition: "A GitHub proposal to merge a compare branch into a base branch, with discussion and review." },
            { term: "Base branch", definition: "The branch a pull request will merge into, usually main." },
            { term: "Draft pull request", definition: "A pull request marked as not yet ready for review or merging." },
          ],
          exercise: {
            type: "order",
            title: "From a fix to a pull request",
            prompt: "Put these steps in order to make a fix on a new branch and open a pull request for it.",
            items: [
              "git switch main",
              "git pull",
              "git switch -c fix-footer-link, then edit footer.html and save it",
              "git add footer.html",
              "git commit -m \"Fix broken link to contact page in footer\"",
              "git push -u origin fix-footer-link",
              "Open a pull request on GitHub with main as the base branch",
            ],
            explain:
              "Start from an up-to-date main, branch, make and commit the change, push the branch with -u, then open the pull request. The branch must exist on GitHub before a pull request can compare it with main.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A reviewer requests changes on your open pull request: one variable name is unclear and one edge case isn't handled.",
              prompt: "What should you do?",
              options: [
                "Fix both on the same branch, commit, push, and reply to each comment",
                "Close the pull request and open a new one with the fixes",
                "Merge anyway and fix it in a later pull request",
                "Edit the files directly on main so the review isn't needed",
              ],
              answer: 0,
              feedback: [
                "Correct: pushing to the same branch updates the pull request, and replies close the loop with the reviewer.",
                "Unnecessary: the existing PR updates when you push, and keeping one PR preserves the discussion.",
                "This ignores a requested change, and branch rules may prevent it anyway.",
                "Bypassing review defeats its purpose and may be blocked by branch protection.",
              ],
              explain: "A pull request tracks a branch. New commits pushed to that branch appear in the same PR.",
            },
            {
              type: "single",
              prompt: "Which review comment best follows code review etiquette?",
              options: [
                "\"This reloads every recipe on each keystroke. Could we filter the in-memory list instead?\"",
                "\"This is wrong.\"",
                "\"Why would anyone load the recipes like this? Please redo it the way I would have.\"",
                "\"Looks good\" on a change you haven't read",
              ],
              answer: 0,
              feedback: [
                "Correct: it describes the specific problem, explains why it matters and suggests an alternative as a question.",
                "It gives the author nothing to act on.",
                "It targets the person rather than the code, and doesn't explain the concern or why another approach is better.",
                "An approval you didn't earn by reading gives false confidence.",
              ],
              explain: "Good review comments are specific, explain the reason and focus on the code, not the author.",
            },
          ],
          takeaways: [
            "A pull request proposes merging a compare branch into a base branch, with discussion and review.",
            "Describe what, why and how you tested; link issues with keywords like Closes #12.",
            "Respond to review by pushing to the same branch; keep PRs small and comments specific and kind.",
          ],
          resources: [
            { title: "GitHub Docs: About pull requests", url: "https://docs.github.com/en/pull-requests", note: "Creating, reviewing and merging pull requests" },
          ],
        },
        {
          id: "issues-and-forks",
          title: "Issues, forks and contributing upstream",
          objectives: [
            "Write an issue that someone else can act on, and link it to a pull request",
            "Contribute to a repository you can't push to by using a fork",
            "Keep a fork up to date with the original repository",
          ],
          body: `Pull requests are for proposing code. Two more GitHub features complete the picture: **issues**, for discussing work before it's written, and **forks**, for contributing to projects you can't push to.

## Issues

An **issue** is a GitHub page for tracking a bug, a feature request, a question or a task. Each issue gets a number, such as #12, and a discussion thread. Issues can have **labels** (like "bug" or "good first issue"), **assignees** and milestones.

Typing \`#12\` in a comment, commit message or pull request creates a link to issue 12. Closing keywords go further: writing \`Closes #12\`, \`Fixes #12\` or \`Resolves #12\` in a pull request description closes the issue automatically when the pull request is merged into the default branch. (The variants close, closed, fix, fixed, resolve and resolved also work.)

For anything bigger than a small fix, open an issue *before* writing code. A quick conversation about the approach can save you from building something the maintainers won't accept.

### A bug report someone can act on

\`\`\`text
Title: Search box returns no results for recipes with capital letters

Steps to reproduce
1. Open the home page
2. Type "Pancakes" in the search box

Expected: the "Pancakes" recipe appears
Actual: "No recipes found"

Notes: searching "pancakes" in lower case works.
Browser: Firefox on Windows 11
\`\`\`

A good report gives exact steps, the expected and actual results, and the environment. "Search is broken" gives the maintainer nothing to start from.

## Forks: contributing without write access

You can't push branches to a repository unless its owners give you write access. That's the normal situation in open source. The answer is a **fork**: your own copy of someone else's repository, created on GitHub under your account with the **Fork** button. You push branches to your fork, then open a pull request from your fork's branch to the original repository.

Forking and cloning sound alike, but they make copies in different places. A fork is a copy *on GitHub*. A clone is a copy *on your computer*. To contribute, you usually do both: fork, then clone your fork.

By convention, your clone has two remotes:

- \`origin\`: your fork, where you push.
- \`upstream\`: the original repository, where you fetch other people's changes.

\`\`\`console
$ git clone https://github.com/alex-example/recipes.git
$ cd recipes
$ git remote add upstream https://github.com/sam-example/recipes.git
$ git remote -v
origin\thttps://github.com/alex-example/recipes.git (fetch)
origin\thttps://github.com/alex-example/recipes.git (push)
upstream\thttps://github.com/sam-example/recipes.git (fetch)
upstream\thttps://github.com/sam-example/recipes.git (push)
\`\`\`

### Keeping your fork current

The original repository keeps moving after you fork it. Before starting new work, bring your \`main\` up to date:

\`\`\`bash
git switch main
git fetch upstream
git merge upstream/main
git push origin main
\`\`\`

GitHub also offers a **Sync fork** button on your fork's page, which updates the fork's branch on GitHub; you then \`git pull\` locally.

## Two meanings of "upstream"

The word appears in two related senses, and context tells you which one is meant:

1. A remote named \`upstream\`, the conventional name for the original repository of a fork.
2. A branch's upstream, the remote branch it tracks, which you set with \`git push -u\`.

## Fork or branch?

If you have write access to a repository, as on most teams, create branches directly in it. If you don't, fork it. Either way, the pull request workflow from the previous lesson is the same.

Before contributing to someone else's project, read its README and any \`CONTRIBUTING.md\` file, which often explain how they want issues written, which branch to target and how to run the tests. The course [Open Source Collaboration](#/course/open-source-collaboration) (in development) will go much deeper.`,
          keyTerms: [
            { term: "Issue", definition: "A numbered GitHub page for discussing a bug, feature request, question or task." },
            { term: "Fork", definition: "Your own copy, on GitHub, of someone else's repository." },
            { term: "upstream (remote)", definition: "The conventional remote name for the original repository that you forked." },
            { term: "Closing keyword", definition: "A word such as Closes or Fixes before an issue number that closes the issue when the pull request merges into the default branch." },
          ],
          exercise: {
            type: "reflect",
            title: "Write an actionable issue",
            prompt: "On Sam's recipe site, the \"Print recipe\" button prints the whole page, including the navigation menu and footer, instead of just the recipe. Write the issue you would open: a title and a body.",
            guidance: `A strong issue includes:

- **A specific title** that names the feature and the problem, for example "Print button includes menu and footer".
- **Steps to reproduce**: which page, which button, and what you did.
- **Expected and actual results**, stated separately.
- **Environment**: browser and operating system, since printing differs between them.
- **Evidence**, such as a screenshot or the print preview, if you can.
- Optionally, **a suggestion**, clearly marked as one, such as a print stylesheet that hides the navigation.

Avoid vague titles like "Printing broken", and don't mix several unrelated problems in one issue.`,
          },
          check: [
            {
              type: "code",
              language: "text",
              prompt: "You've cloned your fork. Complete the command that adds the original repository under the conventional remote name.",
              code: "git remote add ____ https://github.com/sam-example/recipes.git",
              accept: ["upstream"],
              explain: "By convention, origin is your fork and upstream is the original repository you fetch updates from.",
            },
            {
              type: "single",
              prompt: "Your pull request description says `Fixes #31`, and the PR targets a branch called `develop`, which is not the repository's default branch. The PR is merged. What happens to issue 31?",
              options: [
                "It stays open, because the PR did not merge into the default branch",
                "It closes, because the closing keyword appeared in the pull request description",
                "It is deleted from the repository",
                "It closes after the next push to develop, when GitHub rechecks the keywords",
              ],
              answer: 0,
              feedback: [
                "Correct: keywords are ignored for pull requests that target any branch other than the default branch.",
                "The keyword alone isn't enough; the target branch matters.",
                "Issues are never deleted by merging.",
                "Pushes to a non-default branch don't trigger closing keywords.",
              ],
              explain: "Closing keywords take effect only when the pull request is merged into the default branch.",
            },
          ],
          takeaways: [
            "Issues track work and discussion; a good bug report has steps, expected and actual results, and environment.",
            "A fork is a copy on GitHub; clone your fork as origin and add the original as upstream.",
            "Keep a fork current by fetching and merging upstream/main, or with GitHub's Sync fork button.",
          ],
          resources: [
            { title: "GitHub Docs: Linking a pull request to an issue", url: "https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue", note: "Closing keywords and when they apply" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            language: "text",
            prompt: "This sequence should publish a new branch and open a pull request for it. Click the line that's wrong.",
            code: `git switch main
git pull
git switch -c add-tags
git add tags.js
git commit -m "Add tags to recipe cards"
git push -u origin main`,
            answerLine: 6,
            fix: "git push -u origin add-tags",
            explain: "The commits are on add-tags, so that's the branch to push. Pushing main sends nothing new, and there would be no branch on GitHub to open a pull request from.",
          },
          {
            type: "single",
            prompt: "What's the difference between `git fetch` and `git pull`?",
            options: [
              "fetch only downloads; pull fetches and then integrates into your branch",
              "fetch uploads your commits to the remote, while pull downloads other people's",
              "They are identical; pull is just an older name",
              "fetch works only with forks, while pull works only with your own repositories",
            ],
            answer: 0,
            feedback: [
              "Correct: fetch only updates origin/* branches, while pull also changes your current branch.",
              "Uploading is git push.",
              "pull runs fetch and then a merge (or rebase), so it changes your branch.",
              "Both work with any remote.",
            ],
            explain: "git pull is git fetch followed by integrating the upstream branch.",
          },
          {
            type: "order",
            prompt: "Put the steps for contributing to an open-source project you can't push to in order.",
            items: [
              "Fork the repository on GitHub",
              "Clone your fork, then add the original repository as the upstream remote",
              "git switch -c fix-typo-in-readme",
              "Commit the fix",
              "git push -u origin fix-typo-in-readme",
              "Open a pull request from your fork's branch to the original repository",
            ],
            explain: "You fork on GitHub, clone your fork and connect the original as upstream, branch, commit, push to your fork, then open the pull request against the original.",
          },
          {
            type: "multi",
            prompt: "In a pull request description targeting the default branch, which lines close issue 12 when the PR is merged? Select all that apply.",
            options: ["Closes #12", "Fixes #12", "Resolves #12", "Related to #12", "See #12"],
            answers: [0, 1, 2],
            feedback: [
              "Yes: close, closes and closed are closing keywords.",
              "Yes: fix, fixes and fixed are closing keywords.",
              "Yes: resolve, resolves and resolved are closing keywords.",
              "No: this creates a link but doesn't close the issue.",
              "No: a plain reference links the issue without closing it.",
            ],
            explain: "Only closing keywords (close, fix, resolve and their variants) close an issue when the PR merges into the default branch.",
          },
          {
            type: "scenario",
            scenario: "After a teammate's pull request is merged on GitHub, you run `git log --oneline origin/main` without fetching first, and the merge doesn't appear.",
            prompt: "Why not?",
            options: [
              "origin/main only updates when you fetch, pull or push; it isn't a live view of GitHub",
              "The merge failed on GitHub",
              "origin/main only shows your own commits",
              "You need to clone the repository again to see new commits",
            ],
            answer: 0,
            feedback: [
              "Correct: run git fetch, and origin/main will move to include the merge.",
              "Nothing suggests that; your local record is simply out of date.",
              "Remote-tracking branches include everyone's commits that you've fetched.",
              "git fetch is enough. Cloning again is unnecessary.",
            ],
            explain: "Remote-tracking branches are snapshots from your last communication with the remote.",
          },
          {
            type: "fill",
            prompt: "A copy of someone else's repository that lives under your own GitHub account is called a ____.",
            accept: ["fork"],
            explain: "A fork is a server-side copy on GitHub. A clone is a copy on your computer.",
          },
          {
            type: "short",
            prompt: "A reviewer left the comment \"This is messy, redo it.\" Rewrite it as a useful review comment, and say in one sentence what makes the rewrite better.",
            modelAnswer:
              "\"The filter, sort and render steps are all in one 80-line function, which makes it hard to test. Could we split them into three smaller functions?\" It is better because it names the specific problem, explains why it matters, and suggests a next step while focusing on the code rather than the person.",
            keyPoints: [
              "Names the specific problem in the code",
              "Explains why it matters",
              "Suggests a concrete change, ideally as a question, and stays focused on the code",
            ],
          },
        ],
      },
    },
    {
      id: "hygiene-and-publishing",
      title: "Repository hygiene and publishing",
      summary: "Keep the right files in and the wrong ones out, handle leaked secrets correctly, and publish and check your work automatically.",
      lessons: [
        {
          id: "ignore-readme-licence",
          title: "Ignoring files, READMEs and licences",
          objectives: [
            "Write a .gitignore and stop tracking a file that is already committed",
            "Describe what a useful README contains",
            "Explain what happens when a repository has no licence",
          ],
          body: `A tidy repository contains what someone needs to understand, use and rebuild the project, and nothing more. Three small files do much of that work: \`.gitignore\`, \`README.md\` and \`LICENSE\`.

## .gitignore: what Git should not track

Some files don't belong in a repository:

- **Operating system and editor clutter**, such as \`.DS_Store\` on macOS or \`Thumbs.db\` on Windows.
- **Generated files** that can be rebuilt from the source, such as \`node_modules/\`, \`dist/\` and log files. Committing them bloats the history and causes pointless conflicts.
- **Local settings and secrets**, such as \`.env\` files holding API keys.

A file called \`.gitignore\` in the top folder of the repository lists patterns for files Git should ignore:

\`\`\`text
# Operating system files
.DS_Store
Thumbs.db

# Dependencies and build output
node_modules/
dist/

# Logs
*.log

# Local environment settings (may contain secrets)
.env
\`\`\`

The rules you'll use most:

- Lines starting with \`#\` are comments, and blank lines are ignored.
- \`*\` matches any characters, so \`*.log\` matches every file ending in \`.log\`.
- A trailing \`/\` matches only directories, so \`dist/\` ignores the whole folder.
- A pattern without a slash, like \`.DS_Store\`, matches at any depth in the project.
- A leading \`!\` re-includes something an earlier pattern excluded, for example \`!keep.log\`.

Commit the \`.gitignore\` itself, so everyone working on the project shares the same rules. When you create a repository on GitHub, you can start from a ready-made \`.gitignore\` template for your language or framework.

To check why a file is ignored, ask Git:

\`\`\`console
$ git check-ignore -v debug.log
.gitignore:10:*.log\tdebug.log
\`\`\`

That says line 10 of \`.gitignore\`, the pattern \`*.log\`, matched \`debug.log\`.

## Ignoring doesn't untrack

Here is a very common misconception: adding an already-committed file to \`.gitignore\` removes it from the repository. It doesn't. \`.gitignore\` only affects **untracked** files. If Git already tracks a file, it keeps tracking it. To stop tracking a file but keep it on your disk:

\`\`\`console
$ git rm --cached debug.log
rm 'debug.log'
$ git commit -m "Stop tracking debug log"
\`\`\`

The file disappears from future snapshots, but it's still in the old ones. For an ordinary log file that's fine. For a password or API key it is not, which is the subject of the next lesson.

Keeping the file applies to your copy only. The commit records a deletion, so when a teammate pulls it, Git deletes their copy. If it's a settings file they need, ask them to back it up first.

## README.md: the front door

GitHub displays \`README.md\` on the repository's main page, so it is the first thing visitors read. It's written in Markdown. A useful README answers five questions:

1. **What is this?** One or two sentences.
2. **Where can I see it or use it?** For example, a link to the live site.
3. **How do I run it locally?** The exact steps.
4. **How can I contribute or report a problem?**
5. **What's the licence?**

A README doesn't need to be long. It needs to save the reader from guessing.

## LICENSE: permission to reuse

Without a licence, default copyright law applies. People can look at your public repository, and GitHub's terms let other users view and fork it on GitHub, but they generally have no permission to copy, modify or distribute your work elsewhere. If you want others to reuse it, add a licence file.

Common choices include the **MIT License**, which is short and permissive; the **Apache License 2.0**, which is permissive and includes an explicit patent grant; and the **GNU GPL**, a "copyleft" licence that requires distributed modified versions to use the same licence. On GitHub, if you create a new file named \`LICENSE\` in the web interface, a "Choose a license template" button appears. (The file name conventionally uses the American spelling.) For work projects, ask your employer, and for anything with legal stakes, get proper advice: this lesson is an orientation, not legal guidance.

## Untracking a committed log file

Sam's repository contains \`.DS_Store\`, \`debug.log\` and \`node_modules/\`. Sam writes the \`.gitignore\` above, but \`git status\` still shows \`debug.log\` as modified: it was committed weeks ago. \`git rm --cached debug.log\` and a commit fix that. Sam then adds a short README with a link to the site, and an MIT licence, so that a friend who wants to reuse the layout knows that's allowed.`,
          keyTerms: [
            { term: ".gitignore", definition: "A file of patterns telling Git which untracked files to ignore." },
            { term: "git rm --cached", definition: "Stop tracking a file while keeping it in your working tree." },
            { term: "README", definition: "The project's introduction, displayed on the repository's GitHub page." },
            { term: "Licence", definition: "A statement of the permissions others have to use, change and share your work." },
          ],
          exercise: {
            type: "reflect",
            title: "Terminal task: stop tracking a file",
            prompt: `In your conflict-practice folder (or any practice repository), commit a log file by mistake, then stop tracking it without deleting it:

\`\`\`bash
echo "debug" > debug.log
git add debug.log
git commit -m "Add log by mistake"
echo "*.log" >> .gitignore
echo "more" >> debug.log
git status --short
git rm --cached debug.log
git add .gitignore
git commit -m "Stop tracking debug.log"
echo "even more" >> debug.log
git status --short
ls
\`\`\`

Paste the output of both \`git status --short\` commands, the last commit and \`ls\`. Then explain in one sentence why the first status still listed debug.log.`,
            guidance: `Check your output against these points:

- The first \`git status --short\` shows \` M debug.log\` and \`?? .gitignore\` (\` M .gitignore\` if the repository already had one): the new rule doesn't stop Git tracking a file it already tracks.
- \`git rm --cached debug.log\` prints \`rm 'debug.log'\`. It removes the file from the staging area only.
- The commit reports \`delete mode 100644 debug.log\`, and also \`create mode 100644 .gitignore\` if that file is new. The log file leaves the next snapshot, not your disk.
- The second \`git status --short\` prints nothing, even though debug.log changed again, because it is now untracked and ignored.
- \`ls\` still lists debug.log.
- A strong explanation says that .gitignore only applies to files Git isn't already tracking.`,
            modelAnswer: `\`\`\`console
$ git status --short
 M debug.log
?? .gitignore
$ git rm --cached debug.log
rm 'debug.log'
$ git commit -m "Stop tracking debug.log"
[main 1fe0fda] Stop tracking debug.log
 2 files changed, 1 insertion(+), 1 deletion(-)
 create mode 100644 .gitignore
 delete mode 100644 debug.log
$ git status --short
$ ls
debug.log  index.html
\`\`\`

debug.log was already tracked when I added the pattern, and .gitignore only affects untracked files, so Git kept reporting its changes until git rm --cached removed it from the index.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "You add `debug.log` to `.gitignore` and commit it. But `git status` still lists `debug.log` as modified whenever the log changes.",
              prompt: "Why, and what fixes it?",
              options: [
                "It was tracked before being ignored; run git rm --cached debug.log and commit",
                "The pattern needs a leading ! before debug.log to work",
                ".gitignore changes take effect after you push",
                "Git looks for .gitignore inside the .git folder, so move the file there and commit",
              ],
              answer: 0,
              feedback: [
                "Correct: .gitignore only affects untracked files. Once a file is tracked, Git keeps tracking it until you remove it from the index.",
                "A leading ! re-includes files, which is the opposite of what you want.",
                ".gitignore takes effect locally straight away; pushing is irrelevant.",
                ".gitignore belongs in the working tree, usually in the top folder, and is committed.",
              ],
              explain: ".gitignore never untracks files. git rm --cached stops tracking while keeping the file on disk.",
            },
            {
              type: "single",
              prompt: "A public repository has no licence file. What may other people generally do with the code?",
              options: [
                "View and fork it on GitHub, but not reuse it elsewhere without permission",
                "Anything at all, because publishing code publicly places it in the public domain",
                "Use it in commercial products, as long as they credit the original authors",
                "Nothing at all, because GitHub hides the code of repositories without a licence",
              ],
              answer: 0,
              feedback: [
                "Correct: default copyright applies, with only what GitHub's terms allow on GitHub itself.",
                "Public is not the same as public domain.",
                "Crediting the author doesn't grant permission that was never given.",
                "The code is still visible; it just comes with no reuse permissions.",
              ],
              explain: "No licence means default copyright. Add a licence if you want others to reuse your work.",
            },
          ],
          takeaways: [
            "List generated files, clutter and local secrets in a committed .gitignore.",
            ".gitignore doesn't untrack files; use git rm --cached for files that are already tracked.",
            "A README explains what the project is and how to use it; a licence says what others may do with it.",
          ],
          resources: [
            { title: "gitignore reference", url: "https://git-scm.com/docs/gitignore", note: "The complete pattern rules" },
            { title: "GitHub Docs: Ignoring files", url: "https://docs.github.com/en/get-started/getting-started-with-git/ignoring-files", note: "Repository, global and local ignore files" },
          ],
        },
        {
          id: "secrets",
          title: "Secrets: prevention and what to do after a leak",
          objectives: [
            "Explain why deleting a secret in a later commit doesn't remove it",
            "Respond to a leaked secret in the right order, starting with revoking or rotating it",
            "Keep secrets out of a repository with environment files and scanning",
          ],
          body: `A **secret** is any value that grants access: passwords, API keys, access tokens, private keys, database connection strings. Committing one is among the most common and most costly Git mistakes, because Git is designed never to forget.

## Why deleting the file isn't enough

Sam adds a weather widget, commits \`config.js\` with an API key in it, and pushes. An hour later Sam notices, removes the key from the file, commits "Remove API key" and pushes again. Many people believe the secret is now gone. It isn't:

\`\`\`console
$ git log --oneline
d41e7a2 (HEAD -> main) Remove API key
9c0b3f8 Add weather widget
$ git show 9c0b3f8:config.js
const WEATHER_API_KEY = "wk-4f9a8c2e7b1d3065";
\`\`\`

\`git show <commit>:<path>\` prints a file as it was in that commit. Every snapshot is still in the history, so anyone with a clone, and anyone who can read the repository on GitHub, can read the key. Automated tools scan public repositories for credentials, so treat any secret that was pushed to a public repository as already seen.

## If you leak a secret: the order matters

1. **Revoke or rotate the secret first**, at the service that issued it: disable the old key and create a new one. This is the step that actually stops misuse, and it works no matter how many copies of the old key exist.
2. **Store the new secret safely**, outside the code (see below), and update the app to read it from there.
3. **Check for misuse.** Look at the service's logs or usage records for activity you don't recognise.
4. **Decide whether to clean the history.** Tools such as \`git filter-repo\`, which GitHub's guide recommends, can rewrite history to remove a file or a string. But rewriting is *not enough on its own*: the secret may already be in other people's clones, in forks, in cached views and in pull requests that referenced the old commits. GitHub's guidance is that once a secret has been revoked or rotated, you usually don't need to rewrite history. Rewriting matters most for data that *can't* be revoked, such as personal information. If you do rewrite, coordinate with everyone, because you are rewriting shared history.
5. **Prevent a repeat**: add the file pattern to \`.gitignore\`, and turn on secret scanning.

The misconception to drop is "I'll force-push a cleaned history and the secret is gone." Rotation is the fix; cleaning history is tidying up afterwards.

If you notice the secret *before* pushing, it exists only on your machine. If it is in your latest commit, remove it and amend that commit. If it is in an earlier unpushed commit, amending is not enough: use \`git reset\` to go back to the commit before it, commit again without the secret, and check \`git log -p\` before you push. If there's any doubt about whether it left your machine, rotate it anyway: rotating is cheap, and a leak is not.

## Keeping secrets out in the first place

The standard pattern is to keep configuration that varies between machines, including secrets, in **environment variables**, often loaded from a \`.env\` file that is listed in \`.gitignore\`. Commit an example file with the names but no values, so others know what to set:

\`\`\`text
# .env.example (committed: lists the settings the app needs)
WEATHER_API_KEY=

# .env (ignored: holds the real values on your machine only)
WEATHER_API_KEY=wk-your-own-key
\`\`\`

Habits that help:

- Run \`git status\` and \`git diff --staged\` before every commit, and read them for anything that looks like a key.
- Be wary of \`git add .\` in a folder you haven't checked.
- On GitHub, **secret scanning** detects many known credential formats, and **push protection** can block a push that contains one before it lands. Turn them on where they are available to you.

## Front-end code can't keep secrets

Anything in the HTML, CSS or JavaScript that a browser downloads is visible to every visitor, including sites published with GitHub Pages in the next lesson. A key in front-end code is public whether or not it's in Git. Use keys that the provider designs for public use, usually restricted to your site's domain, or keep the secret on a server you control.`,
          keyTerms: [
            { term: "Secret", definition: "A value that grants access, such as a password, API key, token or private key." },
            { term: "Rotate", definition: "Replace a secret with a new one and disable the old one at the issuing service." },
            { term: "Environment variable", definition: "A named setting provided to a program by its environment rather than written in its code." },
            { term: "Push protection", definition: "A GitHub feature that can block pushes containing recognised secrets." },
          ],
          exercise: {
            type: "order",
            title: "Respond to a leaked key",
            prompt: "You pushed an API key to a public repository. Put the response steps in the right order.",
            items: [
              "Revoke or rotate the leaked key at the service that issued it",
              "With the new key issued, put it in an ignored .env file or a secret store, and update the code to read it there",
              "Once the app runs on the new key, check the service's logs for any use of the old key",
              "With any misuse investigated, decide with your team whether to rewrite history, following GitHub's guide if you do",
              "After the cleanup decision, add the file pattern to .gitignore and turn on secret scanning to prevent a repeat",
            ],
            explain:
              "Rotation comes first because it is the only step that stops misuse, wherever copies of the key have spread. Then you restore a working app safely, check for damage, consider history cleanup, and prevent a repeat.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A teammate pushed a database password last week, then deleted it in a new commit. They say: \"It's fixed, the file doesn't contain it any more.\"",
              prompt: "What's the most important next step?",
              options: [
                "Change the password, because old commits still contain it",
                "Nothing more: deleting it in a later commit removed it from the repository",
                "Make the repository private; that removes the risk",
                "Rewrite history with a force-push, which fully removes the password",
              ],
              answer: 0,
              feedback: [
                "Correct: earlier snapshots still hold the password, and it may already have been copied. Rotation makes the leaked value useless, wherever copies exist.",
                "Earlier snapshots still contain the password, and git show can display it.",
                "Anyone who already cloned or copied it still has it.",
                "Clones, forks and caches can still hold it. Rewriting is optional cleanup after rotation, not the fix.",
              ],
              explain: "A pushed secret must be treated as compromised. Rotate it first.",
            },
            {
              type: "multi",
              prompt: "Which habits help keep secrets out of a repository? Select all that apply.",
              options: [
                "Keep secrets in a .env file listed in .gitignore",
                "Commit a .env.example with setting names but no values",
                "Read git diff --staged before committing",
                "Put API keys in a JavaScript file served to browsers, but give it an obscure name",
                "Rely on deleting secrets in a follow-up commit",
              ],
              answers: [0, 1, 2],
              feedback: [
                "Yes: the real values never enter Git.",
                "Yes: others learn what to configure without seeing your values.",
                "Yes: it's your last chance to spot a key before it is recorded.",
                "No: every visitor's browser downloads that file, whatever it's called.",
                "No: the secret stays in earlier snapshots.",
              ],
              explain: "Keep real values out of tracked files, document the names, and review staged changes before committing.",
            },
          ],
          takeaways: [
            "Deleting a secret in a later commit leaves it in history; treat a pushed secret as compromised.",
            "Revoke or rotate first; rewriting history is optional cleanup and never reaches existing clones and forks.",
            "Keep secrets in ignored .env files or secret stores, and use secret scanning and push protection.",
          ],
          resources: [
            { title: "GitHub Docs: Removing sensitive data from a repository", url: "https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository", note: "Official guidance, including when rewriting history is and isn't needed" },
          ],
        },
        {
          id: "pages-and-actions",
          title: "Publishing with GitHub Pages and checking with Actions",
          objectives: [
            "Publish a static site from a branch with GitHub Pages",
            "Explain what a static site can and can't do",
            "Read and write a simple GitHub Actions workflow that runs on pushes and pull requests",
          ],
          body: `Your project is versioned, reviewed and tidy. Two GitHub features take it the last step: **GitHub Pages** publishes it as a website, and **GitHub Actions** checks it automatically on every change.

## GitHub Pages: hosting from a repository

GitHub Pages hosts **static** websites directly from a repository. Static means the files are sent to the browser exactly as they are stored: HTML, CSS, JavaScript and images. There is no server-side code, so no PHP, no server-side database and no program of yours running when someone visits. That's ideal for portfolios, documentation, project pages and front-end apps that run entirely in the browser.

### Publishing from a branch

1. Push your site with an \`index.html\` in the top folder of the repository (or in a \`/docs\` folder).
2. On GitHub, open the repository's **Settings** and choose **Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose the branch, usually \`main\`, and the folder, \`/ (root)\` or \`/docs\`, then select **Save**.
5. Wait for the deployment to finish. Each deployment appears as a run in the repository's **Actions** tab, and the Pages settings show the site's address once it's live.

A project site's address follows the pattern \`https://<username>.github.io/<repository>/\`. A repository named exactly \`<username>.github.io\` becomes your user site, served at the root of that address.

You don't upload files to Pages separately. Every push to the publishing branch redeploys the site, so the workflow you already know becomes your publishing process: merge a pull request into \`main\`, and the site updates.

Two practical details:

- **Use relative links.** A project site lives under \`/<repository>/\`, so \`href="/style.css"\` points at the root of \`github.io\` and breaks. Write \`href="style.css"\` instead.
- **Jekyll.** When you deploy from a branch, GitHub processes the files with the Jekyll site generator. Plain HTML sites work unchanged, but Jekyll skips files and folders whose names start with an underscore. An empty file called \`.nojekyll\` in the publishing folder turns that processing off.

On GitHub Free, Pages works with public repositories. A Pages site is publicly available on the internet even when its repository is private, unless an organisation on GitHub Enterprise Cloud has restricted access to it. Never publish anything you wouldn't show everyone.

## GitHub Actions: automatic checks

**Continuous integration (CI)** means automatically running checks on every push or pull request, so problems are caught before they're merged. GitHub Actions runs **workflows** defined in YAML files inside \`.github/workflows/\`:

\`\`\`yaml
name: Site checks

on:
  push:
    branches: [main]
  pull_request:

jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - name: Home page exists
        run: test -f index.html
      - name: Home page has a title
        run: grep -q "<title>" index.html
\`\`\`

Read it from the top:

- \`on\` lists the **triggers**: pushes to \`main\`, and every pull request.
- \`jobs\` defines one job, \`check\`, which runs on a fresh Ubuntu Linux machine that GitHub provides for the run.
- \`actions/checkout\` copies your repository onto that machine. Without it the machine is empty. \`@v7\` selects a major version (the latest in December 2026); check the action's page for the current one.
- Each \`run\` step is a shell command. If a command exits with an error, the step fails and so does the job. \`test -f index.html\` fails if the file is missing, and \`grep -q\` fails if the text isn't found.

Results appear in the **Actions** tab and as a status check on each pull request, with a green tick or a red cross. A protected branch can require checks to pass before merging. YAML depends on indentation, so use spaces, never tabs.

Don't fall for the misconception that a green tick proves your code is correct. CI checks exactly what you told it to check, and nothing else. Its value is that those checks run every time, without anyone having to remember.

Public repositories can use GitHub's standard hosted runners free of charge, and private repositories on GitHub Free get a monthly allowance of minutes.

## The full loop

Branch, commit, push, open a pull request, let Actions check it, get it reviewed, merge, and Pages publishes it. That's the workflow you'll use in the capstone. If you want to go further with hosting, the course [Cloud Deployment](#/course/cloud-deployment) (in development) will cover servers and pipelines.`,
          keyTerms: [
            { term: "GitHub Pages", definition: "GitHub's hosting for static websites, published from a repository." },
            { term: "Static site", definition: "A site whose files are sent to the browser unchanged, with no server-side code." },
            { term: "Workflow", definition: "A YAML file in .github/workflows/ that tells GitHub Actions what to run and when." },
            { term: "Status check", definition: "A pass or fail result, such as a CI run, shown on a commit or pull request." },
          ],
          exercise: {
            type: "classify",
            title: "Can GitHub Pages host it?",
            prompt: "GitHub Pages serves static files only. Sort these projects by whether Pages can host them as they are.",
            categories: ["Works on GitHub Pages", "Needs a server or other hosting"],
            items: [
              { text: "A portfolio built from HTML and CSS files", category: "Works on GitHub Pages" },
              { text: "A quiz written in JavaScript that runs entirely in the browser", category: "Works on GitHub Pages" },
              { text: "Project documentation written as Markdown and HTML pages", category: "Works on GitHub Pages" },
              { text: "A PHP contact form that emails messages from the server", category: "Needs a server or other hosting" },
              { text: "An app that stores user accounts in its own server-side database", category: "Needs a server or other hosting" },
              { text: "A Node.js API that answers requests", category: "Needs a server or other hosting" },
            ],
            explain:
              "Pages sends stored files to the browser and runs no code of yours on the server. Anything that runs in the browser works; anything needing server-side code or a server-side database needs other hosting.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A workflow's only steps are `name: Home page exists` with `run: test -f index.html`. The repository definitely contains index.html, but the job fails every time.",
              prompt: "What is the most likely cause?",
              options: [
                "There's no actions/checkout step, so the runner never received the repository's files",
                "test -f only works on Windows runners",
                "Workflows can't check HTML files",
                "The workflow must be triggered manually the first time",
              ],
              answer: 0,
              feedback: [
                "Correct: each run starts on a fresh machine; actions/checkout copies your repository onto it.",
                "test -f is a standard shell command on Linux runners.",
                "A workflow can run any command, including checks on HTML files.",
                "The job did run, since it failed. The problem is what it ran against.",
              ],
              explain: "Runners start empty. Check out the repository before running commands against its files.",
            },
            {
              type: "single",
              prompt: "Sam's site is published at `https://sam-example.github.io/recipes/`, but the page appears without any styling. index.html contains `<link rel=\"stylesheet\" href=\"/style.css\">`. Why?",
              options: [
                "The leading slash points to the github.io root, not the /recipes/ folder",
                "GitHub Pages doesn't support CSS",
                "style.css needs to be in a /docs folder",
                "The site needs a .nojekyll file before GitHub Pages will serve any CSS files",
              ],
              answer: 0,
              feedback: [
                "Correct: use a relative link, href=\"style.css\", so it resolves inside the project site.",
                "Pages serves CSS like any other static file.",
                "/docs is an optional publishing folder, not a requirement.",
                ".nojekyll matters for files beginning with an underscore, not for this link.",
              ],
              explain: "Project sites live under /<repository>/, so root-relative links break. Use relative links.",
            },
          ],
          takeaways: [
            "GitHub Pages publishes static sites from a branch, and every push to that branch redeploys it.",
            "Use relative links on project sites, and publish nothing private: Pages sites are public.",
            "Actions workflows in .github/workflows/ run checks on pushes and pull requests; they check only what you write.",
          ],
          resources: [
            { title: "GitHub Docs: Configuring a publishing source", url: "https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site", note: "Step-by-step publishing from a branch" },
            { title: "GitHub Docs: GitHub Actions", url: "https://docs.github.com/en/actions", note: "Workflow syntax, triggers and runners" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "You realise that a commit you pushed to a public repository yesterday contains a payment provider's secret API key.",
            prompt: "What should you do first?",
            options: [
              "Revoke or rotate the key with the payment provider",
              "Delete the key from the file and push a new commit straight away",
              "Rewrite history to remove the key everywhere, then force-push",
              "Make the repository private so nobody else can see the key",
            ],
            answer: 0,
            feedback: [
              "Correct: only rotation makes the exposed key useless, wherever copies have spread.",
              "The key stays in the earlier commit, visible to anyone with access.",
              "This doesn't reach existing clones, forks or caches. It can follow rotation, but never replaces it.",
              "Anyone who already copied the key still has it.",
            ],
            explain: "Treat a pushed secret as compromised. Rotate it first, then clean up.",
          },
          {
            type: "code",
            language: "text",
            prompt: "`config.local.json` is already tracked, and you've just added it to `.gitignore`. Complete the command that stops tracking it while keeping the file on your disk.",
            code: "git rm ____ config.local.json",
            accept: ["--cached"],
            explain: "git rm --cached removes the file from the index, so Git stops tracking it, but leaves it in your working tree.",
          },
          {
            type: "debug",
            language: "html",
            prompt: "This page is published as a project site at a /recipes/ address and loads without styling. Click the line that causes it.",
            code: `<!DOCTYPE html>
<html lang="en">
<head>
  <title>Sam's Recipes</title>
  <link rel="stylesheet" href="/style.css">
</head>`,
            answerLine: 5,
            fix: `  <link rel="stylesheet" href="style.css">`,
            explain: "The leading slash resolves to the root of the github.io domain, not to the project's folder. A relative path loads style.css from the same folder as the page.",
          },
          {
            type: "fill",
            prompt: "GitHub Actions looks for workflow files in the folder .github/____ at the top of the repository.",
            accept: ["workflows", "workflows/"],
            explain: "Workflow YAML files live in .github/workflows/.",
          },
          {
            type: "multi",
            prompt: "Which of these belong in a typical website project's .gitignore? Select all that apply.",
            options: [".env", "node_modules/", "*.log", "index.html", "README.md"],
            answers: [0, 1, 2],
            feedback: [
              "Yes: it holds local secrets and settings.",
              "Yes: dependencies can be reinstalled from the project's package files.",
              "Yes: logs are generated output.",
              "No: this is the site itself.",
              "No: the README documents the project and should be committed.",
            ],
            explain: "Ignore secrets, generated files and dependencies; commit source and documentation.",
          },
          {
            type: "single",
            prompt: "A pull request shows a green tick from your Actions workflow, which checks that index.html exists and has a title. What does the tick tell you?",
            options: [
              "Those two checks passed on this commit, and nothing more",
              "The site has no bugs",
              "A reviewer has approved the change",
              "The change has already been deployed to the live GitHub Pages site",
            ],
            answer: 0,
            feedback: [
              "Correct: CI verifies exactly what the workflow checks.",
              "No automated check can prove that. It only covers what you wrote checks for.",
              "Reviews are separate from status checks.",
              "Publishing happens when the change reaches the publishing branch, not when a check passes.",
            ],
            explain: "A status check reports on the specific checks in the workflow, run automatically every time.",
          },
          {
            type: "short",
            prompt: "Explain why rewriting Git history isn't enough to deal with a leaked secret.",
            modelAnswer:
              "Once a secret has been pushed, copies may already exist in other people's clones, in forks, in cached views and with anyone who scanned the repository. Rewriting your repository's history doesn't reach those copies. Revoking or rotating the secret makes every copy useless, so that has to come first.",
            keyPoints: [
              "Copies may exist in clones, forks, caches or with scanners",
              "Rewriting history doesn't reach those copies",
              "Revoking or rotating the secret is what actually stops misuse",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "Version-controlled recipe site, published with GitHub Pages",
    brief: `You will build a small static website, such as a recipe collection, a reading list or a personal project page, and run it like a real team project from the first file to the published site.

The site itself can be simple: two or three HTML pages and a stylesheet are plenty. The point of this project is the **process**. You'll put the project under version control from the start, work on branches, propose every change through a pull request, deliberately create and resolve a merge conflict, keep the repository clean and free of secrets, and publish the result with GitHub Pages.

Work alone using two branches to play the part of two collaborators, or with a friend who can review your pull requests. If you haven't built web pages before, keep the HTML minimal: one heading, a few paragraphs and a list are enough. The course [HTML and CSS Foundations](#/course/html-css-foundations) covers page building properly.

The Academy can't inspect your repository, so you check each milestone yourself. Keep your repository public so you can share the link, and make sure it contains nothing private.`,
    requirements: [
      "The project is a Git repository with at least 8 commits, each a single focused change with an imperative summary line",
      "A committed .gitignore excludes operating system files and at least one other unneeded file type, and git ls-files lists none of the ignored files",
      "The repository contains no passwords, API keys or tokens anywhere in its history",
      "README.md explains what the project is, links to the live site and states the licence, and a LICENSE file is present",
      "The repository is on GitHub with main as the default branch, and local main tracks origin/main",
      "At least two changes reach main through pull requests from feature branches, each with a description, and at least one closes an issue with a closing keyword",
      "A deliberate merge conflict is created on two branches, resolved without leftover markers, and the resolving merge commit is visible in git log --oneline --graph",
      "The site is published with GitHub Pages, uses relative links, and shows the latest content from main",
    ],
    milestones: [
      {
        id: "local-history",
        title: "Start with clean local history",
        description: "Create the project folder and repository, add a .gitignore first, then build the first version of the site in small commits. For the licence, copy the text of one from choosealicense.com into a file called LICENSE and fill in any year and name it asks for.",
        checks: [
          "git status shows \"nothing to commit, working tree clean\"",
          "git log --oneline shows at least four commits with imperative, specific summaries",
          "git ls-files lists your site files and .gitignore, but no .DS_Store, logs or other ignored files",
          "README.md and LICENSE are committed",
        ],
      },
      {
        id: "on-github",
        title: "Connect to GitHub",
        description: "Create an empty GitHub repository, add it as origin, push main with an upstream, and open two issues describing changes you plan to make.",
        checks: [
          "git remote -v shows origin pointing at your GitHub repository",
          "git status reports \"Your branch is up to date with 'origin/main'.\"",
          "The repository page on GitHub shows your README",
          "Two open issues describe planned changes, each with a clear title and description",
        ],
      },
      {
        id: "pull-request-workflow",
        title: "Change through a pull request",
        description: "For the first issue, create a feature branch, commit the change, push it and open a pull request with a description and a closing keyword. Review your own diff in the Files changed tab, then merge.",
        checks: [
          "The pull request has main as its base branch and a description covering what, why and how you tested",
          "After merging, the linked issue is closed automatically",
          "Locally, git switch main and git pull bring in the merge, and the feature branch is deleted",
        ],
      },
      {
        id: "deliberate-conflict",
        title: "Create and resolve a merge conflict",
        description: "Create two branches from the same commit and change the same line differently on each, for example the site title. Merge one through a pull request. Then update your local main with git switch main and git pull, switch to the second branch, run git merge main, resolve the conflict, push, and merge its pull request. Merge both pull requests with Create a merge commit, not squash or rebase, so the commit that resolved the conflict stays in main.",
        checks: [
          "git merge reported \"CONFLICT (content)\" for the file you edited on both branches",
          "After resolving, a search for <<<<<<<, ======= and >>>>>>> in your files finds nothing",
          "git log --oneline --graph shows the merge commit that resolved the conflict, with two parents",
          "The second pull request merges cleanly on GitHub after you push the resolution",
        ],
      },
      {
        id: "publish",
        title: "Publish with GitHub Pages",
        description: "Enable GitHub Pages from the main branch, wait for the deployment, and add the live link to your README through one more small pull request.",
        checks: [
          "The Pages settings show your site's address",
          "The live site loads with its styling on a phone and a computer",
          "The README links to the live site",
          "A change merged into main appears on the live site after the next deployment",
        ],
      },
    ],
    testCases: [
      {
        name: "A fresh clone is complete",
        steps: "In a different folder, run git clone with your repository's URL, then open index.html from the cloned folder in a browser.",
        expected: "The page displays with its styles and working links between pages, showing that every needed file is committed.",
      },
      {
        name: "Ignored files stay out",
        steps: "Create a file called test.log in the project, then run git status and git ls-files.",
        expected: "git status does not list test.log, and git ls-files lists no .log files or operating system files.",
      },
      {
        name: "No secrets in history",
        steps: "Run git log -p and search the output for words such as key, token, secret and password.",
        expected: "No credentials appear in any commit. If one does, rotate it and follow the response steps from module 5 before continuing.",
      },
      {
        name: "History shows the workflow",
        steps: "Run git log --oneline --graph on main. Then run git grep -nE \"^(<<<<<<<|=======|>>>>>>>)\" to search the tracked files for conflict markers.",
        expected: "The graph shows merges from at least two feature branches, including the merge commit that resolved the deliberate conflict. The git grep command prints nothing.",
      },
      {
        name: "Publishing follows main",
        steps: "Merge a small visible change, such as new footer text, into main through a pull request, wait for the Pages deployment to finish, then reload the live site.",
        expected: "The live site shows the new text, without any manual upload.",
      },
    ],
    rubric: [
      {
        criterion: "Commit quality",
        levels: {
          excellent: "Every commit is one focused change with an imperative summary, and bodies explain why where it isn't obvious.",
          proficient: "Most commits are focused with clear summaries; a few mix small unrelated changes or have vague messages.",
          developing: "Commits are large or mixed, or messages like \"update\" and \"fix\" don't say what changed.",
        },
      },
      {
        criterion: "Branch and pull request workflow",
        levels: {
          excellent: "All changes after the first push reach main through pull requests with clear descriptions, linked issues and a visible self-review.",
          proficient: "At least two pull requests with descriptions; some changes were pushed directly to main.",
          developing: "Pull requests are missing or have no description, or the branch workflow wasn't followed.",
        },
      },
      {
        criterion: "Conflict resolution",
        levels: {
          excellent: "The conflict was resolved deliberately with the intended result, no markers remain, and the result was tested before committing.",
          proficient: "The conflict was resolved and the merge committed, but the result wasn't checked carefully or the intent isn't clear.",
          developing: "Conflict markers remain, work from one side was lost by accident, or the conflict was avoided rather than resolved.",
        },
      },
      {
        criterion: "Repository hygiene",
        levels: {
          excellent: "The .gitignore is appropriate, no generated files or secrets are tracked, and the README and licence are clear and accurate.",
          proficient: "Hygiene is mostly good, with a minor tracked file that should be ignored or a thin README.",
          developing: "Clutter or generated files are tracked, a README or licence is missing, or a secret is in history without having been rotated.",
        },
      },
      {
        criterion: "Publishing",
        levels: {
          excellent: "The site is live on GitHub Pages, linked from the README, uses relative links, and updates automatically from main.",
          proficient: "The site is live, with minor issues such as a broken link or a missing README link.",
          developing: "The site isn't published, or it doesn't load correctly.",
        },
      },
    ],
    estimatedMinutes: 240,
    stretch: [
      "Add a GitHub Actions workflow that checks every page has a title, and require it to pass before merging into main",
      "Protect the main branch so changes must arrive through a pull request",
      "Ask a friend to fork your repository and contribute a change through a pull request from their fork",
      "Revert one merged pull request with git revert and explain the result in the commit body",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "single",
        prompt: "Which statement best describes the relationship between Git and GitHub?",
        options: [
          "Git records history locally; GitHub hosts repositories for collaboration",
          "GitHub is the new name for Git",
          "Git needs a connection to GitHub, which stores each commit as you make it",
          "GitHub records the commits, and Git is the program that displays them locally",
        ],
        answer: 0,
        feedback: [
          "Correct: Git is the version control tool, and GitHub is one hosting service built around it.",
          "They are different things made by different people.",
          "Git works fully offline and with any host, or none.",
          "It's the other way round: Git records commits, and GitHub stores and displays the ones you push.",
        ],
        explain: "Git is the local tool; GitHub hosts repositories and adds pull requests, issues, Pages and Actions.",
      },
      {
        type: "scenario",
        scenario: "You make a good change to `style.css` and stage it. Then you try an experiment in the same file, don't stage it, and decide it was a mistake.",
        prompt: "Which command drops the experiment and keeps the good change staged?",
        options: [
          "git restore style.css",
          "git restore --staged style.css",
          "git reset --hard",
          "git commit --amend",
        ],
        answer: 0,
        feedback: [
          "Correct: plain restore copies the staged version over the working tree, so only the unstaged experiment goes.",
          "This unstages the good change and leaves the experiment in the file.",
          "This discards all uncommitted changes, so the good change goes too.",
          "This puts the staged change into the last commit and leaves the experiment in the file.",
        ],
        explain: "git restore takes the staged version by default, so it removes only edits you made after staging.",
      },
      {
        type: "scenario",
        scenario: "Your last three commits are called \"wip\", \"more wip\" and \"wip again\". You haven't pushed any of them. You want one commit that holds all their changes and has a clear message. `HEAD~3` means the commit three before HEAD.",
        prompt: "What should you run before a new git commit?",
        options: [
          "git reset --soft HEAD~3",
          "git reset --hard HEAD~3",
          "git revert --no-edit HEAD~3",
          "git restore --staged .",
        ],
        answer: 0,
        feedback: [
          "Correct: the branch moves back three commits and all their changes stay staged, ready for one new commit.",
          "--hard moves the branch back too, but it discards the changes you want to keep.",
          "This adds a commit that undoes one older commit; the three wip commits stay in the history.",
          "This only unstages changes. It doesn't touch commits you've already made.",
        ],
        explain: "Unpushed commits are safe to replace. A soft reset removes the commits but keeps their changes staged.",
      },
      {
        type: "scenario",
        scenario: "You ran `git reset --hard HEAD~1` on a commit you had never pushed, then realised you still need it.",
        prompt: "How do you get the commit back?",
        options: [
          "Find its hash in git reflog, then git reset --hard to it",
          "Run git restore . to reload the files from that commit",
          "Run git revert HEAD to reverse the reset you just ran",
          "Run git pull to download the commit from the remote",
        ],
        answer: 0,
        feedback: [
          "Correct: the reflog records where HEAD pointed before the reset, and --hard brings the files back as well as the commit.",
          "restore takes files from the staging area by default, which now matches the earlier commit.",
          "revert undoes the changes of a commit; it would undo the one you are now on.",
          "You never pushed the commit, so the remote doesn't have it.",
        ],
        explain: "git reflog lists recent positions of HEAD, so you can usually recover a commit after a mistaken reset. --hard also discards uncommitted edits, so check git status first.",
      },
      {
        type: "multi",
        prompt: "Which of these are good commit summary lines? Select all that apply.",
        options: [
          "Fix crash when the recipe list is empty",
          "Add print stylesheet for recipe pages",
          "Update files",
          "Fixed stuff and also added footer and changed colours",
        ],
        answers: [0, 1],
        feedback: [
          "Yes: one specific change, imperative mood.",
          "Yes: one specific change, imperative mood.",
          "No: it doesn't say what changed or why.",
          "No: it bundles unrelated changes and isn't in the imperative mood.",
        ],
        explain: "A good summary states one specific change in the imperative mood.",
      },
      {
        type: "debug",
        language: "text",
        prompt: "The latest commit on the shared main branch was pushed yesterday, and teammates have pulled it. It introduced a typo in README.md. Click the line that causes trouble in this fix.",
        code: `git switch main
git pull
# fix the typo in README.md
git add README.md
git commit --amend --no-edit
git push`,
        answerLine: 5,
        fix: `git commit -m "Fix typo in README"`,
        explain: "--amend replaces a commit your teammates already have, so the push is rejected unless forced, and forcing it would rewrite shared history. A new commit fixes the typo and can be pushed normally.",
      },
      {
        type: "scenario",
        scenario: "You have edited `index.html`, which Git tracks, and created `search.js`, which you have never added. You run `git stash`.",
        prompt: "What does `git status --short` list now?",
        options: [
          "Only search.js, marked as untracked",
          "Nothing, because the working tree is clean",
          "Only index.html, marked as modified",
          "Both files, just as before the stash",
        ],
        answer: 0,
        feedback: [
          "Correct: plain git stash leaves untracked files where they are.",
          "That would need git stash -u, which includes untracked files.",
          "index.html is tracked, so its edit is exactly what git stash saves.",
          "The edit to the tracked file has been set aside.",
        ],
        explain: "git stash saves changes to tracked files. Use git stash -u to take new untracked files too.",
      },
      {
        type: "scenario",
        scenario: "`main` has gained two commits since you created `add-footer`, which has three commits of its own. None of them touch the same lines. You are on `add-footer` and run `git merge main`.",
        prompt: "Which branches point at a different commit afterwards?",
        options: [
          "Only add-footer, which moves to a new merge commit",
          "Only main, which moves to a new merge commit",
          "Both, because they now share one merge commit",
          "Neither, because the merge waits until you push",
        ],
        answer: 0,
        feedback: [
          "Correct: the merge commit is made on the branch you are on, and main stays where it was.",
          "git merge main brings main's work into your current branch; it doesn't move main.",
          "main would reach the merge commit only if you then switched to it and merged add-footer.",
          "Merging is a local operation. Pushing only sends the result to the remote.",
        ],
        explain: "git merge changes the current branch only. Here both branches have new commits, so Git makes a merge commit on add-footer.",
      },
      {
        type: "scenario",
        scenario: "A page heading said \"Soups\". Your branch changed it to \"Soups and stews\". The branch you are merging in changed the same line to \"Vegan soups\". Git reports a conflict, and you want one heading that includes both changes.",
        prompt: "Which edited version should you stage?",
        options: [
          "One heading, \"Vegan soups and stews\", with no marker lines",
          "One heading, \"Soups and stews\", with no marker lines",
          "Both headings, one above the other, with no marker lines",
          "Both headings, with the three marker lines left in for Git to remove",
        ],
        answer: 0,
        feedback: [
          "Correct: you write the combined line yourself and delete every marker.",
          "This keeps only your branch's change and drops the incoming one.",
          "The page would then show two headings, and neither holds both changes.",
          "Git doesn't remove the markers. They would be committed as part of the page.",
        ],
        explain: "Resolving a conflict means writing the final content you want, which can combine both sides, and deleting all three marker lines.",
      },
      {
        type: "order",
        prompt: "Put these steps in order to propose a change to a shared repository through a pull request.",
        items: [
          "git switch main",
          "git pull",
          "git switch -c fix-print-layout",
          "Edit, git add and git commit the fix",
          "git push -u origin fix-print-layout",
          "Open a pull request with main as the base branch",
          "Respond to review by pushing more commits to the same branch",
        ],
        explain: "Start from an up-to-date main, branch and commit, push the branch, open the pull request, and push follow-up commits to the same branch in response to review.",
      },
      {
        type: "scenario",
        scenario: "You want to fix a typo in an open-source project's README. You don't have write access to the repository.",
        prompt: "How do you contribute the fix?",
        options: [
          "Fork it, push a branch to your fork and open a pull request",
          "Clone the repository and push your branch straight to it",
          "Email the project a copy of the whole repository with your change",
          "Open an issue that contains the entire corrected README",
        ],
        answer: 0,
        feedback: [
          "Correct: a fork gives you a copy you can push to, and the pull request proposes your change upstream.",
          "Without write access the push will be refused.",
          "Pull requests exist so maintainers can review an exact diff; a full copy is hard to review.",
          "An issue is for discussion; a pull request carries the actual change.",
        ],
        explain: "Without write access, fork, push to your fork, and open a pull request against the original.",
      },
      {
        type: "scenario",
        scenario: "Your `git push` is rejected with \"fetch first\". You run `git fetch`, then run `git push` again straight away.",
        prompt: "What happens to the second push?",
        options: [
          "It's rejected again, because your branch still lacks the new commits",
          "It succeeds, because fetching merged the new commits into your branch",
          "It succeeds, but it overwrites your teammate's commits on the remote",
          "It's rejected, because fetching removed your own unpushed commits",
        ],
        answer: 0,
        feedback: [
          "Correct: fetch only updates origin/main. Merge it, or use git pull, then test and push.",
          "fetch downloads commits but doesn't merge them. git pull does both.",
          "A plain push never overwrites commits you haven't integrated. Only a forced push can.",
          "fetch leaves your branch and your commits alone.",
        ],
        explain: "A push is accepted only when your branch contains the remote's commits. Fetching downloads them; merging or pulling integrates them.",
      },
      {
        type: "scenario",
        scenario: "You run `git rm --cached config.local.json`, commit and push. Your teammate has an unchanged copy of that file and runs `git pull`.",
        prompt: "What happens to your teammate's file?",
        options: [
          "Git deletes it, because your commit records a deletion",
          "It stays on disk, and Git now lists it as untracked",
          "Git stops the pull and reports a merge conflict",
          "Nothing, because --cached only ever affects your copy",
        ],
        answer: 0,
        feedback: [
          "Correct: pulling a commit that removes a tracked file removes it from their folder too.",
          "That is what happens on your machine, not on a machine that pulls the commit.",
          "Their copy is unchanged, so there is nothing to conflict with.",
          "--cached protects the file only where you run the command.",
        ],
        explain: "git rm --cached keeps your file, but others lose theirs when they pull the deletion. Warn them to back up settings files.",
      },
      {
        type: "scenario",
        scenario: "A teammate pushed an API key, then removed it in the next commit. They plan to rewrite history and force-push to finish the job.",
        prompt: "What's missing from their plan?",
        options: [
          "Revoking or rotating the key, which should happen first",
          "Nothing: removing it in a commit and rewriting history makes it safe",
          "Renaming the repository",
          "Adding the key to the README so others know it was leaked",
        ],
        answer: 0,
        feedback: [
          "Correct: copies of the key may already exist outside the repository; only rotation makes them useless.",
          "Clones, forks and caches can still contain the key after a rewrite.",
          "Renaming changes nothing about who has the key.",
          "That would publish the key even more widely.",
        ],
        explain: "Rotate first. History rewriting is optional cleanup that can't reach existing copies.",
      },
      {
        type: "single",
        prompt: "Which project can GitHub Pages host as it is?",
        options: [
          "A JavaScript game made of HTML, CSS and JS files",
          "A PHP blog that reads posts from a server-side database",
          "A Node.js server that handles and stores form submissions",
          "A Python web app that generates pages for each request",
        ],
        answer: 0,
        feedback: [
          "Correct: it's all static files that run in the browser.",
          "Pages can't run PHP or host a server-side database.",
          "Pages runs no server code of yours.",
          "Pages serves stored files; it doesn't run Python per request.",
        ],
        explain: "GitHub Pages serves static files only; anything that needs server-side code needs other hosting.",
      },
    ],
  },
};
