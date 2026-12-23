import sys
E = [
("Leave it; review the rules, the key's API restrictions and App Check instead", "Leave it; review rules, API key restrictions and App Check instead"),
("Nothing about production: the emulator doesn't track composite indexes", "Little: the emulator doesn't track composite indexes at all"),
("Store the user object in localStorage and read it from there\"", "Store the user object in localStorage and read it from there on load\""),
("Because a token minted for another Firebase project is validly signed too", "Because another project's tokens carry valid signatures too"),
("Her current token predates the claim; force a refresh with getIdToken(true)", "Her token predates the claim; force a refresh with getIdToken(true)"),
("Yes, for reads only, because App Check fully blocks scrapers\"", "Yes, for reads only, because App Check fully blocks scrapers and bots\""),
("\"auth/too-many-requests\",", "\"auth/invalid-login-credentials\","),
("That code is about rate limiting, not about a wrong password.", "The server error is named INVALID_LOGIN_CREDENTIALS, but the SDK maps it to auth/invalid-credential."),
("It nears the 1 MiB document limit, and each comment rewrites the task", "It nears the 1 MiB limit, and every comment rewrites the task"),
("\"It becomes unreadable until the parent is recreated\"", "\"It becomes unreadable until the parent document is recreated\""),
("Tasks with an assigneeId other than Ada; unassigned ones are skipped", "Tasks assigned to others; tasks without the field are skipped"),
("Both reads see unassigned, so the last write wins; use a transaction", "Both see unassigned and the last write wins; use a transaction"),
("Both updates merge into an array; use a batched write instead", "Both updates merge into an array field; use a batched write instead"),
("An added change at once, then a modified change with the server time", "Added at once, then modified when the server time arrives"),
("Enabled, but limited to the most recent 100 documents\"", "Enabled, but limited to the most recent 100 documents per query\""),
("getAfter(), because it sees the board as if the batch had committed", "getAfter(), because it sees the state after the batch commits"),
("get(), because it reads the board as currently stored", "get(), because it reads the board exactly as it is currently stored"),
("\"request.auth.token.role == 'editor' on both update and delete\"", "\"request.auth.token.role == 'editor' on both the update and delete rules\""),
("Since 3 February 2026, using it requires Blaze; Spark buckets lose access", "Since 3 February 2026 it requires Blaze; Spark buckets lose access"),
("It is public to anyone with the URL and expires after 7 days by default", "It's public to anyone with the URL; default expiry is 7 days"),
("Files over 2 MiB are accepted when uploaded in chunks", "Files over 2 MiB are accepted when they are uploaded in chunks"),
("Using limit() and narrow filters on listeners, and unsubscribing", "Narrow listeners with limit(), and unsubscribe them"),
("When Lee's app obtains a new ID token, for example getIdToken(true)", "When Lee's app gets a new ID token, e.g. via getIdToken(true)"),
("\"Denied, because rules never allow list requests\"", "\"Denied, because rules never allow list requests on a collection\""),
("Because getAfter() is cheaper than get() and isn't billed as a read", "Because getAfter() is cheaper than get() and is never billed as a document read"),
("Because the board doesn't exist yet, so only the post-batch state shows its ownerId", "Because the board doesn't exist yet; only post-batch state shows ownerId"),
("Check and write an event.id marker in the same transaction as the increment", "Write an event.id marker in the same transaction as the increment"),
]
for f in ["course-a.mjs","course-b.mjs","course-c.mjs"]:
    s=open(f).read()
    for a,b in E:
        if a in s:
            s=s.replace(a,b); E=[e for e in E if e[0]!=a]
    open(f,'w').write(s)
print("unapplied:", [e[0][:50] for e in E])
