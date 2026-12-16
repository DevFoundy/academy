import sys
R = {
'm1.mjs': [
 ('"JSON parsers in some languages reject bodies containing booleans"', '"None: clients read the ok flag, so the status is redundant"'),
 ('"Booleans are standard JSON, so no compliant parser rejects them."', '"Your own clients might, but caches, retry logic, gateways and dashboards read the status code, not your flag."'),
 ('"Clients must use POST instead of GET to retrieve the booking"', '"It breaks REST purity but changes nothing for real tooling"'),
 ('"The method is unaffected. The problem is the misleading status code."', '"It changes a lot for real tooling: monitoring, retries and caches all misread the outcome."'),
 ('"Integer IDs cannot be used in URL paths without percent-encoding"', '"Sequential IDs make the API open to SQL injection"'),
 ('"Digits are perfectly valid in URL paths."', '"Injection depends on how input reaches SQL, not on the ID format. Parameterised queries prevent it."'),
 ('"HTTP caches cannot store responses whose URLs contain integers"', '"Random IDs remove the need for per-object access checks"'),
 ('"Caches key on the URL as a string and do not care what characters it contains."', '"They do not. Random IDs leak less, but anyone who obtains an ID can still try it."'),
 ('"It may be reused without checking for the next 0 seconds"', '"It is simply shorthand for Cache-Control: max-age=0"'),
 ('"max-age=0 marks it stale immediately, which is close in effect, but the directive\'s defined meaning is the revalidation requirement."', '"max-age=0 marks a response stale at once, which is similar in effect, but no-cache is defined as a revalidation requirement in its own right."'),
],
'm3.mjs': [
 ('"ID tokens can only be sent in cookies, never headers"', '"ID tokens are unsigned, so the API cannot trust them"'),
 ('"There is no such transport rule. The issue is what the token is for."', '"ID tokens are signed JWTs. The problem is their audience and purpose, not integrity."'),
 ('"It fails because HS256 needs a longer secret"', '"It fails: an HS256 signature is shorter than RS256"'),
 ('"Public keys are long. Length does not prevent the attack."', '"Verifiers do not compare signature lengths across algorithms. With HS256 chosen, the HMAC check simply passes."'),
],
'm4.mjs': [
 ('"SQLite cannot compare text columns in a WHERE clause"', '"Two fields make the cursor harder for clients to forge"'),
 ('"SQLite compares text fine. Ordering by text is how ISO timestamps sort."', '"Cursors are not a security boundary. The reason is that the sort key must be unique."'),
 ('"RFC 8288 requires two fields in every pagination link"', '"An index on starts_at alone cannot serve the ORDER BY"'),
 ('"RFC 8288 defines links, not what goes inside your cursor."', '"An index on starts_at can serve that ordering. The problem is ties, not index use."'),
 ('"Events with equal IDs were sorted non-deterministically"', '"The job needed a larger page size to avoid the overlap"'),
 ('"IDs are unique. A non-unique sort key can cause the same symptom, but the cause here is the moving offset."', '"Larger pages make it rarer per page, but any insert ahead of the offset still shifts rows."'),
 ('"The database merges the two bookings into one automatically"', '"A unique key on bookings rejects the second insert anyway"'),
 ('"Databases do not merge rows on their own."', '"Only if such a constraint exists. A user may legitimately book one event twice, so there usually is not one."'),
 ('"SQLite applies any valid UPDATE. There is no such rule."', '"PostgreSQL at its default isolation level does not prevent this lost update either. The conditional WHERE does."'),
 ('"SQLite ignores updates that lack a WHERE clause on version"', '"It is only needed on SQLite; PostgreSQL serialises UPDATEs"'),
 ('"RFC 9110 requires the ETag to appear in the SQL query"', '"It repeats the strong comparison so weak tags fail"'),
 ('"RFC 9110 says nothing about your storage layer."', '"Strong versus weak comparison is done in the header check. The WHERE clause is about concurrent writes."'),
 ('"HMAC-SHA256 cannot be computed over JSON documents"', '"Sender and receiver must use the same JSON library"'),
 ('"HMAC works on any bytes."', '"Matching libraries would not guarantee identical bytes either. Verify the raw body instead."'),
 ('"JSON.stringify encrypts the body before hashing it"', '"The HMAC secret must be base64-decoded before use"'),
 ('"JSON.stringify only serialises. It does not encrypt."', '"Secret encoding must match the sender\'s, but this fails even with the right secret, because the signed bytes changed."'),
],
'm5.mjs': [
 ('"server.close() fails if readiness is still reporting 200"', '"So in-flight requests are cancelled before the DB closes"'),
 ('"server.close() does not know about your readiness endpoint."', '"The aim is the opposite: in-flight requests should finish before the database closes."'),
 ('"Kubernetes requires every readiness endpoint to return 503"', '"Failing readiness makes the platform restart it faster"'),
 ('"Readiness returns 200 when ready; 503 is your signal that it is not."', '"Readiness failures never restart containers. Liveness failures do."'),
 ('"REST forbids using anything except numeric IDs in URL paths"', '"TLS encrypts query strings but leaves URL paths readable"'),
 ('"REST has no such rule. Any identifier can be used, which is why the choice matters."', '"TLS encrypts the whole request line, path and query alike. The problem is every system that stores URLs after decryption."'),
],
'final.mjs': [
 ('"Sending the new value only to clients that ask for JSON"', '"Listing waitlisted in the schema before the server sends it"'),
 ('"All clients ask for JSON. This does not distinguish anyone."', '"Documenting it helps, but clients written against the old closed enum still break unless enums were declared open."'),
],
}
for f, pairs in R.items():
    s = open(f).read()
    for a, b in pairs:
        n = s.count(a)
        if n != 1: print("COUNT", n, f, a[:60]); continue
        s = s.replace(a, b)
    open(f, 'w').write(s)
