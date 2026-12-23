export default {
  id: "applied-cryptography-fundamentals",
  version: 1,
  status: "published",
  track: "Cybersecurity",
  title: "Applied Cryptography Fundamentals",
  subtitle: "Use hashing, encryption, signatures and keys correctly",
  summary:
    "A practical, defensive course on choosing and using cryptography well: randomness, hashing, MACs, password hashing, authenticated encryption, public-key cryptography, TLS, signed tokens, key management and the common mistakes behind cryptographic failures.",
  description: `Most cryptographic failures in real software are not broken algorithms. They are good algorithms used the wrong way: a key generated with a non-cryptographic random function, a password stored with a fast hash, a nonce reused, a MAC compared with \`==\`, certificate checks switched off "temporarily", or a key that never rotates because nobody knows where it is used. This course teaches you to avoid those mistakes.

You will learn what cryptography can and cannot do, then work through hash functions and message authentication, password hashing and key derivation, symmetric and authenticated encryption, public-key cryptography and signatures, the post-quantum transition, certificates and TLS, signed tokens, and the key management lifecycle. The emphasis throughout is on choosing well-reviewed primitives, using them through high-level libraries, and reasoning about what each one actually protects.

Every lesson includes a practical exercise. You will write small, tested Python programs that use the standard library's \`hashlib\`, \`hmac\` and \`secrets\` modules correctly, JavaScript functions that check cryptographic configurations and logs, and classification, ordering and review tasks based on realistic designs. The capstone asks you to design and review an encrypted file-sharing feature for a fictional app.

This course is defensive. It explains why weak constructions fail so that you can recognise and avoid them, never how to attack real systems. All exercises use synthetic data and code that runs on your own machine. Only test systems you own or have written permission to test: unauthorised access to computer systems is a criminal offence in many jurisdictions. Teaching-only code in this course is labelled as such and must not be used to protect real data.`,
  school: "cs",
  level: "intermediate",
  audience: "Developers and technical team members who already know security basics and want to use cryptography correctly in real applications.",
  updated: "2026-12",
  tags: ["cryptography", "encryption", "hashing", "hmac", "password hashing", "aes-gcm", "tls", "pki", "jwt", "key management", "post-quantum", "cybersecurity"],
  skills: [
    "Generate keys and tokens with a cryptographically secure random number generator",
    "Choose between hashes, MACs, signatures and encryption for a given security goal",
    "Store passwords with a slow, salted password-hashing function",
    "Use authenticated encryption with a safe nonce strategy",
    "Explain key exchange, signatures, certificates and TLS at a practical level",
    "Validate signed tokens with algorithm pinning and replay protection",
    "Plan key generation, storage, rotation and compromise response",
    "Review a design or code change for common cryptographic failures",
  ],
  objectives: [
    "Match security goals (confidentiality, integrity, authenticity, non-repudiation) to the right cryptographic tool, and identify problems cryptography cannot solve",
    "Write Python code that generates secrets with a CSPRNG, verifies SHA-256 digests and HMACs in constant time, and hashes passwords with a salted key-derivation function",
    "Choose an authenticated encryption scheme and a nonce strategy, and explain the consequences of nonce reuse",
    "Explain how key exchange, digital signatures and hybrid encryption work together in protocols such as TLS 1.3, and plan for the post-quantum transition",
    "Validate certificate chains and signed tokens by pinning algorithms and checking issuer, audience, expiry and replay protection",
    "Design a key hierarchy with envelope encryption, rotation and a key-compromise response plan aligned with NIST SP 800-57",
    "Review designs and code for the cryptographic failures described in OWASP Top 10:2025 A04",
  ],
  prerequisites: {
    courses: ["cybersecurity-fundamentals", "python-for-beginners", "javascript-fundamentals"],
    knowledge: [
      "Comfortable writing short functions in both Python and JavaScript (three exercises are in JavaScript)",
      "Comfortable with bytes and hexadecimal, or willing to learn them in the first module",
      "Basic understanding of HTTPS and logging in from Cybersecurity Fundamentals",
    ],
  },
  resources: [
    { title: "OWASP Cryptographic Storage Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html", note: "Practical guidance on algorithms, modes, key storage and random numbers for data at rest" },
    { title: "OWASP Password Storage Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html", note: "Recommended password-hashing algorithms and parameters" },
    { title: "NIST SP 800-57 Part 1 Rev. 5: Recommendation for Key Management", url: "https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final", note: "The reference for key types, cryptoperiods and the key management lifecycle" },
    { title: "OWASP Top 10:2025", url: "https://owasp.org/Top10/2025/", note: "The current awareness list; A04 covers cryptographic failures" },
    { title: "NIST Post-Quantum Cryptography project", url: "https://csrc.nist.gov/projects/post-quantum-cryptography", note: "NIST's programme for standardising quantum-resistant algorithms, including FIPS 203, 204 and 205" },
    { title: "RFC 9846: TLS 1.3", url: "https://www.rfc-editor.org/rfc/rfc9846", note: "The current specification of TLS version 1.3, which replaced RFC 8446" },
    { title: "Python secrets module", url: "https://docs.python.org/3/library/secrets.html", note: "Official documentation for generating secure tokens and keys in Python" },
    { title: "MDN Web Crypto API", url: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API", note: "The browser's built-in cryptography interface, documented by MDN" },
  ],
  glossary: [
    { term: "Plaintext", definition: "Data in its readable form, before encryption or after decryption." },
    { term: "Ciphertext", definition: "Encrypted data that cannot be read without the right key." },
    { term: "Key", definition: "A secret value (or, in public-key cryptography, a key pair) that controls what a cryptographic algorithm does." },
    { term: "CSPRNG", definition: "A cryptographically secure pseudorandom number generator: one whose output cannot feasibly be predicted, suitable for keys and tokens." },
    { term: "Entropy", definition: "A measure of unpredictability, usually in bits; n bits of entropy means about 2^n equally likely possibilities." },
    { term: "Hash function", definition: "A function that maps any input to a fixed-size digest, designed so that collisions and preimages are infeasible to find." },
    { term: "MAC", definition: "Message authentication code: a tag computed with a shared secret key that proves a message is unchanged and came from a key holder." },
    { term: "HMAC", definition: "A standard construction for building a MAC from a hash function, defined in RFC 2104." },
    { term: "Salt", definition: "A unique random value stored alongside each password hash so that identical passwords produce different hashes." },
    { term: "Key derivation function (KDF)", definition: "A function that turns a secret (a password or existing key material) into one or more cryptographic keys." },
    { term: "Nonce", definition: "A number used once: a value that must never repeat for the same key, such as the 96-bit nonce in AES-GCM." },
    { term: "AEAD", definition: "Authenticated encryption with associated data: encryption that also detects tampering with the ciphertext and with optional unencrypted context." },
    { term: "Envelope encryption", definition: "Encrypting data with a data key, then encrypting (wrapping) that data key with a key-encryption key held in a key management service." },
    { term: "Key exchange", definition: "A protocol that lets two parties agree on a shared secret over a public channel, such as ECDH." },
    { term: "Digital signature", definition: "A value made with a private key that anyone with the public key can verify, proving origin and integrity." },
    { term: "Certificate", definition: "A signed X.509 document that binds a public key to a name, issued by a certificate authority." },
    { term: "Certificate authority (CA)", definition: "An organisation trusted to verify identities and sign certificates." },
    { term: "Forward secrecy", definition: "A property where compromise of a long-term key does not reveal past session keys or traffic." },
    { term: "Post-quantum cryptography", definition: "Public-key algorithms designed to resist attacks by large quantum computers, such as ML-KEM and ML-DSA." },
    { term: "Crypto agility", definition: "The ability to replace an algorithm or key size without redesigning the system." },
    { term: "Key rotation", definition: "Replacing a key with a new one on a schedule or after an event, and moving data and systems to it." },
  ],
  modules: [
    {
      id: "crypto-foundations",
      title: "What cryptography can and cannot do",
      summary: "The security goals cryptography serves, where it does not help, how to generate keys and tokens safely, and the bytes, encodings and XOR operations everything else builds on.",
      lessons: [
        {
          id: "crypto-goals-and-limits",
          title: "Cryptography's goals and limits",
          objectives: [
            "Match confidentiality, integrity, authenticity and non-repudiation to the tools that provide them",
            "Explain Kerckhoffs's principle and why you should not design your own algorithms",
            "Identify security problems that cryptography does not solve",
          ],
          body: `Cryptography is a set of mathematical tools that protect data against people who can see it, change it or pretend to be someone else. It is powerful, but each tool does one specific job. Most mistakes start when a team reaches for "encryption" without asking which job they actually need done.

## Four goals, four kinds of tool

- **Confidentiality:** only key holders can read the data. Provided by **encryption**.
- **Integrity:** you can detect that data changed. A plain hash detects accidental change; detecting deliberate change needs a key, so it needs a **MAC** or a **signature**.
- **Authenticity:** you know who produced the data. A **MAC** proves it came from someone holding the shared key; a **digital signature** proves it came from the holder of a specific private key.
- **Non-repudiation:** the producer cannot credibly deny it later. Only **signatures** come close, because only one party holds the private key. With a MAC, both sides share the key, so either could have made the tag.

Notice that encryption on its own does not give integrity. Some older encryption modes let an attacker flip bits in the ciphertext and cause predictable changes in the plaintext. That is why modern designs use authenticated encryption, which you will meet in module 3.

## Kerckhoffs's principle and "don't roll your own"

In the nineteenth century, Auguste Kerckhoffs argued that a cipher should stay secure even if everything about it except the key is public. Modern cryptography follows this rule. Algorithms such as AES and SHA-256 are published, analysed by researchers for years and standardised. Their security rests on the key alone.

A homemade algorithm has had none of that scrutiny. Designing secure primitives is a specialist research field, and even experts' published designs are sometimes broken. The same applies to *assembling* primitives: combining a good cipher and a good hash in your own protocol is where many real flaws come from. Use well-reviewed libraries and their high-level interfaces, which make the safe choice the default.

:::warning Misconception: "If attackers don't know our algorithm, they can't break it"
Secrecy of design is not a security property you can rely on. Code leaks, binaries can be studied, and staff move on. If the design must stay secret to be safe, it is already weak. Keep the *key* secret and use a public, vetted algorithm.
:::

## What cryptography cannot fix

Cryptography protects data from people who do not have the key. It does nothing about people who legitimately reach the key, or about code that decrypts data for whoever asks.

- If your API returns invoice 42 to any logged-in user who requests it, encrypting the database does not help: the application decrypts the invoice and hands it over. That is broken access control, and the fix is an authorisation check.
- If an employee can view the customer list as part of their job, encryption cannot stop them copying it. That calls for least privilege, monitoring and policy.
- If the key sits in the same place as the data, such as a config file beside the database, anyone who steals one steals both.

Encryption does not remove a secret; it moves the problem from protecting data to protecting keys. That is why the final module is about key management.

## Threat-model your crypto choices

Before choosing a tool, ask: *who is the adversary, and what can they reach?* Different answers lead to different designs.

:::example Worked example (fictional): Larkspur Clinic
Larkspur Clinic stores appointment notes in a cloud database. The team lists three adversaries:

1. **Someone who obtains a backup or a disk image.** Encryption at rest with keys held in a separate key management service protects against this.
2. **An attacker who takes over the web application.** The application can decrypt everything it serves, so encryption at rest helps little. Defences are patching, least-privilege database accounts and monitoring.
3. **A network observer between the clinic's browsers and the server.** TLS protects data in transit.

The clinic realises that "we encrypt everything" would have left the second adversary untouched, and adds application hardening to the plan.
:::

Start each design with the goal and the adversary, then choose the smallest set of well-understood tools that meets it.`,
          keyTerms: [
            { term: "Kerckhoffs's principle", definition: "A cryptosystem should stay secure even if everything about it except the key is public." },
            { term: "Non-repudiation", definition: "Assurance that the producer of data cannot credibly deny producing it; provided by digital signatures, not MACs." },
            { term: "Authenticity", definition: "Assurance about who produced a piece of data." },
          ],
          exercise: {
            type: "classify",
            title: "Is this a job for cryptography?",
            prompt: "Sort each requirement by what it mainly needs: confidentiality from encryption, integrity and authenticity from a MAC or signature, or a non-cryptographic control such as access control.",
            categories: ["Encryption (confidentiality)", "MAC or signature (integrity and authenticity)", "Not solved by cryptography"],
            items: [
              { text: "A stolen laptop's disk must be unreadable to the thief", category: "Encryption (confidentiality)" },
              { text: "Messages between two offices must be unreadable to anyone on the network path", category: "Encryption (confidentiality)" },
              { text: "A payment provider's webhook must be rejected if its body was altered", category: "MAC or signature (integrity and authenticity)" },
              { text: "Customers must be able to verify that a software update really came from the vendor", category: "MAC or signature (integrity and authenticity)" },
              { text: "A logged-in user must not see another customer's invoice by changing the ID in the URL", category: "Not solved by cryptography" },
              { text: "A support agent who can view customer records must not bulk-export them", category: "Not solved by cryptography" },
            ],
            explain:
              "Encryption hides content from people without the key. MACs and signatures detect changes and show who produced data. The last two requirements involve people or code that legitimately reach decrypted data, so they need authorisation checks, least privilege and monitoring rather than more cryptography.",
          },
          check: [
            {
              type: "single",
              prompt: "Two services share a secret key and use HMAC tags on messages between them. One service later denies having sent a particular message. Why can't the tag settle the dispute?",
              options: [
                "HMAC tags expire after a short time, so an old tag can no longer be checked by anyone",
                "Both services hold the same key, so either one could have produced that tag",
                "HMAC only proves integrity and says nothing at all about which key produced it",
                "The tag would need to be encrypted with the receiver's key before it could prove origin",
              ],
              answer: 1,
              feedback: [
                "HMAC tags do not expire; any key holder can recompute and check them at any time.",
                "Correct: a MAC proves the message came from *a* key holder, and both parties hold the key. Non-repudiation needs a signature made with a private key only one party has.",
                "A valid HMAC does show the message came from someone with the key. The problem is that two parties have it.",
                "Encrypting the tag would not change who could have produced it; both sides still share the MAC key.",
              ],
              explain: "MACs give integrity and authenticity between key holders, but not non-repudiation, because the key is shared. Digital signatures use a private key held by one party.",
            },
            {
              type: "scenario",
              scenario: "A team encrypts every column of its customer database with a key stored in a key management service. A tester then shows that any logged-in user can fetch any other customer's profile by changing a number in the API path.",
              prompt: "What effect does the column encryption have on this flaw?",
              options: [
                "It blocks the flaw, because the tester sees only ciphertext",
                "None: the app decrypts records for any requester; fix the access check",
                "It reduces the flaw to low severity because the key lives in a separate service",
                "It blocks the flaw only if the key is rotated more often than once a year",
              ],
              answer: 1,
              feedback: [
                "The API returns decrypted profiles, because the application holds key access and decrypts before responding.",
                "Correct: this is broken access control. Encryption protects against people without key access, and the application has it.",
                "Storing the key separately protects against stolen backups, not against the application serving data to the wrong user.",
                "Rotation limits how much data one key protects; it does nothing about missing authorisation checks.",
              ],
              explain: "Cryptography protects data from parties without the key. Code that decrypts on request needs its own authorisation checks.",
            },
          ],
          takeaways: [
            "Encryption gives confidentiality; MACs and signatures give integrity and authenticity; only signatures approach non-repudiation.",
            "Use public, vetted algorithms through high-level libraries. Security should rest on the key, not on secrecy of the design.",
            "Cryptography does not fix broken access control or insider misuse; it moves the problem to protecting keys.",
          ],
          resources: [
            { title: "Kerckhoffs's principle (Wikipedia)", url: "https://en.wikipedia.org/wiki/Kerckhoffs%27s_principle", note: "Background on the principle and its history" },
          ],
        },
        {
          id: "randomness-and-keys",
          title: "Randomness, keys and entropy",
          objectives: [
            "Distinguish a CSPRNG from a general-purpose PRNG and choose the right one",
            "Generate keys and tokens with Python's secrets module",
            "Estimate entropy and explain why a password is not a key",
          ],
          body: `Every key, salt, nonce and session token in this course depends on one thing: an attacker must not be able to predict it. Unpredictability comes from randomness, and not all random number generators are equal.

## Two kinds of generator

A **pseudorandom number generator (PRNG)** turns a small starting value, the seed, into a long sequence that looks random. General-purpose PRNGs are designed for simulations and games: fast, repeatable and statistically even. They are *not* designed to resist someone who observes some outputs and wants to predict the next ones. Python's \`random\` module and JavaScript's \`Math.random()\` are in this category. Python's documentation states plainly that \`random\` should not be used for security purposes.

A **cryptographically secure PRNG (CSPRNG)** is designed so that, even after seeing many outputs, an attacker cannot feasibly predict the next one. Operating systems provide one, seeded from hardware events. Use it through these interfaces:

| Platform | Use |
|---|---|
| Python | \`secrets.token_bytes\`, \`secrets.token_hex\`, \`secrets.token_urlsafe\`, \`secrets.choice\` |
| Browser JavaScript | \`crypto.getRandomValues()\` and the Web Crypto API |
| Node.js | \`crypto.randomBytes()\` |

\`\`\`python
import secrets

session_token = secrets.token_urlsafe(32)   # 32 random bytes as URL-safe text
aes_key = secrets.token_bytes(32)           # 256-bit symmetric key
reset_code = secrets.token_hex(16)          # 128 bits as 32 hex characters
\`\`\`

:::warning Misconception: "Seeding with the current time makes it random enough"
A timestamp is guessable to within seconds or milliseconds, so an attacker only has to try a small range of seeds. And a general-purpose PRNG can often be predicted from its outputs whatever the seed. For anything security-related, call the CSPRNG and never seed it yourself.
:::

## Entropy: counting possibilities

**Entropy** measures unpredictability in bits. A value with *n* bits of entropy is one of about 2^n equally likely possibilities, so an attacker guessing blindly needs on the order of 2^n attempts. For a value chosen uniformly at random from an alphabet, entropy is \`length × log2(alphabet size)\`:

- A 6-digit PIN: log2(10^6) ≈ 19.9 bits.
- 8 random lowercase letters: 8 × log2(26) ≈ 37.6 bits.
- 4 words chosen at random from a 2,048-word list: 4 × 11 = 44 bits.
- 16 bytes from a CSPRNG: 128 bits.

The formula only holds when every symbol is chosen *uniformly at random*. A human-chosen password of the same length has far less entropy, because people pick words, names and patterns.

## Key length

Symmetric keys are random bytes. A 128-bit key (16 bytes) is beyond brute force with any foreseeable classical computer; AES-256 uses 32-byte keys and gives extra margin, including against the speed-up quantum computers could offer for searching keys. Session tokens and API keys should also come straight from the CSPRNG; 128 bits or more is a comfortable choice.

## A password is not a key

A memorable password might carry 30 to 50 bits of entropy at best. Using it directly as an AES key, or hashing it once with SHA-256 to get 32 bytes, does not add entropy: an attacker who has encrypted data can simply try likely passwords. When a key must come from a password, use a deliberately slow **password-based key derivation function** with a salt (module 2), so that each guess is expensive.

:::example Worked example (fictional): Pebble Post's reset links
Pebble Post, a small newsletter service, built password-reset tokens from \`Math.random()\` formatted as hex. A security review flags it: the generator is not designed to be unpredictable, so tokens could be guessed from earlier ones. The fix is one line, \`crypto.randomBytes(32).toString("hex")\` on the server, plus storing only a hash of each token and expiring it after a short time.
:::

When you see random values in a code review, ask two questions: *does this value need to be unpredictable?* and *where does it come from?* If the first answer is yes and the second is anything other than the operating system's CSPRNG, it is a finding.`,
          keyTerms: [
            { term: "PRNG", definition: "A pseudorandom number generator; general-purpose ones such as Python's random module are predictable and unsuitable for secrets." },
            { term: "CSPRNG", definition: "A cryptographically secure PRNG whose outputs cannot feasibly be predicted, such as the one behind Python's secrets module." },
            { term: "Entropy", definition: "Unpredictability measured in bits; n bits means roughly 2^n equally likely values." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Generate keys and tokens safely",
            prompt: `Fix the three functions so they are safe for security use.

- \`new_api_key()\` returns a URL-safe text token built from **32 bytes** of CSPRNG output. Use \`secrets.token_urlsafe\`.
- \`new_aes_key()\` returns **32 random bytes** (a 256-bit key) as a \`bytes\` object from the CSPRNG.
- \`entropy_bits(length, alphabet_size)\` returns the entropy in bits of a value of \`length\` symbols chosen uniformly at random from an alphabet of \`alphabet_size\` symbols: \`length × log2(alphabet_size)\`.

The tests check types, lengths, uniqueness across calls and the entropy formula. They cannot check where randomness came from, so a reviewer would also confirm that only \`secrets\` is used.`,
            starter: `import random
import math

def new_api_key():
    # Predictable: the random module is not a CSPRNG
    return str(random.randint(0, 999999))

def new_aes_key():
    # A fixed key is not a key at all
    return b"0123456789abcdef"

def entropy_bits(length, alphabet_size):
    return length * alphabet_size
`,
            solution: `import secrets
import math

def new_api_key():
    # 32 bytes from the operating system's CSPRNG, as URL-safe Base64 text
    return secrets.token_urlsafe(32)

def new_aes_key():
    # 256-bit key straight from the CSPRNG
    return secrets.token_bytes(32)

def entropy_bits(length, alphabet_size):
    # Only valid when each symbol is chosen uniformly at random
    return length * math.log2(alphabet_size)
`,
            tests: [
              { name: "API key is text of at least 43 characters (32 bytes in URL-safe Base64)", check: "isinstance(new_api_key(), str) and len(new_api_key()) >= 43" },
              { name: "API keys differ across calls", check: "len({new_api_key() for _ in range(20)}) == 20" },
              { name: "AES key is exactly 32 bytes", check: "isinstance(new_aes_key(), bytes) and len(new_aes_key()) == 32" },
              { name: "AES keys differ across calls", check: "new_aes_key() != new_aes_key()" },
              { name: "four words from a 2048-word list give 44 bits", check: "round(entropy_bits(4, 2048), 6) == 44.0" },
              { name: "edge case: a 6-digit PIN gives about 19.9 bits", check: "round(entropy_bits(6, 10), 1) == 19.9" },
            ],
            hints: [
              "Import secrets and call secrets.token_urlsafe(32) and secrets.token_bytes(32).",
              "math.log2(alphabet_size) gives the bits per symbol.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A developer seeds Python's `random` module with `time.time()` and uses `random.getrandbits(128)` to make session IDs. What is the main problem?",
              options: [
                "128 bits is too short for a session identifier",
                "The generator is predictable and a time-based seed is easy to guess",
                "getrandbits returns an integer, and session IDs must always be stored as text",
                "Seeding should happen per request, not per process",
              ],
              answer: 1,
              feedback: [
                "128 bits of real CSPRNG output would be plenty; the length is not the issue.",
                "Correct: the random module is a general-purpose PRNG and the seed space is small. Use secrets.token_urlsafe or secrets.token_bytes.",
                "Formatting is a minor detail; the values are predictable whatever their format.",
                "Reseeding more often with guessable values does not make output unpredictable.",
              ],
              explain: "Security values must come from a CSPRNG such as Python's secrets module, never from the random module, whatever the seed.",
            },
            {
              type: "single",
              prompt: "Which value has the most entropy, assuming each is chosen uniformly at random?",
              options: [
                "A 10-character password using only lowercase letters",
                "A 6-digit numeric PIN",
                "An 8-character password from 62 letters and digits",
                "A 16-byte value from a CSPRNG",
              ],
              answer: 3,
              feedback: [
                "10 × log2(26) is about 47 bits.",
                "A 6-digit PIN has about 19.9 bits.",
                "8 × log2(62) is about 47.6 bits.",
                "Correct: 16 random bytes give 128 bits, far beyond the others.",
              ],
              explain: "Entropy for uniform random choices is length × log2(alphabet size). Sixteen random bytes give 128 bits; the passwords give under 50.",
            },
          ],
          takeaways: [
            "Use the operating system's CSPRNG (Python secrets, crypto.getRandomValues, crypto.randomBytes) for every key, token, salt and nonce.",
            "Entropy is length × log2(alphabet) only for uniformly random choices; human-chosen secrets have much less.",
            "A password is not a key: derive keys from passwords only with a slow, salted password-based KDF.",
          ],
          resources: [
            { title: "Python secrets module", url: "https://docs.python.org/3/library/secrets.html", note: "Official documentation, including recommended token sizes" },
          ],
        },
        {
          id: "bytes-encoding-xor",
          title: "Bytes, encodings and XOR",
          objectives: [
            "Convert between bytes, hexadecimal and Base64, and explain why encoding is not encryption",
            "Apply XOR and explain how the one-time pad works",
            "Explain why reusing a keystream reveals information about the plaintexts",
          ],
          body: `Cryptographic functions work on **bytes**, not text. Before you can use them correctly, you need to be fluent in how bytes are written down and combined.

## Bits, bytes and hexadecimal

A **byte** is 8 bits, a number from 0 to 255. **Hexadecimal** (hex) writes each byte as two characters from \`0-9a-f\`, so 32 bytes become 64 hex characters. Hex is how most tools display hashes and keys.

Text becomes bytes through a character encoding, almost always UTF-8. A common bug is hashing or signing text without fixing the encoding, so two systems compute different results for what looks like the same string. Always encode explicitly:

\`\`\`python
message = "Total: 42 EUR"
data = message.encode("utf-8")     # str -> bytes
print(data.hex())                   # bytes -> hex text
print(bytes.fromhex(data.hex()) == data)   # True
\`\`\`

## Base64 is an encoding, not encryption

**Base64** represents arbitrary bytes using 64 printable characters, so binary data can travel through JSON, email or HTTP headers. Every 3 bytes become 4 characters, which is roughly a third larger. There is no key. Anyone can decode it instantly.

\`\`\`python
import base64
encoded = base64.b64encode(b"admin:s3cret").decode("ascii")
print(encoded)                     # YWRtaW46czNjcmV0
print(base64.b64decode(encoded))   # b'admin:s3cret'
\`\`\`

:::warning Misconception: "It's Base64-encoded, so it's protected"
Base64 makes data *look* scrambled to a human, which gives false confidence. HTTP Basic authentication headers, Kubernetes secret manifests and many config files contain Base64 values that are, for security purposes, plain text. Treat them exactly like plain text: keep them out of repositories and logs, and use real encryption or a secrets manager when confidentiality matters.
:::

## XOR: the operation inside many ciphers

**XOR** (exclusive or, written \`^\` in Python and JavaScript) compares two bits and outputs 1 when they differ. It has three properties that make it useful:

- \`a ^ 0 = a\`: XOR with zero changes nothing.
- \`a ^ a = 0\`: XOR with itself cancels.
- So \`(a ^ k) ^ k = a\`: applying the same key twice undoes it.

Stream ciphers, and block cipher modes such as CTR and GCM, generate a long pseudorandom **keystream** from a key and a nonce and XOR it with the plaintext. Decryption XORs the same keystream again.

## The one-time pad

If the keystream is truly random, at least as long as the message, kept secret and **used only once**, XOR encryption is the **one-time pad**. It is provably secure: every plaintext of that length is equally consistent with the ciphertext. It is rarely practical, because securely sharing a key as long as all your messages is as hard as sharing the messages.

## Why key reuse breaks it

Suppose the same keystream \`k\` encrypts two messages:

\`\`\`text
c1 = p1 ^ k
c2 = p2 ^ k
c1 ^ c2 = p1 ^ k ^ p2 ^ k = p1 ^ p2
\`\`\`

The key cancels out. Anyone holding both ciphertexts learns the XOR of the two plaintexts, which reveals where they are identical (the result is zero there) and, with guesses about one message, the other. This is exactly why a stream cipher or GCM nonce must never repeat under the same key, a rule you will meet again in module 3.

:::example Worked example (fictional): two payment instructions
A teaching system encrypts "PAY1" and "PAY9" with the same 4-byte keystream. XOR the two ciphertexts and you get \`[0, 0, 0, 8]\`. The three zeros reveal that the first three characters are identical, and the 8 is the XOR of "1" and "9". The attacker never touched the key.
:::

The lessons here are practical. Always be explicit about bytes and encodings. Never treat encoding as protection. And never let a keystream, which in practice means a (key, nonce) pair, be used twice.`,
          keyTerms: [
            { term: "Base64", definition: "An encoding that represents bytes as printable text; reversible by anyone and provides no secrecy." },
            { term: "XOR", definition: "Exclusive or: a bitwise operation where equal bits give 0 and different bits give 1; applying the same value twice cancels out." },
            { term: "One-time pad", definition: "XOR with a truly random, secret key as long as the message and never reused; provably secure but rarely practical." },
            { term: "Keystream", definition: "The pseudorandom bytes a stream cipher or counter mode generates and XORs with the plaintext." },
          ],
          exercise: {
            type: "predict",
            title: "What leaks when a keystream is reused?",
            language: "python",
            code: `key = bytes([0x5A, 0x13, 0x77, 0x21])   # teaching-only: a reused 4-byte keystream
p1 = b"PAY1"
p2 = b"PAY9"
c1 = bytes(a ^ b for a, b in zip(p1, key))
c2 = bytes(a ^ b for a, b in zip(p2, key))
print([a ^ b for a, b in zip(c1, c2)])`,
            prompt: "What exactly does this code print? Work it out from the XOR properties rather than by computing each ciphertext.",
            accept: ["[0, 0, 0, 8]", "[0,0,0,8]"],
            explain:
              "c1 ^ c2 equals p1 ^ p2 because the key cancels out. The first three bytes of the plaintexts are identical, so they XOR to 0. The last pair is \"1\" (0x31) and \"9\" (0x39), and 0x31 ^ 0x39 = 0x08. The output reveals plaintext structure without the key, which is why a keystream must never be reused.",
          },
          check: [
            {
              type: "single",
              prompt: "A colleague says an API key is safe in a public repository because it is stored as a Base64 string. What is the best response?",
              options: [
                "It is safe only if the repository also stores a checksum to detect any change to the key",
                "Treat it as exposed: anyone can decode Base64, so revoke the key",
                "Base64 protects keys shorter than 32 bytes, so check the length before deciding",
                "Re-encode it with Base64 twice before committing",
              ],
              answer: 1,
              feedback: [
                "A checksum detects accidental change; it does nothing to hide the key.",
                "Correct: decoding Base64 needs no secret. The key must be revoked and replaced, and stored in a secrets manager.",
                "Length does not matter; Base64 provides no confidentiality at any size.",
                "Encoding twice is still encoding: anyone can decode twice.",
              ],
              explain: "Encoding changes representation without a key. Exposed secrets must be rotated, however they were encoded.",
            },
            {
              type: "fill",
              prompt: "If two messages are encrypted by XOR with the same keystream, XORing the two ciphertexts gives the XOR of the two ____.",
              accept: ["plaintexts", "plaintext", "messages", "plain texts", "original messages"],
              explain: "c1 ^ c2 = (p1 ^ k) ^ (p2 ^ k) = p1 ^ p2, so the key cancels and plaintext information leaks.",
            },
          ],
          takeaways: [
            "Cryptography works on bytes: encode text explicitly (usually UTF-8) before hashing, signing or encrypting.",
            "Hex and Base64 are encodings with no key; treat encoded secrets as plain text.",
            "XOR-based encryption is only safe if the keystream is never reused, which in practice means never repeating a (key, nonce) pair.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A startup's mobile app stores a user's account number in local storage after passing it through Base64, and the product manager describes it as \"encrypted on the device\".",
            prompt: "How should the security reviewer describe the protection?",
            options: [
              "Weak encryption that needs a longer key",
              "No confidentiality: Base64 is an encoding anyone can reverse without a key",
              "Adequate, because the data never leaves the user's own device and phone storage is private",
              "Integrity protection, because Base64 detects tampering",
            ],
            answer: 1,
            feedback: [
              "Base64 has no key at all, so there is nothing to lengthen.",
              "Correct: Base64 changes representation only. Use platform secure storage or real encryption if confidentiality is needed.",
              "Devices are lost, backed up and shared; and the label \"encrypted\" is simply wrong.",
              "Base64 has no integrity check; changed characters decode to changed bytes without any error.",
            ],
            explain: "Encoding is not encryption. Describing it as encryption creates false confidence.",
          },
          {
            type: "debug",
            language: "python",
            prompt: "This function creates one-time login codes sent by email. Click the line that makes the codes unsafe.",
            code: `import random
import string

ALPHABET = string.ascii_letters + string.digits

def login_code(length=24):
    return "".join(random.choice(ALPHABET) for _ in range(length))`,
            answerLine: 7,
            fix: "    return \"\".join(secrets.choice(ALPHABET) for _ in range(length))  # and import secrets",
            explain: "random.choice uses a general-purpose PRNG that is not designed to resist prediction. secrets.choice uses the operating system's CSPRNG. The length and alphabet are fine.",
          },
          {
            type: "fill",
            prompt: "Kerckhoffs's principle says a cryptosystem should remain secure even if everything about it except the ____ is public.",
            accept: ["key", "the key", "secret key", "keys"],
            explain: "Security must rest on the secrecy of the key, not of the algorithm.",
          },
          {
            type: "multi",
            prompt: "Which of these are appropriate sources for generating a session token? Select all that apply.",
            options: [
              "Python's secrets.token_urlsafe",
              "Node.js crypto.randomBytes",
              "Math.random() called 32 times and concatenated",
              "The browser's crypto.getRandomValues",
              "Python's random.getrandbits seeded from the process ID",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Yes: the secrets module uses the operating system's CSPRNG.",
              "Yes: crypto.randomBytes is Node's CSPRNG interface.",
              "No: Math.random is not cryptographically secure, and calling it more times does not change that.",
              "Yes: getRandomValues is the browser's CSPRNG.",
              "No: the random module is a general-purpose PRNG and a process ID is easy to guess.",
            ],
            explain: "Use CSPRNG interfaces: secrets in Python, crypto.randomBytes in Node.js, crypto.getRandomValues in browsers.",
          },
          {
            type: "order",
            prompt: "Order these values from least to most entropy, assuming each is chosen uniformly at random.",
            items: [
              "A 6-digit numeric PIN",
              "8 random lowercase letters",
              "4 words from a 2,048-word list",
              "16 bytes from a CSPRNG",
            ],
            explain: "Entropy is length × log2(alphabet size): about 19.9, 37.6, 44 and 128 bits respectively.",
          },
          {
            type: "single",
            prompt: "Why does the one-time pad lose its security if the same pad is used for two messages?",
            options: [
              "The pad becomes shorter than the messages, which lets the cipher repeat",
              "The pad cancels when the two ciphertexts are XORed, exposing p1 ^ p2",
              "Reusing a pad turns XOR into a reversible operation",
              "The receiver can no longer decrypt the second message correctly",
            ],
            answer: 1,
            feedback: [
              "The pad is the same length either way; the flaw is that it appears in two ciphertexts.",
              "Correct: (p1 ^ k) ^ (p2 ^ k) = p1 ^ p2, which reveals plaintext structure without the key.",
              "XOR is always the same operation. The problem is what two ciphertexts reveal together.",
              "Decryption still works perfectly; the problem is that an eavesdropper learns too much.",
            ],
            explain: "The one-time pad is secure only if each pad is used once. The same rule applies to keystreams in CTR and GCM, through the nonce.",
          },
        ],
      },
    },
    {
      id: "hashing-and-macs",
      title: "Hashing and message authentication",
      summary: "What hash functions guarantee, how HMAC turns a hash into a keyed integrity check, and why passwords need slow, salted key-derivation functions instead of fast hashes.",
      lessons: [
        {
          id: "hash-functions",
          title: "Hash functions and integrity checks",
          objectives: [
            "Describe the security properties of a cryptographic hash function",
            "Choose SHA-2 or SHA-3 and explain why MD5 and SHA-1 must not be used for security",
            "Verify a download against a published SHA-256 digest and explain what that does and does not prove",
          ],
          body: `A **cryptographic hash function** takes input of any length and produces a fixed-size output called a **digest**. SHA-256 always produces 32 bytes (64 hex characters), whether you hash one byte or a whole disk image. There is no key: anyone can compute the hash of anything.

## The properties that matter

A secure hash function is deterministic (same input, same digest) and designed so that three things are infeasible:

- **Preimage resistance:** given a digest, you cannot find any input that produces it.
- **Second-preimage resistance:** given one input, you cannot find a *different* input with the same digest.
- **Collision resistance:** you cannot find *any* two different inputs with the same digest.

Because there are far more possible inputs than digests, collisions must exist. The point is that finding one should take impractical effort. For an ideal *n*-bit hash, a generic collision search takes around 2^(n/2) work, which is why 256-bit digests are the normal choice today.

Good hash functions also show the **avalanche effect**: changing one bit of the input changes about half the bits of the output, with no visible relationship.

\`\`\`python
import hashlib
print(hashlib.sha256(b"abc").hexdigest())
# ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad
print(hashlib.sha256(b"abd").hexdigest()[:16])
# a completely different digest
\`\`\`

The first digest is the widely published SHA-256 test vector for the input "abc" from NIST's examples, so you can use it to check that an implementation works.

## Which hash functions to use

- **SHA-2** (SHA-256, SHA-384, SHA-512), specified in FIPS 180-4, is the everyday default.
- **SHA-3** (SHA3-256 and others), specified in FIPS 202, uses a different internal design and is a good alternative.
- **MD5 and SHA-1 are broken for collision resistance.** Practical collisions have been publicly demonstrated for both. Do not use them for signatures, certificates, integrity checks against an adversary or anything new. You may still meet them as non-security checksums in legacy systems.

:::warning Misconception: "A matching hash proves who published the file"
A hash has no key, so anyone can compute it. If an attacker can replace a download on a website, they can usually replace the digest printed next to it too. A matching hash proves the file equals *whatever produced that digest*, nothing more. To prove origin, you need a **digital signature** (module 4) or a digest obtained over a separate trusted channel.
:::

## Verifying a download correctly

Download verification is useful when the expected digest comes from somewhere the attacker cannot easily change, such as a signed release manifest, a lockfile in your own repository or a package registry's integrity field. The steps are:

1. Get the expected digest from the trusted source.
2. Hash the bytes you actually received, not a filename or a text copy.
3. Normalise the expected value (strip whitespace, lower-case hex) and compare.
4. Refuse to use the file if the digests differ.

Package managers do this for you when a lockfile records integrity hashes. That is one reason lockfiles belong in version control.

:::example Worked example (fictional): Tern Tools' installer
Tern Tools publishes an installer and a \`SHA256SUMS\` file on the same web server. A reviewer points out that both would be replaced together in a server compromise. The team starts signing \`SHA256SUMS\` with a release-signing key whose public half is published in their documentation and code repository. Users now verify the signature first, then the digest, so a compromised download server alone cannot fool them.
:::

## What hashes are not for

- **Passwords:** fast hashes such as SHA-256 let an attacker test billions of guesses. Use a password-hashing function (two lessons from now).
- **Message authentication:** \`SHA-256(secret + message)\` looks like a keyed check but is vulnerable to *length extension* with SHA-2, because the construction lets someone extend a message and compute a valid digest without knowing the secret. Use HMAC (next lesson).
- **Secrecy:** a hash of a guessable value, such as a phone number or a date of birth, can be reversed by hashing every candidate. Hashing low-entropy data is not anonymisation.`,
          keyTerms: [
            { term: "Digest", definition: "The fixed-size output of a hash function." },
            { term: "Collision resistance", definition: "The property that finding any two different inputs with the same digest is infeasible." },
            { term: "Avalanche effect", definition: "A small change in input changes about half of the output bits unpredictably." },
            { term: "Length extension", definition: "A weakness of SHA-2 used as SHA-256(secret + message): an extended message's digest can be computed without the secret." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Verify a download against a published SHA-256 digest",
            prompt: `Write two functions.

- \`sha256_hex(data)\` returns the lower-case hex SHA-256 digest of the bytes \`data\`.
- \`verify_download(data, expected_hex)\` returns \`True\` only if \`data\` hashes to \`expected_hex\`. Published digests are often copied with stray spaces, newlines or upper-case letters, so strip whitespace and lower-case the expected value first. Return \`False\` if the cleaned value is not exactly 64 characters. Encode both values to bytes and compare them with \`hmac.compare_digest\`, which raises an error if you give it text with non-ASCII characters.

The tests use the published SHA-256 test vectors for \`b"abc"\` and the empty input.`,
            starter: `import hashlib
import hmac

def sha256_hex(data):
    # MD5 is broken for collision resistance: do not use it for integrity
    return hashlib.md5(data).hexdigest()

def verify_download(data, expected_hex):
    return sha256_hex(data) == expected_hex
`,
            solution: `import hashlib
import hmac

def sha256_hex(data):
    return hashlib.sha256(data).hexdigest()

def verify_download(data, expected_hex):
    expected = expected_hex.strip().lower()
    if len(expected) != 64:
        return False
    return hmac.compare_digest(sha256_hex(data).encode("ascii"), expected.encode("utf-8"))
`,
            tests: [
              { name: "SHA-256 of b'abc' matches the published test vector", check: "sha256_hex(b'abc') == 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'" },
              { name: "SHA-256 of empty input matches the published test vector", check: "sha256_hex(b'') == 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'" },
              { name: "accepts a digest copied with spaces, a newline and upper case", check: "verify_download(b'abc', '  BA7816BF8F01CFEA414140DE5DAE2223B00361A396177A9CB410FF61F20015AD\\n') is True" },
              { name: "rejects data that differs by one byte", check: "verify_download(b'abd', 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad') is False" },
              { name: "edge case: rejects an empty expected digest", check: "verify_download(b'', '') is False" },
              { name: "edge case: 64 non-ASCII characters are rejected without an error", check: "verify_download(b'abc', '\\u00e9' * 64) is False" },
            ],
            hints: [
              "hashlib.sha256(data).hexdigest() gives lower-case hex.",
              "Clean the expected value with .strip().lower() and check len(...) == 64 before comparing.",
              "Call .encode(\"utf-8\") on both hex strings before passing them to hmac.compare_digest.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A team's release page shows a SHA-256 digest next to the download link, both served from the same web server. What does a matching digest prove to a user?",
              options: [
                "The file is identical to whatever the page's digest was computed from",
                "The file was published by the genuine vendor and not by an intruder",
                "The file contains no malware, because a hash covers every byte",
                "The file was encrypted in transit between the server and the user",
              ],
              answer: 0,
              feedback: [
                "Correct: it detects corruption and mismatches, but an attacker who controls the server can replace both file and digest.",
                "A hash has no key, so it cannot prove origin. That needs a signature or a separately trusted digest.",
                "A hash says nothing about whether the content is safe, only whether it matches.",
                "Hashing is not encryption; transport protection comes from TLS.",
              ],
              explain: "Hashes give integrity against a known-good value. Authenticity needs a key: a MAC or a digital signature.",
            },
            {
              type: "scenario",
              scenario: "An internal service still uses MD5 to fingerprint uploaded documents so that duplicates are stored only once. Users can upload any file they like.",
              prompt: "Why is this a security concern rather than just an old algorithm?",
              options: [
                "MD5 is too slow to fingerprint large files during busy upload periods",
                "Attackers can craft two files with one MD5",
                "MD5 digests are too long to store efficiently in the deduplication index",
                "MD5 reveals part of the original document's content to anyone who sees it",
              ],
              answer: 1,
              feedback: [
                "MD5 is fast; speed is not the problem.",
                "Correct: MD5 collisions are practical, so an attacker can make a harmless file and a malicious one that the system treats as identical. Use SHA-256.",
                "MD5 digests are 16 bytes, shorter than SHA-256's 32.",
                "Hashes do not reveal content; the issue is collisions.",
              ],
              explain: "Where an adversary controls input, collision resistance matters. MD5 and SHA-1 no longer provide it.",
            },
          ],
          takeaways: [
            "Use SHA-256 or SHA-3 for integrity; MD5 and SHA-1 are broken for collision resistance.",
            "A hash has no key: it detects change against a trusted value but cannot prove who produced the data.",
            "Do not use plain hashes for passwords, message authentication or anonymising guessable data.",
          ],
          resources: [
            { title: "FIPS 180-4: Secure Hash Standard", url: "https://csrc.nist.gov/pubs/fips/180-4/upd1/final", note: "The standard that specifies SHA-1 and the SHA-2 family" },
            { title: "FIPS 202: SHA-3 Standard", url: "https://csrc.nist.gov/pubs/fips/202/final", note: "The standard for the SHA-3 family" },
          ],
        },
        {
          id: "hmac-and-integrity",
          title: "HMAC and message authentication",
          objectives: [
            "Explain how a MAC differs from a hash and when you need one",
            "Compute and verify HMAC-SHA256 tags with constant-time comparison",
            "Design signed webhooks and cookies with timestamps and key rotation",
          ],
          body: `A hash detects change only if you already hold a trusted copy of the digest. Most of the time you do not. When a payment provider sends your server a webhook, or your server reads a cookie it set earlier, you need to know the data came from someone holding a secret and has not been altered. That is a **message authentication code (MAC)**.

## HMAC

A MAC takes a secret key and a message and produces a **tag**. Without the key, nobody can compute a valid tag for a new or modified message. **HMAC**, defined in RFC 2104, builds a MAC from a hash function by hashing the key and message in two nested passes. HMAC-SHA256 is the common choice. Unlike \`SHA-256(secret + message)\`, HMAC is not vulnerable to length extension.

\`\`\`python
import hmac, hashlib

def tag(key, message):
    return hmac.new(key, message, hashlib.sha256).hexdigest()

print(tag(b"key", b"The quick brown fox jumps over the lazy dog"))
# f7bc83f430538424b13298e6aa6fb143ef4d59a14946175997479dbc2d1a3cd8
\`\`\`

That output is a widely published HMAC-SHA256 example, useful as a known-answer test.

## Compare tags in constant time

To verify, the receiver recomputes the tag and compares it with the one it was sent. A normal string comparison (\`==\`) stops at the first differing character. In principle, the time it takes reveals how many leading characters were correct, and an attacker who can measure that precisely could build a valid tag piece by piece. Constant-time comparison removes the signal:

\`\`\`python
# Wrong: early-exit comparison can leak timing
if received_tag == expected_tag: ...

# Right: takes the same time wherever the values differ
if hmac.compare_digest(received_tag.encode(), expected_tag.encode()): ...
\`\`\`

:::warning Misconception: "The attacker doesn't know the key, so == is fine"
The attacker does not need the key if the comparison tells them, one byte at a time, whether their guess is getting closer. Network noise makes this hard, but not reliably impossible, and the fix costs nothing. Always use \`hmac.compare_digest\` in Python, \`crypto.timingSafeEqual\` in Node.js, or your library's verify function.
:::

\`hmac.compare_digest\` accepts bytes or ASCII-only text. Given text with non-ASCII characters, it raises \`TypeError\`. A tag from a request header can contain anything, so encode both values to bytes before you compare them, as above.

## Signed webhooks

A webhook is an HTTP request another service sends you when something happens. Anyone on the internet can send a request to your endpoint, so you must verify it. A typical scheme:

1. The provider and you share a webhook secret, generated with a CSPRNG and unique to your integration.
2. The provider computes \`HMAC-SHA256(secret, timestamp + "." + raw_body)\` and sends the timestamp and tag in headers.
3. You recompute the tag over the **raw bytes** of the body, before any JSON parsing or reformatting.
4. You compare in constant time, and reject the request if the timestamp is more than a few minutes away from your own clock, in the past or the future. Including the timestamp inside the MAC stops an attacker from replaying an old, validly signed request with a fresh timestamp.
5. Optionally, you record event IDs you have processed, so a replay inside the time window is ignored.

:::example Worked example (fictional): Kestrel Pay webhooks
Kestrel Pay, a fictional payment provider, signs each webhook as described. A merchant's server parsed the JSON, re-serialised it and then computed the HMAC. Key order and spacing changed, so every genuine webhook failed verification, and a frustrated developer disabled the check. The correct fix was to verify the raw body bytes first and only then parse them.
:::

## Signed cookies and rotation

The same idea protects data you hand to a client and want back unchanged, such as a session cookie that carries a user ID: the server appends an HMAC tag and rejects any cookie whose tag does not verify. A MAC gives integrity, not secrecy: the client can still read the value, so never put secrets in it.

Plan for key rotation from the start. Give each key an identifier, send the identifier with the tag, and let the verifier accept both the current and the previous key for a transition period. Then you can replace a leaked or old secret without breaking every session or integration at once.`,
          keyTerms: [
            { term: "MAC", definition: "Message authentication code: a keyed tag that proves integrity and that the message came from a key holder." },
            { term: "HMAC", definition: "A MAC built from a hash function in two nested passes, defined in RFC 2104." },
            { term: "Constant-time comparison", definition: "Comparing values in a way whose running time does not depend on where they differ." },
            { term: "Replay", definition: "Resending a previously valid message to make it take effect again." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Verify a signed webhook",
            prompt: `Implement verification for a fictional provider's webhooks.

- \`hmac_sha256_hex(key, message)\` returns the hex HMAC-SHA256 of \`message\` under \`key\` (both bytes).
- \`sign_webhook(secret, timestamp, body)\` returns \`hmac_sha256_hex(secret, b"<timestamp>." + body)\`, where \`<timestamp>\` is the integer timestamp written as ASCII digits.
- \`verify_webhook(secret, timestamp, body, signature, now, tolerance=300)\` returns \`False\` if \`timestamp\` is more than \`tolerance\` seconds away from \`now\` (in either direction), otherwise compares the expected signature with \`signature\` using \`hmac.compare_digest\`. The signature comes from an untrusted header, so encode both values to bytes first.

All secrets and payloads in the tests are synthetic.`,
            starter: `import hashlib
import hmac

def hmac_sha256_hex(key, message):
    # Not a MAC: a plain hash of key + message is open to length extension
    return hashlib.sha256(key + message).hexdigest()

def sign_webhook(secret, timestamp, body):
    return hmac_sha256_hex(secret, body)

def verify_webhook(secret, timestamp, body, signature, now, tolerance=300):
    return sign_webhook(secret, timestamp, body) == signature
`,
            solution: `import hashlib
import hmac

def hmac_sha256_hex(key, message):
    return hmac.new(key, message, hashlib.sha256).hexdigest()

def sign_webhook(secret, timestamp, body):
    signed = str(timestamp).encode("ascii") + b"." + body
    return hmac_sha256_hex(secret, signed)

def verify_webhook(secret, timestamp, body, signature, now, tolerance=300):
    if abs(now - timestamp) > tolerance:
        return False  # too old (or too far in the future): possible replay
    expected = sign_webhook(secret, timestamp, body)
    return hmac.compare_digest(expected.encode("ascii"), signature.encode("utf-8"))
`,
            tests: [
              { name: "HMAC-SHA256 matches the widely published known answer", check: "hmac_sha256_hex(b'key', b'The quick brown fox jumps over the lazy dog') == 'f7bc83f430538424b13298e6aa6fb143ef4d59a14946175997479dbc2d1a3cd8'" },
              { name: "a fresh, correctly signed webhook verifies", check: "verify_webhook(b'whsec_test_only', 1765000000, b'{\"id\":\"evt_1\"}', sign_webhook(b'whsec_test_only', 1765000000, b'{\"id\":\"evt_1\"}'), 1765000100) is True" },
              { name: "a tampered body is rejected", check: "verify_webhook(b'whsec_test_only', 1765000000, b'{\"id\":\"evt_2\"}', sign_webhook(b'whsec_test_only', 1765000000, b'{\"id\":\"evt_1\"}'), 1765000100) is False" },
              { name: "a stale timestamp is rejected even with a valid signature", check: "verify_webhook(b'whsec_test_only', 1765000000, b'{}', sign_webhook(b'whsec_test_only', 1765000000, b'{}'), 1765000301) is False" },
              { name: "edge case: changing the timestamp invalidates the signature", check: "verify_webhook(b'whsec_test_only', 1765000200, b'{}', sign_webhook(b'whsec_test_only', 1765000000, b'{}'), 1765000250) is False" },
              { name: "a timestamp too far in the future is rejected", check: "verify_webhook(b'whsec_test_only', 1765000301, b'{}', sign_webhook(b'whsec_test_only', 1765000301, b'{}'), 1765000000) is False" },
              { name: "edge case: a non-ASCII signature is rejected without an error", check: "verify_webhook(b'whsec_test_only', 1765000000, b'{}', '\\u00e9' * 64, 1765000100) is False" },
            ],
            hints: [
              "hmac.new(key, message, hashlib.sha256).hexdigest()",
              "Build the signed message as str(timestamp).encode('ascii') + b'.' + body.",
              "Check the time window first with abs(now - timestamp), then call hmac.compare_digest on the two encoded values.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why must the timestamp be included inside the HMAC input of a signed webhook, rather than only sent alongside it?",
              options: [
                "So the receiver can sort incoming webhooks into the order they were sent",
                "So an old signed request cannot be replayed with a new timestamp",
                "Because HMAC requires at least two separate input fields to be secure",
                "So the body can be compressed safely before it is signed and sent on",
              ],
              answer: 1,
              feedback: [
                "Ordering is a convenience; the security reason is replay protection.",
                "Correct: if the timestamp were not signed, an attacker could resend a captured request with a fresh timestamp and it would still verify.",
                "HMAC works on any single message; the number of fields is irrelevant.",
                "Compression has nothing to do with where the timestamp goes.",
              ],
              explain: "Every value the receiver relies on for a security decision must be covered by the MAC.",
            },
            {
              type: "single",
              prompt: "A server sets a cookie containing `user_id=42` plus an HMAC tag. What does the tag protect against?",
              options: [
                "The user reading their own user ID",
                "Theft of the cookie by malicious script running on the page",
                "The user changing the value to another user's ID without detection",
                "Every kind of session attack, so other cookie flags are unnecessary",
              ],
              answer: 2,
              feedback: [
                "A MAC gives integrity, not secrecy; the value is still readable.",
                "Theft is addressed by the HttpOnly flag and preventing XSS. A stolen cookie with a valid tag still works.",
                "Correct: any change to the value makes the tag fail to verify.",
                "Signed cookies still need HttpOnly, Secure, SameSite and expiry.",
              ],
              explain: "HMAC detects modification. It does not hide data or stop a valid cookie from being stolen and reused.",
            },
          ],
          takeaways: [
            "Use HMAC-SHA256, not a plain hash of secret plus message, when you need a keyed integrity check.",
            "Verify tags with a constant-time comparison such as hmac.compare_digest.",
            "Sign raw bytes, include timestamps in the MAC, reject stale messages and plan for key rotation with key IDs.",
          ],
          resources: [
            { title: "RFC 2104: HMAC", url: "https://www.rfc-editor.org/rfc/rfc2104", note: "The specification of HMAC" },
            { title: "Python hmac module", url: "https://docs.python.org/3/library/hmac.html", note: "Official documentation, including compare_digest" },
          ],
        },
        {
          id: "password-hashing-kdfs",
          title: "Password hashing and key derivation",
          objectives: [
            "Explain why fast hashes are unsuitable for storing passwords",
            "Choose between Argon2id, scrypt, bcrypt and PBKDF2, and use salts and peppers correctly",
            "Distinguish password-based KDFs from HKDF",
          ],
          body: `When a password database leaks, attackers do not try to "reverse" the hashes. They guess: take a list of likely passwords, hash each one the same way, and look for matches. This is an **offline guessing attack**, and its speed depends entirely on how fast your hash function is.

## Why fast hashes fail

SHA-256 is designed to be fast, and specialised hardware computes enormous numbers of SHA-256 hashes per second. Because human-chosen passwords have little entropy (lesson 2), a fast hash lets an attacker work through huge candidate lists quickly. Storing \`sha256(password)\` protects only the strongest, most random passwords.

A **password-hashing function** is a key-derivation function designed to be deliberately expensive and tunable. You choose a cost that takes a noticeable fraction of a second on your server, which users barely notice at login but which multiplies the attacker's work for every guess.

## Which algorithm

Follow the OWASP Password Storage Cheat Sheet, which keeps current parameter recommendations:

- **Argon2id** (RFC 9106) is the preferred choice. It is *memory-hard*: each guess needs a configurable amount of memory, which limits how far attackers can parallelise on GPUs and custom hardware.
- **scrypt** is also memory-hard and a good choice where Argon2id is not available.
- **bcrypt** is widely supported and still acceptable for existing systems. It only uses the first 72 bytes of input, so, depending on the library, longer passphrases are either silently truncated or rejected with an error. Decide how you will handle them.
- **PBKDF2-HMAC-SHA256** with a high iteration count, in the hundreds of thousands, is the option when you must use FIPS-approved algorithms (NIST SP 800-132 describes it).

In production, use a maintained library for your platform (for example an Argon2 or bcrypt package) and its own \`hash\` and \`verify\` functions, which handle salts, encoding and parameters for you.

## Salts

A **salt** is a random value, unique to each stored password, mixed into the hash. It is stored next to the hash and does not need to be secret. Salts ensure that two users with the same password get different hashes, and they stop attackers from using precomputed tables or attacking all users with one pass. Generate salts with a CSPRNG; 16 bytes is a common size.

:::warning Misconception: "SHA-256 with a salt is good enough"
A salt stops precomputation and makes each user's hash unique, but it does nothing about speed. An attacker targeting one account still tests guesses at full SHA-256 speed. You need both a unique salt **and** a deliberately slow, tunable algorithm.
:::

## Peppers

A **pepper** is an extra secret, shared across all passwords but stored *outside* the database, for example in a secrets manager or hardware security module. It is usually applied with HMAC before or after password hashing. If only the database leaks, the attacker cannot test guesses without the pepper. It is defence in depth, not a replacement for a proper password hash, and it needs a rotation plan.

## Store parameters with the hash

Store the algorithm, cost parameters and salt in the same record as the hash, as modern libraries do in a single encoded string. Then you can raise the cost later: when a user logs in successfully, verify with the old parameters and re-hash with the new ones.

\`\`\`text
pbkdf2_sha256$600000$9f2c4e...$4be1a0...
algorithm   cost   salt (hex)  hash (hex)
\`\`\`

:::example Worked example (fictional): Moorhen Library's migration
Moorhen Library stores unsalted SHA-1 password hashes from an old system. Instead of forcing every member to reset, it wraps each existing hash: it stores \`argon2id(sha1_hash)\` with a fresh salt, so the weak hashes are protected immediately. On each member's next login, it verifies through the wrapper and then replaces the record with a direct Argon2id hash of the password.
:::

## HKDF is for keys, not passwords

**HKDF** (RFC 5869) derives one or more keys from key material that is *already* high-entropy, such as a Diffie–Hellman shared secret or a master key. It is fast on purpose and adds no protection against guessing. Use password-based KDFs (Argon2id, scrypt, PBKDF2) for passwords, and HKDF for splitting or deriving keys from strong secrets, for example separate encryption and MAC keys from one shared secret.`,
          keyTerms: [
            { term: "Password-hashing function", definition: "A deliberately slow, tunable, salted KDF for storing passwords, such as Argon2id, scrypt, bcrypt or PBKDF2." },
            { term: "Salt", definition: "A unique random value per password, stored with the hash, that makes identical passwords hash differently." },
            { term: "Pepper", definition: "A secret applied to all password hashes and stored separately from the database, as defence in depth." },
            { term: "HKDF", definition: "An HMAC-based KDF (RFC 5869) for deriving keys from high-entropy secrets; not suitable for passwords." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Salted PBKDF2 password hashing (teaching parameters)",
            prompt: `Implement salted password storage with PBKDF2-HMAC-SHA256. The starter provides \`pbkdf2_sha256(password_bytes, salt, iterations)\`: it calls \`hashlib.pbkdf2_hmac\` where the runtime has it, and otherwise computes the same standard algorithm (the browser's Python runtime lacks \`pbkdf2_hmac\`). Use the helper; do not change it.

- \`hash_password(password, salt=None, iterations=1000)\`: if \`salt\` is \`None\`, generate 16 bytes with \`secrets.token_bytes\`. Derive 32 bytes with \`pbkdf2_sha256(password.encode("utf-8"), salt, iterations)\`. Return the string \`"pbkdf2_sha256$<iterations>$<salt hex>$<hash hex>"\`.
- \`verify_password(password, stored)\`: split the stored string on \`$\`, re-derive with the stored salt and iteration count, and compare with \`hmac.compare_digest\`. Return \`False\` for a record that does not have four parts or the right algorithm name.

**Teaching-only parameters:** 1000 iterations keeps the tests fast. Production PBKDF2-HMAC-SHA256 needs far more (see the OWASP Password Storage Cheat Sheet), and Argon2id via a maintained library is preferred where available.`,
            starter: `import hashlib
import hmac
import secrets

# Provided helper: do not change it.
# hashlib.pbkdf2_hmac is the standard-library PBKDF2, but the browser Python runtime
# used by this exercise does not include it, so the fallback below computes the same
# RFC 8018 PBKDF2-HMAC-SHA256 from hmac. In your own projects call
# hashlib.pbkdf2_hmac directly, or prefer Argon2id through a maintained library.
def pbkdf2_sha256(password_bytes, salt, iterations, dklen=32):
    if hasattr(hashlib, "pbkdf2_hmac"):
        return hashlib.pbkdf2_hmac("sha256", password_bytes, salt, iterations, dklen)
    out, block = b"", 1
    while len(out) < dklen:
        u = hmac.new(password_bytes, salt + block.to_bytes(4, "big"), hashlib.sha256).digest()
        t = bytearray(u)
        for _ in range(iterations - 1):
            u = hmac.new(password_bytes, u, hashlib.sha256).digest()
            for i in range(len(t)):
                t[i] ^= u[i]
        out += bytes(t)
        block += 1
    return out[:dklen]

def hash_password(password, salt=None, iterations=1000):
    # Fast, unsalted hash: identical passwords give identical hashes
    return hashlib.sha256(password.encode("utf-8")).hexdigest()

def verify_password(password, stored):
    return hash_password(password) == stored
`,
            solution: `import hashlib
import hmac
import secrets

# Provided helper: do not change it.
# hashlib.pbkdf2_hmac is the standard-library PBKDF2, but the browser Python runtime
# used by this exercise does not include it, so the fallback below computes the same
# RFC 8018 PBKDF2-HMAC-SHA256 from hmac. In your own projects call
# hashlib.pbkdf2_hmac directly, or prefer Argon2id through a maintained library.
def pbkdf2_sha256(password_bytes, salt, iterations, dklen=32):
    if hasattr(hashlib, "pbkdf2_hmac"):
        return hashlib.pbkdf2_hmac("sha256", password_bytes, salt, iterations, dklen)
    out, block = b"", 1
    while len(out) < dklen:
        u = hmac.new(password_bytes, salt + block.to_bytes(4, "big"), hashlib.sha256).digest()
        t = bytearray(u)
        for _ in range(iterations - 1):
            u = hmac.new(password_bytes, u, hashlib.sha256).digest()
            for i in range(len(t)):
                t[i] ^= u[i]
        out += bytes(t)
        block += 1
    return out[:dklen]

def hash_password(password, salt=None, iterations=1000):
    # Teaching-only iteration count; production PBKDF2 needs far more.
    if salt is None:
        salt = secrets.token_bytes(16)
    derived = pbkdf2_sha256(password.encode("utf-8"), salt, iterations)
    return f"pbkdf2_sha256\${iterations}\${salt.hex()}\${derived.hex()}"

def verify_password(password, stored):
    parts = stored.split("$")
    if len(parts) != 4 or parts[0] != "pbkdf2_sha256":
        return False
    iterations = int(parts[1])
    salt = bytes.fromhex(parts[2])
    expected = hash_password(password, salt, iterations).split("$")[3]
    return hmac.compare_digest(expected.encode("ascii"), parts[3].encode("utf-8"))
`,
            tests: [
              { name: "stored record has algorithm, cost, salt and hash", check: "hash_password('correct horse battery staple').split('$')[0:2] == ['pbkdf2_sha256', '1000'] and len(hash_password('x').split('$')[2]) == 32" },
              { name: "the same password hashes differently each time (random salt)", check: "hash_password('same password') != hash_password('same password')" },
              { name: "a fixed salt reproduces the PBKDF2-HMAC-SHA256 known answer", check: "hash_password('pw', bytes(16), 1000).split('$')[3] == '05299649fdddee1583e386857260903da7b25c82c062c38e9af35d8f4f4df51b'" },
              { name: "verify accepts the right password and rejects a wrong one", check: "verify_password('tidal-moss-42', hash_password('tidal-moss-42')) and not verify_password('tidal-moss-43', hash_password('tidal-moss-42'))" },
              { name: "verify uses the stored iteration count", check: "verify_password('pw', hash_password('pw', iterations=500))" },
              { name: "edge case: a malformed record is rejected", check: "verify_password('pw', 'sha256$abc') is False" },
              { name: "edge case: a record with another algorithm name is rejected", check: "verify_password('pw', hash_password('pw').replace('pbkdf2_sha256', 'md5', 1)) is False" },
            ],
            hints: [
              "Use f\"pbkdf2_sha256${iterations}${salt.hex()}${derived.hex()}\" with literal dollar signs between the parts.",
              "In verify_password, re-use hash_password with the stored salt and iterations, then compare only the hash part.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A team stores passwords as `sha256(salt + password)` with a unique 16-byte salt per user. After a database leak, the attacker focuses on the account of one administrator.",
              prompt: "What protection does the salt give that administrator?",
              options: [
                "Strong protection: a salted hash can be neither reversed nor guessed quickly",
                "Little: guesses for that one account still run at full SHA-256 speed",
                "None, because a salt must also be kept secret to help at all",
                "Complete protection, provided the salt is longer than the password itself",
              ],
              answer: 1,
              feedback: [
                "Hashes are not reversed; they are guessed, and SHA-256 guesses are very fast.",
                "Correct: the salt stops precomputed tables and cross-user attacks, but a fast hash lets a targeted guessing attack run quickly. Use Argon2id, scrypt, bcrypt or high-cost PBKDF2.",
                "Salts are designed to be stored openly; they still help against precomputation.",
                "Salt length does not slow guessing; algorithm cost does.",
              ],
              explain: "A salt makes hashes unique; a slow, tunable password-hashing function makes each guess expensive. You need both.",
            },
            {
              type: "single",
              prompt: "Which job is HKDF appropriate for?",
              options: [
                "Storing user passwords in a login database",
                "Deriving encryption and MAC keys from an ECDH secret",
                "Turning a short PIN into an AES key for a backup file",
                "Slowing down guessing attacks against weak passphrases",
              ],
              answer: 1,
              feedback: [
                "HKDF is fast and has no cost parameter, so it gives no protection against password guessing.",
                "Correct: HKDF extracts and expands key material that is already high-entropy into keys for specific purposes.",
                "A PIN has very little entropy; it needs a slow, salted password KDF, and even then a short PIN is weak.",
                "That is the job of a password-hashing function with a work factor.",
              ],
              explain: "HKDF is for strong secrets; password-based KDFs such as Argon2id are for passwords.",
            },
          ],
          takeaways: [
            "Store passwords with a slow, salted password-hashing function: Argon2id preferred, then scrypt, bcrypt or high-cost PBKDF2.",
            "Salts are unique and public; peppers are secret and stored outside the database.",
            "Store algorithm and parameters with each hash so you can raise the cost later; use HKDF only for high-entropy key material.",
          ],
          resources: [
            { title: "OWASP Password Storage Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html", note: "Current algorithm and parameter recommendations" },
            { title: "RFC 9106: Argon2", url: "https://www.rfc-editor.org/rfc/rfc9106", note: "The Argon2 memory-hard function, including Argon2id" },
            { title: "RFC 5869: HKDF", url: "https://www.rfc-editor.org/rfc/rfc5869", note: "The HMAC-based extract-and-expand key derivation function" },
            { title: "NIST SP 800-132", url: "https://csrc.nist.gov/pubs/sp/800/132/final", note: "NIST recommendation for password-based key derivation (PBKDF2)" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            language: "python",
            prompt: "This function verifies the HMAC tag on an incoming message. Click the line that introduces a weakness.",
            code: `import hmac, hashlib

def verify(secret, body, received_tag):
    expected = hmac.new(secret, body, hashlib.sha256).hexdigest()
    return expected == received_tag`,
            answerLine: 5,
            fix: "    return hmac.compare_digest(expected.encode(), received_tag.encode())",
            explain: "The == comparison can exit at the first differing character, which may leak timing information. hmac.compare_digest compares in constant time. Encoding both values to bytes means a tag with non-ASCII characters is rejected instead of raising TypeError.",
          },
          {
            type: "code",
            language: "python",
            prompt: "Complete the line so the stored password hash uses a key-derivation function built into Python's hashlib with HMAC-SHA256.",
            code: `derived = hashlib.____("sha256", password.encode("utf-8"), salt, iterations)`,
            accept: ["pbkdf2_hmac"],
            explain: "hashlib.pbkdf2_hmac implements PBKDF2. Use a high iteration count in production, or prefer Argon2id through a maintained library.",
          },
          {
            type: "scenario",
            scenario: "A software mirror lists each file's SHA-1 digest. A team wants to keep using these digests to decide whether downloaded build tools are genuine.",
            prompt: "What should the team do?",
            options: [
              "Keep SHA-1: it is still fine for detecting changes to files",
              "Use SHA-256 digests from a trusted source, ideally a signed manifest",
              "Hash the file twice with SHA-1 to double the security margin",
              "Switch to MD5, since it produces a shorter digest that is easier to check",
            ],
            answer: 1,
            feedback: [
              "SHA-1 collisions are practical, so an adversary could prepare two files with the same digest.",
              "Correct: SHA-256 resists collisions, and a signature or separately trusted channel is what proves origin.",
              "Repeating a broken hash does not restore collision resistance in a way you should rely on.",
              "MD5 is even weaker than SHA-1.",
            ],
            explain: "Use SHA-2 or SHA-3 for integrity against adversaries, and get the expected value from somewhere the attacker cannot change.",
          },
          {
            type: "multi",
            prompt: "Which are good practices for storing user passwords? Select all that apply.",
            options: [
              "A unique random salt per password",
              "Argon2id with parameters from current guidance",
              "Encrypting passwords with AES so support staff can read them when needed",
              "Storing the algorithm and cost parameters alongside each hash",
              "A single fixed salt for every user, kept in the code",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Yes: unique salts make identical passwords hash differently and stop precomputation.",
              "Yes: Argon2id is the preferred password-hashing function.",
              "No: passwords should never be recoverable. Encryption means anyone with the key can read them all.",
              "Yes: this lets you verify old hashes and upgrade the cost later.",
              "No: a shared salt lets attackers attack all users at once and detect shared passwords.",
            ],
            explain: "Use a slow, salted password hash with stored parameters. Never store passwords in a recoverable form.",
          },
          {
            type: "order",
            prompt: "Put the steps of verifying a signed webhook in the correct order. This server rejects stale timestamps before it does any HMAC work.",
            items: [
              "Read the timestamp and signature headers and the raw body bytes",
              "Reject the request if the timestamp is outside the allowed window",
              "Recompute HMAC-SHA256 over the timestamp and raw body with the shared secret",
              "Compare the computed and received tags in constant time",
              "Parse the JSON body and process the event, skipping event IDs already handled",
            ],
            explain: "Verify before you trust or parse anything: check freshness, recompute the MAC over the exact bytes received, compare in constant time, then process idempotently.",
          },
          {
            type: "single",
            prompt: "Why is `sha256(secret + message)` a poor substitute for HMAC-SHA256?",
            options: [
              "SHA-256 output is too short to act as a tag",
              "SHA-2 allows length extension without the secret",
              "It cannot be compared in constant time",
              "It reveals the secret to anyone who sees the digest",
            ],
            answer: 1,
            feedback: [
              "A 256-bit tag is plenty long.",
              "Correct: this is the length-extension weakness. HMAC's nested construction avoids it.",
              "Any two strings can be compared in constant time; that is not the issue.",
              "The digest does not reveal the secret directly; the problem is forgery by extension.",
            ],
            explain: "Use HMAC (or another standard MAC) rather than inventing a keyed hash construction.",
          },
        ],
      },
    },
    {
      id: "symmetric-encryption",
      title: "Symmetric encryption",
      summary: "How block ciphers and modes work, why authenticated encryption is the modern default, how to manage nonces, and how to use encryption through real libraries and envelope encryption.",
      lessons: [
        {
          id: "block-ciphers-and-modes",
          title: "Block ciphers and modes of operation",
          objectives: [
            "Describe what AES does and what a mode of operation adds",
            "Explain why ECB mode leaks patterns",
            "Explain the role of IVs and nonces in CBC and CTR, and why neither provides integrity",
          ],
          body: `**Symmetric encryption** uses the same secret key to encrypt and decrypt. It is fast, and it protects almost all data at rest and in transit once a key has been agreed. The standard algorithm is **AES** (the Advanced Encryption Standard, FIPS 197).

## What AES actually does

AES is a **block cipher**: a keyed permutation that turns one 16-byte (128-bit) block of plaintext into one 16-byte block of ciphertext. Keys are 128, 192 or 256 bits. On its own, AES can only encrypt exactly 16 bytes. To encrypt a message of any length, you need a **mode of operation**: a rule for applying the block cipher across many blocks. The mode matters as much as the cipher.

## ECB: the mode that leaks

**Electronic Codebook (ECB)** mode encrypts each 16-byte block independently with the same key. It is the simplest mode and the one many libraries quietly use if you do not specify another. Its flaw follows directly from its design: identical plaintext blocks always produce identical ciphertext blocks. Structure in the data survives encryption. A famous illustration encrypts a bitmap image with ECB: the outline of the picture is still visible in the "encrypted" image, because areas of the same colour become repeated ciphertext blocks.

:::warning Misconception: "AES is secure, so anything encrypted with AES is secure"
AES is a building block. AES in ECB mode leaks which blocks are equal; AES with a reused nonce in CTR mode leaks the XOR of plaintexts; AES in CBC mode without a MAC lets an attacker modify messages. The security of a design depends on the mode, the nonce handling and integrity protection, not only on the cipher's name.
:::

## IVs and nonces

Secure modes add a per-message value so that encrypting the same plaintext twice gives different ciphertexts. Depending on the mode it is called an **initialisation vector (IV)** or a **nonce**. It is not secret: it is stored or sent alongside the ciphertext. What matters is the rule each mode imposes on it.

- **CBC (Cipher Block Chaining)** XORs each plaintext block with the previous ciphertext block before encrypting, starting with a random, **unpredictable** IV. CBC needs padding to fill the last block.
- **CTR (Counter)** encrypts a nonce combined with an incrementing counter to produce a keystream, then XORs the keystream with the plaintext, like the XOR encryption from module 1. CTR needs no padding, but its nonce must **never repeat** under the same key; a repeat reuses the keystream.

## Neither CBC nor CTR gives integrity

Both modes are **malleable**: an attacker who flips bits in the ciphertext causes predictable changes in the decrypted plaintext (in CTR, flipping a ciphertext bit flips exactly the same plaintext bit). Neither mode detects this. CBC has a further history of *padding oracle* problems, where a system that reveals whether decrypted padding was valid can leak plaintext. The general lesson is that unauthenticated encryption should not be used on its own. The fix, covered in the next lesson, is **authenticated encryption**.

You may still meet older designs that combine a cipher and a MAC by hand. The safe order is **encrypt-then-MAC**: encrypt first, then compute the MAC over the IV and ciphertext with a separate key, and check the MAC before decrypting anything. The reverse order, MAC-then-encrypt, forces the receiver to decrypt data it has not yet verified, which is what made many padding oracle attacks possible.

:::example Worked example (fictional): Fennel Health's export files
Fennel Health encrypts nightly CSV exports with AES-128-ECB because it was the library default. Patient records share many identical 16-byte fragments, such as repeated clinic names and padded fields, and a reviewer can see repeated ciphertext blocks in exports from different nights. That tells an observer which records share values without decrypting anything. The team moves to AES-256-GCM through a high-level library, with a fresh random nonce per file.
:::

## Spotting ECB in review

You can often spot ECB from outside: split the ciphertext into 16-byte blocks and look for duplicates. Real authenticated encryption almost never produces repeated blocks. This is also a useful automated check on stored data during a migration.

\`\`\`python
def duplicate_blocks(ciphertext, size=16):
    blocks = [ciphertext[i:i + size] for i in range(0, len(ciphertext), size)]
    return len(blocks) - len(set(blocks))
\`\`\`

In code review, look for the mode name in encryption calls (\`ECB\`, \`AES/ECB/PKCS5Padding\`, or a library default that you have not checked), fixed or zero IVs, and any encryption that is not paired with authentication.`,
          keyTerms: [
            { term: "Block cipher", definition: "A keyed permutation on fixed-size blocks, such as AES on 16-byte blocks." },
            { term: "Mode of operation", definition: "A rule for applying a block cipher to messages longer than one block, such as CBC, CTR or GCM." },
            { term: "ECB", definition: "A mode that encrypts each block independently, so identical plaintext blocks give identical ciphertext blocks." },
            { term: "Malleable", definition: "Ciphertext that an attacker can modify to cause predictable changes in the plaintext without detection." },
          ],
          exercise: {
            type: "predict",
            title: "Count the repeated blocks",
            language: "python",
            code: `# Synthetic ciphertext from a system suspected of using ECB mode
ct = bytes.fromhex(
    "9f1c2e7b44d0a8135e6f0b92c7d3a451"
    "0d7e5a33b1c49f2860e8d4170a9bc3f2"
    "9f1c2e7b44d0a8135e6f0b92c7d3a451"
    "9f1c2e7b44d0a8135e6f0b92c7d3a451"
)
blocks = [ct[i:i + 16] for i in range(0, len(ct), 16)]
print(len(blocks), len(set(blocks)))`,
            prompt: "What exactly does this code print? Then decide what the result suggests about the encryption mode.",
            accept: ["4 2"],
            explain:
              "Each line of hex is 32 characters, which is 16 bytes, so there are 4 blocks. Three are identical, so the set holds 2 distinct blocks. Repeated ciphertext blocks are the signature of ECB: identical plaintext blocks encrypted independently with the same key. Authenticated modes with fresh nonces practically never repeat blocks.",
          },
          check: [
            {
              type: "single",
              prompt: "Why does ECB mode reveal information even though AES itself is secure?",
              options: [
                "ECB uses a shorter key than other modes, so it can be brute-forced",
                "Equal plaintext blocks give equal ciphertext blocks",
                "ECB stores the key inside the first ciphertext block of every message",
                "ECB skips some rounds of AES to make encryption faster",
              ],
              answer: 1,
              feedback: [
                "ECB uses the same AES keys as any other mode; key length is not the issue.",
                "Correct: each block is encrypted independently and deterministically, so equal blocks are visible as equal.",
                "No mode stores the key in the ciphertext.",
                "ECB runs the full AES cipher on each block; the leak comes from the mode's structure.",
              ],
              explain: "A mode decides how blocks relate. ECB's independence means patterns in the plaintext are preserved in the ciphertext.",
            },
            {
              type: "scenario",
              scenario: "A service encrypts account balances with AES in CTR mode and no MAC. Balances are stored as fixed-width text, and an attacker can modify stored ciphertext but has no key.",
              prompt: "What is the most serious consequence?",
              options: [
                "None, because without the key the ciphertext cannot be meaningfully changed",
                "Undetected, predictable edits by flipping bits",
                "The attacker can recover the key by comparing two stored balances",
                "The balances will fail to decrypt, which is an availability problem only",
              ],
              answer: 1,
              feedback: [
                "CTR is malleable: a flipped ciphertext bit flips the same plaintext bit, so changes are predictable.",
                "Correct: without authentication, modifications decrypt without error. Use AEAD such as AES-GCM.",
                "Comparing ciphertexts does not reveal an AES key.",
                "Modified CTR ciphertext decrypts successfully to modified plaintext; nothing fails.",
              ],
              explain: "Encryption without integrity protection is malleable. Authenticated encryption detects any change.",
            },
          ],
          takeaways: [
            "AES is a block cipher; the mode of operation determines much of a design's security.",
            "ECB leaks patterns; CBC needs unpredictable IVs; CTR needs nonces that never repeat.",
            "CBC and CTR alone do not detect tampering: use authenticated encryption.",
          ],
          resources: [
            { title: "FIPS 197: AES", url: "https://csrc.nist.gov/pubs/fips/197/final", note: "The Advanced Encryption Standard" },
          ],
        },
        {
          id: "authenticated-encryption",
          title: "Authenticated encryption: AES-GCM and ChaCha20-Poly1305",
          objectives: [
            "Explain what AEAD provides and how associated data binds context",
            "Choose a safe nonce strategy for AES-GCM",
            "Describe the consequences of nonce reuse and how to detect it",
          ],
          body: `**Authenticated encryption with associated data (AEAD)** combines encryption and a MAC in one carefully designed operation. Encryption produces a ciphertext and an **authentication tag**. Decryption checks the tag first and fails if anything was changed. This is the modern default for symmetric encryption: you get confidentiality and integrity together, and you avoid the subtle mistakes of combining a cipher and a MAC yourself.

## The two common AEAD schemes

- **AES-GCM** (Galois/Counter Mode, NIST SP 800-38D) combines AES in counter mode with a polynomial MAC. It uses a **96-bit (12-byte) nonce** and normally a 128-bit tag. Most modern processors accelerate it in hardware.
- **ChaCha20-Poly1305** combines the ChaCha20 stream cipher with the Poly1305 MAC. It is fast in software, which makes it popular on devices without AES hardware support. Its standard form also uses a 96-bit nonce; the **XChaCha20-Poly1305** variant uses a 192-bit nonce, which is large enough to choose at random without practical concern about collisions.

Both are used in TLS 1.3.

## Associated data

The "AD" in AEAD is data that is authenticated but not encrypted: a record ID, a user ID, a file name or a version number. The tag covers it, so the ciphertext only decrypts in the right context.

\`\`\`python
# Teaching sketch using the cryptography package's AESGCM (not part of the standard library)
nonce = os.urandom(12)
ciphertext = aesgcm.encrypt(nonce, plaintext, b"invoice:1042")
aesgcm.decrypt(nonce, ciphertext, b"invoice:1042")   # works
aesgcm.decrypt(nonce, ciphertext, b"invoice:1043")   # raises InvalidTag
\`\`\`

Without associated data, an attacker who can write to your database could swap the encrypted fields of two records, and both would still decrypt. Binding the record ID prevents that.

## Nonces: the one rule you cannot break

An AEAD nonce does not need to be secret or unpredictable, but it must **never repeat under the same key**. For AES-GCM, reuse is severe:

- The keystream repeats, so the XOR of the two plaintexts leaks (module 1).
- The authentication key can be recovered from the two tags, which lets an attacker forge valid ciphertexts under that key.

Two safe strategies:

1. **Random 96-bit nonces** from a CSPRNG. Simple and stateless, but random values can collide eventually, so SP 800-38D limits how many messages one key may encrypt this way (2^32 invocations). Rotate the key well before that.
2. **Counter nonces** that increment per message. They never collide, but the counter must survive restarts and must never be shared by two processes using the same key.

If you cannot guarantee either, use a design with more margin: XChaCha20-Poly1305 with random nonces, or a nonce-misuse-resistant mode such as AES-GCM-SIV, where a repeated nonce reveals only whether two messages were identical.

:::warning Misconception: "The nonce must be kept secret like the key"
The nonce is public. You store it next to the ciphertext (often as its first 12 bytes) and the receiver needs it to decrypt. Its requirement is **uniqueness per key**, not secrecy. Spending effort to hide nonces while generating them from a counter that resets on every restart gets the priorities backwards.
:::

## Handling decryption failure

A failed tag check means the data was modified, truncated, decrypted with the wrong key or used with the wrong associated data. Treat it as an error: return nothing from the plaintext, log the event and do not try to "recover" partial output. Good libraries enforce this by raising an exception and never returning unauthenticated plaintext.

:::example Worked example (fictional): Wren Notes' restart bug
Wren Notes, a fictional note-taking service, encrypted each note with AES-GCM using a per-server counter as the nonce. The counter lived in memory and restarted at zero after every deployment, while the key stayed the same. The team's audit log recorded \`(key id, nonce)\` for each encryption, and a simple check for duplicate pairs found thousands. The fix was to switch to random nonces with a per-key usage limit, rotate the affected key, and re-encrypt notes written under it.
:::

Logging which key and nonce were used, without ever logging the key itself, makes this kind of mistake detectable before an attacker finds it.`,
          keyTerms: [
            { term: "AEAD", definition: "Authenticated encryption with associated data: encryption plus a tag that detects any change to the ciphertext or associated data." },
            { term: "Authentication tag", definition: "The value an AEAD scheme produces alongside the ciphertext and checks on decryption." },
            { term: "Associated data", definition: "Context, such as a record ID, that is authenticated but not encrypted." },
            { term: "Nonce reuse", definition: "Using the same nonce twice under the same key; in AES-GCM it leaks plaintext relationships and enables forgery." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Detect nonce reuse in an encryption log",
            prompt: `An audit log records each AES-GCM encryption as an object \`{ keyId, nonce }\`, where \`nonce\` is hex. Write two functions.

- \`isValidGcmNonce(hex)\` returns \`true\` only for exactly 24 hex characters (96 bits), in either case.
- \`findNonceReuse(log)\` returns a **sorted** array of unique strings \`"keyId:nonce"\` (nonce in lower case) for every (key, nonce) pair that appears more than once. The same nonce under **different** keys is not reuse. Treat upper- and lower-case hex as the same nonce.

The data is synthetic; the log never contains keys.`,
            starter: `function isValidGcmNonce(hex) {
  return hex.length > 0;
}

function findNonceReuse(log) {
  // Bug: ignores which key was used
  const seen = new Set();
  const reused = [];
  for (const entry of log) {
    if (seen.has(entry.nonce)) reused.push(entry.nonce);
    seen.add(entry.nonce);
  }
  return reused;
}
`,
            solution: `function isValidGcmNonce(hex) {
  return /^[0-9a-f]{24}$/i.test(hex);
}

function findNonceReuse(log) {
  const seen = new Set();
  const reused = new Set();
  for (const { keyId, nonce } of log) {
    const id = keyId + ":" + nonce.toLowerCase();
    if (seen.has(id)) reused.add(id);
    else seen.add(id);
  }
  return [...reused].sort();
}
`,
            tests: [
              { name: "accepts a 96-bit nonce in either case and rejects a 64-bit one", check: "isValidGcmNonce('a1b2c3d4e5f60718293a4b5c') && isValidGcmNonce('A1B2C3D4E5F60718293A4B5C') && !isValidGcmNonce('a1b2c3d4e5f60718')" },
              { name: "rejects non-hex characters", check: "!isValidGcmNonce('zzzzzzzzzzzzzzzzzzzzzzzz')" },
              { name: "flags the same nonce used twice with the same key", check: "JSON.stringify(findNonceReuse([{ keyId: 'k1', nonce: '000000000000000000000001' }, { keyId: 'k1', nonce: '000000000000000000000001' }])) === JSON.stringify(['k1:000000000000000000000001'])" },
              { name: "the same nonce under different keys is not reuse", check: "findNonceReuse([{ keyId: 'k1', nonce: '000000000000000000000001' }, { keyId: 'k2', nonce: '000000000000000000000001' }]).length === 0" },
              { name: "case differences are the same nonce, and results are unique and sorted", check: "JSON.stringify(findNonceReuse([{ keyId: 'k2', nonce: 'ABCDEF000000000000000000' }, { keyId: 'k2', nonce: 'abcdef000000000000000000' }, { keyId: 'k2', nonce: 'abcdef000000000000000000' }, { keyId: 'k1', nonce: 'ff0000000000000000000000' }, { keyId: 'k1', nonce: 'FF0000000000000000000000' }])) === JSON.stringify(['k1:ff0000000000000000000000', 'k2:abcdef000000000000000000'])" },
              { name: "edge case: an empty log has no reuse", check: "Array.isArray(findNonceReuse([])) && findNonceReuse([]).length === 0" },
            ],
            hints: [
              "Build a combined identifier from keyId and the lower-cased nonce.",
              "Use one Set for pairs you have seen and another for pairs seen more than once, then sort.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A service stores each AES-GCM ciphertext with the 12-byte nonce in plain view as its first bytes. A reviewer flags this as a leak. Is the reviewer right?",
              options: [
                "Yes: the nonce must be encrypted separately with a second key",
                "No: nonces are public; they just must never repeat",
                "Yes: an attacker can derive the key from any nonce that is stored",
                "No, but only because 12 bytes is too short to be useful to an attacker",
              ],
              answer: 1,
              feedback: [
                "The receiver needs the nonce to decrypt; encrypting it adds complexity and no security.",
                "Correct: nonces are not secret. Uniqueness per key is the requirement.",
                "A nonce reveals nothing about the key.",
                "Length is not the reason; nonces of any length are meant to be public.",
              ],
              explain: "Store the nonce with the ciphertext. Put your effort into guaranteeing it never repeats under the same key.",
            },
            {
              type: "multi",
              prompt: "An AES-GCM key has encrypted two different messages with the same nonce. Which consequences follow? Select all that apply.",
              options: [
                "The XOR of the two plaintexts can be computed from the ciphertexts",
                "The AES key itself is immediately revealed",
                "An attacker may be able to forge valid ciphertexts under that key",
                "The key should be retired and data under it re-encrypted",
              ],
              answers: [0, 2, 3],
              feedback: [
                "Yes: the counter-mode keystream repeats, so it cancels out.",
                "No: the AES key is not directly revealed, but the authentication key can be recovered, which is serious enough.",
                "Yes: nonce reuse in GCM can expose the authentication key used for tags.",
                "Yes: treat the key as compromised for integrity and plan rotation and re-encryption.",
              ],
              explain: "GCM nonce reuse leaks plaintext relationships and undermines authentication. Rotate the key and fix the nonce strategy.",
            },
          ],
          takeaways: [
            "Use AEAD (AES-GCM or ChaCha20-Poly1305) as the default for symmetric encryption.",
            "Bind context with associated data so ciphertexts cannot be swapped between records.",
            "Never repeat a nonce under a key: use random 96-bit nonces within usage limits, safe counters, or XChaCha20-Poly1305.",
          ],
          resources: [
            { title: "NIST SP 800-38D: GCM and GMAC", url: "https://csrc.nist.gov/pubs/sp/800/38/d/final", note: "The NIST recommendation for Galois/Counter Mode, including IV requirements" },
          ],
        },
        {
          id: "symmetric-encryption-in-practice",
          title: "Symmetric encryption in practice",
          objectives: [
            "Choose a well-reviewed library and its high-level API for a platform",
            "Explain envelope encryption with data keys and key-encryption keys",
            "Distinguish what encryption in transit, disk encryption and application-level encryption each protect against",
          ],
          body: `Knowing how AEAD works is the foundation. In real projects, your decisions are about which library to use, where keys live, and which layer encrypts what.

## Choose a library, then its highest-level API

| Platform | Well-reviewed choice | Notes |
|---|---|---|
| Many languages | **libsodium** (and its bindings) | Opinionated, hard-to-misuse APIs; check whether your binding generates the nonce or expects you to pass a fresh random one |
| Browser | **Web Crypto API** (\`crypto.subtle\`) | Built in; supports AES-GCM, key wrapping and non-extractable keys |
| Python | **\`cryptography\`** package | Offers \`AESGCM\`, \`ChaCha20Poly1305\` and the high-level \`Fernet\` recipe |
| Node.js | **\`crypto\`** module | Use \`aes-256-gcm\` and always read and check the auth tag |

Prefer the highest-level interface that fits. A recipe such as Fernet chooses the algorithm, nonce and encoding for you. Low-level interfaces leave every decision, and every mistake, to you.

### Try it on your own machine

Install the third-party package with \`python -m pip install cryptography\`, then save and run this full round trip:

\`\`\`python
import os
from cryptography.exceptions import InvalidTag
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

def encrypt(key, plaintext, context):
    nonce = os.urandom(12)                  # fresh for every message
    return nonce + AESGCM(key).encrypt(nonce, plaintext, context)

def decrypt(key, stored, context):
    try:
        return AESGCM(key).decrypt(stored[:12], stored[12:], context)
    except InvalidTag:
        return None                         # modified data, wrong key or wrong context

key = AESGCM.generate_key(bit_length=256)
stored = encrypt(key, b"note text", b"note:77")
changed = stored[:-1] + bytes([stored[-1] ^ 1])

print(decrypt(key, stored, b"note:77"))     # b'note text'
print(decrypt(key, changed, b"note:77"))    # None
print(decrypt(key, stored, b"note:78"))     # None
\`\`\`

The second call fails because one byte changed, and the third because the associated data names a different note. Now change a byte in the middle of \`stored\` and one in the nonce, and check that both are rejected. You will use the same pattern in the capstone.

## Envelope encryption

Encrypting every object directly with one master key creates two problems: the master key has to be wherever data is encrypted, and rotating it means re-encrypting everything. **Envelope encryption** solves both:

1. Generate a fresh **data encryption key (DEK)** for each file, record or tenant.
2. Encrypt the data with the DEK using AEAD.
3. Ask a key management service (KMS) or hardware security module (HSM) to encrypt ("wrap") the DEK with a **key-encryption key (KEK)** that never leaves it.
4. Store the wrapped DEK alongside the ciphertext and discard the plaintext DEK from memory.

To decrypt, send the wrapped DEK to the KMS, which checks your permissions, unwraps it and logs the request. Routine KEK rotation only means re-wrapping the small DEKs, not re-encrypting the data. (A leaked KEK is different: the DEKs it wrapped may be exposed too, as module 6 explains.) The KMS's access policy and audit log become a central control point.

:::warning Misconception: "Our disks are encrypted, so the database is protected"
Full-disk or volume encryption protects against someone who steals the physical disk or a raw snapshot. While the system runs, the operating system decrypts transparently, so anything that can query the database, including an injection flaw in your application or an over-privileged account, sees plaintext. Disk encryption is worthwhile, but it answers a narrow threat.
:::

## Which layer protects against what

| Layer | Example | Protects against | Does not protect against |
|---|---|---|---|
| In transit | TLS between browser, app and database | Eavesdropping and tampering on the network | Anyone at either endpoint |
| At rest, storage level | Disk, volume or database-file encryption | Lost disks, stolen snapshots and backups | Queries through the running system |
| At rest, application level | Field or file encryption with envelope keys | Database administrators, leaked database dumps without KMS access | A compromised application that can call the KMS |

Most systems need the first two everywhere and the third for the most sensitive fields. Application-level encryption costs more: you cannot easily search or index encrypted fields, and key access must be designed carefully.

:::example Worked example (fictional): Quill Payroll
Quill Payroll keeps employees' bank details. It already uses TLS everywhere and encrypted database volumes. Its threat model adds one more adversary: a database administrator or a leaked database dump. The team encrypts the bank-details field with AES-256-GCM using a DEK per employer, wrapped by a KMS key that only the payroll service's role may use. A dump now contains only ciphertext and wrapped keys, and every unwrap appears in the KMS audit log.
:::

Pick the layer from the threat model, not from habit, and write down which adversary each layer is meant to stop.`,
          keyTerms: [
            { term: "Data encryption key (DEK)", definition: "A key that encrypts data directly, typically one per object, record or tenant." },
            { term: "Key-encryption key (KEK)", definition: "A key, usually held in a KMS or HSM, that encrypts (wraps) data encryption keys." },
            { term: "Envelope encryption", definition: "Encrypting data with a DEK and storing the DEK wrapped by a KEK." },
            { term: "KMS", definition: "Key management service: a system that stores keys, performs key operations under access policy and logs their use." },
          ],
          exercise: {
            type: "match",
            title: "Pick the protection for each threat",
            prompt: "Match each threat to the control that addresses it most directly.",
            pairs: [
              ["A laptop holding the production database snapshot is stolen from a car", "Disk or volume encryption at rest"],
              ["Someone on the café Wi-Fi watches traffic between a user's browser and the API", "TLS for data in transit"],
              ["A leaked database dump must not reveal customers' bank details", "Application-level field encryption with envelope keys"],
              ["The master key must be rotated without re-encrypting 40 TB of files", "Re-wrapping DEKs under a new KEK"],
              ["An attacker swaps the encrypted email fields of two user records", "AEAD with the record ID as associated data"],
            ],
            explain:
              "Each control answers a specific adversary. Disk encryption stops physical theft, TLS stops network observers, application-level encryption stops anyone holding only the database, envelope encryption makes rotation cheap because only the small DEKs are re-wrapped, and associated data binds a ciphertext to its record so swapped fields fail to decrypt.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A company uses envelope encryption: each file has its own DEK, wrapped by a KEK in a cloud KMS. Policy requires the KEK to be rotated every year.",
              prompt: "What must be done so that no file still depends on last year's KEK?",
              options: [
                "Decrypting and re-encrypting every file with a newly generated DEK",
                "Re-wrapping each DEK under the new KEK",
                "Nothing: rotating a KEK in the KMS also updates every stored DEK",
                "Deleting the old KEK immediately so that it can never be used again",
              ],
              answer: 1,
              feedback: [
                "That would be needed if the DEKs were compromised, not for routine KEK rotation.",
                "Correct: only the small wrapped DEKs change, which is the main benefit of envelope encryption. The files themselves stay as they are.",
                "Rotation usually adds a new key version and keeps the old one for unwrapping. DEKs wrapped under the old version still depend on it until they are re-wrapped.",
                "Deleting the old KEK before re-wrapping would make every file unreadable.",
              ],
              explain: "Envelope encryption separates bulk data from the key hierarchy, so KEK rotation touches only wrapped DEKs.",
            },
            {
              type: "single",
              prompt: "Why prefer a high-level recipe such as Fernet or libsodium's secretbox over assembling AES-CTR and HMAC yourself?",
              options: [
                "High-level recipes always use longer keys than you could choose yourself",
                "It fixes the cipher, mode and authentication for you",
                "Assembling primitives yourself is fine but slower to write and to run",
                "Recipes avoid the need to store or protect any keys at all",
              ],
              answer: 1,
              feedback: [
                "Key length is similar; the benefit is that fewer decisions are left to you.",
                "Correct: well-reviewed recipes remove the decisions where most mistakes are made.",
                "Assembling primitives is where real flaws come from, such as MAC-then-encrypt ordering and nonce reuse.",
                "You still need to manage keys; recipes only handle the encryption details.",
              ],
              explain: "Use the highest-level well-reviewed API that meets your needs; fewer choices means fewer ways to get it wrong. Check what is still left to you: Fernet generates its own IV, but libsodium's C secretbox needs you to supply a fresh random nonce, although bindings such as PyNaCl can generate it.",
            },
          ],
          takeaways: [
            "Use well-reviewed libraries (libsodium, Web Crypto, Python cryptography, Node crypto) through their highest-level APIs.",
            "Envelope encryption keeps master keys in a KMS or HSM and makes rotation cheap.",
            "TLS, disk encryption and application-level encryption stop different adversaries; choose from the threat model.",
          ],
          resources: [
            { title: "MDN Web Crypto API", url: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API", note: "Browser cryptography reference, including AES-GCM and key wrapping" },
            { title: "Node.js crypto", url: "https://nodejs.org/api/crypto.html", note: "Node's cryptography module, including authenticated ciphers" },
            { title: "OWASP Cryptographic Storage Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html", note: "Guidance on algorithms, modes and key storage" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            language: "python",
            prompt: "This function encrypts database records with AES-GCM using the third-party cryptography package. Click the line that makes it unsafe.",
            code: `import os
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

def encrypt_record(key, plaintext, record_id):
    aesgcm = AESGCM(key)
    nonce = b"\\x00" * 12
    ct = aesgcm.encrypt(nonce, plaintext, record_id.encode())
    return nonce + ct`,
            answerLine: 6,
            fix: "    nonce = os.urandom(12)",
            explain: "A constant nonce means every record under this key reuses the same nonce, which leaks plaintext relationships and allows tag forgery. Generate a fresh random 96-bit nonce per encryption (within the per-key usage limit).",
          },
          {
            type: "fill",
            prompt: "AES-GCM's standard nonce length is ____ bits.",
            accept: ["96", "96 bits", "ninety-six"],
            explain: "AES-GCM uses a 96-bit (12-byte) nonce, which must never repeat under the same key.",
          },
          {
            type: "scenario",
            scenario: "A team proposes encrypting each customer's profile picture with AES-256 in ECB mode because \"AES-256 is military-grade\".",
            prompt: "What should the reviewer recommend?",
            options: [
              "Approve it: AES-256 is strong whatever the mode",
              "Use AES-128-ECB instead, because a shorter key is faster for images",
              "Use an AEAD mode such as AES-GCM with a fresh nonce per image",
              "Use ECB but encrypt each image twice with two different AES-256 keys",
            ],
            answer: 2,
            feedback: [
              "ECB preserves patterns, which is especially visible in images, and provides no integrity.",
              "Key size is not the problem; the mode is.",
              "Correct: AEAD hides patterns and detects tampering.",
              "Double ECB still encrypts equal blocks to equal blocks.",
            ],
            explain: "Choose the mode deliberately. ECB is unsuitable; AEAD is the default.",
          },
          {
            type: "multi",
            prompt: "Which statements about AEAD schemes such as AES-GCM are true? Select all that apply.",
            options: [
              "Decryption fails if the ciphertext or associated data was modified",
              "Associated data is encrypted along with the plaintext",
              "The nonce can be stored alongside the ciphertext",
              "A failed tag check should be treated as an error, returning no plaintext",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Yes: the tag covers both the ciphertext and the associated data.",
              "No: associated data is authenticated but left unencrypted.",
              "Yes: the nonce is public; it only has to be unique per key.",
              "Yes: never use plaintext from a failed decryption.",
            ],
            explain: "AEAD authenticates ciphertext and associated data, encrypts only the plaintext, and uses a public, unique nonce.",
          },
          {
            type: "order",
            prompt: "Put the steps of envelope encryption for storing a new file in order. The data key is wrapped after the file has been encrypted, and the plaintext copy is erased as the last step.",
            items: [
              "Generate a fresh data encryption key with a CSPRNG",
              "Encrypt the file with the data key using AEAD and a fresh nonce",
              "Ask the KMS to wrap the data key with the key-encryption key",
              "Store the ciphertext, nonce and wrapped data key together",
              "Erase the plaintext data key from memory",
            ],
            explain: "The data key encrypts the file, the KMS wraps the data key, everything needed for decryption (except the KEK) is stored together, and the plaintext data key is discarded.",
          },
          {
            type: "single",
            prompt: "Which adversary does full-disk encryption on a database server mainly stop?",
            options: [
              "An attacker exploiting SQL injection in the web application",
              "A database administrator running queries with valid credentials",
              "Someone who obtains the physical disk or a raw snapshot of it",
              "Malware running on the server with the operating system's privileges",
            ],
            answer: 2,
            feedback: [
              "Injection works through the running system, which decrypts transparently.",
              "An administrator with valid access sees decrypted data.",
              "Correct: storage-level encryption protects data at rest when it is outside the running system.",
              "Malware on the running server can read data the operating system decrypts.",
            ],
            explain: "Disk encryption protects against physical loss and raw copies, not against anything acting through the running system.",
          },
        ],
      },
    },
    {
      id: "public-key-crypto",
      title: "Public-key cryptography",
      summary: "How two parties agree on keys in public, how hybrid encryption combines asymmetric and symmetric cryptography, what digital signatures prove, and how to prepare for post-quantum cryptography.",
      lessons: [
        {
          id: "key-exchange-asymmetric",
          title: "Key exchange and hybrid encryption",
          objectives: [
            "Explain the intuition behind Diffie–Hellman and ECDH key agreement",
            "Compare RSA and elliptic-curve cryptography at a practical level",
            "Describe hybrid encryption and why key exchange must be authenticated",
          ],
          body: `Symmetric encryption is fast, but both sides need the same key. How do two parties who have never met agree on a key when everything they send can be read? **Public-key cryptography** (also called asymmetric cryptography) answers this with key pairs: a **private key** you keep and a **public key** you can share with anyone.

## Diffie–Hellman: agreeing on a secret in public

The **Diffie–Hellman (DH)** key exchange lets two parties compute the same shared secret while an eavesdropper who sees every message cannot. A common analogy uses paint:

1. Alice and Bob publicly agree on a common colour.
2. Each mixes in a secret colour of their own and sends the mixture to the other.
3. Each adds their own secret colour to what they received. Both end up with the same final colour.
4. An eavesdropper sees the common colour and both mixtures, but separating a mixture back into its parts is hard.

Real DH uses mathematics in which "mixing" is easy and "unmixing" is believed to be infeasible. **Elliptic-curve Diffie–Hellman (ECDH)** does the same with elliptic curves and much smaller keys. **X25519** is a widely used ECDH function. The shared secret is not used directly as a key: it is passed through a KDF such as HKDF to derive the actual encryption keys.

When both sides generate fresh **ephemeral** key pairs for each session and discard them afterwards, a later theft of a long-term key does not expose past sessions. This is **forward secrecy**, and it is why every full TLS 1.3 handshake uses ephemeral key exchange. (Resuming a session from a pre-shared key alone does not give this protection.)

:::warning Misconception: "Diffie–Hellman on its own stops interception"
Plain DH protects against an eavesdropper who only *watches*. An active attacker in the middle can run one exchange with Alice and another with Bob, and relay messages while reading them. DH must be **authenticated**: one or both sides prove who they are, usually by signing the exchange with a long-term key that is vouched for by a certificate. TLS does this; a homemade protocol often forgets.
:::

## RSA and elliptic curves

**RSA** is based on the difficulty of factoring the product of two large primes. It can encrypt small values and make signatures. Use at least 2048-bit keys; 3072-bit keys give more margin against classical attacks. No RSA key size protects data against a large future quantum computer, so data that must stay confidential for many years needs the approach in the lesson on the post-quantum transition. For encryption, RSA must use a padding scheme designed for it (OAEP); for signatures, RSA-PSS is preferred in new designs. TLS 1.3 removed RSA key transport, where the client encrypted a secret to the server's RSA key, partly because it provides no forward secrecy.

**Elliptic-curve cryptography (ECC)** offers similar security with much smaller keys, and faster key generation and signing (RSA is still quick at verifying signatures): X25519 for key agreement, and Ed25519 or ECDSA for signatures. For most new designs, elliptic-curve algorithms are the default.

## Hybrid encryption

Public-key operations are slow and limited in how much data they can process, so real systems combine both kinds of cryptography. **Hybrid encryption** to a recipient's public key works like this:

\`\`\`text
sender:    ephemeral key pair (e, E)       recipient: long-term key pair (r, R)
sender:    shared = ECDH(e, R)
sender:    key = HKDF(shared, context)
sender:    ciphertext = AEAD_encrypt(key, nonce, message)
sender  -> recipient: E, nonce, ciphertext
recipient: shared = ECDH(r, E)  -> same key -> AEAD_decrypt
\`\`\`

Public-key cryptography moves a key; symmetric AEAD protects the data. The standardised version of this pattern is called HPKE (Hybrid Public Key Encryption). As always, use a library implementation rather than wiring the steps yourself.

:::example Worked example (fictional): Heron Labs' sample uploads
Heron Labs lets partner clinics upload lab samples' metadata, encrypted so that only Heron's processing service can read it. Each upload uses hybrid encryption to the service's public key: a fresh ephemeral key pair, ECDH, HKDF and AES-GCM. The service's private key lives in an HSM. A compromise of one clinic's laptop reveals nothing about other clinics' uploads, because no shared symmetric key exists.
:::

Public-key cryptography solves key distribution, but it creates a new question: how do you know a public key really belongs to who you think? That is the job of signatures and certificates, which follow next.`,
          keyTerms: [
            { term: "Key pair", definition: "A private key kept secret and a mathematically linked public key that can be shared." },
            { term: "ECDH", definition: "Elliptic-curve Diffie–Hellman: key agreement using elliptic curves, such as X25519." },
            { term: "Forward secrecy", definition: "Compromise of a long-term key does not reveal past session keys, achieved with ephemeral key exchange." },
            { term: "Hybrid encryption", definition: "Using public-key cryptography to establish or wrap a symmetric key and symmetric AEAD to encrypt the data." },
          ],
          exercise: {
            type: "order",
            title: "Hybrid encryption to a recipient's public key",
            prompt: "Put the steps of hybrid encryption with ephemeral ECDH in the correct order, from the sender preparing a message to the recipient reading it. The sender checks who it is encrypting to before generating any keys.",
            items: [
              "The sender obtains and verifies the recipient's long-term public key",
              "The sender generates a fresh ephemeral key pair",
              "The sender computes an ECDH shared secret from its ephemeral private key and the recipient's public key",
              "The sender derives a symmetric key from the shared secret with HKDF",
              "The sender encrypts the message with AEAD and sends the ephemeral public key, nonce and ciphertext",
              "The recipient computes the same shared secret from its private key and the ephemeral public key, derives the key and decrypts",
            ],
            explain:
              "The recipient's key must be verified first, or an attacker could substitute their own. The ephemeral pair gives each message a fresh secret. ECDH produces a shared value, HKDF turns it into a proper key, AEAD protects the data, and the recipient repeats the ECDH and HKDF steps with its private key to reach the same key.",
          },
          check: [
            {
              type: "scenario",
              scenario: "Two internal services run an unauthenticated ECDH exchange over the network, derive a key and then use AES-GCM. An attacker can intercept and modify traffic between them.",
              prompt: "What can the attacker do?",
              options: [
                "Nothing, because ECDH secrets cannot be computed by an eavesdropper",
                "Run a separate exchange with each side and read all traffic",
                "Only cause errors, because AES-GCM detects any change to the traffic",
                "Recover the services' private keys by watching a few exchanges",
              ],
              answer: 1,
              feedback: [
                "That protects against passive eavesdroppers. An active attacker can substitute their own public keys.",
                "Correct: this is a man-in-the-middle. Authenticate the exchange, for example with certificates or signed keys.",
                "AES-GCM protects each leg with the keys the attacker negotiated, so the attacker can decrypt and re-encrypt.",
                "Observing exchanges does not reveal private keys; the problem is substitution.",
              ],
              explain: "Key exchange must be authenticated. Otherwise an active attacker can negotiate separate keys with each side.",
            },
            {
              type: "single",
              prompt: "Why does TLS 1.3 require ephemeral key exchange rather than encrypting a session secret to the server's long-term RSA key?",
              options: [
                "Ephemeral keys are shorter, which makes the handshake faster on mobile networks",
                "So a stolen key can't decrypt recorded past sessions",
                "Because RSA cannot encrypt a value as small as a session secret",
                "Because ephemeral keys remove the need for any certificate",
              ],
              answer: 1,
              feedback: [
                "Speed is not the main reason; the security property is.",
                "Correct: this is forward secrecy. With RSA key transport, anyone who later obtains the private key can decrypt recorded traffic.",
                "RSA can encrypt small values; that was how RSA key transport worked.",
                "Certificates are still needed to authenticate the server.",
              ],
              explain: "Ephemeral key exchange gives forward secrecy; long-term keys are used only to authenticate.",
            },
          ],
          takeaways: [
            "Diffie–Hellman and ECDH let parties agree on a secret in public; derive keys from it with a KDF.",
            "Key exchange must be authenticated, or an active attacker can sit in the middle.",
            "Hybrid encryption uses public-key cryptography to move a key and AEAD to protect the data; ephemeral keys give forward secrecy.",
          ],
          resources: [
            { title: "RFC 5869: HKDF", url: "https://www.rfc-editor.org/rfc/rfc5869", note: "How shared secrets are turned into keys" },
          ],
        },
        {
          id: "digital-signatures",
          title: "Digital signatures",
          objectives: [
            "Explain what a digital signature proves and what it does not",
            "Compare Ed25519, ECDSA and RSA-PSS and know their main pitfalls",
            "Choose between a signature and a MAC for a given situation",
          ],
          body: `A **digital signature** is created with a private key and verified with the matching public key. If verification succeeds, you know two things: the data has not changed since it was signed, and it was signed by someone holding that private key. Because anyone can verify with the public key, signatures work where a MAC cannot: one signer and many verifiers who do not share any secret.

## What a signature proves, and what it does not

A valid signature proves **integrity** and **origin from a private-key holder**. It does not prove:

- That the key belongs to who you think. You must get the public key from a trusted source or a certificate chain.
- That the signer was honest or that the content is safe. A signed installer can still contain a bug or malware if the vendor's build was compromised before signing.
- That the private key was not stolen. If an attacker has the key, their signatures are valid too.

**Non-repudiation**, the idea that a signer cannot deny signing, is only as strong as the custody of the private key: keys held in an HSM with logged access support it far better than a key file on a shared server.

## The main algorithms

- **Ed25519** is a modern elliptic-curve signature scheme. It is fast, uses small keys and signatures, and is deterministic, so it does not depend on random numbers at signing time. A good default for new designs.
- **ECDSA** (for example over the P-256 curve) is widely deployed in certificates and hardware. Each signature needs a fresh secret value; if that value is ever repeated or predictable, the private key can be recovered from the signatures. Use a library that generates it deterministically (RFC 6979) or from a sound CSPRNG.
- **RSA-PSS** is the modern padding for RSA signatures, preferred over the older PKCS#1 v1.5 scheme in new designs. Use at least 2048-bit keys.

\`\`\`text
sign(private_key, message)               -> signature
verify(public_key, message, signature)   -> true or false
\`\`\`

Libraries hash the message internally as part of signing, so you normally pass the message itself.

:::warning Misconception: "A signature and a MAC are interchangeable"
Both detect tampering, but a MAC uses one shared secret: anyone who can verify can also create valid tags. That is fine between two services you control. It is wrong for software updates, where millions of devices must verify but must never be able to sign. Use a signature whenever verifiers should not be able to produce valid data themselves.
:::

## Where signatures are used

- **Code and package signing:** operating systems, app stores and package managers verify signatures before installing.
- **Software update systems:** devices carry the vendor's public key and reject unsigned firmware.
- **Certificates:** each certificate is signed by its issuer (next module).
- **Signed tokens:** JWTs signed with Ed25519, ECDSA or RSA let many services verify a token that only the identity provider can issue.
- **Commits and releases:** signed tags and commits link source code to a maintainer's key.

| | Hash | MAC | Signature |
|---|---|---|---|
| Key | none | shared secret | private key signs, public key verifies |
| Detects accidental change | yes | yes | yes |
| Detects deliberate change | only against a trusted digest | yes | yes |
| Verifier can forge | anyone can | yes | no |

:::example Worked example (fictional): Sparrow Thermostats
Sparrow Thermostats originally protected firmware updates with an HMAC whose key was built into every device. A researcher reported through Sparrow's disclosure programme that the key could be read from one device's memory, which would let anyone sign firmware for all devices. Sparrow moved to Ed25519 signatures: devices hold only the public key, the private key lives in an HSM used by the release pipeline, and each release is signed after an approval step.
:::

### Try it on your own machine

Use the \`cryptography\` package you installed in module 3. This script signs a message, then checks the original and a changed copy:

\`\`\`python
from cryptography.exceptions import InvalidSignature
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey

private_key = Ed25519PrivateKey.generate()   # stays with the signer
public_key = private_key.public_key()        # given to every verifier

def is_valid(message, signature):
    try:
        public_key.verify(signature, message)
        return True
    except InvalidSignature:
        return False

message = b"firmware 2.4.1"
signature = private_key.sign(message)

print(len(signature))                            # 64
print(is_valid(message, signature))              # True
print(is_valid(b"firmware 2.4.2", signature))    # False
\`\`\`

The verifier needs only \`public_key\`. Now flip one byte of the signature, then verify with a different key pair's public key, and check that both are rejected. For the second test, make \`public_key\` a parameter of \`is_valid\`. Both calls should print \`False\`.

## Choosing between a MAC and a signature

The question to ask is: *who needs to verify, and should any verifier ever be able to create valid data?* If the answer to the second part is no, you need a signature.`,
          keyTerms: [
            { term: "Digital signature", definition: "A value created with a private key that anyone with the public key can verify, proving integrity and origin." },
            { term: "Ed25519", definition: "A deterministic elliptic-curve signature scheme with small keys and signatures." },
            { term: "ECDSA", definition: "An elliptic-curve signature scheme that needs a unique secret value per signature; repeating it reveals the private key." },
            { term: "RSA-PSS", definition: "The modern probabilistic padding scheme for RSA signatures." },
          ],
          exercise: {
            type: "classify",
            title: "Hash, MAC, signature or AEAD?",
            prompt: "Sort each requirement by the tool that fits it best.",
            categories: ["Hash", "MAC", "Digital signature", "Authenticated encryption"],
            items: [
              { text: "Check that a file copied between your own disks was not corrupted", category: "Hash" },
              { text: "Detect duplicate uploads by content fingerprint", category: "Hash" },
              { text: "Let your API verify that a cookie it issued has not been edited", category: "MAC" },
              { text: "Verify webhooks from a payment provider that shares a secret with you", category: "MAC" },
              { text: "Let a million devices verify firmware that only the vendor can produce", category: "Digital signature" },
              { text: "Let many services verify access tokens that only the identity provider can issue", category: "Digital signature" },
              { text: "Store customer documents so that a database dump reveals nothing and edits are detected", category: "Authenticated encryption" },
              { text: "Protect backup archives against both reading and tampering", category: "Authenticated encryption" },
            ],
            explain:
              "Use a hash when you only need to detect change against a value you already trust. Use a MAC when the parties that verify also hold the secret, such as your own API or a provider you share a key with. Use a signature when verifiers must not be able to create valid data. Use authenticated encryption when you need confidentiality and integrity together.",
          },
          check: [
            {
              type: "single",
              prompt: "Which property of ECDSA makes its implementation particularly sensitive?",
              options: [
                "It cannot sign messages longer than the key size",
                "Reusing the per-signature secret leaks the private key",
                "Its signatures must be kept secret after they are created",
                "It needs a shared secret between the signer and verifier",
              ],
              answer: 1,
              feedback: [
                "Libraries hash the message first, so message length is not a limitation.",
                "Correct: use a library that derives the value deterministically or from a sound CSPRNG. Ed25519 avoids this by design.",
                "Signatures are public; anyone can verify them.",
                "That describes a MAC. ECDSA uses a private key and a public key.",
              ],
              explain: "ECDSA's security depends on a unique, secret value per signature. Deterministic schemes and good libraries remove this risk.",
            },
            {
              type: "single",
              prompt: "A company signs releases with a key whose public half is published on the same website as the downloads. What does verifying a release signature add?",
              options: [
                "Nothing at all, since the key and the files come from the same place",
                "Protection if mirrors are tampered with but the key page is not",
                "Proof that the release contains no malware or vulnerabilities",
                "Encryption of the release so only paying customers can read it",
              ],
              answer: 1,
              feedback: [
                "It still helps: downloads are often served from mirrors and storage separate from the documentation that publishes the key, and users can pin a key they obtained earlier.",
                "Correct: a signature protects against tampering anywhere the private key is not. Publishing the key in several independent places, or pinning it, strengthens this further.",
                "Signatures prove origin and integrity, not that the content is safe.",
                "Signing does not encrypt anything.",
              ],
              explain: "Signatures move trust from every download location to the private key and the channel you got the public key from.",
            },
          ],
          takeaways: [
            "A signature proves integrity and origin from a private-key holder, not honesty or safety of the content.",
            "Prefer Ed25519 for new designs; use ECDSA and RSA-PSS through libraries that handle their pitfalls.",
            "Use a signature when verifiers must not be able to create valid data; use a MAC when they share the secret anyway.",
          ],
        },
        {
          id: "post-quantum-transition",
          title: "The post-quantum transition",
          objectives: [
            "Explain which algorithms large quantum computers would threaten and why",
            "Describe FIPS 203, 204 and 205 and the role of hybrid key exchange",
            "Plan a cryptographic inventory and crypto agility for migration",
          ],
          body: `A sufficiently large, fault-tolerant quantum computer would change which public-key algorithms are safe. Nobody can say with confidence when, or whether, such a machine will exist. The transition still needs to start now, because migrating cryptography across real systems takes years and some data must stay confidential for a long time.

## What quantum computers would break

- **Shor's algorithm** would efficiently solve the problems underneath RSA, Diffie–Hellman and elliptic-curve cryptography. That would break today's public-key encryption, key exchange (including ECDH and X25519) and signatures (RSA, ECDSA, Ed25519).
- **Grover's algorithm** gives a quadratic speed-up for searching keys. That weakens symmetric ciphers and hashes less dramatically: AES-256 and SHA-256-based constructions keep a comfortable margin, and AES-128 is generally considered adequate in practice, though some guidance prefers 256-bit keys for long-term protection.

So the urgent work is on **public-key** cryptography.

There are dates to plan against. NIST IR 8547 (October 2026) deprecates RSA, Diffie–Hellman, ECDH, ECDSA and EdDSA after 2030, and disallows them under NIST standards after 2035, whatever the key size. "Deprecated" means you may still use an algorithm but accept some risk; "disallowed" means you may not. Other countries and industries set their own dates, so check which apply to you.

## The new standards

In August 2024, NIST published three post-quantum standards:

| Standard | Algorithm | Purpose |
|---|---|---|
| FIPS 203 | **ML-KEM** (Module-Lattice-Based Key-Encapsulation Mechanism) | Establishing shared keys, replacing ECDH and RSA key transport |
| FIPS 204 | **ML-DSA** (Module-Lattice-Based Digital Signature Algorithm) | General-purpose signatures |
| FIPS 205 | **SLH-DSA** (Stateless Hash-Based Digital Signature Algorithm) | Signatures based only on hash functions, a conservative alternative |

A **key-encapsulation mechanism (KEM)** works slightly differently from DH: the sender uses the recipient's public key to produce a random shared secret plus a ciphertext that only the recipient can open. The result is used the same way, as input to a KDF.

## Harvest now, decrypt later

An adversary can record encrypted traffic today and store it until a quantum computer exists. If the session keys were agreed with ECDH, that future machine could recover them and decrypt the recording. This **harvest-now, decrypt-later** risk is why **key exchange** is being migrated first. Signatures are less urgent for past data, because forging a signature later does not change what was already verified, although long-lived keys such as root certificates and firmware-signing keys need early planning.

## Hybrid key exchange

New algorithms have had less real-world scrutiny than elliptic curves. **Hybrid key exchange** runs a classical exchange (X25519) and a post-quantum one (ML-KEM) together and combines both secrets, so the result stays secure as long as *either* holds. Hybrid X25519 + ML-KEM key exchange is already being deployed in TLS by major browsers and servers.

:::warning Misconception: "Post-quantum means we must replace AES and SHA-256 too"
Symmetric algorithms and hashes are only modestly affected. The migration is about public-key algorithms: key exchange first, then signatures. Spending effort on replacing AES-256 while your TLS endpoints still use classical-only key exchange gets the priorities backwards.
:::

## Inventory and crypto agility

You cannot migrate what you cannot find. A **cryptographic inventory** records, for each system: which algorithms and key sizes it uses, for what purpose, which library provides them, who owns it, and how long its data must stay confidential. Then you can prioritise systems that protect long-lived secrets and that use public-key key exchange.

**Crypto agility** means a system can switch algorithms without a redesign: algorithm identifiers stored with ciphertexts and signatures, configuration rather than hard-coded choices, room for larger keys and signatures (post-quantum ones are considerably bigger), and tests that run with more than one algorithm.

:::example Worked example (fictional): Ibis Insurance's first step
Ibis Insurance keeps health claims for decades. Its inventory finds TLS on public endpoints, a VPN between offices, signed PDF letters and an internal service-to-service protocol built on ECDH. It prioritises the VPN and the internal protocol, which carry long-lived data and use classical key exchange, and asks its vendors for hybrid ML-KEM support. The public TLS endpoints follow their platform providers' upgrade schedules. PDF signing goes on the roadmap with a note to check certificate size limits.
:::

Treat the post-quantum transition as ordinary engineering: inventory, prioritise by data lifetime and exposure, prefer hybrid modes during the transition, and build agility so the next change is easier.`,
          keyTerms: [
            { term: "ML-KEM", definition: "The module-lattice-based key-encapsulation mechanism standardised in FIPS 203." },
            { term: "ML-DSA", definition: "The module-lattice-based digital signature algorithm standardised in FIPS 204." },
            { term: "Harvest now, decrypt later", definition: "Recording encrypted traffic today to decrypt it once a quantum computer can break the key exchange." },
            { term: "Crypto agility", definition: "The ability to replace algorithms or key sizes without redesigning the system." },
          ],
          exercise: {
            type: "reflect",
            title: "Plan a post-quantum first step",
            prompt: `You are responsible for a fictional regional water utility. Its inventory lists: (1) public website TLS, (2) a site-to-site VPN carrying engineering drawings that stay sensitive for 20+ years, (3) firmware signing for pump controllers that stay in the field for 15 years, (4) AES-256-GCM encryption of backups, (5) a vendor-supplied telemetry protocol using ECDH that cannot be changed without the vendor.

Write a short plan: rank the five items, say what you would do first for each, and explain your reasoning using harvest-now-decrypt-later, signature versus key-exchange urgency, symmetric algorithms and crypto agility.`,
            guidance: `A strong answer prioritises by **data lifetime and the kind of algorithm**, not by how visible a system is.

- **Highest priority: the VPN (2).** It carries long-lived secrets over classical key exchange, which is exactly the harvest-now-decrypt-later risk. First step: ask the VPN vendor for hybrid (X25519 + ML-KEM) support and plan a pilot.
- **High: the vendor telemetry protocol (5).** It uses ECDH and cannot be changed in-house, so the first step is contractual: ask the vendor for a roadmap and add post-quantum support to procurement requirements. Assess how sensitive and long-lived the telemetry data is.
- **High but different: firmware signing (3).** Forgery is a future risk rather than a recording risk, but devices stay in the field for 15 years, well past NIST's 2035 date for disallowing classical signatures, and their trust anchors are hard to change. First step: check whether controllers can accept a new signature algorithm and larger signatures (ML-DSA or SLH-DSA) by update, and design for dual signatures.
- **Medium: public TLS (1).** Follow the hosting or CDN provider's hybrid key exchange rollout and keep the server software current.
- **Low: AES-256-GCM backups (4).** Symmetric encryption with 256-bit keys keeps a large margin; ensure the key wrapping uses algorithms that can be migrated.

A good answer also mentions **crypto agility**: recording algorithm identifiers, avoiding hard-coded choices and testing with larger keys.

*Example answer:* "1st: VPN, because drawings recorded today could be decrypted later; ask for hybrid ML-KEM. 2nd: telemetry vendor roadmap. 3rd: firmware signing, checking that controllers can accept ML-DSA updates before keys need replacing. 4th: TLS via our provider. Backups are fine with AES-256. Across all, record algorithms in the inventory and remove hard-coded choices."`,
          },
          check: [
            {
              type: "single",
              prompt: "Why are organisations migrating key exchange to post-quantum algorithms before signatures?",
              options: [
                "Signature algorithms are not affected by quantum computers at all",
                "Recorded traffic from classical key exchange could be decrypted later",
                "Post-quantum signature standards have not yet been published by NIST",
                "Key exchange algorithms are cheaper to replace than any signature scheme",
              ],
              answer: 1,
              feedback: [
                "Shor's algorithm would break RSA, ECDSA and Ed25519 signatures too.",
                "Correct: harvest-now-decrypt-later makes confidentiality of today's traffic a present concern; a forged signature in the future cannot change past verifications.",
                "FIPS 204 (ML-DSA) and FIPS 205 (SLH-DSA) were published in August 2024.",
                "Cost varies; the ordering is driven by the recording risk.",
              ],
              explain: "Data recorded today depends on today's key exchange. Signatures matter for the future, especially for long-lived keys.",
            },
            {
              type: "scenario",
              scenario: "A team plans to deploy ML-KEM alone, replacing X25519 entirely, as soon as their library supports it.",
              prompt: "What does current practice suggest instead?",
              options: [
                "Wait until quantum computers exist before changing anything",
                "Use hybrid key exchange that combines X25519 and ML-KEM",
                "Replace AES-256 with a post-quantum symmetric cipher first",
                "Double the X25519 key size to resist quantum attacks",
              ],
              answer: 1,
              feedback: [
                "Waiting leaves recorded traffic exposed to harvest-now-decrypt-later.",
                "Correct: hybrid exchange stays secure if either algorithm holds, which hedges against unexpected weaknesses in newer algorithms.",
                "AES-256 is not the priority; symmetric algorithms keep a large margin.",
                "Elliptic-curve key sizes do not resist Shor's algorithm by being made larger in a practical way.",
              ],
              explain: "During the transition, hybrid classical plus post-quantum key exchange is the widely deployed approach.",
            },
          ],
          takeaways: [
            "Large quantum computers would break RSA, DH and elliptic-curve cryptography; symmetric algorithms are only modestly affected.",
            "FIPS 203 (ML-KEM), FIPS 204 (ML-DSA) and FIPS 205 (SLH-DSA) were published in August 2024.",
            "Migrate key exchange first, use hybrid modes, and build a cryptographic inventory and crypto agility.",
            "Plan against NIST's dates: classical public-key algorithms are deprecated after 2030 and disallowed after 2035.",
          ],
          resources: [
            { title: "NIST IR 8547: Transition to Post-Quantum Cryptography Standards", url: "https://csrc.nist.gov/pubs/ir/8547/final", note: "Which algorithms NIST deprecates and disallows, and when" },
            { title: "FIPS 203: ML-KEM", url: "https://csrc.nist.gov/pubs/fips/203/final", note: "The module-lattice-based key-encapsulation mechanism standard" },
            { title: "FIPS 204: ML-DSA", url: "https://csrc.nist.gov/pubs/fips/204/final", note: "The module-lattice-based digital signature standard" },
            { title: "NIST Post-Quantum Cryptography project", url: "https://csrc.nist.gov/projects/post-quantum-cryptography", note: "Background, standards and migration resources" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A mobile app encrypts a 50 MB video for a recipient by splitting it into chunks and encrypting each chunk directly with the recipient's RSA public key.",
            prompt: "What design should replace it?",
            options: [
              "Use a larger RSA key so that each chunk can be bigger",
              "Hybrid: agree a key with public-key crypto, then encrypt with AEAD",
              "Sign each chunk with the sender's private key instead of encrypting it",
              "Encode the video in Base64 before RSA encryption to reduce its size",
            ],
            answer: 1,
            feedback: [
              "RSA is slow and limited in what it can encrypt; bigger keys make it slower without fixing the design.",
              "Correct: public-key cryptography establishes a key, and fast AEAD protects the bulk data with integrity.",
              "Signing gives integrity and origin, not confidentiality.",
              "Base64 makes data about a third larger and adds no protection.",
            ],
            explain: "Real systems use hybrid encryption: asymmetric for keys, symmetric AEAD for data.",
          },
          {
            type: "multi",
            prompt: "Which of these would a large, fault-tolerant quantum computer running Shor's algorithm break? Select all that apply.",
            options: [
              "RSA-3072 signatures",
              "X25519 key exchange",
              "AES-256-GCM encryption",
              "Ed25519 signatures",
              "HMAC-SHA256",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Yes: RSA relies on factoring, which Shor's algorithm solves efficiently.",
              "Yes: elliptic-curve key exchange would be broken.",
              "No: symmetric encryption is affected only by Grover's quadratic speed-up; AES-256 keeps a large margin.",
              "Yes: Ed25519 is an elliptic-curve scheme.",
              "No: HMAC-SHA256 is a symmetric construction and keeps a large margin.",
            ],
            explain: "Shor's algorithm targets the public-key problems behind RSA, DH and ECC. Symmetric primitives are only modestly affected.",
          },
          {
            type: "fill",
            prompt: "ML-KEM, the post-quantum key-encapsulation mechanism published by NIST in August 2024, is specified in FIPS ____.",
            accept: ["203", "fips 203", "FIPS203"],
            explain: "FIPS 203 specifies ML-KEM; FIPS 204 specifies ML-DSA and FIPS 205 specifies SLH-DSA.",
          },
          {
            type: "single",
            prompt: "An IoT vendor protects firmware updates with HMAC-SHA256 using one key embedded in every device. Which change addresses the core weakness?",
            options: [
              "Switch to HMAC-SHA512 for a longer tag",
              "Sign firmware in an HSM; devices hold only the public key",
              "Encrypt the HMAC key inside the firmware image",
              "Give each device model a different HMAC key instead of one key for all",
            ],
            answer: 1,
            feedback: [
              "A longer tag does not help: anyone who extracts the key from one device can still create valid tags.",
              "Correct: with signatures, devices can verify but cannot sign, so extracting a device's key gives no signing ability.",
              "The device must decrypt the key to use it, so it can still be extracted.",
              "That narrows the damage but every device of a model can still forge updates for the rest.",
            ],
            explain: "When verifiers must not be able to create valid data, use a digital signature rather than a MAC.",
          },
          {
            type: "short",
            prompt: "In two or three sentences, explain what \"forward secrecy\" means and how TLS 1.3 achieves it.",
            modelAnswer:
              "Forward secrecy means that if a long-term private key is stolen later, past sessions recorded by an attacker still cannot be decrypted. TLS 1.3 achieves it by using ephemeral (EC)DH key exchange in every full handshake and discarding the ephemeral keys afterwards; the server's long-term key is only used to sign the handshake, not to transport the session key.",
            keyPoints: [
              "Compromise of a long-term key does not expose past session keys or recorded traffic",
              "TLS 1.3 uses ephemeral Diffie–Hellman or ECDH key exchange in every full handshake",
              "The long-term key only authenticates (signs) the handshake; RSA key transport was removed",
            ],
          },
          {
            type: "single",
            prompt: "What is the main purpose of a cryptographic inventory in post-quantum planning?",
            options: [
              "To list every user who has access to cryptographic keys",
              "To map where each algorithm is used and for how long",
              "To prove to auditors that no system uses AES-128",
              "To replace every algorithm in the organisation at the same time",
            ],
            answer: 1,
            feedback: [
              "Access lists are important for key management, but the inventory is about algorithms, purposes and data lifetimes.",
              "Correct: you cannot migrate what you cannot find, and prioritisation depends on exposure and data lifetime.",
              "AES-128 is not the focus of post-quantum migration.",
              "A big-bang replacement is impractical; the inventory supports a prioritised, staged migration.",
            ],
            explain: "An inventory records algorithms, purposes, owners and data lifetimes so the riskiest systems move first.",
          },
        ],
      },
    },
    {
      id: "protocols-pki",
      title: "Protocols and PKI",
      summary: "How certificates and chains of trust work, how to configure and use TLS safely, and how to validate signed tokens, URLs and webhooks without falling for algorithm confusion or replay.",
      lessons: [
        {
          id: "certificates-and-pki",
          title: "Certificates and public key infrastructure",
          objectives: [
            "Describe the main fields of an X.509 certificate and what they assert",
            "List the checks a client performs when validating a certificate chain",
            "Explain revocation and Certificate Transparency at a conceptual level",
          ],
          body: `Public-key cryptography tells you that data was signed by *a* private key. It does not tell you whose key it is. If you connect to \`shop.example.com\` and receive a public key, how do you know it belongs to that shop and not to someone in the middle? **Public key infrastructure (PKI)** answers this with certificates and chains of trust.

## What a certificate is

An **X.509 certificate** (profiled for the internet in RFC 5280) is a signed document that binds a public key to names. Its important fields:

- **Subject Alternative Name (SAN):** the DNS names (or IP addresses) the certificate is valid for. Clients match the hostname against these names.
- **Issuer:** the certificate authority (CA) that signed it.
- **Validity period:** \`notBefore\` and \`notAfter\` dates.
- **Public key:** the key being vouched for.
- **Basic constraints:** whether the certificate belongs to a CA that may sign other certificates.
- **Key usage and extended key usage:** what the key may be used for, such as server authentication.
- **Signature:** the issuer's signature over all of the above.

## Chains of trust

Browsers and operating systems ship with a **trust store** of root CA certificates. Roots rarely sign server certificates directly. Instead, a root signs an **intermediate CA** certificate, and the intermediate signs the server's **leaf** certificate. The server sends the leaf and intermediates; the client builds a path to a root it already trusts.

\`\`\`text
leaf: shop.example.com   issued by -> Example Issuing CA 1
intermediate: Example Issuing CA 1   issued by -> Example Root CA
root: Example Root CA    (in the client's trust store)
\`\`\`

## What validation checks

For each certificate in the path, a client checks that:

1. The signature verifies with the issuer's public key.
2. The current time is within the validity period.
3. Every issuer is marked as a CA, within any path length limits.
4. The path ends at a root in the trust store.
5. The leaf's SAN matches the hostname. A wildcard such as \`*.shop.example.com\` matches exactly one extra label, such as \`cart.shop.example.com\`, but not \`a.b.shop.example.com\` or \`shop.example.com\` itself.
6. Key usage allows server authentication.

Your TLS library does all of this. Your job is to **leave it switched on** and configure the trust store correctly.

Checking whether a certificate has been **revoked** is different. Browsers have their own mechanisms, but clients such as Python and Node.js do not check revocation unless you configure it.

:::warning Misconception: "Turning off certificate verification in development is harmless"
Settings such as \`verify=False\`, \`rejectUnauthorized: false\` or a "trust all certificates" manager have a habit of reaching production through copied code and environment variables. With verification off, TLS still encrypts, but to *whoever answered*, including an interceptor. For local development, create a local CA, add it to your development trust store, and keep verification on everywhere.
:::

## Revocation and short lifetimes

If a private key is compromised, its certificate should stop being trusted before it expires. CAs publish **certificate revocation lists (CRLs)** and may run **OCSP** responders that answer "is this certificate still good?". Revocation checking has practical gaps: clients handle unavailable responders differently, and checks add latency. The industry has moved towards **shorter certificate lifetimes** with automated renewal, which limits how long a compromised certificate stays usable even if revocation is missed. Publicly trusted TLS certificates issued since 15 March 2026 can last at most 200 days. The limit falls to 100 days in March 2027 and 47 days in March 2029, so manual renewal is no longer practical.

## Certificate Transparency

**Certificate Transparency (CT)** requires publicly trusted CAs to record issued certificates in public, append-only logs, and browsers expect evidence of logging. Domain owners can monitor CT logs for certificates issued for their names that they did not request, which turns a silent mis-issuance into something detectable.

:::example Worked example (fictional): Plover Bank's internal tools
Plover Bank's internal dashboards used self-signed certificates, and staff were trained to click through warnings. A review notes that this teaches people to ignore exactly the warning that signals interception. The bank creates an internal CA whose root is distributed to managed devices, issues short-lived certificates automatically, and makes certificate warnings a reportable event instead of a routine click.
:::

The exercise below implements the core checks on simplified certificate objects. It is a teaching model of the logic: real validation is subtle and must always be done by your platform's TLS library.`,
          keyTerms: [
            { term: "X.509 certificate", definition: "A signed document, profiled in RFC 5280, binding a public key to names and other attributes." },
            { term: "Subject Alternative Name (SAN)", definition: "The certificate extension listing the DNS names or addresses a certificate is valid for." },
            { term: "Trust store", definition: "The set of root CA certificates a client trusts as anchors for validation." },
            { term: "Certificate Transparency", definition: "Public, append-only logs of issued certificates that domain owners can monitor for mis-issuance." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Validate a toy certificate chain (teaching model)",
            prompt: `Each certificate is a plain object: \`{ subject, issuer, names, notBefore, notAfter, isCA, signatureValid }\`. Dates are \`"YYYY-MM-DD"\` strings, which compare correctly as text. \`signatureValid\` stands in for real signature checking. The \`chain\` array starts with the leaf; the last element is issued by a root.

Write \`validateChain(chain, trustedRoots, hostname, now)\`, returning an array of error codes (empty if valid):

- \`"empty_chain"\` (and nothing else) if \`chain\` is empty.
- \`"name_mismatch"\` if no name in the leaf's \`names\` matches \`hostname\` (case-insensitive). A name \`*.x.example.com\` matches exactly one extra label.
- For each certificate at index \`i\`, in order: \`"not_valid_now:i"\` if \`now\` is outside \`notBefore\`..\`notAfter\`; \`"bad_signature:i"\` if \`signatureValid\` is false; \`"issuer_not_ca:i"\` if \`i > 0\` and \`isCA\` is false; \`"broken_link:i"\` if the next certificate's \`subject\` is not this certificate's \`issuer\`.
- \`"untrusted_root"\` if the last certificate's \`issuer\` is not in \`trustedRoots\`.

This models the logic only. Never write your own certificate validation for real use.`,
            starter: `function nameMatches(names, hostname) {
  return names.includes(hostname);
}

function validateChain(chain, trustedRoots, hostname, now) {
  // Accepts everything: equivalent to switching verification off
  return [];
}
`,
            solution: `function nameMatches(names, hostname) {
  const host = hostname.toLowerCase();
  return names.some((raw) => {
    const name = raw.toLowerCase();
    if (name.startsWith("*.")) {
      const suffix = name.slice(1); // ".x.example.com"
      const label = host.slice(0, host.length - suffix.length);
      return host.endsWith(suffix) && label.length > 0 && !label.includes(".");
    }
    return name === host;
  });
}

function validateChain(chain, trustedRoots, hostname, now) {
  if (chain.length === 0) return ["empty_chain"];
  const errors = [];
  if (!nameMatches(chain[0].names || [], hostname)) errors.push("name_mismatch");
  chain.forEach((cert, i) => {
    if (now < cert.notBefore || now > cert.notAfter) errors.push("not_valid_now:" + i);
    if (!cert.signatureValid) errors.push("bad_signature:" + i);
    if (i > 0 && !cert.isCA) errors.push("issuer_not_ca:" + i);
    if (i < chain.length - 1 && cert.issuer !== chain[i + 1].subject) errors.push("broken_link:" + i);
  });
  if (!trustedRoots.includes(chain[chain.length - 1].issuer)) errors.push("untrusted_root");
  return errors;
}
`,
            tests: [
              { name: "a valid chain has no errors, and wildcards match one extra label", check: "(() => { const leaf = { subject: 'shop.example.com', issuer: 'Example Issuing CA 1', names: ['shop.example.com', '*.shop.example.com'], notBefore: '2026-10-01', notAfter: '2027-01-01', isCA: false, signatureValid: true }; const mid = { subject: 'Example Issuing CA 1', issuer: 'Example Root CA', names: [], notBefore: '2024-01-01', notAfter: '2030-01-01', isCA: true, signatureValid: true }; return validateChain([leaf, mid], ['Example Root CA'], 'shop.example.com', '2026-12-16').length === 0 && validateChain([leaf, mid], ['Example Root CA'], 'Cart.Shop.example.com', '2026-12-16').length === 0; })()" },
              { name: "a wildcard does not match two extra labels", check: "(() => { const leaf = { subject: 'x', issuer: 'CA', names: ['*.shop.example.com'], notBefore: '2026-01-01', notAfter: '2027-01-01', isCA: false, signatureValid: true }; return JSON.stringify(validateChain([leaf], ['CA'], 'a.b.shop.example.com', '2026-12-16')) === JSON.stringify(['name_mismatch']); })()" },
              { name: "a wildcard matches neither the bare domain nor a longer label", check: "(() => { const leaf = { subject: 'x', issuer: 'CA', names: ['*.shop.example.com'], notBefore: '2026-01-01', notAfter: '2027-01-01', isCA: false, signatureValid: true }; return ['shop.example.com', 'evilshop.example.com'].every((h) => JSON.stringify(validateChain([leaf], ['CA'], h, '2026-12-16')) === JSON.stringify(['name_mismatch'])); })()" },
              { name: "a certificate that is not valid yet is reported", check: "(() => { const leaf = { subject: 'x', issuer: 'CA', names: ['*.shop.example.com'], notBefore: '2026-01-01', notAfter: '2027-01-01', isCA: false, signatureValid: true }; return JSON.stringify(validateChain([leaf], ['CA'], 'cart.shop.example.com', '2025-12-31')) === JSON.stringify(['not_valid_now:0']); })()" },
              { name: "an expired leaf is reported", check: "(() => { const leaf = { subject: 'x', issuer: 'CA', names: ['api.example.com'], notBefore: '2025-01-01', notAfter: '2026-01-01', isCA: false, signatureValid: true }; return JSON.stringify(validateChain([leaf], ['CA'], 'api.example.com', '2026-12-16')) === JSON.stringify(['not_valid_now:0']); })()" },
              { name: "an intermediate that is not a CA and a broken link are both reported", check: "(() => { const leaf = { subject: 'x', issuer: 'Issuing CA', names: ['api.example.com'], notBefore: '2026-01-01', notAfter: '2027-01-01', isCA: false, signatureValid: true }; const mid = { subject: 'Other CA', issuer: 'Root', names: [], notBefore: '2024-01-01', notAfter: '2030-01-01', isCA: false, signatureValid: true }; return JSON.stringify(validateChain([leaf, mid], ['Root'], 'api.example.com', '2026-12-16')) === JSON.stringify(['broken_link:0', 'issuer_not_ca:1']); })()" },
              { name: "an untrusted root and a bad signature are reported", check: "(() => { const leaf = { subject: 'x', issuer: 'Self', names: ['api.example.com'], notBefore: '2026-01-01', notAfter: '2027-01-01', isCA: false, signatureValid: false }; return JSON.stringify(validateChain([leaf], ['Example Root CA'], 'api.example.com', '2026-12-16')) === JSON.stringify(['bad_signature:0', 'untrusted_root']); })()" },
              { name: "edge case: an empty chain returns only empty_chain", check: "JSON.stringify(validateChain([], ['Example Root CA'], 'api.example.com', '2026-12-16')) === JSON.stringify(['empty_chain'])" },
            ],
            hints: [
              "For a wildcard, take the part of the hostname before the suffix and check it is non-empty and contains no dot.",
              "Check the leaf's name first, then loop over every certificate in order, then check the root.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A certificate's SAN contains only `*.example.com`. Which hostname does it validly cover?",
              options: [
                "example.com",
                "api.example.com",
                "eu.api.example.com",
                "api.example.com.example.org",
              ],
              answer: 1,
              feedback: [
                "A wildcard needs exactly one label in its place; the bare domain is not covered.",
                "Correct: the wildcard matches exactly one label to the left of example.com.",
                "This has two labels in the wildcard position, so it does not match.",
                "This hostname belongs to example.org; it only contains example.com as part of a longer name.",
              ],
              explain: "Wildcards match a single leftmost label. Cover the bare domain or deeper names explicitly.",
            },
            {
              type: "scenario",
              scenario: "A developer's script fails with a certificate error when calling an internal service that uses a certificate from the company's private CA. A colleague suggests adding `verify=False` to the request.",
              prompt: "What is the right fix?",
              options: [
                "Add verify=False, since internal traffic stays on the company network",
                "Trust the company's private root CA in the client and keep verifying",
                "Switch the call to plain HTTP to avoid certificate issues internally",
                "Add verify=False but log a warning every time the request runs",
              ],
              answer: 1,
              feedback: [
                "Internal networks are not automatically trustworthy, and disabled verification tends to spread.",
                "Correct: add the private root to the client's trust store (for example via the library's CA bundle setting) so the chain validates.",
                "Plain HTTP removes both confidentiality and integrity.",
                "A warning does not restore authentication; any interceptor would still be accepted.",
              ],
              explain: "Fix trust configuration rather than disabling validation. Verification is what makes TLS authenticate the server.",
            },
          ],
          takeaways: [
            "A certificate binds names to a public key; clients validate signatures, dates, CA flags, names and a path to a trusted root.",
            "Never disable certificate verification; add private roots to the trust store instead.",
            "Short lifetimes with automated renewal, revocation and Certificate Transparency monitoring limit the damage of mis-issued or compromised certificates.",
          ],
          resources: [
            { title: "RFC 5280: X.509 certificate and CRL profile", url: "https://www.rfc-editor.org/rfc/rfc5280", note: "The internet profile of X.509 certificates and path validation" },
            { title: "CA/Browser Forum Baseline Requirements", url: "https://github.com/cabforum/servercert/blob/main/docs/BR.md", note: "The rules for publicly trusted TLS certificates; section 6.3.2 sets the maximum lifetimes" },
          ],
        },
        {
          id: "tls-in-practice",
          title: "TLS in practice",
          objectives: [
            "Describe the TLS 1.3 handshake at a conceptual level",
            "Configure protocol versions, cipher suites, HSTS and certificate renewal",
            "Recognise insecure TLS settings in servers and clients",
          ],
          body: `**TLS** (Transport Layer Security) protects most traffic on the internet, from HTTPS to email transport and API calls. It combines everything from the previous modules: ephemeral key exchange, certificates, signatures, a KDF and AEAD. You will rarely implement TLS, but you will configure and depend on it constantly.

## The TLS 1.3 handshake, conceptually

TLS 1.3 (RFC 9846, which replaced RFC 8446 in July 2026) completes a full handshake in one round trip:

1. **ClientHello:** the client sends supported versions and cipher suites, and a **key share**: an ephemeral (EC)DH public key, often for X25519 or a hybrid post-quantum group.
2. **ServerHello:** the server picks parameters and sends its own key share. Both sides now compute the shared secret and derive handshake keys with HKDF. Everything after this point is encrypted.
3. The server sends its **certificate chain**, a **CertificateVerify** message (a signature over the handshake so far, proving it holds the private key) and a **Finished** message (a MAC over the whole handshake, so tampering with any earlier message is detected).
4. The client validates the chain and hostname, checks the signature and Finished, and sends its own Finished. Application data flows under AEAD keys derived from the shared secret.

TLS 1.3 removed many legacy options: static RSA key transport, CBC-mode suites, compression and renegotiation. All of its cipher suites use AEAD (AES-GCM or ChaCha20-Poly1305), and every full handshake with a certificate has forward secrecy. (Resuming a session from a pre-shared key without a new key exchange does not.) It also offers an optional **0-RTT** mode where a returning client sends data immediately; that early data is not forward secret and can be replayed, so only use it for requests that are safe to repeat.

## Server configuration

- **Versions:** enable TLS 1.3, and TLS 1.2 where older clients need it. Disable SSL 2.0, SSL 3.0, TLS 1.0 and TLS 1.1.
- **TLS 1.2 suites:** allow only suites with ECDHE key exchange and AEAD encryption, such as ECDHE with AES-GCM or ChaCha20-Poly1305.
- **Certificates:** use an automated protocol such as ACME (used by Let's Encrypt and others) to issue and renew certificates, and monitor expiry so a failed renewal is noticed before users are.
- **Redirect HTTP to HTTPS**, then send **HSTS**.

## HSTS

**HTTP Strict Transport Security** (RFC 6797) tells browsers to use only HTTPS for your site for a period of time, so a later visit cannot be downgraded to plain HTTP by an attacker on the network.

\`\`\`text
Strict-Transport-Security: max-age=31536000; includeSubDomains
\`\`\`

Roll out carefully: start with a short \`max-age\`, confirm every subdomain supports HTTPS, then increase it. Preloading your domain into browsers is hard to undo, so treat it as a deliberate decision.

:::warning Misconception: "We have HTTPS on the website, so our TLS is done"
Configuration drifts, certificates expire, and many connections are not browser traffic: service-to-service calls, database connections, webhooks and mobile apps. Clients matter as much as servers. A client that disables verification, accepts old protocol versions or pins the wrong certificate undoes a perfect server configuration.
:::

## Client-side mistakes to catch in review

\`\`\`javascript
// What not to do: each line disables a protection
const agent = new https.Agent({ rejectUnauthorized: false });   // accepts any certificate
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";                 // disables checks process-wide
\`\`\`

\`\`\`python
requests.get(url, verify=False)     # what not to do: accepts any certificate
\`\`\`

Search code and deployment configuration for these patterns, and treat any occurrence as a finding unless it is in a test that never touches a network you do not control.

:::example Worked example (fictional): Gannet Freight's expired certificate
Gannet Freight's tracking API went down for a morning when its certificate expired; renewal had been a calendar reminder for one person who had changed teams. The post-incident review moved issuance to ACME with automatic renewal, added monitoring that alerts 21 days before any certificate expires, and added an inventory of every endpoint and its certificate owner. The same review found a partner integration with \`rejectUnauthorized: false\`, which was fixed by installing the right intermediate certificate on the partner-facing server.
:::

Good TLS is mostly operations: sensible defaults, automation, monitoring and refusing shortcuts in client code.`,
          keyTerms: [
            { term: "Key share", definition: "The ephemeral public key a TLS 1.3 client or server sends for key exchange." },
            { term: "CertificateVerify", definition: "The TLS 1.3 message in which the server signs the handshake transcript to prove it holds the certificate's private key." },
            { term: "HSTS", definition: "HTTP Strict Transport Security (RFC 6797): a header telling browsers to use only HTTPS for a site." },
            { term: "ACME", definition: "An automated protocol for requesting and renewing certificates, used by Let's Encrypt and other CAs." },
          ],
          exercise: {
            type: "classify",
            title: "Keep or fix?",
            prompt: "A team pastes its TLS settings and code snippets for review. Sort each into settings to keep and settings that need fixing.",
            categories: ["Keep", "Fix"],
            items: [
              { text: "TLS 1.3 enabled, with TLS 1.2 allowed for older clients", category: "Keep" },
              { text: "TLS 1.2 suites limited to ECDHE with AES-GCM or ChaCha20-Poly1305", category: "Keep" },
              { text: "Strict-Transport-Security: max-age=31536000; includeSubDomains, after checking all subdomains", category: "Keep" },
              { text: "Certificates issued and renewed automatically with ACME, with expiry monitoring", category: "Keep" },
              { text: "TLS 1.0 and TLS 1.1 left enabled \"for compatibility\"", category: "Fix" },
              { text: "A Node.js service sets NODE_TLS_REJECT_UNAUTHORIZED=0 in production", category: "Fix" },
              { text: "Certificate renewal depends on one person's calendar reminder", category: "Fix" },
              { text: "A TLS 1.2 suite using static RSA key exchange with CBC mode", category: "Fix" },
            ],
            explain:
              "Keep modern versions, ECDHE with AEAD, carefully rolled-out HSTS and automated renewal. Fix old protocol versions, disabled certificate verification, manual single-person renewal, and suites without forward secrecy or AEAD, which TLS 1.3 removed for good reasons.",
          },
          check: [
            {
              type: "single",
              prompt: "In the TLS 1.3 handshake, what does the server's CertificateVerify message prove?",
              options: [
                "That the certificate has not been revoked by its certificate authority",
                "That the server holds the private key for the certificate it sent",
                "That the client's certificate is valid for mutual TLS",
                "That the cipher suite chosen is the strongest one available",
              ],
              answer: 1,
              feedback: [
                "Revocation is checked separately, through CRLs, OCSP or short certificate lifetimes.",
                "Correct: the server signs the handshake transcript with the certificate's private key, which an impostor without the key cannot do.",
                "Client certificates are optional and have their own messages; CertificateVerify from the server concerns the server's key.",
                "Cipher suite choice is negotiated in the hellos; CertificateVerify is about key possession.",
              ],
              explain: "Presenting a certificate is easy; proving possession of its private key by signing the transcript is what authenticates the server.",
            },
            {
              type: "scenario",
              scenario: "A team enables TLS 1.3 0-RTT so returning mobile users load faster. One endpoint it applies to is `POST /transfers`, which moves money between accounts.",
              prompt: "What is the concern?",
              options: [
                "0-RTT data is sent without any encryption",
                "Early data can be replayed, so a transfer could run twice",
                "0-RTT disables certificate validation for returning clients",
                "0-RTT forces the connection back to TLS 1.2",
              ],
              answer: 1,
              feedback: [
                "Early data is encrypted, using keys from a previous session.",
                "Correct: 0-RTT data lacks replay protection, so only accept it for requests that are safe to repeat, or reject it for state-changing endpoints.",
                "The server was authenticated in the earlier session; 0-RTT does not switch validation off.",
                "0-RTT is a TLS 1.3 feature; it does not downgrade the version.",
              ],
              explain: "Limit 0-RTT to idempotent requests and add application-level replay protection where it matters.",
            },
          ],
          takeaways: [
            "TLS 1.3 uses ephemeral key exchange, certificate-based authentication and AEAD in a one-round-trip handshake.",
            "Allow TLS 1.3 and modern TLS 1.2 only, automate certificate renewal and roll out HSTS carefully.",
            "Client settings matter: never disable certificate verification, and treat 0-RTT data as replayable.",
          ],
          resources: [
            { title: "RFC 9846: TLS 1.3", url: "https://www.rfc-editor.org/rfc/rfc9846", note: "The current TLS 1.3 specification" },
            { title: "RFC 6797: HSTS", url: "https://www.rfc-editor.org/rfc/rfc6797", note: "HTTP Strict Transport Security" },
            { title: "OWASP Transport Layer Security Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html", note: "Practical TLS configuration guidance" },
            { title: "Let's Encrypt documentation", url: "https://letsencrypt.org/docs/", note: "Automated certificate issuance and renewal with ACME" },
          ],
        },
        {
          id: "tokens-and-signed-data",
          title: "Signed tokens, URLs and replay protection",
          objectives: [
            "Validate JWTs with algorithm pinning and claim checks following RFC 8725",
            "Design HMAC-signed URLs with expiry",
            "Apply timestamps and nonces to prevent replay",
          ],
          body: `Many systems hand out signed data that comes back later: access tokens, password-reset links, download URLs, webhook calls. The cryptography is the easy part. The mistakes are in what the verifier trusts.

## JWTs in one paragraph

A **JSON Web Token (JWT)**, defined in RFC 7519, is three Base64url-encoded parts joined by dots: a **header** (which names the algorithm, \`alg\`, and often a key ID, \`kid\`), a **payload** of claims, and a **signature**. Signed JWTs use the JWS format. Common claims are \`iss\` (issuer), \`sub\` (subject), \`aud\` (audience), \`exp\` (expiry), \`nbf\` (not before) and \`iat\` (issued at). The payload is only encoded, not encrypted: anyone holding the token can read it.

## RFC 8725: what the verifier must do

The JWT Best Current Practices (RFC 8725) exist because many libraries once trusted the token to tell them how to verify it.

- **Pin the algorithm.** The verifier decides which algorithm each key uses. Never let the header choose. Reject \`alg: "none"\` outright.
- **Avoid algorithm confusion.** If a verifier accepts both HMAC and RSA algorithms, an attacker may present a token "signed" with HMAC using the server's *public* RSA key as the HMAC secret. Binding each key to one algorithm prevents this.
- **Validate claims:** \`iss\` is the issuer you expect, \`aud\` includes your service, \`exp\` is in the future, and \`nbf\` (if present) is not in the future, with a small leeway for clock skew.
- **Keep lifetimes short** and use refresh tokens or re-authentication for longer sessions.
- **Do not put secrets in the payload.**

\`\`\`python
# Using a maintained JWT library: pass the expected algorithm explicitly
claims = jwt.decode(
    token,
    issuer_public_key,
    algorithms=["ES256"],          # pinned; never taken from the token header
    audience="api.example.com",
    issuer="https://id.example.com",
)
\`\`\`

:::warning Misconception: "The signature checked out, so the token is good"
A valid signature only says the issuer made the token. A token issued for a different service (\`aud\`), one that expired last week, or one from a test issuer can carry a perfectly valid signature. Signature verification and claim validation are separate steps, and you need both.
:::

## HMAC-signed URLs

To let someone download a private file without logging in, issue a URL that carries an expiry and a MAC:

\`\`\`text
https://files.example.com/download/report-77.pdf?expires=1765900000&sig=3f9a...
sig = HMAC-SHA256(key, "GET\\n/download/report-77.pdf\\n1765900000")
\`\`\`

The server recomputes the MAC over the method, path and expiry, compares in constant time and checks the expiry. Everything that affects the decision is inside the MAC; otherwise someone could change the path or extend the expiry. Keep expiry short, because anyone holding the URL can use it until then. If you need to revoke one link early, add a random link ID inside the MAC and check it against a server-side record; without it, two links to the same file with the same expiry are identical.

## Replay protection

A signed message stays valid every time it is sent. To stop **replay**, combine:

- A **timestamp** inside the signed data, with a short acceptance window.
- A **nonce** or unique ID inside the signed data, recorded by the receiver until the timestamp window has passed, so a second copy is rejected.
- **Idempotent processing**, so a duplicate that slips through causes no harm, for example by keying payments on a unique request ID.

:::example Worked example (fictional): Bittern Tickets
Bittern Tickets' mobile app received JWTs from the company's identity provider. Its API verified signatures with a library call that read the algorithm from the token header and accepted any audience. A review found that tokens issued for the company's low-risk events app were accepted by the ticketing API. The fix pinned \`ES256\` for the identity provider's key ID, required \`aud\` to be the ticketing API, reduced token lifetime to ten minutes and added a refresh flow.
:::

The exercise asks you to implement the claim checks as pure logic. In production, a maintained library performs signature verification with your pinned algorithm, and you configure it to enforce these claims.`,
          keyTerms: [
            { term: "JWT", definition: "JSON Web Token (RFC 7519): a compact, Base64url-encoded set of claims, usually signed." },
            { term: "Algorithm pinning", definition: "The verifier fixes which algorithm each key uses instead of trusting the token header." },
            { term: "Audience (aud)", definition: "The JWT claim naming the services a token is intended for." },
            { term: "Nonce (replay protection)", definition: "A unique value in a signed message that the receiver remembers so a repeat is rejected." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Enforce JWT header and claim rules",
            prompt: `Assume a maintained library has already verified the signature **using the pinned algorithm**. Write \`checkToken(header, claims, policy, now)\` that enforces the remaining rules and returns an array of problem codes in this order (empty if acceptable). Times are Unix seconds.

- \`"alg_not_allowed"\` if \`header.alg\` is not exactly \`policy.alg\` (this also rejects \`"none"\`).
- \`"wrong_issuer"\` if \`claims.iss !== policy.issuer\`.
- \`"wrong_audience"\` if \`claims.aud\` (a string **or** an array of strings) has no entry exactly equal to \`policy.audience\`.
- \`"expired"\` if \`claims.exp\` is missing or \`now >= claims.exp + policy.leeway\`.
- \`"not_yet_valid"\` if \`claims.nbf\` is present and \`now < claims.nbf - policy.leeway\`.
- \`"lifetime_too_long"\` if \`claims.iat\` is present and \`claims.exp - claims.iat > policy.maxLifetime\`.

All tokens in the tests are synthetic objects.`,
            starter: `function checkToken(header, claims, policy, now) {
  const problems = [];
  // Trusts the header and checks only expiry
  if (now > claims.exp) problems.push("expired");
  return problems;
}
`,
            solution: `function checkToken(header, claims, policy, now) {
  const problems = [];
  if (header.alg !== policy.alg) problems.push("alg_not_allowed");
  if (claims.iss !== policy.issuer) problems.push("wrong_issuer");
  const aud = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
  if (!aud.includes(policy.audience)) problems.push("wrong_audience");
  if (typeof claims.exp !== "number" || now >= claims.exp + policy.leeway) problems.push("expired");
  if (typeof claims.nbf === "number" && now < claims.nbf - policy.leeway) problems.push("not_yet_valid");
  if (typeof claims.iat === "number" && claims.exp - claims.iat > policy.maxLifetime) problems.push("lifetime_too_long");
  return problems;
}
`,
            tests: [
              { name: "a well-formed token passes", check: "checkToken({ alg: 'ES256', kid: 'idp-1' }, { iss: 'https://id.example.com', aud: 'api.example.com', iat: 1000, exp: 1600 }, { alg: 'ES256', issuer: 'https://id.example.com', audience: 'api.example.com', leeway: 30, maxLifetime: 900 }, 1200).length === 0" },
              { name: "alg none is rejected", check: "checkToken({ alg: 'none' }, { iss: 'https://id.example.com', aud: 'api.example.com', iat: 1000, exp: 1600 }, { alg: 'ES256', issuer: 'https://id.example.com', audience: 'api.example.com', leeway: 30, maxLifetime: 900 }, 1200).includes('alg_not_allowed')" },
              { name: "an HMAC algorithm is rejected when the policy pins ES256 (algorithm confusion)", check: "JSON.stringify(checkToken({ alg: 'HS256' }, { iss: 'https://id.example.com', aud: 'api.example.com', iat: 1000, exp: 1600 }, { alg: 'ES256', issuer: 'https://id.example.com', audience: 'api.example.com', leeway: 30, maxLifetime: 900 }, 1200)) === JSON.stringify(['alg_not_allowed'])" },
              { name: "audience may be an array; a token for another service is rejected", check: "checkToken({ alg: 'ES256' }, { iss: 'https://id.example.com', aud: ['events.example.com', 'api.example.com'], iat: 1000, exp: 1600 }, { alg: 'ES256', issuer: 'https://id.example.com', audience: 'api.example.com', leeway: 30, maxLifetime: 900 }, 1200).length === 0 && JSON.stringify(checkToken({ alg: 'ES256' }, { iss: 'https://id.example.com', aud: 'events.example.com', iat: 1000, exp: 1600 }, { alg: 'ES256', issuer: 'https://id.example.com', audience: 'api.example.com', leeway: 30, maxLifetime: 900 }, 1200)) === JSON.stringify(['wrong_audience'])" },
              { name: "a string audience must match exactly, not as a substring", check: "JSON.stringify(checkToken({ alg: 'ES256' }, { iss: 'https://id.example.com', aud: 'api.example.com.other.test', iat: 1000, exp: 1600 }, { alg: 'ES256', issuer: 'https://id.example.com', audience: 'api.example.com', leeway: 30, maxLifetime: 900 }, 1200)) === JSON.stringify(['wrong_audience'])" },
              { name: "expiry respects leeway, and a missing exp is treated as expired", check: "checkToken({ alg: 'ES256' }, { iss: 'https://id.example.com', aud: 'api.example.com', exp: 1600 }, { alg: 'ES256', issuer: 'https://id.example.com', audience: 'api.example.com', leeway: 30, maxLifetime: 900 }, 1620).length === 0 && checkToken({ alg: 'ES256' }, { iss: 'https://id.example.com', aud: 'api.example.com', exp: 1600 }, { alg: 'ES256', issuer: 'https://id.example.com', audience: 'api.example.com', leeway: 30, maxLifetime: 900 }, 1630).includes('expired') && checkToken({ alg: 'ES256' }, { iss: 'https://id.example.com', aud: 'api.example.com' }, { alg: 'ES256', issuer: 'https://id.example.com', audience: 'api.example.com', leeway: 30, maxLifetime: 900 }, 1200).includes('expired')" },
              { name: "edge case: wrong issuer, future nbf and an over-long lifetime are all reported in order", check: "JSON.stringify(checkToken({ alg: 'ES256' }, { iss: 'https://test-id.example.com', aud: 'api.example.com', nbf: 5000, iat: 1000, exp: 90000 }, { alg: 'ES256', issuer: 'https://id.example.com', audience: 'api.example.com', leeway: 30, maxLifetime: 900 }, 1200)) === JSON.stringify(['wrong_issuer', 'not_yet_valid', 'lifetime_too_long'])" },
            ],
            hints: [
              "Normalise aud with Array.isArray(claims.aud) ? claims.aud : [claims.aud]. Calling includes on a string would accept a partial match.",
              "Check typeof claims.exp === 'number' before comparing, so a missing exp counts as expired.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "An API verifies JWT signatures correctly but never checks the `aud` claim. What can go wrong?",
              options: [
                "Tokens become readable by anyone who intercepts them",
                "A valid token issued for a different service can be used against this API",
                "The issuer's private key can be recovered from the token",
                "Tokens will be rejected after the signing key rotates",
              ],
              answer: 1,
              feedback: [
                "JWT payloads are readable anyway; the audience check is about where a token may be used.",
                "Correct: tokens from the same issuer for other services carry valid signatures, so the audience check is what keeps them out.",
                "Skipping a claim check does not expose the signing key.",
                "Key rotation is handled by key IDs and published keys; it is unrelated to aud.",
              ],
              explain: "Signature checks prove who issued a token; claim checks decide whether this service should accept it.",
            },
            {
              type: "single",
              prompt: "A signed download URL includes `expires` and `sig`, but the server computes the HMAC over the path only. What is the flaw?",
              options: [
                "The URL is too long for some browsers to handle",
                "Anyone with the URL can extend the expiry",
                "HMAC cannot be used for URLs because they are public",
                "The server should encrypt the path rather than sign it",
              ],
              answer: 1,
              feedback: [
                "Length is not a security problem here.",
                "Correct: every value the server relies on, including the expiry and method, must be inside the MAC.",
                "HMAC is a standard way to sign URLs; the key stays on the server.",
                "Encryption would not stop the expiry being changed; integrity is what is needed.",
              ],
              explain: "Cover every security-relevant field with the MAC, or an attacker can change the ones that are not covered.",
            },
          ],
          takeaways: [
            "Pin the expected algorithm per key, reject none, and validate iss, aud, exp and nbf with a small leeway.",
            "Keep token lifetimes short and never put secrets in a JWT payload.",
            "Sign every field a decision depends on, and combine timestamps, nonces and idempotency to stop replay.",
          ],
          resources: [
            { title: "RFC 7519: JSON Web Token", url: "https://www.rfc-editor.org/rfc/rfc7519", note: "The JWT specification" },
            { title: "RFC 8725: JWT Best Current Practices", url: "https://www.rfc-editor.org/rfc/rfc8725", note: "Algorithm pinning, claim validation and other verifier requirements" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            language: "javascript",
            prompt: "This Node.js code creates an HTTPS agent for calls to a partner API. Click the line that removes a security protection.",
            code: `const https = require("https");

const agent = new https.Agent({
  keepAlive: true,
  rejectUnauthorized: false,
  minVersion: "TLSv1.2",
});`,
            answerLine: 5,
            fix: "  rejectUnauthorized: true,",
            explain: "rejectUnauthorized: false accepts any certificate, so an interceptor can impersonate the partner. Keep verification on and supply the correct CA if the partner uses a private CA.",
          },
          {
            type: "scenario",
            scenario: "During a review you find that an API's JWT verification passes the algorithm from each token's header to the library, and the library supports both RS256 and HS256 with the same configured key.",
            prompt: "What is the main risk?",
            options: [
              "Algorithm confusion: forged HS256 tokens keyed with the RSA public key",
              "Performance: verifying two kinds of algorithm doubles CPU use under load",
              "Tokens signed with RS256 will no longer verify after key rotation",
              "The payload of each token will be exposed in plain text to clients",
            ],
            answer: 0,
            feedback: [
              "Correct: the public key is public, so if the verifier accepts HS256 with it, anyone can make valid-looking tokens. Pin RS256 for that key.",
              "Performance is not the concern; forgery is.",
              "Rotation is handled with key IDs; this is about trusting the header.",
              "JWT payloads are readable by design; that is not the new risk here.",
            ],
            explain: "RFC 8725 requires verifiers to pin algorithms per key instead of trusting the token header.",
          },
          {
            type: "multi",
            prompt: "Which checks does a client perform when validating a server's certificate chain? Select all that apply.",
            options: [
              "Each signature verifies with the issuer's public key",
              "The leaf's Subject Alternative Name matches the hostname",
              "The server's IP address is in the same country as the client",
              "Each issuer certificate is marked as a CA",
              "The chain ends at a root in the client's trust store",
            ],
            answers: [0, 1, 3, 4],
            feedback: [
              "Yes: signatures link each certificate to its issuer.",
              "Yes: without the name check, a valid certificate for another site would be accepted.",
              "No: location is not part of certificate validation.",
              "Yes: only CA certificates may sign other certificates.",
              "Yes: trust must be anchored in a root the client already trusts.",
            ],
            explain: "Path validation checks signatures, validity, CA constraints, a trusted anchor and the hostname.",
          },
          {
            type: "fill",
            prompt: "The HTTP response header that tells browsers to use only HTTPS for a site is called ____.",
            accept: ["Strict-Transport-Security", "strict transport security", "HSTS", "Strict-Transport-Security header", "HTTP Strict Transport Security", "HTTP Strict Transport Security (HSTS)"],
            explain: "Strict-Transport-Security (HSTS, RFC 6797) prevents later visits being downgraded to HTTP.",
          },
          {
            type: "order",
            prompt: "Put these steps of a TLS 1.3 handshake in order.",
            items: [
              "The client sends ClientHello with supported versions and an ephemeral key share",
              "The server replies with ServerHello and its own key share",
              "Both sides derive handshake keys from the shared secret",
              "The server sends its certificate, CertificateVerify and Finished, encrypted",
              "The client validates the certificate and signature, then sends its Finished",
            ],
            explain: "Key shares are exchanged first, so the server's certificate and proof of key possession are already encrypted; the client validates them before finishing.",
          },
          {
            type: "single",
            prompt: "Which combination best protects a webhook endpoint against replayed requests?",
            options: [
              "HTTPS alone, since an attacker cannot read the request in transit",
              "A signed timestamp, a short window and a record of event IDs",
              "Rejecting requests whose body is identical to the previous request",
              "Requiring the sender's IP address to match a list of known ranges",
            ],
            answer: 1,
            feedback: [
              "TLS protects transit, but a request captured at an endpoint or log can be resent.",
              "Correct: the signed timestamp limits the window, and remembering IDs stops repeats inside it.",
              "Only comparing with the previous request misses replays that arrive later or interleaved.",
              "IP allowlists can help, but they do not prevent replay from an allowed range or a compromised sender.",
            ],
            explain: "Replay protection needs signed freshness information and a record of what has already been accepted.",
          },
        ],
      },
    },
    {
      id: "keys-and-review",
      title: "Key management and review",
      summary: "The key management lifecycle and key-compromise response, the catalogue of common cryptographic failures, and a method for reviewing cryptographic designs.",
      lessons: [
        {
          id: "key-management-lifecycle",
          title: "The key management lifecycle",
          objectives: [
            "Describe the stages of a key's life, following NIST SP 800-57",
            "Choose where keys live: KMS, HSM, secrets manager or never in code",
            "Plan rotation and a key-compromise response",
          ],
          body: `Strong algorithms are only as safe as their keys. Most real cryptographic incidents are key incidents: a key committed to a repository, a key shared by every environment, a key nobody can rotate because nobody knows what depends on it. NIST SP 800-57 Part 1 is the standard reference for managing keys through their whole life.

## The lifecycle

1. **Generation.** Create keys with a CSPRNG, ideally inside a key management service (KMS) or hardware security module (HSM) so the key material never exists in application memory or files at all.
2. **Distribution and registration.** Record each key in an inventory: its identifier, purpose, algorithm, owner, where it is used and its cryptoperiod. Grant use of the key to specific services, not copies of it.
3. **Storage.** Keep keys out of source code, container images and plain configuration files. Use a KMS or HSM for long-term keys and a secrets manager for application secrets, with access control and audit logging.
4. **Use.** One key, one purpose. Do not use the same key for encryption and MAC, for production and testing, or for two unrelated applications. Separate keys limit the damage of any single compromise.
5. **Rotation.** Replace keys at the end of their **cryptoperiod**, the time span for which a key is authorised for use, and after any suspicion of compromise.
6. **Revocation and deactivation.** Stop a key from being used to protect new data. It may still be needed to decrypt or verify existing data.
7. **Destruction.** When nothing depends on a key any more, destroy it and record that you did. Remember backups and caches.

## Cryptoperiods in practice

SP 800-57 distinguishes the period in which a key may *apply* protection (encrypt, sign) from the longer period in which it may *process* already-protected data (decrypt, verify). Rotation therefore usually looks like this: a new key version becomes active for new data; old versions remain available for decryption only; data is gradually re-encrypted or re-wrapped; then the old version is destroyed. Envelope encryption (module 3) makes this cheap, because only wrapped data keys need to change.

Store a **key identifier** with every ciphertext, signature and token. Without it, a verifier cannot tell which key to use, and rotation becomes a risky big-bang change.

:::warning Misconception: "Keys in environment variables are secure"
Environment variables are better than keys in source code, but they leak easily: into crash dumps, debug pages, child processes and logs that print the environment. They also make rotation and audit hard. Prefer fetching secrets at runtime from a secrets manager or calling a KMS to use a key without ever seeing it, and treat environment variables as a transport, not a vault.
:::

## Separation of duties and audit

Keys that protect very sensitive data deserve controls on the people as well as the software: administrators who manage the KMS should not also be able to read the data, key deletion should require approval, and every use of a key should be logged. The KMS audit log is often the best evidence after an incident of what a stolen credential actually did.

## Key-compromise response

Plan the response before you need it. When a key is suspected compromised:

- **Scope it.** Use the inventory to find what the key protects, which systems use it and since when it may have been exposed.
- **Contain.** Disable or revoke the key for new operations; revoke any certificates for it; rotate dependent credentials.
- **Replace.** Generate a new key and deploy it, using the key ID to switch over without breaking verifiers.
- **Recover.** Re-encrypt or re-sign data, invalidate tokens and sessions issued under the old key, and decide which old signatures can still be trusted. If a key-encryption key leaked, treat the data keys it wrapped as exposed: generate new data keys and re-encrypt the data. Re-wrapping alone is not enough, because an attacker with the leaked key and an old copy of the wrapped data keys can still unwrap them.
- **Assess and notify.** Work out what data or actions the exposure enabled, and involve legal and privacy teams on notification duties, which depend on jurisdiction.
- **Learn.** Fix the root cause, such as a key in a repository or an over-broad permission.

:::example Worked example (fictional): Curlew Analytics' leaked signing key
A developer at Curlew Analytics pushed a branch containing the production JWT signing key, and secret scanning flagged it within the hour. Because tokens carried a \`kid\` and the identity service supported two active keys, the team generated a new key in the KMS, published it, switched signing to it, and then removed the old key from the published key set, which invalidated all tokens signed with it. Users had to log in again; no data was re-encrypted, because the key was only used for signing. The review moved token signing into the KMS so the private key could not be exported again.
:::

Good key management is mostly preparation: an inventory, keys that never leave a KMS, key IDs everywhere and a rehearsed rotation.`,
          keyTerms: [
            { term: "Cryptoperiod", definition: "The time span during which a specific key is authorised for use." },
            { term: "HSM", definition: "Hardware security module: tamper-resistant hardware that generates and uses keys without exposing them." },
            { term: "Key identifier", definition: "A label stored with ciphertexts, signatures and tokens that says which key version to use." },
            { term: "Key compromise", definition: "Any situation in which a key may have been disclosed to or used by an unauthorised party." },
          ],
          exercise: {
            type: "order",
            title: "A key's life from creation to destruction",
            prompt: "Put the stages of a data-encryption key's life in order, following the lifecycle in NIST SP 800-57.",
            items: [
              "Generate the key with a CSPRNG inside a KMS or HSM",
              "Register it in the inventory and grant use only to the authorised services",
              "Use it to protect new data during its cryptoperiod",
              "Rotate: a new key version protects new data and the old one only decrypts",
              "Re-encrypt or re-wrap remaining data under the new key version",
              "Destroy the old key once nothing depends on it, and record the destruction",
            ],
            explain:
              "Keys are generated securely, recorded and scoped before use, used only within their cryptoperiod, then rotated so they stop protecting new data while still decrypting old data. Only after data has moved to the new key is the old key destroyed; destroying it earlier would make data unrecoverable.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A security team wants to rotate the key that encrypts customer files. Ciphertexts were stored without any key identifier, and three services decrypt them.",
              prompt: "What is the biggest obstacle, and how should future ciphertexts be stored?",
              options: [
                "Ciphertexts were never encrypted with AEAD, so rotation must wait for a new algorithm",
                "Verifiers cannot tell which key to use; store a key ID with each ciphertext",
                "Rotation always requires destroying the old key first, so the files must be deleted",
                "The three services must be merged into one before any key can be rotated",
              ],
              answer: 1,
              feedback: [
                "The algorithm is not the obstacle described; the missing identifier is.",
                "Correct: with key IDs, old and new key versions can coexist while data is migrated.",
                "The old key stays available for decryption until data is re-encrypted; destroying it first loses data.",
                "Several services can share access to a key version; merging them is unnecessary.",
              ],
              explain: "Key identifiers make gradual rotation possible: new data uses the new key, old data is decrypted with the old key until it is migrated.",
            },
            {
              type: "single",
              prompt: "Why should the same key not be used both to encrypt data and to compute MACs?",
              options: [
                "Using a key for two purposes makes it run more slowly",
                "To contain compromises and avoid key reuse risks",
                "AES keys are physically unable to compute an HMAC",
                "It is fine, as long as the key is 256 bits long",
              ],
              answer: 1,
              feedback: [
                "Performance is not the reason.",
                "Correct: one key per purpose is a basic key management rule; derive separate keys with HKDF if they share a root.",
                "Any byte string can be an HMAC key; the problem is security, not capability.",
                "Length does not remove the risks of mixing purposes.",
              ],
              explain: "Separate keys per purpose and per environment contain compromises and avoid cross-protocol weaknesses.",
            },
          ],
          takeaways: [
            "Generate keys in a KMS or HSM, register them in an inventory, and give each key one purpose.",
            "Rotate within cryptoperiods using key IDs: new keys protect new data while old keys only decrypt until data migrates.",
            "Prepare a key-compromise response: scope, contain, replace, recover, assess and learn.",
          ],
          resources: [
            { title: "NIST SP 800-57 Part 1 Rev. 5", url: "https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final", note: "Key management recommendations, including cryptoperiods and key states" },
            { title: "OWASP Key Management Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Key_Management_Cheat_Sheet.html", note: "Practical key management guidance for developers" },
            { title: "OWASP Secrets Management Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html", note: "Storing, rotating and auditing application secrets" },
          ],
        },
        {
          id: "common-crypto-failures",
          title: "Common cryptographic failures",
          objectives: [
            "Recognise the failures grouped under OWASP Top 10:2025 A04 Cryptographic Failures",
            "Explain why each failure is dangerous and what the fix is",
            "Use a review checklist to find these failures in code",
          ],
          body: `OWASP Top 10:2025 lists **A04 Cryptographic Failures**: weaknesses where sensitive data is exposed or systems are compromised because cryptography is missing, weak or misused. You have met each of these failures in earlier modules. This lesson pulls them into one catalogue you can use in reviews.

## The catalogue

| Failure | Why it is dangerous | Fix |
|---|---|---|
| Hard-coded keys and secrets | Anyone with the code, a binary or a container image has the key, and it cannot be rotated without a release | KMS or secrets manager, secret scanning, rotation |
| ECB mode | Identical blocks give identical ciphertext, leaking structure | AEAD such as AES-GCM |
| Nonce or IV reuse | Reveals plaintext relationships and, in GCM, enables forgery | Random 96-bit nonces within limits, safe counters, or XChaCha20-Poly1305 |
| Weak randomness | Predictable keys, tokens and nonces | The operating system's CSPRNG |
| Homemade algorithms or protocols | No public analysis; subtle flaws are likely | Vetted libraries and standard protocols |
| \`==\` for MAC or token comparison | Timing differences can leak how much matched | Constant-time comparison |
| Disabled certificate validation | TLS encrypts to whoever answers, including an interceptor | Keep verification on; fix trust stores |
| Fast hashes for passwords | Offline guessing runs at full speed | Argon2id, scrypt, bcrypt or high-cost PBKDF2 |
| Deprecated algorithms (MD5, SHA-1, DES, RC4, TLS 1.0/1.1) | Known practical weaknesses | SHA-256/SHA-3, AES, TLS 1.2+ |
| Encryption without authentication | Ciphertext can be modified undetected | AEAD |
| Unpinned JWT algorithms, \`alg: none\` | Forged tokens accepted | Pin algorithms per key; validate claims |
| Missing encryption in transit or at rest | Data readable on the network or from stolen storage | TLS everywhere; storage and field-level encryption |

## A review checklist

When you review code or configuration, these searches find many failures quickly:

\`\`\`text
ECB | MODE_ECB | Math.random | random.random | random.choice
md5 | sha1 | DES | RC4
verify=False | rejectUnauthorized: false | NODE_TLS_REJECT_UNAUTHORIZED | InsecureSkipVerify
== signature | == hmac | == token
"alg": "none" | algorithms taken from the header
-----BEGIN PRIVATE KEY----- | key = b" | SECRET = "
iv = b"\\x00" | nonce = 0 | static IV
\`\`\`

A match is not automatically a bug: MD5 used as a cache key for non-adversarial data may be acceptable, and test fixtures can contain dummy keys. Each match needs a judgement, recorded in the review.

:::warning Misconception: "Cryptographic failures are about choosing a strong enough algorithm"
Weak algorithms are only one row in the table. Most findings in real reviews are about *use*: where keys live, how nonces are generated, how values are compared, whether verification is switched on and whether sensitive data is encrypted at all. A design using AES-256 everywhere can still fail on every other row.
:::

## Also ask: should this data exist at all?

OWASP's guidance on cryptographic failures starts with classifying data and not storing sensitive data you do not need. Data you never collect cannot leak, and data you delete on schedule stops being a liability. For example, tokenising card numbers through a payment provider removes a whole category of encryption and key management work from your system.

:::example Worked example (fictional): a review of Avocet Rentals
A reviewer runs the checklist against Avocet Rentals' booking service and records five findings: an AES key in \`settings.py\`; \`random.choice\` used to make booking reference codes that double as access links; a \`==\` comparison of webhook signatures; \`verify=False\` in a client for the payment provider's sandbox that was also used in production; and passport scans stored unencrypted although the business only needs to check them once. Fixes, in priority order: move the key to the KMS and rotate it, replace the booking codes with \`secrets.token_urlsafe\` and require login for sensitive actions, delete passport scans after verification, re-enable certificate verification, and switch to \`hmac.compare_digest\`.
:::

The pattern is consistent: most cryptographic failures are prevented by using a vetted library's high-level API with its defaults, keeping keys out of code, and refusing shortcuts in verification.`,
          keyTerms: [
            { term: "A04 Cryptographic Failures", definition: "The OWASP Top 10:2025 category for sensitive data exposed or systems compromised through missing, weak or misused cryptography." },
            { term: "Hard-coded key", definition: "A key written into source code, configuration or a build artefact, where anyone with access can read it." },
            { term: "Data classification", definition: "Labelling data by sensitivity so that protection, retention and deletion match its risk." },
          ],
          exercise: {
            type: "match",
            title: "Match each failure to its fix",
            prompt: "Match each cryptographic failure found in a review to the fix that addresses it.",
            pairs: [
              ["AES key stored as a constant in the repository", "Move the key to a KMS or secrets manager and rotate it"],
              ["Session IDs generated with Math.random()", "Generate them with the platform CSPRNG"],
              ["Webhook signatures compared with ==", "Compare with a constant-time function"],
              ["A constant IV for every AES-GCM encryption", "Use a fresh random 96-bit nonce per encryption, within usage limits"],
              ["Passwords stored as unsalted SHA-1", "Re-hash with Argon2id, wrapping old hashes until next login"],
              ["An HTTP client with certificate verification disabled", "Re-enable verification and configure the correct trust store"],
            ],
            explain:
              "Each fix removes the cause rather than hiding the symptom: keys leave the code and are rotated because they are already exposed; tokens come from a CSPRNG; comparisons stop leaking timing; nonces become unique; passwords get a slow salted hash with a migration path; and TLS clients authenticate servers again.",
          },
          check: [
            {
              type: "single",
              prompt: "A review finds an AES key hard-coded in a repository that 40 people can read. What should happen first?",
              options: [
                "Delete the line in a new commit so the key is no longer visible",
                "Treat the key as compromised: rotate it, re-encrypt data, and move keys to a KMS",
                "Restrict repository access to fewer people and keep the existing key",
                "Encode the key with Base64 so that it no longer looks like a key",
              ],
              answer: 1,
              feedback: [
                "The key remains in the repository history and in every clone; deleting the line does not un-expose it.",
                "Correct: anyone who could read it may have it. Rotation, re-encryption and moving keys out of code fix both the exposure and the cause.",
                "People who already had access may have copied it; reducing access later does not undo exposure.",
                "Encoding provides no protection.",
              ],
              explain: "An exposed key is a compromised key. Rotate it and change how keys are stored.",
            },
            {
              type: "multi",
              prompt: "Which of these review findings belong under A04 Cryptographic Failures? Select all that apply.",
              options: [
                "A token comparison using ==",
                "Password reset tokens generated with random.random",
                "An admin page that checks login but not role",
                "Card numbers stored unencrypted in a log table",
                "A search box vulnerable to SQL injection",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Yes: non-constant-time comparison of secrets is a cryptographic misuse.",
                "Yes: weak randomness for security tokens is a cryptographic failure.",
                "No: that is broken access control (A01).",
                "Yes: sensitive data stored without protection is a core A04 example.",
                "No: that is injection (A05).",
              ],
              explain: "A04 covers missing, weak or misused cryptography; access control and injection have their own categories.",
            },
          ],
          takeaways: [
            "A04 Cryptographic Failures are mostly about misuse: key storage, randomness, nonces, comparison and verification.",
            "Use a checklist and search patterns in reviews, then judge each match in context.",
            "Classify data and avoid storing what you do not need; it removes cryptographic risk entirely.",
          ],
          resources: [
            { title: "OWASP Top 10:2025", url: "https://owasp.org/Top10/2025/", note: "The current list, including A04 Cryptographic Failures" },
            { title: "OWASP Cryptographic Storage Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html", note: "Guidance for protecting stored data" },
            { title: "CWE", url: "https://cwe.mitre.org/", note: "The Common Weakness Enumeration, which catalogues weaknesses such as hard-coded credentials and weak randomness" },
          ],
        },
        {
          id: "crypto-design-review",
          title: "Reviewing a cryptographic design",
          objectives: [
            "Apply a structured method to review a design that uses cryptography",
            "Summarise the course's main rules as a self-check list",
            "Choose next steps for further learning",
          ],
          body: `This final lesson brings the course together into one skill: reviewing a design before it is built. Catching a cryptographic mistake in a design document costs a conversation. Catching it after launch can cost a key rotation, a data migration and a disclosure.

## A review method

Work through these questions in order. Write the answers down; the document becomes part of the design.

1. **What are we protecting, and from whom?** List assets and adversaries: stolen backups, a compromised server, a malicious insider, a network attacker, a future quantum computer for long-lived data.
2. **What is the goal at each point?** For each data flow and store, say whether you need confidentiality, integrity, authenticity or non-repudiation. Some needs are not cryptographic at all, such as access control.
3. **Which primitive and which library?** AEAD for encryption, HMAC or signatures for integrity, a password-hashing function for passwords, TLS for transport. Name the library and the high-level API.
4. **Where do keys come from and live?** CSPRNG generation, KMS or HSM storage, one purpose per key, key IDs, who can use each key.
5. **What are the uniqueness rules?** Nonce strategy and usage limits, salts, token uniqueness, replay protection.
6. **How does it change over time?** Rotation, cryptoperiods, algorithm identifiers, crypto agility, post-quantum plans.
7. **What happens when it fails?** If this key leaks, what is exposed and what is the response? If decryption fails, what does the user see and what is logged?
8. **Is it observable?** Key use is logged, certificate expiry is monitored, and failed verifications raise alerts.

:::warning Misconception: "A design review is a check that we picked strong algorithms"
A list of algorithm names reveals very little. The review is about *how* keys, nonces, verification and failures are handled, and whether cryptography is being asked to solve a problem it cannot, such as authorisation. Many designs with impeccable algorithms fail questions 4, 5 and 7.
:::

:::example Worked example (fictional): reviewing Dunlin Docs' sharing link
Dunlin Docs proposes sharing documents through links containing \`doc_id\` and \`sha256(doc_id + SECRET)\`. The review notes: the keyed hash should be HMAC-SHA256; the link has no expiry, so it should include an expiry inside the MAC; the secret is in an environment variable shared by all environments, so it should move to a secrets manager with a key ID per environment; comparison must be constant-time; and revoking one link is impossible, so the design adds a per-link random ID stored server-side that can be deleted. None of these issues involved choosing a stronger algorithm.
:::

## Course summary: a self-check list

You should now be able to say yes to each of these:

- I match each security goal to the right tool and know when cryptography is not the answer.
- I generate every key, token, salt and nonce with a CSPRNG.
- I treat encodings as plain text.
- I use SHA-256 or SHA-3 for integrity and never MD5 or SHA-1 against adversaries.
- I use HMAC for shared-key integrity and compare tags in constant time.
- I store passwords with Argon2id, scrypt, bcrypt or high-cost PBKDF2, with unique salts.
- I use AEAD with a nonce strategy that guarantees uniqueness, and bind context with associated data.
- I use envelope encryption and choose layers from the threat model.
- I know when a signature is needed instead of a MAC, and why key exchange must be authenticated.
- I can explain the post-quantum transition and start a cryptographic inventory.
- I never disable certificate verification, and I configure TLS and HSTS deliberately.
- I pin JWT algorithms, validate claims and protect against replay.
- I plan key rotation with key IDs and have a key-compromise response.

## Where next

- [Secure Software Development](#/course/secure-software-development) applies these tools inside authentication, sessions, secrets management and security testing of your own code.
- [Digital Forensics and Incident Response](#/course/digital-forensics-incident-response) covers what happens when keys or data are compromised, including evidence hashing and notification.
- [Cybersecurity Fundamentals](#/course/cybersecurity-fundamentals) is the place to send colleagues who need the basics first.

Keep practising on code and systems you own, and keep using vetted libraries rather than your own constructions.`,
          keyTerms: [
            { term: "Design review", definition: "A structured examination of a proposed design before it is built, to find flaws when they are cheapest to fix." },
            { term: "Failure mode", definition: "A way a component can fail, such as a key leak or a decryption error, and what follows from it." },
          ],
          exercise: {
            type: "reflect",
            title: "Review a backup encryption design",
            prompt: `A fictional design note reads: "Nightly database backups are compressed and encrypted with AES-256-CBC using the key \`BACKUP_KEY\` from the server's environment. The IV is the date (for example 2026-12-16) padded to 16 bytes. Backups are uploaded to object storage. To restore, an engineer downloads the file and runs the decrypt script on their laptop."

Use the eight review questions from this lesson. List the problems you find, explain why each matters, and propose a corrected design.`,
            guidance: `A strong answer works through the review questions and finds problems beyond the algorithm name.

- **No integrity (questions 2–3):** CBC without a MAC is malleable, and a modified backup could be restored silently. Use AEAD (AES-256-GCM or ChaCha20-Poly1305) through a library.
- **Predictable IV (question 5):** a date is guessable and repeats if two backups run on the same day; CBC needs unpredictable IVs. With AEAD, use a fresh random nonce per backup (or per chunk) and store it with the ciphertext.
- **Key handling (question 4):** a single long-lived key in an environment variable on the server is exposed to anyone who compromises that server and cannot easily be rotated. Use envelope encryption: a fresh data key per backup, wrapped by a KMS key that the backup job can use for wrapping only, with a key ID stored in the backup header.
- **Restore path (questions 4 and 7):** decrypting on laptops spreads key access and plaintext copies. Restore in a controlled environment whose role may unwrap data keys, with logging and approval.
- **Rotation and failure (questions 6–7):** define a cryptoperiod, test restores regularly, and plan what happens if the KMS key or a backup is compromised.
- **Observability (question 8):** log each unwrap and alert on unusual restore activity.

*Example answer:* "CBC has no integrity and the date IV is predictable and can repeat, so switch to AES-256-GCM with a random nonce per backup. Replace the environment-variable key with envelope encryption: a new data key per backup wrapped by a KMS key, with the key ID in the header. Restores happen in an isolated restore environment with KMS access, not on laptops, and every unwrap is logged. Test a restore monthly and rotate the KMS key yearly."`,
          },
          check: [
            {
              type: "scenario",
              scenario: "A design document lists \"AES-256-GCM, SHA-256, Ed25519, TLS 1.3\" under Security and says nothing else about cryptography.",
              prompt: "What is the most important gap for a reviewer to raise?",
              options: [
                "The algorithms should be replaced with post-quantum versions now",
                "It omits keys, nonces, verification, rotation and failure handling",
                "SHA-256 should be replaced with SHA-512 for consistency with AES-256",
                "TLS 1.3 should be replaced with TLS 1.2 for wider compatibility",
              ],
              answer: 1,
              feedback: [
                "Post-quantum planning matters for key exchange, but the bigger gap is that nothing about use is described.",
                "Correct: algorithm names alone say little; the review must cover how keys and nonces are managed and how failures are handled.",
                "SHA-256 is fine; matching numbers is not a security requirement.",
                "TLS 1.3 is preferred; 1.2 may be allowed alongside it but not instead.",
              ],
              explain: "Most cryptographic failures happen in how algorithms are used, so a design must describe keys, nonces, verification, rotation and failure modes.",
            },
            {
              type: "single",
              prompt: "In the review method, why is \"What happens when it fails?\" a separate question?",
              options: [
                "Because a failure plan is required by every regulation in every country",
                "It shapes choices like key scope and logging",
                "Because cryptographic algorithms fail randomly and need retry logic",
                "Because failure handling is only needed for systems that use RSA",
              ],
              answer: 1,
              feedback: [
                "Legal requirements vary by jurisdiction; the reason here is engineering.",
                "Correct: thinking through a key leak drives decisions like one key per purpose, key IDs and audit logging; thinking through decryption errors drives safe error handling.",
                "Algorithms are deterministic; failures come from keys, data and operations.",
                "Every design needs a failure plan, whatever its algorithms.",
              ],
              explain: "Designing for failure limits the blast radius of compromises and avoids unsafe error handling.",
            },
          ],
          takeaways: [
            "Review designs by asking about goals, primitives, keys, uniqueness, change over time, failure and observability.",
            "Algorithm names are the smallest part of a cryptographic design; key and nonce handling decide most outcomes.",
            "Continue with Secure Software Development and Digital Forensics and Incident Response to apply these skills.",
          ],
          resources: [
            { title: "OWASP Threat Modeling Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html", note: "A structured approach to the 'what are we protecting, and from whom' questions" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            language: "python",
            prompt: "This module signs internal API requests. Click the line that creates the most serious key management problem.",
            code: `import hmac, hashlib

SIGNING_KEY = b"prod-signing-key-2024"

def sign(message):
    return hmac.new(SIGNING_KEY, message, hashlib.sha256).hexdigest()`,
            answerLine: 3,
            fix: "SIGNING_KEY = secrets_manager.get_secret(\"api-signing-key\")  # fetched at runtime, rotated, never in code",
            explain: "A key in source code is exposed to everyone with repository access, persists in history and cannot be rotated without a release. Fetch it from a secrets manager or use a KMS, and rotate the exposed key.",
          },
          {
            type: "code",
            language: "python",
            prompt: "Complete the line so the API key is generated from 32 bytes of CSPRNG output as URL-safe text.",
            code: `import secrets
api_key = secrets.____(32)`,
            accept: ["token_urlsafe"],
            explain: "secrets.token_urlsafe(32) returns 32 random bytes encoded as URL-safe Base64 text. token_hex would give hex text and token_bytes raw bytes.",
          },
          {
            type: "scenario",
            scenario: "Secret scanning alerts that a production database encryption key (a KEK in the company's KMS-exported key file) was attached to a public support ticket an hour ago.",
            prompt: "What should the team do first?",
            options: [
              "Wait for the next scheduled rotation, since only one hour has passed",
              "Disable the key for new use, replace it, and assess which data keys and data it exposed",
              "Delete the ticket attachment and confirm that nobody has replied, which ends the exposure",
              "Re-wrap the data keys under a new key, which makes the exposed key harmless",
            ],
            answer: 1,
            feedback: [
              "Exposure has already happened; waiting extends the window.",
              "Correct: contain, replace and assess. Any data key an attacker could have unwrapped is compromised too, so generate new data keys and re-encrypt that data.",
              "Others may already have downloaded it; deletion does not undo exposure.",
              "Re-wrapping suits routine rotation, but it leaves the data keys unchanged. Anyone with the exposed key and an old copy of the wrapped data keys can still unwrap them.",
            ],
            explain: "A disclosed key is compromised, and so are the data keys it could unwrap. Follow the key-compromise response: scope, contain, replace, recover, assess and learn.",
          },
          {
            type: "multi",
            prompt: "Which practices support safe key rotation? Select all that apply.",
            options: [
              "Storing a key identifier with every ciphertext, signature and token",
              "Keeping old key versions available for decryption until data is migrated",
              "Using one key for every environment so rotation happens in one place",
              "Envelope encryption, so only wrapped data keys need re-wrapping",
              "Destroying the old key before deploying the new one",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Yes: key IDs let verifiers find the right key version during and after rotation.",
              "Yes: SP 800-57 separates the period a key protects new data from the period it may still decrypt.",
              "No: sharing keys across environments spreads exposure; one key per purpose and environment.",
              "Yes: rotating a KEK means re-wrapping small data keys rather than re-encrypting everything.",
              "No: destroying the old key first makes existing data unreadable.",
            ],
            explain: "Rotation works when keys are identifiable, scoped and layered, and old versions are retired in the right order.",
          },
          {
            type: "single",
            prompt: "Which review finding is NOT a cryptographic failure under OWASP A04?",
            options: [
              "Session tokens generated with Math.random()",
              "A user can view another user's order by changing the order ID",
              "Passwords hashed with unsalted MD5",
              "Customer passwords sent to the server over plain HTTP",
            ],
            answer: 1,
            feedback: [
              "This is weak randomness for a security value: a cryptographic failure.",
              "Correct: this is broken access control (A01). Encryption would not fix it.",
              "This is a fast, unsalted, broken hash for passwords: a cryptographic failure.",
              "Sending sensitive data without encryption in transit is a core A04 failure (CWE-319).",
            ],
            explain: "Cryptographic failures concern missing, weak or misused cryptography. Authorisation flaws are a different category.",
          },
          {
            type: "fill",
            prompt: "The time span during which a specific key is authorised for use is called its ____.",
            accept: ["cryptoperiod", "crypto period", "crypto-period"],
            explain: "NIST SP 800-57 calls this the cryptoperiod; rotation happens at or before its end.",
          },
        ],
      },
    },
  ],
  project: {
    title: "Design and review a secure file-sharing feature",
    brief: `**Pipit** is a fictional note-taking and document app used by small teams. The product team wants to add **encrypted file sharing**: a user uploads a file, it is stored encrypted, and the owner can share it with named teammates or through an expiring link. You have been asked to write the cryptographic design, build a small prototype of the parts that can be safely prototyped, and review a flawed snippet from an earlier attempt.

## How Pipit works today

- Users sign in with passkeys or email and password; sessions use secure cookies.
- Files are stored in an object storage bucket; metadata lives in a PostgreSQL database.
- The application runs as a few containers in a cloud account that offers a key management service (KMS).
- Teams can have up to a few hundred members. Some customers are clinics and law firms who say documents must stay confidential for at least ten years.

## The flawed snippet from the first attempt

The following code is **deliberately flawed. Do not use it.** It exists for you to review.

\`\`\`python
import hashlib, random, requests

KEY = hashlib.sha256(b"pipit-sharing-2026").digest()

def share_link_token():
    return str(random.getrandbits(64))

def link_signature(file_id, expires):
    return hashlib.sha256(KEY + file_id.encode()).hexdigest()

def check_link(file_id, expires, sig):
    return link_signature(file_id, expires) == sig

def encrypt_file(data):
    iv = b"0" * 16
    return aes_cbc_encrypt(KEY, iv, data)    # no MAC

def fetch_virus_scan_result(url):
    return requests.get(url, verify=False).json()
\`\`\`

## What to produce

1. **A design document** covering: a threat model for the feature (assets, adversaries, trust boundaries); a key hierarchy (per-file data keys, wrapping keys, KMS keys, any per-user or per-team keys) with a diagram; algorithm choices with justification (AEAD, MAC or signatures, password hashing if relevant, TLS); a nonce strategy with usage limits; how sharing with a teammate and sharing by link each work; key rotation, revocation of a share, and a key-compromise response plan; logging and monitoring; and a note on post-quantum considerations given the ten-year confidentiality requirement.
2. **A small Python prototype on your own machine.** Use the standard library for what it supports: an HMAC-SHA256-authenticated manifest (file ID, owner, data-key ID, nonce, expiry) verified with \`hmac.compare_digest\`, random share-link IDs from \`secrets\`, signed link verification with expiry and link ID, and a PBKDF2 hash, stored with its salt, that checks an optional password on a share link, clearly labelled **teaching-only** with a comment that production needs far higher cost or Argon2id. File encryption is required: use a vetted library, either the \`cryptography\` package's \`AESGCM\` (as in the module 3 practice) or libsodium bindings, with the file ID and key ID as associated data. A locally generated key can stand in for the KMS key. **Do not build a cipher from hashlib or XOR.**
3. **Known-answer and behaviour tests:** published vectors for SHA-256 and HMAC-SHA256 (such as those used in this course), round-trip tests, and tamper tests showing that a modified manifest, ciphertext, associated data or expired link is rejected.
4. **A review of the flawed snippet** that names each problem, explains why it matters, rates its severity and gives the fix.

## Rules for this project

Everything runs on synthetic data on your own machine. Do not upload real personal or client documents, and do not test against any system you do not own or have written permission to test; unauthorised access to computer systems is a criminal offence in many jurisdictions. Teaching-only code must be labelled as such and must never protect real data.`,
    requirements: [
      "The threat model names at least four adversaries (for example a stolen bucket snapshot, a compromised app container, a malicious insider with database access, a network attacker, a future quantum-capable adversary) and says which controls address each",
      "The key hierarchy uses envelope encryption with a fresh data key per file, wrapping under a KMS-held key, and a key identifier stored with every ciphertext",
      "Every algorithm choice is justified: AEAD for file contents, HMAC or signatures for manifests and links, CSPRNG tokens, and TLS 1.3 (or modern TLS 1.2) with verification on",
      "The nonce strategy guarantees uniqueness per key and states a usage limit or rotation trigger",
      "Sharing by link includes a random link ID and an expiry inside the MAC, constant-time verification and a way to revoke a single link",
      "The rotation and key-compromise plan covers scope, containment, replacement, assessment of exposure, and recovery: re-wrapping for routine rotation, and new data keys with re-encryption where a wrapping key leaked",
      "The prototype runs locally on synthetic data, encrypts and decrypts files with a vetted AEAD library, passes known-answer and tamper tests, and labels any teaching-only parameters",
      "The review of the flawed snippet identifies at least six distinct problems with a fix for each",
    ],
    milestones: [
      {
        id: "threat-model",
        title: "Threat model and requirements",
        description: "Describe the feature, its assets, adversaries and trust boundaries, and turn them into security requirements.",
        checks: [
          "Assets include file contents, file metadata, share links, data keys and KMS keys",
          "At least four adversaries are described, each with what they can reach",
          "Requirements distinguish what cryptography solves from what needs access control, such as who may share a file",
        ],
      },
      {
        id: "key-hierarchy",
        title: "Key hierarchy and algorithms",
        description: "Design the keys and choose algorithms, with a diagram and justifications.",
        checks: [
          "A diagram shows per-file data keys wrapped by KMS keys, and where each key lives",
          "Each key has one purpose, an owner, a cryptoperiod and an identifier",
          "AEAD is used for file contents with associated data binding the ciphertext to its file ID and key ID",
          "The nonce strategy and its limit are stated",
        ],
      },
      {
        id: "sharing-and-lifecycle",
        title: "Sharing, rotation and compromise response",
        description: "Specify how sharing works, how shares are revoked, how keys rotate, and what happens if a key leaks.",
        checks: [
          "Teammate sharing is enforced by authorisation checks and KMS permissions, not by handing out keys",
          "Share links carry a random link ID, an expiry and an HMAC over method, path, link ID and expiry, verified in constant time; the link ID is stored server-side so one link can be revoked",
          "Rotation keeps old key versions for decryption until data is re-wrapped",
          "The compromise plan covers scope, contain, replace, recover, assess and learn, and says when data keys must be replaced rather than only re-wrapped",
          "A post-quantum note explains why key exchange in transit is the priority for ten-year confidentiality",
        ],
      },
      {
        id: "prototype-and-tests",
        title: "Prototype and tests",
        description: "Build the local Python prototype and its tests.",
        checks: [
          "Known-answer tests for SHA-256 and HMAC-SHA256 pass",
          "A file encrypts and decrypts back to the original bytes",
          "Tamper tests show modified manifests, modified ciphertexts, modified associated data and expired or altered links are rejected",
          "A share link with a password opens with the right password and is refused with a wrong one",
          "Tokens and nonces come only from secrets or os.urandom, and any PBKDF2 parameters are labelled teaching-only",
          "No homemade cipher is present; file encryption uses a vetted library",
        ],
      },
      {
        id: "snippet-review",
        title: "Review of the flawed snippet",
        description: "Review the earlier attempt and write findings a developer can act on.",
        checks: [
          "Each finding names the problem, explains the risk and gives a specific fix",
          "Findings are ranked by severity with a one-sentence justification",
          "The review links each finding to a lesson concept, such as A04 Cryptographic Failures, nonce reuse or certificate verification",
        ],
      },
    ],
    testCases: [
      {
        name: "Flawed snippet coverage",
        steps: "Compare your review with the snippet line by line.",
        expected: "Your review flags at least: a key derived from a fixed string and stored in code; share tokens from the random module; a keyed SHA-256 construction instead of HMAC; the expiry missing from the signed data; == comparison of signatures; CBC with a constant IV and no authentication; and certificate verification disabled.",
      },
      {
        name: "Tampered manifest",
        steps: "In your prototype, create a manifest, sign it, change one character of the owner field, and verify it.",
        expected: "Verification fails, using hmac.compare_digest, and the prototype refuses to use the manifest.",
      },
      {
        name: "Tampered file",
        steps: "Encrypt a small synthetic file and decrypt it. Then change one ciphertext byte and decrypt again. Then restore the byte and decrypt with a different file ID as associated data.",
        expected: "The first decryption returns the original bytes; the other two fail the tag check and return no plaintext.",
      },
      {
        name: "Expired and altered share links",
        steps: "Create a share link that expires in 60 seconds. Verify it immediately, then verify it with a simulated time 61 seconds later, then verify a copy whose expiry value you increased.",
        expected: "The first verification succeeds; the expired and the altered links are both rejected.",
      },
      {
        name: "Leaked KMS key walk-through",
        steps: "Using only your design document, explain what happens if the KMS key that wraps file data keys is reported exposed.",
        expected: "Your plan scopes affected files through key IDs, disables the key for new wrapping, creates a new key version and assesses exposure using KMS audit logs. It re-wraps only data keys that cannot have been unwrapped, generates new data keys and re-encrypts files whose wrapped keys may have been obtained, and involves privacy and legal teams on notification.",
      },
    ],
    rubric: [
      {
        criterion: "Threat model and use of cryptography",
        levels: {
          excellent: "Adversaries are specific, each control is tied to an adversary, and the design clearly separates what cryptography solves from what access control must solve.",
          proficient: "Adversaries and controls are listed and mostly linked; some reliance on cryptography for problems it cannot solve.",
          developing: "Threats are generic, or encryption is presented as solving every risk.",
        },
      },
      {
        criterion: "Key management and lifecycle",
        levels: {
          excellent: "Envelope encryption, one key per purpose, key IDs, cryptoperiods, rotation without data loss and a complete compromise response are all specified.",
          proficient: "Key hierarchy and rotation are described; the compromise response or key IDs are incomplete.",
          developing: "Keys are described vaguely, stored with data or in code, or rotation is not addressed.",
        },
      },
      {
        criterion: "Correctness of primitives and parameters",
        levels: {
          excellent: "AEAD, HMAC, CSPRNG tokens, password hashing and TLS choices are all correct and justified, with a sound nonce strategy and usage limits.",
          proficient: "Choices are correct but some justifications or the nonce limit are missing.",
          developing: "Uses ECB, unauthenticated encryption, fast password hashes, non-CSPRNG randomness or a homemade construction.",
        },
      },
      {
        criterion: "Prototype and tests",
        levels: {
          excellent: "Prototype runs locally, files are encrypted with a vetted AEAD library, known-answer, round-trip and tamper tests pass, and teaching-only parts are labelled.",
          proficient: "Prototype runs, encrypts files with a vetted library and has known-answer tests; tamper tests are partial.",
          developing: "Prototype is missing, untested, leaves out file encryption or contains homemade cryptography.",
        },
      },
      {
        criterion: "Review quality",
        levels: {
          excellent: "Finds all major flaws in the snippet, ranks them by severity and gives precise, actionable fixes.",
          proficient: "Finds most flaws with fixes; ranking or explanations are thin.",
          developing: "Finds few flaws or gives fixes that would not work.",
        },
      },
    ],
    estimatedMinutes: 720,
    stretch: [
      "Add per-team keys so removing a member triggers re-wrapping of that team's data keys, and explain the trade-offs",
      "Design how a customer could hold their own KMS key, and what happens to their files if they revoke it",
      "Add a cryptographic inventory entry for every algorithm in your design, with a migration note for post-quantum key exchange",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "single",
        prompt: "A team encrypts messages with AES in CTR mode and no MAC, and says the data is \"fully protected\". Which security goal is missing?",
        options: [
          "Confidentiality against network observers",
          "Integrity: tampering goes undetected",
          "Availability of the decryption service under load",
          "Forward secrecy for past messages",
        ],
        answer: 1,
        feedback: [
          "CTR mode does provide confidentiality when nonces are unique.",
          "Correct: CTR is malleable, and without a MAC changes go undetected. Use AEAD.",
          "Availability is not something an encryption mode provides.",
          "Forward secrecy concerns key exchange, not the symmetric mode.",
        ],
        explain: "Encryption alone gives confidentiality. Integrity needs a MAC, which AEAD builds in.",
      },
      {
        type: "debug",
        language: "python",
        prompt: "This sign-up handler stores passwords. Click the line that is unsafe.",
        code: `import hashlib, secrets

def create_user(db, email, password):
    salt = secrets.token_bytes(16)
    digest = hashlib.sha256(salt + password.encode("utf-8")).hexdigest()
    db.insert_user(email=email, salt=salt.hex(), password_hash=digest)`,
        answerLine: 5,
        fix: "    digest = hashlib.pbkdf2_hmac(\"sha256\", password.encode(\"utf-8\"), salt, 600_000).hex()  # or Argon2id via a library",
        explain: "The salt is good, but SHA-256 is fast, so offline guessing runs at full speed. Use Argon2id through a maintained library, or PBKDF2-HMAC-SHA256 with a high iteration count where FIPS approval is required.",
      },
      {
        type: "scenario",
        scenario: "A merchant's webhook handler parses the JSON body, re-serialises it, and computes the HMAC over the re-serialised text. Genuine webhooks keep failing verification, and a developer proposes switching the check off until it is fixed.",
        prompt: "What is the correct fix?",
        options: [
          "Switch verification off temporarily and rely on HTTPS meanwhile",
          "Compute the HMAC over the raw body bytes before parsing, then compare in constant time",
          "Sort the JSON keys before computing the HMAC so formatting always matches",
          "Ask the provider to stop signing webhooks for this merchant account",
        ],
        answer: 1,
        feedback: [
          "HTTPS does not stop anyone on the internet from sending a forged request to the endpoint.",
          "Correct: the MAC must cover exactly the bytes the provider signed.",
          "Your re-serialisation may still differ from the provider's bytes; verify the raw body instead.",
          "Unsigned webhooks could be forged by anyone.",
        ],
        explain: "Verify signatures over the exact bytes received, before parsing, and never disable verification as a workaround.",
      },
      {
        type: "scenario",
        scenario: "A service encrypts records with AES-GCM using a nonce counter kept in memory. The counter starts at zero whenever the service restarts, and the key stays the same across restarts.",
        prompt: "What should the team do?",
        options: [
          "Nothing, since restarts are rare and nonces are public anyway",
          "Guarantee unique nonces (persistent counter or random) and rotate the key",
          "Start the counter at a random number between 1 and 1,000 after each restart",
          "Switch to AES-ECB, which does not need any nonce",
        ],
        answer: 1,
        feedback: [
          "Each restart repeats nonces under the same key, which leaks plaintext relationships and enables forgery.",
          "Correct: guarantee uniqueness and treat the key as compromised for integrity; re-encrypt data written under it.",
          "A small random offset still collides with earlier runs.",
          "ECB leaks patterns and provides no integrity.",
        ],
        explain: "GCM nonces must never repeat under the same key; counter state must survive restarts or nonces must be random within usage limits.",
      },
      {
        type: "multi",
        prompt: "Which of these are authenticated encryption schemes suitable as a default? Select all that apply.",
        options: [
          "AES-256-GCM",
          "ChaCha20-Poly1305",
          "AES-256-ECB",
          "AES-128-CBC without a MAC",
          "XChaCha20-Poly1305",
        ],
        answers: [0, 1, 4],
        feedback: [
          "Yes: AES-GCM is an AEAD scheme.",
          "Yes: ChaCha20-Poly1305 is an AEAD scheme.",
          "No: ECB leaks patterns and has no authentication.",
          "No: CBC without a MAC is malleable.",
          "Yes: the extended-nonce variant is AEAD and tolerates random nonces well.",
        ],
        explain: "Use AEAD: AES-GCM, ChaCha20-Poly1305 or XChaCha20-Poly1305.",
      },
      {
        type: "single",
        prompt: "A vendor's devices must verify firmware updates, and a device's stored key could be extracted by a determined attacker. Which mechanism fits?",
        options: [
          "HMAC-SHA256 with a key shared by all devices",
          "A SHA-256 digest published on the vendor's website",
          "Signatures from an HSM-held key; devices store the public key",
          "AES-GCM encryption of each firmware image with a device key",
        ],
        answer: 2,
        feedback: [
          "Any device's extracted key could then sign firmware for every device.",
          "A hash has no key, so whoever can change the update source can change the digest.",
          "Correct: verifiers hold only the public key, so extracting it gives no ability to sign.",
          "Encryption gives confidentiality; anyone with the device key could still produce accepted images.",
        ],
        explain: "When verifiers must not be able to produce valid data, use a digital signature.",
      },
      {
        type: "fill",
        prompt: "Hybrid post-quantum key exchange being deployed in TLS combines X25519 with the NIST-standardised KEM called ____.",
        accept: ["ML-KEM", "MLKEM", "ML KEM", "ML-KEM-768", "module-lattice-based key-encapsulation mechanism"],
        explain: "ML-KEM (FIPS 203) is combined with X25519 so the result stays secure if either algorithm holds.",
      },
      {
        type: "scenario",
        scenario: "An internal API accepts JWTs from the company identity provider. Its verification code reads `alg` from each token's header, accepts any audience, and allows tokens that last 30 days.",
        prompt: "Which change list follows RFC 8725 best practice?",
        options: [
          "Encrypt the JWT payload so nobody can read the claims",
          "Pin the algorithm, require this API's audience, shorten lifetimes",
          "Accept only tokens whose header names a strong algorithm such as RS512",
          "Add a second signature using HMAC with a shared secret",
        ],
        answer: 1,
        feedback: [
          "Encryption hides claims but does not stop forged or misdirected tokens from being accepted.",
          "Correct: the verifier decides the algorithm, checks aud and keeps lifetimes short.",
          "Still trusts the header to choose; the verifier must pin the algorithm per key.",
          "Adds complexity without fixing header trust or missing claim checks.",
        ],
        explain: "Never let the token choose its verification algorithm, validate iss, aud and exp, and keep lifetimes short.",
      },
      {
        type: "order",
        prompt: "Put the server's steps for verifying an HMAC-signed download URL in order. This server rejects expired links before it does any HMAC work.",
        items: [
          "Read the path, expiry and signature from the request",
          "Reject the request if the expiry time has passed",
          "Recompute HMAC-SHA256 over the method, path and expiry with the server's key",
          "Compare the computed and received signatures in constant time",
          "Serve the file only if the comparison succeeds",
        ],
        explain: "Check freshness, recompute the MAC over every field the decision depends on, compare in constant time, and only then act.",
      },
      {
        type: "code",
        language: "python",
        prompt: "Complete the line so each AES-GCM encryption gets a fresh 96-bit nonce from the operating system's CSPRNG.",
        code: `import os
nonce = os.____(12)`,
        accept: ["urandom"],
        explain: "os.urandom(12) returns 12 bytes (96 bits) from the operating system's CSPRNG; secrets.token_bytes(12) is equivalent.",
      },
      {
        type: "single",
        prompt: "Where should a production key-encryption key used for envelope encryption live?",
        options: [
          "In an environment variable on each application server",
          "In a KMS or HSM, used through API calls under access policy",
          "In the database, next to the data keys it wraps",
          "In the source repository, encrypted with a team password",
        ],
        answer: 1,
        feedback: [
          "Environment variables leak through dumps and logs and give every server the raw key.",
          "Correct: the key never leaves the KMS or HSM; use is controlled by policy and logged.",
          "Storing it beside the wrapped keys means one leak exposes everything.",
          "The repository spreads the key to every clone, and a team password is weak protection.",
        ],
        explain: "Long-term keys belong in a KMS or HSM, where applications can use them without ever holding them.",
      },
      {
        type: "multi",
        prompt: "A design review of a document-sharing feature finds the following. Which are cryptographic failures that need fixing? Select all that apply.",
        options: [
          "Share links are compared with == against the expected HMAC",
          "Data keys are generated with secrets.token_bytes(32)",
          "The client that calls the storage API sets verify=False",
          "Each ciphertext stores its nonce and key ID in a header",
          "Share-link tokens are built from random.getrandbits(64)",
        ],
        answers: [0, 2, 4],
        feedback: [
          "Yes: use a constant-time comparison.",
          "No: this is the right way to generate a 256-bit key.",
          "Yes: disabling certificate verification lets an interceptor impersonate the storage API.",
          "No: nonces and key IDs are public and storing them is correct practice.",
          "Yes: the random module is not a CSPRNG, and 64 bits is short for an access token.",
        ],
        explain: "Look for misuse: comparison, verification and randomness. Storing public nonces and key IDs is correct.",
      },
      {
        type: "short",
        prompt: "In three or four sentences, explain why a user's password must not be used directly as an AES key, and what a design should do instead when a key must come from a password.",
        modelAnswer:
          "A password has far less entropy than a random 128- or 256-bit key, so an attacker holding the ciphertext can try likely passwords quickly; hashing it once with SHA-256 produces the right length but adds no entropy. Instead, derive the key with a slow, salted password-based KDF such as Argon2id (or scrypt or high-cost PBKDF2), store the salt and parameters, and use the derived key to wrap a random data key rather than to encrypt data directly. That way the password can change without re-encrypting the data.",
        keyPoints: [
          "Passwords have low entropy compared with random keys, so offline guessing is feasible",
          "A fast hash such as one round of SHA-256 adds no entropy",
          "Use a slow, salted password-based KDF such as Argon2id, scrypt or high-cost PBKDF2, with stored salt and parameters",
          "Wrap a random data key with the derived key rather than encrypting data with it directly",
        ],
      },
    ],
  },
};
