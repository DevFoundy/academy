export default {
  id: "computer-networks",
  version: 1,
  status: "published",
  title: "Computer Networking",
  subtitle: "How data really moves from one program to another across the Internet",
  summary:
    "Follow a message down the protocol stack and across the Internet: delays and throughput, Ethernet and ARP, IP addressing and routing, UDP and TCP, DNS and HTTP, TLS, and a practical method for diagnosing network faults.",
  description: `Every web page, video call and software update is a stream of small packets that cross dozens of links and devices, each run by a different protocol. This course opens up that machinery. You will see what each layer adds, why it exists, and what it costs in delay, bandwidth or complexity.

You start with the physics: how long a packet takes to cross a link, why bandwidth and latency are different things, and how a frame survives bit errors. Then you climb the stack. You will subnet IPv4 networks with Python's \`ipaddress\` module, implement longest-prefix match and a distance-vector update, trace Dijkstra's algorithm, and calculate why stop-and-wait wastes a fast link. You will trace TCP's handshake and congestion window, build a DNS query byte by byte, and parse HTTP messages.

The final module covers security and operations: what TLS protects, how common attacks work and are stopped, and a step-by-step method for diagnosing faults with \`ping\`, \`traceroute\`, \`dig\` and \`curl\`. The capstone brings it together in a Python diagnostics toolkit and a written fault report.`,
  school: "cs",
  track: "Core Computer Science",
  level: "intermediate",
  audience: "Learners who can write Python functions, can follow basic JavaScript and want a university-level understanding of how computer networks and the Internet work.",
  updated: "2026-12",
  tags: ["networking", "tcp/ip", "routing", "subnetting", "tcp", "dns", "http", "tls"],
  skills: [
    "Calculate transmission, propagation and queuing delay, throughput and bandwidth-delay product",
    "Subnet IPv4 networks and implement longest-prefix-match forwarding in Python",
    "Explain how TCP achieves reliable, flow-controlled and congestion-controlled delivery",
    "Build and parse protocol messages (checksums, DNS queries, HTTP requests) from raw bytes",
    "Explain what TLS, firewalls and VPNs protect against and where they fall short",
    "Diagnose network faults methodically with ping, traceroute, dig, curl and ss",
  ],
  objectives: [
    "Calculate end-to-end delay, throughput and the bandwidth-delay product for a network path",
    "Explain layering and encapsulation and identify what each header in a packet is for",
    "Compute IPv4 subnet ranges and forward packets using longest-prefix match",
    "Compare link-state and distance-vector routing and explain how the Internet routes between networks",
    "Explain how TCP provides reliable, ordered delivery and adapts its sending rate to congestion",
    "Describe how DNS, HTTP and TLS work together when a browser loads a page",
    "Diagnose common network faults from tool output and write a clear fault report",
  ],
  prerequisites: {
    courses: ["programming-fundamentals", "python-for-beginners"],
    knowledge: [
      "Write Python functions using loops, lists, dictionaries and string methods",
      "Read and write basic JavaScript functions, arrays and string methods",
      "Comfortable with school algebra, powers of two and converting between bits and bytes",
    ],
  },
  resources: [
    { title: "ipaddress — IPv4/IPv6 manipulation library", url: "https://docs.python.org/3/library/ipaddress.html", note: "The standard-library module used throughout the addressing lessons" },
    { title: "struct — Interpret bytes as packed binary data", url: "https://docs.python.org/3/library/struct.html", note: "Packing and unpacking protocol headers in network byte order" },
    { title: "RFC 9293: Transmission Control Protocol", url: "https://www.rfc-editor.org/rfc/rfc9293", note: "The current consolidated TCP specification" },
    { title: "RFC 1035: Domain Names — Implementation and Specification", url: "https://www.rfc-editor.org/rfc/rfc1035", note: "DNS message format and record types" },
    { title: "An overview of HTTP (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview", note: "Clear guide to HTTP messages, connections and versions" },
    { title: "RFC 9846: The Transport Layer Security (TLS) Protocol Version 1.3", url: "https://www.rfc-editor.org/rfc/rfc9846", note: "The TLS 1.3 handshake and record protocol; replaced RFC 8446 in 2026" },
  ],
  glossary: [
    { term: "Packet switching", definition: "Sending data as independent packets that share links on demand, instead of reserving a dedicated path for each conversation." },
    { term: "Propagation delay", definition: "The time for a signal to travel the length of a link: distance divided by signal speed." },
    { term: "Transmission delay", definition: "The time to push all of a packet's bits onto a link: packet size divided by link rate." },
    { term: "Bandwidth-delay product", definition: "Link rate multiplied by round-trip time: the amount of data that can be in flight on a path at once." },
    { term: "Encapsulation", definition: "Wrapping data from a higher layer inside a lower layer's header (and sometimes trailer)." },
    { term: "MAC address", definition: "A 48-bit link-layer address that identifies a network interface on a local network." },
    { term: "CIDR", definition: "Classless Inter-Domain Routing: writing a network as an address plus a prefix length, such as 192.168.4.0/22." },
    { term: "Longest-prefix match", definition: "The forwarding rule that picks the most specific routing-table entry that contains the destination address." },
    { term: "NAT", definition: "Network Address Translation: rewriting addresses and ports so many private hosts share one public address." },
    { term: "Port", definition: "A 16-bit number that identifies which process or service on a host a transport-layer segment belongs to." },
    { term: "Congestion window (cwnd)", definition: "The sender-side limit on unacknowledged TCP data, adjusted to avoid overloading the network." },
    { term: "Receive window (rwnd)", definition: "The free buffer space a TCP receiver advertises, which limits how much the sender may have in flight." },
    { term: "DNS resolver", definition: "A server that looks up names on behalf of clients, following referrals and caching the answers." },
    { term: "TTL", definition: "Time to live: a hop counter in IP packets, and in DNS, the number of seconds a record may be cached." },
    { term: "TLS", definition: "Transport Layer Security: a protocol that gives a connection confidentiality, integrity and server authentication." },
    { term: "Firewall", definition: "A device or program that allows or blocks traffic according to an ordered set of rules." },
  ],
  modules: [
    {
      id: "foundations",
      title: "Foundations: delay, layers and the link",
      summary: "Measure how long data takes to cross a network, see how layers wrap each other, and follow a frame across an Ethernet with error detection, switches and ARP.",
      lessons: [
        {
          id: "packets-and-delay",
          title: "Packet switching and the four delays",
          objectives: [
            "Contrast circuit switching with packet switching and state one trade-off",
            "Calculate transmission, propagation, queuing and processing delay for a path",
            "Compute throughput limits and the bandwidth-delay product of a link",
          ],
          body: `A network has one job: move bits from one program to another. How long that takes, and how many bits per second you can push, decide whether a video call feels natural or a download finishes before lunch. This lesson gives you the arithmetic behind both.

## Circuit switching and packet switching

The traditional telephone network used **circuit switching**. Before you could talk, the network reserved a fixed slice of capacity on every link between the two phones. The circuit was yours for the whole call, even during silences. Delay was predictable, but reserved capacity sat idle whenever nobody spoke.

The Internet uses **packet switching**. Data is cut into packets, each carrying a header with its destination. Links are shared on demand: whoever has a packet ready uses the link next. Bursty traffic, like a web page that loads in one second and then sits idle for a minute, fits this model well, because idle users take nothing.

The trade-off is that nothing is reserved. When packets arrive at a router faster than its outgoing link can send them, they wait in a **queue** (a buffer of waiting packets). If the buffer fills, new packets are dropped. Packet switching buys efficiency at the price of variable delay and occasional loss.

## Store and forward

Routers are **store-and-forward** devices. A router must receive the whole packet before it can check it and send it on. So each link adds a full packet transmission time.

\`\`\`text
time -->
host A    |== transmit ==|
link 1                   ~~ propagate ~~>
router R                                 [process][queue]
link 2                                                  |== transmit ==|
                                                     ~~ propagate ~~> B
\`\`\`

## The four delays

At every hop a packet meets four kinds of delay.

1. **Processing delay**: the router reads the header, checks for bit errors and looks up the output link. This usually takes microseconds.
2. **Queuing delay**: time spent waiting behind other packets. It can be zero on a quiet link or many milliseconds on a busy one. It is the delay that changes most from packet to packet.
3. **Transmission delay**: the time to push every bit onto the wire. For a packet of L bits on a link of rate R bits per second, it is **L / R**.
4. **Propagation delay**: the time for one bit to travel the link. For a link of length d metres and signal speed s, it is **d / s**. In copper and optical fibre, s is roughly 2 x 10^8 metres per second, about two thirds of the speed of light in a vacuum.

:::warning Misconception: "a faster link makes data travel faster"
Bandwidth (the rate R) and latency are different things. Upgrading a link from 10 to 100 Mbit/s cuts transmission delay by ten times. Propagation delay stays the same, because the signal still travels at about 2 x 10^8 m/s. A 3,000 km path costs about 15 ms each way at any bit rate.
:::

## Throughput and the bandwidth-delay product

**Throughput** is the rate at which data actually arrives at the receiver. On a path through several links it is limited by the slowest link, the **bottleneck**. A file sent over a 100 Mbit/s server link and a 10 Mbit/s home connection arrives at no more than 10 Mbit/s.

The **bandwidth-delay product** (BDP) is the link rate times the round-trip time (RTT). It tells you how many bits can be "in the pipe" at once. A sender that wants to keep the pipe full must be allowed to have about one BDP of data sent but not yet acknowledged. You will meet this number again with TCP windows: on a 100 Mbit/s path with a 60 ms RTT, the BDP is 6,000,000 bits, or 750,000 bytes.

## Worked example

Host A sends a 1,500-byte packet to host B through one router R. Link A to R runs at 10 Mbit/s and is 1 km long. Link R to B runs at 100 Mbit/s and is 3,000 km long. Assume no queuing and negligible processing.

1. Packet size: 1,500 x 8 = 12,000 bits.
2. Link 1 transmission: 12,000 / 10,000,000 = 0.0012 s = 1.2 ms. Propagation: 1,000 / 2 x 10^8 = 5 microseconds.
3. Link 2 transmission: 12,000 / 100,000,000 = 0.12 ms. Propagation: 3,000,000 / 2 x 10^8 = 15 ms.
4. Total: 1.2 + 0.005 + 0.12 + 15 = 16.325 ms.

The same calculation in Python:

\`\`\`python
SPEED = 2e8  # metres per second in fibre or copper

def transmission(bits, rate_bps):
    return bits / rate_bps

def propagation(distance_m, speed=SPEED):
    return distance_m / speed

bits = 1500 * 8
links = [("A -> R", 10_000_000, 1_000), ("R -> B", 100_000_000, 3_000_000)]
total = 0.0
for name, rate, dist in links:
    t = transmission(bits, rate)
    p = propagation(dist)
    total += t + p
    print(f"{name}: transmit {t*1000:.3f} ms, propagate {p*1000:.3f} ms")
print(f"end to end (no queuing): {total*1000:.3f} ms")
\`\`\`

\`\`\`output
A -> R: transmit 1.200 ms, propagate 0.005 ms
R -> B: transmit 0.120 ms, propagate 15.000 ms
end to end (no queuing): 16.325 ms
\`\`\`

Notice where the time goes. On the short, slow first link, transmission dominates. On the long, fast second link, propagation dominates, and no upgrade to the bit rate would shrink it. Real systems feel this directly: content delivery networks place servers close to users precisely because distance, not bandwidth, sets the floor on latency.`,
          keyTerms: [
            { term: "Circuit switching", definition: "Reserving a fixed amount of capacity on every link of a path for the whole duration of a conversation." },
            { term: "Store and forward", definition: "A router receives a whole packet before sending any of it onward." },
            { term: "Queuing delay", definition: "Time a packet waits in a router buffer behind other packets." },
            { term: "Bottleneck link", definition: "The slowest link on a path, which caps the end-to-end throughput." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "A delay and BDP calculator",
            prompt: `Write two functions.

- \`hop_delay_ms(packet_bytes, rate_bps, distance_m, queue_ms=0.0, proc_ms=0.0)\` returns the total delay for one hop in **milliseconds**, rounded to 3 decimal places: transmission + propagation + queuing + processing. Use a signal speed of 2e8 m/s.
- \`bdp_bytes(rate_bps, rtt_ms)\` returns the bandwidth-delay product in **bytes** as an \`int\`.

For example, \`hop_delay_ms(1500, 100_000_000, 1_000_000)\` is \`5.12\` and \`bdp_bytes(100_000_000, 60)\` is \`750000\`.`,
            starter: `def hop_delay_ms(packet_bytes, rate_bps, distance_m, queue_ms=0.0, proc_ms=0.0):
    # transmission + propagation + queuing + processing, in ms
    return 0.0


def bdp_bytes(rate_bps, rtt_ms):
    return 0
`,
            solution: `def hop_delay_ms(packet_bytes, rate_bps, distance_m, queue_ms=0.0, proc_ms=0.0):
    transmission_ms = packet_bytes * 8 / rate_bps * 1000
    propagation_ms = distance_m / 2e8 * 1000
    return round(transmission_ms + propagation_ms + queue_ms + proc_ms, 3)


def bdp_bytes(rate_bps, rtt_ms):
    return int(rate_bps * rtt_ms / 1000 / 8)
`,
            tests: [
              { name: "fast long link: 0.12 ms + 5 ms", check: "hop_delay_ms(1500, 100_000_000, 1_000_000) == 5.12" },
              { name: "slow short link is transmission-bound", check: "hop_delay_ms(1500, 10_000_000, 1000) == 1.205" },
              { name: "queuing and processing are added", check: "hop_delay_ms(1500, 10_000_000, 1000, queue_ms=2.0, proc_ms=0.01) == 3.215" },
              { name: "BDP of 100 Mbit/s x 60 ms", check: "bdp_bytes(100_000_000, 60) == 750000" },
              { name: "BDP of 1 Gbit/s x 1 ms", check: "bdp_bytes(1_000_000_000, 1) == 125000" },
              { name: "BDP is an int", check: "isinstance(bdp_bytes(10_000_000, 20), int)" },
            ],
            hints: [
              "Transmission delay is bits / rate in seconds. Multiply by 1000 for milliseconds, and remember 8 bits per byte.",
              "Propagation is distance / 2e8 seconds. Round only the final sum with round(total, 3).",
              "For the BDP, rate x RTT gives bits once you convert the RTT to seconds; divide by 8 for bytes.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A company upgrades its link between London and New York (about 5,600 km of fibre) from 1 Gbit/s to 10 Gbit/s. Small requests of a few hundred bytes still take the same time to get a reply.",
              prompt: "What best explains this?",
              options: [
                "Propagation delay dominates and it does not depend on bit rate",
                "The new link has a smaller bandwidth-delay product than before",
                "Transmission delay grew because the faster link sends larger frames",
                "Routers process packets more slowly on faster interfaces",
              ],
              answer: 0,
              feedback: [
                "Correct. About 28 ms each way at 2 x 10^8 m/s. A tiny request's transmission time was already microseconds, so a faster rate barely helps.",
                "A higher rate with the same RTT gives a larger BDP, not a smaller one, and BDP does not set the latency of a small request anyway.",
                "Frame size is set by the protocol, not the link speed, and a faster link transmits any given frame in less time.",
                "Processing delay is microseconds and does not grow with interface speed. It cannot explain tens of milliseconds.",
              ],
              explain: "For small messages over long distances, propagation delay (distance / signal speed) dominates. Bit rate changes only transmission delay.",
            },
            {
              type: "single",
              prompt: "A path has three links of 1 Gbit/s, 50 Mbit/s and 200 Mbit/s. What is the highest throughput a single file transfer can reach?",
              options: ["About 200 Mbit/s", "About 50 Mbit/s", "About 1,250 Mbit/s", "About 417 Mbit/s"],
              answer: 1,
              feedback: [
                "200 Mbit/s is the last link, but the 50 Mbit/s link earlier on the path cannot deliver that much.",
                "Correct. End-to-end throughput is capped by the bottleneck, the slowest link.",
                "Link rates do not add up along a path; each bit must cross every link in turn.",
                "Averaging the rates is a common mistake. The slowest link limits the whole path.",
              ],
              explain: "Every bit crosses every link, so the slowest link (the bottleneck) limits throughput.",
            },
          ],
          takeaways: [
            "Packet switching shares links on demand, which is efficient for bursty traffic but brings queuing delay and loss.",
            "Per hop delay = processing + queuing + transmission (L / R) + propagation (d / s).",
            "Bandwidth changes transmission delay only; distance sets propagation delay.",
            "The bandwidth-delay product is how much data must be in flight to keep a path busy.",
          ],
        },
        {
          id: "layering-and-encapsulation",
          title: "Layering and encapsulation",
          objectives: [
            "Name the layers of the TCP/IP model and map them to the OSI reference model",
            "Describe how each layer wraps the data from the layer above in its own header",
            "Calculate the header overhead and efficiency of a full-size frame",
          ],
          body: `A browser fetching a page has to deal with radio interference, routing across continents, lost packets and text encodings. No single program handles all of that. Networks split the work into **layers**. Each layer offers a service to the layer above and uses the service of the layer below. A layer only needs to understand its own header.

## The TCP/IP model and the OSI model

The Internet is built on the **TCP/IP model**. It is usually taught as five layers:

| Layer | Job | Example protocols | Unit of data |
|---|---|---|---|
| Application | Meaningful exchanges between programs | HTTP, DNS, SMTP | message |
| Transport | Process-to-process delivery, ports, reliability | TCP, UDP, QUIC | segment or datagram |
| Network | Host-to-host delivery across many networks | IPv4, IPv6, ICMP | packet (datagram) |
| Link | Delivery across one link or local network | Ethernet, Wi-Fi | frame |
| Physical | Bits as signals on a medium | copper, fibre, radio | bits |

The **OSI model** has seven layers. It adds a session layer and a presentation layer between transport and application. OSI is a useful vocabulary: engineers say "a layer 2 switch" or "a layer 7 load balancer". But the protocols that actually run the Internet were designed around TCP/IP, and session and presentation duties are handled inside applications or libraries such as TLS.

## Headers wrapping headers

When an application sends data, each layer adds its own header in front, and the link layer often adds a trailer too. This is **encapsulation**. The receiver reverses it: each layer reads and removes its own header, then passes the rest upward. This is **decapsulation**.

\`\`\`text
Application              [ HTTP request          ]
Transport          [TCP 20][ HTTP request          ]
Network      [IP 20][TCP 20][ HTTP request          ]
Link   [Eth 14][IP 20][TCP 20][ HTTP request          ][FCS 4]
Physical  preamble 8 | frame bits ...           | gap 12
\`\`\`

The numbers are header sizes in bytes for the common case: a TCP header without options is 20 bytes, an IPv4 header without options is 20 bytes, and an Ethernet header is 14 bytes (two 6-byte MAC addresses and a 2-byte type field). Ethernet also appends a 4-byte frame check sequence (FCS). On the wire, each frame is preceded by an 8-byte preamble and followed by a gap of at least 12 byte times.

Each header carries what its layer needs. Ethernet carries MAC addresses for the next hop. IP carries the source and destination addresses for the whole journey. TCP carries port numbers that identify the processes. A router reads the Ethernet and IP headers, but never looks at the HTTP request inside.

## Why layering works, and where it leaks

Layering lets each part change on its own. The same TCP code runs over Ethernet, Wi-Fi or a mobile network, because it only asks IP to deliver packets. The Linux kernel is organised this way: separate code handles Ethernet drivers, IP routing and TCP, joined by narrow interfaces.

:::warning Misconception: "layers never look inside each other"
Strict layering is an ideal, not a law. A home router doing NAT rewrites TCP and UDP port numbers, which are transport-layer fields. Firewalls often inspect ports and even application data. TCP's checksum covers parts of the IP header. Treat layers as a design guide that real devices sometimes cross for good reasons, with a cost in complexity.
:::

The trade-off of layering is overhead. Every layer adds bytes and processing, and a layer cannot use knowledge hidden in another. For example, TCP sees a lost packet and cannot tell whether a congested router or radio noise caused it.

## Worked example

How efficient is a full-size Ethernet frame carrying TCP? The largest Ethernet payload is 1,500 bytes (the **MTU**, maximum transmission unit). Inside it go a 20-byte IP header and a 20-byte TCP header, leaving 1,460 bytes of application data.

\`\`\`python
app = 1460            # application bytes per segment
tcp, ip = 20, 20      # headers without options
eth_header, fcs = 14, 4
preamble, gap = 8, 12

frame = eth_header + ip + tcp + app + fcs
wire = preamble + frame + gap
print("frame bytes:", frame)
print("bytes on the wire:", wire)
print(f"efficiency: {app / wire:.1%}")

small = 100
wire_small = preamble + eth_header + ip + tcp + small + fcs + gap
print(f"efficiency with {small}-byte messages: {small / wire_small:.1%}")
\`\`\`

\`\`\`output
frame bytes: 1518
bytes on the wire: 1538
efficiency: 94.9%
efficiency with 100-byte messages: 56.2%
\`\`\`

Line by line: the frame is 14 + 20 + 20 + 1,460 + 4 = 1,518 bytes. With the preamble and gap, the link spends 1,538 byte times per frame. So 1,460 / 1,538 of the link carries application data, about 94.9%. With 100-byte messages, the 78 bytes of fixed overhead take a much larger share, and efficiency falls to about 56%. This is one reason protocols batch small writes into larger segments.`,
          keyTerms: [
            { term: "Layer", definition: "A part of the network stack that offers a service to the layer above using the service of the layer below." },
            { term: "Encapsulation", definition: "Adding a layer's header (and possibly trailer) around the data from the layer above." },
            { term: "MTU", definition: "Maximum transmission unit: the largest payload a link-layer frame can carry, 1,500 bytes for standard Ethernet." },
            { term: "Protocol data unit", definition: "The name for a layer's unit of data: message, segment, packet or frame." },
          ],
          exercise: {
            type: "match",
            title: "Match each layer to what it adds",
            prompt: "Match each TCP/IP layer to the addressing information or service its header provides.",
            pairs: [
              ["Application", "Meaningful requests such as GET /index.html and a Host name"],
              ["Transport", "Source and destination port numbers that identify processes"],
              ["Network", "Source and destination IP addresses for the whole end-to-end journey"],
              ["Link", "Source and destination MAC addresses for the next hop only"],
              ["Physical", "Voltages, light pulses or radio symbols that represent bits"],
            ],
            explain: "Each layer adds the information it needs: application meaning, ports for processes, IP addresses for hosts across networks, MAC addresses for one local hop, and physical signals for the bits themselves.",
          },
          check: [
            {
              type: "single",
              prompt: "A packet crosses three routers between two hosts. Which header is replaced at every hop while the others travel end to end (ignoring NAT)?",
              options: ["The TCP header", "The IP header", "The Ethernet header", "The HTTP header"],
              answer: 2,
              feedback: [
                "TCP is end to end: routers forward segments without reading or rewriting them.",
                "The IP source and destination stay the same across the path; routers only decrement the TTL and update the checksum.",
                "Correct. Each router strips the incoming frame and builds a new one with MAC addresses for the next link.",
                "HTTP lives inside the TCP payload, which routers never open.",
              ],
              explain: "Link-layer headers are hop by hop. IP addresses identify the endpoints for the whole journey.",
            },
            {
              type: "fill",
              prompt: "An IPv4 packet with no options carries a TCP segment with no options inside a 1,500-byte Ethernet payload. The largest amount of application data it can carry is ____ bytes.",
              accept: ["1460", "1,460", "1460 bytes"],
              explain: "1,500 - 20 (IP) - 20 (TCP) = 1,460 bytes, the usual TCP maximum segment size on Ethernet.",
            },
          ],
          takeaways: [
            "The TCP/IP model has application, transport, network, link and physical layers; OSI adds session and presentation.",
            "Each layer adds its own header on the way down and removes it on the way up.",
            "Link headers change at every hop; IP addresses and transport ports travel end to end unless NAT rewrites them.",
            "Headers cost bytes: small messages have much lower efficiency than full-size frames.",
          ],
        },
        {
          id: "framing-and-error-detection",
          title: "Framing and error detection",
          objectives: [
            "Explain how a receiver finds frame boundaries in a stream of bits",
            "Compute an even parity bit and the 16-bit Internet checksum",
            "Compare what parity, the Internet checksum and CRC can and cannot detect",
          ],
          body: `A physical link delivers a stream of bits, and some of those bits arrive flipped. Electrical noise, a weak radio signal or a dirty fibre connector can turn a 0 into a 1. The link layer has two jobs here. It must split the stream into **frames**, and it must notice when a frame has been damaged.

## Framing

A receiver needs to know where each frame starts and ends. Ethernet starts every frame with a fixed 8-byte **preamble**: alternating 1s and 0s that let the receiver lock on to the bit timing, ending in a start-of-frame pattern. The frame then has a known header layout, and the hardware marks where it ends.

Byte-oriented links such as PPP (the Point-to-Point Protocol) use a **flag byte**, \`0x7E\`, to mark frame boundaries. If the flag value appears inside the data, the sender inserts an escape byte \`0x7D\` and changes the next byte, so the receiver never mistakes data for a boundary. This is called **byte stuffing**. Its cost is that the frame grows a little whenever special values appear in the data.

## Error detection: add redundancy

All error detection works the same way. The sender computes a few extra bits from the data and sends them along. The receiver repeats the computation. If its result does not match, the frame is damaged and is usually discarded. More extra bits and a smarter computation catch more errors.

### Parity

A single **even parity bit** makes the total number of 1 bits even. The data \`1011001\` has four 1s, so the parity bit is 0. If one bit flips, the count becomes odd and the receiver notices. If two bits flip, the count is even again and the error slips through. Parity detects any odd number of bit errors and no even number.

### The Internet checksum

IPv4 headers, UDP and TCP use the **Internet checksum**, described in RFC 1071. The sender treats the data as a sequence of 16-bit words and adds them using **one's complement** addition: any carry out of the top bit is added back in at the bottom (an "end-around carry"). The checksum is the bitwise inverse of that sum. The receiver adds all the words *including* the checksum. An undamaged message sums to \`0xFFFF\`, and inverting that gives 0.

It is cheap to compute in software, which mattered when routers checked headers in the CPU. Its weakness is that addition does not care about order: swapping two 16-bit words leaves the sum unchanged.

### Cyclic redundancy check (CRC)

Ethernet's 4-byte FCS is a **CRC-32**. A CRC treats the frame's bits as the coefficients of a polynomial and divides by a fixed generator polynomial using arithmetic without carries. The remainder is the check value. CRCs are designed to catch the burst errors that real links produce: a well-chosen 32-bit CRC detects every burst of errors up to 32 bits long. Network cards compute it in hardware at line rate, so its higher computational cost does not matter there. Python's \`zlib.crc32\` uses the same CRC-32 polynomial as Ethernet.

\`\`\`text
16-bit words:    0001   f203   f4f5   f6f7
running sum:     0001 -> f204 -> 1e6f9 -> ...
end-around carry:         1e6f9 = e6f9 + 1 = e6fa
checksum = NOT(final 16-bit sum)
\`\`\`

:::warning Misconception: "a correct checksum means the data is correct"
A matching checksum only means no *detected* error. Some error patterns produce the same checksum, as the word swap below shows. Checksums and CRCs protect against accidents, not attackers: anyone who changes the data can simply recompute the check value. Protection against deliberate tampering needs cryptographic integrity, which TLS provides in Module 5.
:::

## Worked example

RFC 1071 uses the 8 bytes \`00 01 f2 03 f4 f5 f6 f7\` as its example. The program below prints the running sum after each word, then checks that the receiver's test passes and shows what a word swap does to the checksum and to a CRC.

\`\`\`python
import zlib

def internet_checksum(data, trace=False):
    if len(data) % 2:
        data += b"\\x00"          # pad odd-length data with a zero byte
    total = 0
    for i in range(0, len(data), 2):
        word = (data[i] << 8) | data[i + 1]
        total += word
        total = (total & 0xFFFF) + (total >> 16)   # end-around carry
        if trace:
            print(f"add {word:04x} -> sum {total:04x}")
    return ~total & 0xFFFF

data = bytes.fromhex("0001f203f4f5f6f7")
csum = internet_checksum(data, trace=True)
print(f"checksum = {csum:04x}")

received = data + csum.to_bytes(2, "big")
print("receiver check:", internet_checksum(received))   # 0 means no error found

swapped = bytes.fromhex("f2030001f4f5f6f7")
print(f"swapped words checksum = {internet_checksum(swapped):04x}")
print(f"CRC-32 original {zlib.crc32(data):08x}, swapped {zlib.crc32(swapped):08x}")
\`\`\`

\`\`\`output
add 0001 -> sum 0001
add f203 -> sum f204
add f4f5 -> sum e6fa
add f6f7 -> sum ddf2
checksum = 220d
receiver check: 0
swapped words checksum = 220d
CRC-32 original 079b0750, swapped 0fd0ee3c
\`\`\`

Step by step: 0x0001 + 0xf203 = 0xf204. Adding 0xf4f5 gives 0x1e6f9, which overflows 16 bits, so the carry wraps round: 0xe6f9 + 1 = 0xe6fa. Adding 0xf6f7 gives 0x1ddf1, which wraps to 0xddf2. Inverting every bit of 0xddf2 gives the checksum 0x220d, matching the RFC. The receiver's sum including the checksum is 0xFFFF, so its inverted result is 0. Swapping the first two words gives the same checksum, but the CRC changes completely.`,
          keyTerms: [
            { term: "Frame", definition: "A link-layer unit of data with a header, a payload and usually an error-detection trailer." },
            { term: "Parity bit", definition: "One extra bit that makes the number of 1 bits even (or odd), detecting any single-bit error." },
            { term: "One's complement sum", definition: "Addition where a carry out of the top bit is added back to the lowest bit." },
            { term: "CRC", definition: "Cyclic redundancy check: a check value computed by polynomial division, strong against burst errors." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Implement the Internet checksum",
            prompt: `Write \`internet_checksum(data)\` that returns the 16-bit Internet checksum (RFC 1071) of a \`bytes\` object as an \`int\`.

1. If the length is odd, pad with one zero byte at the end.
2. Add the data as big-endian 16-bit words, folding any carry above 16 bits back into the low 16 bits.
3. Return the bitwise NOT of the sum, kept to 16 bits.

\`internet_checksum(bytes.fromhex("0001f203f4f5f6f7"))\` should return \`0x220d\`.`,
            starter: `def internet_checksum(data):
    total = sum(data)
    return total & 0xFFFF
`,
            solution: `def internet_checksum(data):
    if len(data) % 2:
        data = data + bytes(1)
    total = 0
    for i in range(0, len(data), 2):
        total += (data[i] << 8) | data[i + 1]
        total = (total & 0xFFFF) + (total >> 16)
    return ~total & 0xFFFF
`,
            tests: [
              { name: "RFC 1071 example", check: "internet_checksum(bytes.fromhex('0001f203f4f5f6f7')) == 0x220d" },
              { name: "IPv4 header with checksum field zeroed", check: "internet_checksum(bytes.fromhex('450000730000400040110000c0a80001c0a800c7')) == 0xb861" },
              { name: "header with checksum filled in verifies to 0", check: "internet_checksum(bytes.fromhex('45000073000040004011b861c0a80001c0a800c7')) == 0" },
              { name: "odd length is padded on the right", check: "internet_checksum(bytes([1])) == 0xfeff" },
              { name: "empty data", check: "internet_checksum(b'') == 0xffff" },
              { name: "a fold that carries again is folded again", check: "internet_checksum(bytes.fromhex('ffffffff0001')) == 0xfffe" },
            ],
            hints: [
              "Build each word as (data[i] << 8) | data[i + 1].",
              "After each addition, fold: total = (total & 0xFFFF) + (total >> 16).",
              "In Python ~x is negative for positive x, so mask the result: ~total & 0xFFFF.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A 7-bit message is sent with an even parity bit. During transmission, exactly two bits flip. What does the receiver conclude?",
              options: [
                "It detects the error and can correct both bits",
                "It detects an error but cannot tell which bits flipped",
                "It accepts the frame, because the parity is still even",
                "It rejects the frame, because the bit count changed",
              ],
              answer: 2,
              feedback: [
                "A single parity bit cannot locate errors, let alone correct two of them.",
                "That is what happens with one flipped bit. Two flips cancel out in the parity count.",
                "Correct. Two flips change the number of 1s by an even amount, so the parity still checks and the error goes unnoticed.",
                "The frame length is unchanged; only bit values flipped, and the parity still matches.",
              ],
              explain: "Parity detects any odd number of bit errors and misses any even number.",
            },
            {
              type: "multi",
              prompt: "Which statements about the Internet checksum and CRC-32 are true? Select all that apply.",
              options: [
                "Swapping two 16-bit words leaves the Internet checksum unchanged",
                "Ethernet uses a CRC-32 in its frame check sequence",
                "An attacker who edits a packet cannot fix up the checksum",
                "CRC-32 is cheap in hardware and strong against burst errors",
                "A 32-bit CRC catches every possible error pattern in a frame",
              ],
              answers: [0, 1, 3],
              feedback: [
                "True: addition is order-independent, so reordered words give the same sum.",
                "True: the 4-byte FCS at the end of every Ethernet frame is a CRC-32.",
                "False: checksums use no secret, so anyone can recompute them after editing. Tamper protection needs cryptography.",
                "True: network cards compute CRCs in hardware, and a 32-bit CRC detects all bursts up to 32 bits long.",
                "False: a CRC catches all short bursts and most other errors, but some error patterns still produce a matching value.",
              ],
              explain: "Checksums and CRCs catch accidental errors. They are not security mechanisms, because they use no secret key.",
            },
          ],
          takeaways: [
            "Framing marks where frames begin and end, using preambles, lengths or flag bytes with stuffing.",
            "Error detection adds redundant bits computed from the data; the receiver recomputes and compares.",
            "The Internet checksum is a one's complement sum of 16-bit words; it is cheap but misses reordering.",
            "CRCs catch burst errors well and run in hardware; neither protects against deliberate tampering.",
          ],
        },
        {
          id: "ethernet-switches-arp",
          title: "Ethernet, switches and ARP",
          objectives: [
            "Read the fields of an Ethernet frame and a MAC address",
            "Trace how a learning switch fills its table and decides where to forward a frame",
            "Explain how ARP maps an IP address to a MAC address on a local network",
          ],
          body: `Most wired local networks, from a home router's back panel to a data centre rack, run **Ethernet**. Wi-Fi uses a different radio protocol but presents the same kind of addresses to the layers above. This lesson follows one frame across a local network.

## MAC addresses and the Ethernet frame

Every network interface has a **MAC address** (media access control address): 48 bits, written as six hexadecimal bytes such as \`3c:22:fb:4a:10:07\`. The first three bytes usually identify the manufacturer. The special address \`ff:ff:ff:ff:ff:ff\` is the **broadcast** address: every device on the local network accepts a frame sent to it.

\`\`\`text
+----------+--------+--------+------+-----------------+-----+
| preamble | dest   | source | type | payload         | FCS |
| 8 bytes  | 6      | 6      | 2    | 46 to 1500      | 4   |
+----------+--------+--------+------+-----------------+-----+
type 0x0800 = IPv4, 0x0806 = ARP, 0x86DD = IPv6
\`\`\`

The **type** field (EtherType) tells the receiver which protocol is inside. The payload must be at least 46 bytes, so short payloads are padded. The FCS is the CRC-32 from the previous lesson.

## How a switch learns

A **switch** connects many devices, each on its own port. It forwards each frame only where it needs to go, using a **MAC address table** (also called a forwarding table) that maps addresses to ports. Nobody configures this table. The switch learns it from traffic:

1. When a frame arrives on port p, the switch records "source MAC is reachable via port p", with a timestamp.
2. It looks up the destination MAC. If the address is known, it sends the frame out of that one port. If it is known and on the same port the frame came in on, it drops the frame.
3. If the destination is unknown, or is the broadcast address, it **floods** the frame out of every port except the incoming one.
4. Entries that are not refreshed are removed after an ageing time, so devices that move are relearned.

Lookups are hash-table lookups, so forwarding takes constant time per frame. The cost is memory: the table has a fixed size, and when it overflows the switch must flood more traffic.

:::warning Misconception: "MAC addresses get my packet across the Internet"
A MAC address only matters on one local network. When a packet leaves through a router, the router builds a brand-new frame with its own MAC as the source and the next hop's MAC as the destination. The IP addresses stay the same for the whole journey. The MAC addresses change at every hop.
:::

## ARP: from IP address to MAC address

Your laptop wants to send an IP packet to 192.168.1.20 on the same network, but Ethernet needs a MAC address. It uses **ARP** (Address Resolution Protocol):

1. The laptop checks its **ARP cache**. If 192.168.1.20 is not there, it broadcasts an ARP request: "Who has 192.168.1.20? Tell 192.168.1.10."
2. Every host receives the broadcast. Only 192.168.1.20 replies, directly to the laptop: "192.168.1.20 is at aa:bb:cc:00:00:20."
3. The laptop caches the answer for a while and sends the frame.

If the destination is on a *different* network, the laptop ARPs for its **default gateway** (its router) instead, and sends the frame there. On Linux you can see the cache with \`ip neigh\`. ARP has no authentication: any host can send a reply. Module 5 shows how attackers abuse that.

## Worked example

Three hosts, A on port 1, B on port 2 and C on port 3, share a switch with an empty table. The program below simulates four frames.

\`\`\`python
def run_switch(frames, ports=(1, 2, 3, 4)):
    table = {}
    for in_port, src, dst in frames:
        table[src] = in_port                       # learn the source
        if dst != "ff" and dst in table:
            out = [] if table[dst] == in_port else [table[dst]]
            action = "forward" if out else "filter"
        else:
            out = [p for p in ports if p != in_port]
            action = "flood"
        print(f"{src}->{dst} in {in_port}: {action} {out}  table={table}")

run_switch([(1, "A", "B"), (2, "B", "A"), (3, "C", "ff"), (1, "A", "C")])
\`\`\`

\`\`\`output
A->B in 1: flood [2, 3, 4]  table={'A': 1}
B->A in 2: forward [1]  table={'A': 1, 'B': 2}
C->ff in 3: flood [1, 2, 4]  table={'A': 1, 'B': 2, 'C': 3}
A->C in 1: forward [3]  table={'A': 1, 'B': 2, 'C': 3}
\`\`\`

Frame 1: the switch learns A is on port 1. B is unknown, so it floods to ports 2, 3 and 4. Frame 2: it learns B on port 2, and A is known, so the reply goes only to port 1. Frame 3 is a broadcast from C (shown as \`ff\`), so it is flooded, and C is learned. Frame 4 goes straight to port 3. After a handful of frames, the switch sends almost everything to a single port. This is why switched networks scale far better than the old shared hubs, which repeated every frame to every port.`,
          keyTerms: [
            { term: "MAC address table", definition: "A switch's map from MAC address to port, learned from the source addresses of incoming frames." },
            { term: "Flooding", definition: "Sending a frame out of every port except the one it arrived on, used for unknown and broadcast destinations." },
            { term: "ARP", definition: "Address Resolution Protocol: finds the MAC address that belongs to an IPv4 address on the local network." },
            { term: "Default gateway", definition: "The router a host sends packets to when the destination is not on its own network." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Simulate a learning switch",
            prompt: `Write \`switch(frames, ports)\`. \`frames\` is a list of \`(in_port, src_mac, dst_mac)\` tuples and \`ports\` is a list of port numbers. Process the frames in order with an initially empty table and return a list with one entry per frame: the **sorted list of ports** the frame is sent out of.

- Learn \`src_mac -> in_port\` before deciding.
- Destination \`"ff:ff:ff:ff:ff:ff"\` or unknown: flood to every port except \`in_port\`.
- Known destination on another port: that port only. Known destination on the incoming port: \`[]\` (filtered).`,
            starter: `BROADCAST = "ff:ff:ff:ff:ff:ff"


def switch(frames, ports):
    result = []
    for in_port, src, dst in frames:
        result.append([p for p in ports if p != in_port])
    return result
`,
            solution: `BROADCAST = "ff:ff:ff:ff:ff:ff"


def switch(frames, ports):
    table = {}
    result = []
    for in_port, src, dst in frames:
        table[src] = in_port
        if dst == BROADCAST or dst not in table:
            result.append(sorted(p for p in ports if p != in_port))
        elif table[dst] == in_port:
            result.append([])
        else:
            result.append([table[dst]])
    return result
`,
            tests: [
              { name: "unknown destination floods", check: "switch([(1, 'a', 'b')], [1, 2, 3]) == [[2, 3]]" },
              { name: "reply goes to the learned port", check: "switch([(1, 'a', 'b'), (2, 'b', 'a')], [1, 2, 3]) == [[2, 3], [1]]" },
              { name: "broadcast floods even when learned", check: "switch([(2, 'b', 'a'), (1, 'a', 'ff:ff:ff:ff:ff:ff')], [1, 2, 3]) == [[1, 3], [2, 3]]" },
              { name: "same-port destination is filtered", check: "switch([(1, 'a', 'x'), (1, 'b', 'a')], [1, 2]) == [[2], []]" },
              { name: "flooded ports are sorted", check: "switch([(1, 'a', 'b')], [3, 1, 2]) == [[2, 3]]" },
              { name: "a host that moves is relearned", check: "switch([(1, 'a', 'z'), (3, 'a', 'z'), (2, 'b', 'a')], [1, 2, 3]) == [[2, 3], [1, 2], [3]]" },
            ],
            hints: [
              "Keep a dict from MAC address to port, and update it with the source before you look up the destination.",
              "Check the broadcast address first, then whether the destination is in the table.",
              "Return sorted lists so the order of ports is predictable.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "Laptop 10.0.0.5/24 wants to reach a web server at 93.184.216.34. Its default gateway is 10.0.0.1 and its ARP cache is empty.",
              prompt: "What does the laptop broadcast an ARP request for?",
              options: ["The MAC address of 93.184.216.34", "The MAC address of 10.0.0.1", "The IP address of the server's name", "The MAC address of every host on 10.0.0.0/24"],
              answer: 1,
              feedback: [
                "The server is on another network, so its MAC address is never used by the laptop. Only the next hop's MAC matters.",
                "Correct. Off-network traffic goes to the default gateway, so the laptop needs the router's MAC address.",
                "Turning names into IP addresses is DNS, not ARP. ARP maps IP addresses to MAC addresses.",
                "ARP asks about one specific IP address at a time, not about every host on the subnet.",
              ],
              explain: "A host ARPs for the next hop. For a remote destination, that is the default gateway.",
            },
            {
              type: "single",
              prompt: "A switch has just restarted with an empty table. Host A on port 4 sends a frame to host B. What does the switch do with this first frame?",
              options: [
                "Drops it until B announces itself",
                "Sends an ARP request to find B's port",
                "Floods it to all ports except port 4",
                "Sends it to the default gateway port",
              ],
              answer: 2,
              feedback: [
                "Switches do not hold frames back; an unknown destination is flooded so it still reaches B.",
                "ARP maps IP to MAC addresses and is used by hosts. Switches learn ports from source MACs instead.",
                "Correct. B is unknown, so the switch floods, and it learns that A is on port 4 at the same time.",
                "A switch has no notion of a default gateway. That is a host's routing setting.",
              ],
              explain: "Unknown destinations are flooded. The switch learns the source port from the same frame.",
            },
          ],
          takeaways: [
            "Ethernet frames carry 48-bit destination and source MAC addresses, an EtherType and a CRC-32.",
            "Switches learn source MAC to port mappings and flood unknown or broadcast destinations.",
            "ARP broadcasts a question and receives a unicast answer; hosts ARP for the next hop, often the default gateway.",
            "MAC addresses change at every hop while IP addresses travel end to end.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Why does the Internet use packet switching rather than circuit switching?",
            options: [
              "Packets travel faster than signals in a reserved circuit",
              "Sharing links on demand suits bursty traffic and wastes less capacity",
              "Packet switching guarantees a fixed delay for every packet sent",
              "Circuits cannot carry digital data, only analogue voice signals",
            ],
            answer: 1,
            feedback: [
              "Signals travel at the same physical speed either way; switching style does not change propagation.",
              "Correct. Idle users consume nothing, so many bursty users can share the same links.",
              "The opposite: packet switching brings variable queuing delay. Circuits give the predictable delay.",
              "Digital circuits are common; the choice is about sharing, not about analogue versus digital.",
            ],
            explain: "Packet switching statistically shares capacity, which suits bursty data traffic, at the cost of queuing delay and loss.",
          },
          {
            type: "fill",
            prompt: "A link runs at 1 Gbit/s and the round-trip time is 40 ms. The bandwidth-delay product is ____ bytes.",
            accept: ["5000000", "5,000,000", "5000000 bytes", "5 MB", "5 million"],
            explain: "1,000,000,000 x 0.040 = 40,000,000 bits, divided by 8 = 5,000,000 bytes.",
          },
          {
            type: "scenario",
            scenario: "A ground station sends a 1,000-byte packet over a 2 Mbit/s uplink to a geostationary satellite 36,000 km away. Signals travel at 3 x 10^8 m/s in space.",
            prompt: "Which delay is larger on this uplink, and by roughly how much?",
            options: [
              "Transmission, at 4 ms, against 1.2 ms of propagation",
              "Propagation, at 120 ms, against 4 ms of transmission",
              "They are equal, both near 60 ms each",
              "Propagation, at 12 ms, against 40 ms of transmission",
            ],
            answer: 1,
            feedback: [
              "Propagation is 36,000,000 / 300,000,000 = 0.12 s, which is 120 ms, not 1.2 ms.",
              "Correct. Propagation = 36,000,000 / 3 x 10^8 = 120 ms. Transmission = 8,000 / 2,000,000 = 4 ms.",
              "The two delays come from different formulas and here differ by a factor of 30.",
              "Both numbers are off by a factor of 10: 8,000 bits at 2 Mbit/s is 4 ms, and propagation is 120 ms.",
            ],
            explain: "Propagation delay d / s = 120 ms dwarfs transmission delay L / R = 4 ms on the way up. The trip back down to another ground station adds about another 120 ms.",
          },
          {
            type: "multi",
            prompt: "A host sends a frame to a destination MAC address that the switch has never seen. Which actions does the switch take? Select all that apply.",
            options: [
              "Records the frame's source MAC address against the incoming port",
              "Sends the frame out of every port except the incoming one",
              "Broadcasts an ARP request to discover the destination's location",
              "Rewrites the destination MAC to the broadcast address",
            ],
            answers: [0, 1],
            feedback: [
              "Correct. Learning happens on every frame, from its source address.",
              "Correct. Unknown destinations are flooded.",
              "Switches do not use ARP; that is a host protocol mapping IP addresses to MACs.",
              "Flooding sends the original frame unchanged; the switch does not edit addresses.",
            ],
            explain: "A learning switch learns from the source and floods unknown destinations, without changing the frame.",
          },
          {
            type: "code",
            prompt: "Complete the end-around carry step of the Internet checksum.",
            language: "python",
            code: "total = 0\nfor word in words:\n    total += word\n    total = (total & 0xFFFF) + (____)\nchecksum = ~total & 0xFFFF",
            accept: ["total >> 16", "total>>16", "total >> 0x10", "total>>0x10", "total // 65536", "total//65536", "total // 0x10000", "total//0x10000"],
            explain: "Shifting right by 16 extracts the carry bits above the low 16 bits; adding them back is the one's complement end-around carry.",
          },
          {
            type: "order",
            prompt: "Put the steps in order for a laptop sending its first packet to a host on the same subnet, with an empty ARP cache.",
            items: [
              "The laptop checks its ARP cache and finds no entry for the destination IP",
              "The laptop broadcasts an ARP request asking who has the destination IP",
              "The destination host replies with its MAC address",
              "The laptop caches the mapping",
              "Using the cached mapping, the laptop sends the IP packet in a frame addressed to that MAC",
            ],
            explain: "ARP resolution happens before the data frame can be addressed: check cache, broadcast request, unicast reply, cache, send.",
          },
        ],
      },
    },
    {
      id: "network-layer",
      title: "The network layer: addressing and routing",
      summary: "Work with IPv4 addresses and CIDR prefixes, forward packets by longest-prefix match, compare the routing algorithms that build forwarding tables, and meet NAT, ICMP and IPv6.",
      lessons: [
        {
          id: "ipv4-and-cidr",
          title: "IPv4 addressing and CIDR subnetting",
          objectives: [
            "Split an IPv4 address into network and host parts using a prefix length",
            "Compute the network address, broadcast address, host range and usable host count of a subnet",
            "Divide a block of addresses into equal smaller subnets with Python's ipaddress module",
          ],
          body: `Every device on the Internet that talks IPv4 needs an address, and every router needs to know where groups of addresses live. The trick that makes this manageable is to give addresses a structure: a **network part** shared by everything on one subnet, and a **host part** that identifies one interface.

## 32 bits, written as four numbers

An IPv4 address is a 32-bit number, defined in RFC 791. We write it in **dotted decimal**: four bytes, each from 0 to 255, such as \`192.168.10.77\`. That gives 2^32, about 4.3 billion, addresses in total, which is not enough for every device on today's Internet.

## Prefixes and CIDR

A **prefix length** says how many leading bits form the network part. In \`192.168.10.77/26\`, the first 26 bits identify the network and the last 6 bits identify the host. This notation is **CIDR** (Classless Inter-Domain Routing, RFC 4632). Before CIDR, networks came in three fixed sizes, classes A, B and C. That wasted huge numbers of addresses: an organisation that needed 2,000 addresses had to take a class B block of 65,536. CIDR lets a network be any power-of-two size.

The same split can be written as a **subnet mask**, a 32-bit value with 1s over the network bits. A /26 mask is \`255.255.255.192\`.

\`\`\`text
address 192.168.10.77   11000000.10101000.00001010.01|001101
mask    /26             11111111.11111111.11111111.11|000000
network 192.168.10.64   11000000.10101000.00001010.01|000000
bcast   192.168.10.127  11000000.10101000.00001010.01|111111
                        <------- network: 26 bits ------>|host
\`\`\`

## Reserved addresses in each subnet

In a subnet, two addresses are special:

- The **network address** has every host bit 0. It names the subnet itself.
- The **broadcast address** has every host bit 1. A packet sent to it reaches every host on the subnet.

So a subnet with h host bits has 2^h addresses but **2^h - 2 usable host addresses**. A /24 has 256 addresses and 254 hosts. A /30, often used for a link between two routers, has 4 addresses and exactly 2 hosts. One exception to the formula: on a point-to-point link, RFC 3021 allows a /31, where both addresses are usable.

:::warning Misconception: "the number of hosts is 2 to the power of the host bits"
Learners often answer 64 for a /26. Two of those 64 addresses are the network and broadcast addresses, so only 62 can be given to devices. One of the 62 is usually the default gateway (router), leaving 61 for everything else.
:::

## Private addresses

RFC 1918 sets aside three blocks that are never routed on the public Internet: \`10.0.0.0/8\`, \`172.16.0.0/12\` and \`192.168.0.0/16\`. Homes and offices use them internally. Lesson 4 of this module shows how NAT lets those hosts share one public address.

## The cost of choosing a prefix length

Subnet size is a trade-off. Large subnets are simple, but every broadcast (such as an ARP request) reaches every host, and one misbehaving device affects them all. Small subnets contain problems and save addresses, but each needs its own router interface and routing entry, and each loses two addresses to network and broadcast. A /30 spends half its four addresses on overhead.

## Worked example

Which subnet does \`192.168.10.77/26\` belong to, and what can you assign in it?

1. The last octet is 77, in binary \`01001101\`. A /26 keeps the top 2 bits of the last octet and clears the other 6.
2. Network: \`01000000\` = 64, so the network is \`192.168.10.64\`.
3. Broadcast: set the 6 host bits to 1: \`01111111\` = 127, giving \`192.168.10.127\`.
4. Usable hosts: \`.65\` to \`.126\`, which is 2^6 - 2 = 62 addresses.

The program does it twice: once with bit operations, to show the mechanism, and once with the \`ipaddress\` module, which you should use in real code.

\`\`\`python
import ipaddress

# By hand, with bit operations
ip = [192, 168, 10, 77]
prefix = 26
value = int.from_bytes(bytes(ip), "big")
mask = (0xFFFFFFFF << (32 - prefix)) & 0xFFFFFFFF
network = value & mask
broadcast = network | (~mask & 0xFFFFFFFF)

def dotted(n):
    return ".".join(str(b) for b in n.to_bytes(4, "big"))

print("mask     ", dotted(mask))
print("network  ", dotted(network))
print("broadcast", dotted(broadcast))
print("usable   ", 2 ** (32 - prefix) - 2)

# The same with the standard library
net = ipaddress.ip_network("192.168.10.77/26", strict=False)
hosts = list(net.hosts())
print(net, net.netmask, net.broadcast_address, hosts[0], hosts[-1], len(hosts))

# Split a /22 into four /24s
for sub in ipaddress.ip_network("10.20.0.0/22").subnets(new_prefix=24):
    print(sub, sub.num_addresses)
\`\`\`

\`\`\`output
mask      255.255.255.192
network   192.168.10.64
broadcast 192.168.10.127
usable    62
192.168.10.64/26 255.255.255.192 192.168.10.127 192.168.10.65 192.168.10.126 62
10.20.0.0/24 256
10.20.1.0/24 256
10.20.2.0/24 256
10.20.3.0/24 256
\`\`\`

Network address = address AND mask. Broadcast = network OR the inverted mask. \`strict=False\` lets \`ip_network\` accept an address with host bits set and round it down to its network. The last loop shows **subnetting**: a /22 has 10 host bits, and borrowing 2 of them for the network part gives 2^2 = 4 subnets of 256 addresses each. On Linux, \`ip addr\` shows each interface's address in this same CIDR form, such as \`192.168.1.23/24\`.`,
          keyTerms: [
            { term: "Prefix length", definition: "The number of leading bits in an address that identify the network, written after a slash." },
            { term: "Subnet mask", definition: "A 32-bit value with 1s over the network bits, such as 255.255.255.192 for /26." },
            { term: "Broadcast address", definition: "The address with all host bits set to 1, which reaches every host on the subnet." },
            { term: "Private address", definition: "An address from the RFC 1918 blocks, used inside organisations and never routed on the public Internet." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "A subnet calculator",
            prompt: `Write \`subnet_info(cidr)\` using the \`ipaddress\` module. It takes a string such as \`"192.168.10.77/26"\` (host bits may be set) and returns a dict with string values for \`"network"\` (in CIDR form), \`"netmask"\`, \`"broadcast"\`, \`"first"\` and \`"last"\` (the first and last usable hosts), and an int for \`"usable"\`. You may assume the prefix is between /8 and /30.

Also write \`same_subnet(a, b, prefix)\` that returns \`True\` when addresses \`a\` and \`b\` are in the same subnet of the given prefix length.

Finally, write \`split(cidr, new_prefix)\` that divides the block into equal subnets of length \`new_prefix\` and returns them in order as a list of CIDR strings. Host bits may be set here too. You may assume \`new_prefix\` is at least as long as the block's own prefix.`,
            starter: `import ipaddress


def subnet_info(cidr):
    net = ipaddress.ip_network(cidr, strict=False)
    return {"network": str(net), "usable": net.num_addresses}


def same_subnet(a, b, prefix):
    return a.split(".")[:3] == b.split(".")[:3]


def split(cidr, new_prefix):
    return [cidr]
`,
            solution: `import ipaddress


def subnet_info(cidr):
    net = ipaddress.ip_network(cidr, strict=False)
    return {
        "network": str(net),
        "netmask": str(net.netmask),
        "broadcast": str(net.broadcast_address),
        "first": str(net.network_address + 1),
        "last": str(net.broadcast_address - 1),
        "usable": net.num_addresses - 2,
    }


def same_subnet(a, b, prefix):
    net_a = ipaddress.ip_network(f"{a}/{prefix}", strict=False)
    return ipaddress.ip_address(b) in net_a


def split(cidr, new_prefix):
    net = ipaddress.ip_network(cidr, strict=False)
    return [str(sub) for sub in net.subnets(new_prefix=new_prefix)]
`,
            tests: [
              { name: "/26 example", check: "subnet_info('192.168.10.77/26') == {'network': '192.168.10.64/26', 'netmask': '255.255.255.192', 'broadcast': '192.168.10.127', 'first': '192.168.10.65', 'last': '192.168.10.126', 'usable': 62}" },
              { name: "/20 crosses octet boundaries", check: "subnet_info('172.16.5.200/20')['broadcast'] == '172.16.15.255' and subnet_info('172.16.5.200/20')['usable'] == 4094" },
              { name: "/30 point-to-point link has 2 hosts", check: "subnet_info('10.1.2.3/30')['first'] == '10.1.2.1' and subnet_info('10.1.2.3/30')['usable'] == 2" },
              { name: "same /22, different third octet", check: "same_subnet('10.20.0.5', '10.20.3.9', 22) is True" },
              { name: "different /26 in the same /24", check: "same_subnet('192.168.10.77', '192.168.10.130', 26) is False" },
              { name: "neighbouring /22 blocks are different", check: "same_subnet('10.20.3.9', '10.20.4.1', 22) is False" },
              { name: "same /26", check: "same_subnet('192.168.10.77', '192.168.10.100', 26) is True" },
              { name: "same /8, different second octet", check: "same_subnet('10.1.0.1', '10.2.0.1', 8) is True" },
              { name: "splits a /22 into four /24s", check: "split('10.20.0.0/22', 24) == ['10.20.0.0/24', '10.20.1.0/24', '10.20.2.0/24', '10.20.3.0/24']" },
              { name: "splits a /26 into /28s, host bits set", check: "split('192.168.10.77/26', 28) == ['192.168.10.64/28', '192.168.10.80/28', '192.168.10.96/28', '192.168.10.112/28']" },
              { name: "splits a /8 into two /9s", check: "split('10.0.0.0/8', 9) == ['10.0.0.0/9', '10.128.0.0/9']" },
            ],
            hints: [
              "ipaddress.ip_network(cidr, strict=False) rounds the address down to its network.",
              "Network objects have .netmask, .broadcast_address, .network_address and .num_addresses; you can add 1 to an address object.",
              "For same_subnet, build the network from a and the prefix, then test whether ip_address(b) is in it.",
              "For split, a network object's .subnets(new_prefix=...) method yields the smaller networks; convert each one with str().",
            ],
          },
          check: [
            {
              type: "fill",
              prompt: "How many usable host addresses does a /27 subnet have? ____",
              accept: ["30"],
              explain: "A /27 leaves 5 host bits: 2^5 = 32 addresses, minus the network and broadcast addresses = 30.",
            },
            {
              type: "single",
              prompt: "A host is configured as 172.16.5.200/20. What is its network address?",
              options: ["172.16.5.0", "172.16.0.0", "172.16.4.0", "172.16.5.192"],
              answer: 1,
              feedback: [
                "That assumes a /24. A /20 keeps only the top 4 bits of the third octet.",
                "Correct. The third octet 5 is 00000101; keeping the top 4 bits gives 0, so the network is 172.16.0.0/20.",
                "That would be the answer for a /22, which keeps 6 bits of the third octet.",
                "That looks only at the last octet, as if the prefix were /26.",
              ],
              explain: "With /20 the third octet keeps its top 4 bits: 5 AND 240 = 0. The network is 172.16.0.0 and the broadcast is 172.16.15.255.",
            },
          ],
          takeaways: [
            "An IPv4 address is 32 bits; the prefix length splits it into network and host parts.",
            "Network = address AND mask; broadcast = network with all host bits set; usable hosts = 2^h - 2.",
            "CIDR allows any power-of-two block size, replacing wasteful fixed classes.",
            "Use ipaddress.ip_network(..., strict=False) rather than hand-rolled string splitting.",
          ],
        },
        {
          id: "longest-prefix-match",
          title: "Forwarding tables and longest-prefix match",
          objectives: [
            "Distinguish forwarding (data plane) from routing (control plane)",
            "Choose the outgoing interface for a destination using longest-prefix match",
            "Explain why routers use tries or specialised hardware instead of a linear scan",
          ],
          body: `A router does two different jobs. **Routing** decides which paths are best, by talking to other routers and running algorithms. It is slow, runs in software and changes the table occasionally. **Forwarding** looks up each arriving packet's destination in the resulting table and sends it out of the right interface. It happens for every packet, often millions of times per second. These are called the **control plane** and the **data plane**.

## What a forwarding table holds

A forwarding table maps **prefixes** to a next hop and an outgoing interface. It does not list individual addresses. That is the point of CIDR: one entry can cover millions of hosts.

\`\`\`text
prefix              next hop        interface
0.0.0.0/0           203.0.113.1     eth0    (default route)
10.0.0.0/8          10.255.0.1      eth1
10.1.0.0/16         10.1.255.1      eth2
10.1.2.0/24         directly        eth3
\`\`\`

A destination can match several entries. \`10.1.2.3\` lies inside \`10.1.2.0/24\`, inside \`10.1.0.0/16\`, inside \`10.0.0.0/8\` and inside \`0.0.0.0/0\`. Which one wins?

## Longest-prefix match

The rule is **longest-prefix match**: among all entries that contain the destination, use the one with the longest prefix, because it is the most specific. \`10.1.2.3\` goes out of eth3. \`10.1.9.9\` matches /16, /8 and /0, so it uses eth2. \`10.200.0.1\` uses eth1. \`8.8.8.8\` matches only the **default route** \`0.0.0.0/0\`, which contains every address because its prefix length is zero.

This rule makes **aggregation** work. An internet provider can advertise one short prefix covering all its customers, while a more specific entry overrides it for an exception, such as a customer network that is reached through a different link.

:::warning Misconception: "the router uses the first matching entry"
Some firewalls work first-match, so learners expect routers to do the same. Forwarding tables do not depend on entry order. The most specific match wins wherever it sits in the table. If you put the default route first, nothing changes.
:::

## Hosts have forwarding tables too

Your laptop also forwards by longest-prefix match. Its table is short: a route for each directly connected subnet, such as \`192.168.1.0/24\` on the Wi-Fi interface, and a default route via the home router. A packet for a neighbour on the same subnet matches the /24 and is sent directly, after an ARP lookup. Everything else matches only the default route and goes to the router. If a router finds no match at all, because it has no default route, it drops the packet and usually returns an ICMP "destination unreachable" message to the sender.

## The cost of a lookup

The simplest implementation scans every entry and keeps the longest match. That costs O(n) per packet for n entries. It is fine for the few routes on a laptop, but a router on the Internet's core holds a full table with a very large number of prefixes and has nanoseconds per packet.

Real routers use better structures:

- A **binary trie** stores prefixes bit by bit. A lookup walks at most 32 levels for IPv4, remembering the last prefix it passed. The cost depends on the address length, not on the number of routes.
- Compressed tries cut the number of levels and memory reads.
- Hardware routers often use **TCAM** (ternary content-addressable memory), which compares the address with every entry in parallel in one step. It is fast but expensive and power-hungry.

The trade-off is memory and hardware cost against lookup speed. On Linux, \`ip route get 10.1.2.3\` asks the kernel which route its own longest-prefix lookup selects.

## Worked example

Forward three destinations through the table above. The program checks every entry and keeps the longest one that contains the address.

\`\`\`python
import ipaddress

table = [
    ("0.0.0.0/0", "eth0"),
    ("10.0.0.0/8", "eth1"),
    ("10.1.0.0/16", "eth2"),
    ("10.1.2.0/24", "eth3"),
]

def lookup(dst):
    addr = ipaddress.ip_address(dst)
    best, best_len = None, -1
    for prefix, iface in table:
        net = ipaddress.ip_network(prefix)
        if addr in net and net.prefixlen > best_len:
            best, best_len = iface, net.prefixlen
    return best, best_len

for dst in ["10.1.2.3", "10.1.9.9", "10.200.0.1", "8.8.8.8"]:
    iface, length = lookup(dst)
    print(f"{dst:<12} -> {iface} (matched /{length})")
\`\`\`

\`\`\`output
10.1.2.3     -> eth3 (matched /24)
10.1.9.9     -> eth2 (matched /16)
10.200.0.1   -> eth1 (matched /8)
8.8.8.8      -> eth0 (matched /0)
\`\`\`

Take \`10.1.9.9\` line by line. Against /0 it matches, so the best so far is eth0 with length 0. Against /8 the first 8 bits are 10, a match with a longer prefix, so the best becomes eth1. Against /16 the first 16 bits are 10.1, a match again, so the best becomes eth2. Against /24, 10.1.9 is not 10.1.2, so there is no match. The answer is eth2.`,
          keyTerms: [
            { term: "Forwarding", definition: "Moving each arriving packet to the correct output interface using the forwarding table (data plane)." },
            { term: "Routing", definition: "Computing the best paths and building forwarding tables, usually by exchanging messages with other routers (control plane)." },
            { term: "Default route", definition: "The entry 0.0.0.0/0, which matches every destination and is used when nothing more specific does." },
            { term: "Trie", definition: "A tree that stores keys bit by bit, letting a lookup follow the address bits from the root." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Longest-prefix match in JavaScript",
            prompt: `Write two functions without any libraries.

- \`ipToInt(ip)\` turns a dotted IPv4 string into a number from 0 to 2^32 - 1.
- \`lookup(table, ip)\` takes an array of \`[cidr, nextHop]\` pairs in any order and returns the next hop of the longest prefix that contains \`ip\`, or \`null\` if nothing matches.

Remember that \`/0\` matches everything. JavaScript bitwise operators work on signed 32-bit integers, so use \`>>> 0\` to get an unsigned result.`,
            starter: `function ipToInt(ip) {
  return 0;
}

function lookup(table, ip) {
  return table.length ? table[0][1] : null;
}
`,
            solution: `function ipToInt(ip) {
  return ip.split(".").reduce((acc, part) => acc * 256 + Number(part), 0);
}

function lookup(table, ip) {
  const addr = ipToInt(ip);
  let best = null;
  let bestLen = -1;
  for (const [cidr, hop] of table) {
    const [base, lenText] = cidr.split("/");
    const len = Number(lenText);
    const mask = len === 0 ? 0 : (0xffffffff << (32 - len)) >>> 0;
    const match = ((ipToInt(base) & mask) >>> 0) === ((addr & mask) >>> 0);
    if (match && len > bestLen) {
      best = hop;
      bestLen = len;
    }
  }
  return best;
}
`,
            tests: [
              { name: "ipToInt converts dotted decimal", check: "ipToInt('10.1.2.3') === 167838211 && ipToInt('255.255.255.255') === 4294967295" },
              { name: "most specific prefix wins", check: "lookup([['0.0.0.0/0','A'],['10.0.0.0/8','B'],['10.1.0.0/16','C'],['10.1.2.0/24','D']], '10.1.2.3') === 'D'" },
              { name: "table order does not matter", check: "lookup([['10.1.2.0/24','D'],['10.1.0.0/16','C'],['0.0.0.0/0','A']], '10.1.9.9') === 'C'" },
              { name: "default route catches the rest", check: "lookup([['10.0.0.0/8','B'],['0.0.0.0/0','A']], '8.8.8.8') === 'A'" },
              { name: "no match returns null", check: "lookup([['192.168.0.0/16','X']], '10.0.0.1') === null" },
              { name: "high addresses work despite signed bitwise maths", check: "lookup([['192.168.0.0/16','X'],['192.168.128.0/17','Y']], '192.168.200.1') === 'Y'" },
            ],
            hints: [
              "ipToInt: split on '.', then acc * 256 + Number(part) for each part.",
              "A /len mask is (0xffffffff << (32 - len)) >>> 0, except /0 whose mask is 0 (shifting by 32 does nothing in JavaScript).",
              "An entry matches when (base & mask) equals (addr & mask), both made unsigned with >>> 0. Keep the match with the largest len.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A router's table holds 0.0.0.0/0 via eth0, 172.16.0.0/12 via eth1 and 172.16.64.0/18 via eth2. Where does a packet for 172.16.130.5 go?",
              options: ["eth2, because it is the most specific entry", "eth1, as the longest entry that contains it", "eth0, because no specific entry matches", "Nowhere: it matches two entries and is dropped"],
              answer: 1,
              feedback: [
                "172.16.64.0/18 covers 172.16.64.0 to 172.16.127.255, so 172.16.130.5 is outside it.",
                "Correct. The /18 does not contain the address, and the /12 (172.16.0.0 to 172.31.255.255) does.",
                "The /12 entry contains the address, so the default route is not needed.",
                "Matching several entries is normal; the longest matching prefix wins.",
              ],
              explain: "Check containment first: 130 lies outside 64 to 127, so the /18 fails. Of the remaining matches, /12 is longest.",
            },
            {
              type: "scenario",
              scenario: "A network engineer adds 0.0.0.0/0 at the very top of a router's forwarding table, above dozens of specific routes.",
              prompt: "What happens to traffic for destinations that match a specific route?",
              options: [
                "It all now leaves through the default route",
                "It still follows the most specific matching route",
                "It is load-balanced across default and specific routes",
                "It is dropped until the table is reordered",
              ],
              answer: 1,
              feedback: [
                "That would be true for a first-match rule list, but forwarding uses longest-prefix match.",
                "Correct. Entry order is irrelevant; the most specific matching prefix still wins.",
                "Routes of different prefix lengths are not combined; only the longest match is used.",
                "Order does not matter in a forwarding table, so nothing breaks.",
              ],
              explain: "Longest-prefix match ignores table order. The default route only catches destinations nothing else matches.",
            },
          ],
          takeaways: [
            "Routing builds the table (control plane); forwarding uses it for every packet (data plane).",
            "Longest-prefix match picks the most specific entry containing the destination, regardless of order.",
            "0.0.0.0/0 is the default route and matches everything.",
            "Linear scans cost O(n); tries and TCAM make lookups fast at a cost in memory or hardware.",
          ],
        },
        {
          id: "routing-algorithms",
          title: "Routing algorithms: link state and distance vector",
          objectives: [
            "Run Dijkstra's algorithm to build a link-state router's forwarding table",
            "Perform a distance-vector update with the Bellman-Ford equation",
            "Explain count-to-infinity and contrast OSPF with BGP",
          ],
          body: `Forwarding tables do not write themselves. Routers run **routing protocols** that exchange information and compute least-cost paths. There are two classic designs, and both are still in use.

## Link-state routing

In **link-state** routing every router learns the *whole map*. Each router floods a small message describing its own links and their costs to every other router. Once all messages have arrived, every router holds the same graph and runs **Dijkstra's algorithm** to find the least-cost path to every destination. From each path it keeps only the **first hop**, because that is all the forwarding table needs.

Dijkstra keeps a set of settled nodes. It repeatedly settles the unsettled node with the smallest known distance, then tries to improve the distances of that node's neighbours. With a binary heap it costs O(E log V) for V routers and E links.

\`\`\`text
links and costs used in the worked example (all two-way)

   A --2-- B --3-- C --1-- E
   |       |       |       |
   1       2       3       4
   |       |       |       |
   D ------+-------+-------+
   (D-B 2, D-C 3, D-E 4, plus a direct A-C link of cost 5)
\`\`\`

**OSPF** (Open Shortest Path First) is the best-known link-state protocol. Organisations run it *inside* their own network. Its cost is flooding: every link change is announced to every router, and every router recomputes paths. The benefit is fast, loop-free convergence, because everyone computes from the same map.

## Distance-vector routing

In **distance-vector** routing no router sees the map. Each router knows only the cost to its direct neighbours and the **distance vectors** they send: "here is my current best cost to every destination". It applies the **Bellman-Ford equation**:

> my cost to D = the minimum over neighbours N of (cost to N + N's cost to D)

It keeps the neighbour that gave the minimum as the next hop. Whenever its vector changes, it tells its neighbours, and the updates ripple outward. **RIP** (Routing Information Protocol) works this way. Each router's work is small, but information spreads one hop per exchange, so convergence is slower.

### Count to infinity

Good news travels fast in distance-vector routing. Bad news travels slowly. Suppose the routes are A to B to C, all with cost 1, and the B-C link fails. B no longer reaches C directly, but A is still advertising "I reach C at cost 2". B believes it and sets its cost to 3 via A. A, whose only route to C was via B, updates to 4. They keep raising each other's costs until they reach a value defined as infinity. RIP uses 16 as infinity, which limits RIP networks to paths of at most 15 hops.

\`\`\`python
INF = 16  # RIP's "infinity"
a_to_c, b_to_c = 2, 1      # before the failure: A -> B -> C
print("round  B's cost  A's cost")
# The B-C link fails. B no longer hears C directly, but A still advertises 2.
for rnd in range(1, 8):
    b_to_c = min(INF, a_to_c + 1)   # B believes A's stale route
    a_to_c = min(INF, b_to_c + 1)   # A's only route to C is via B
    print(f"{rnd:>5}  {b_to_c:>8}  {a_to_c:>8}")
\`\`\`

\`\`\`output
round  B's cost  A's cost
    1         3         4
    2         5         6
    3         7         8
    4         9        10
    5        11        12
    6        13        14
    7        15        16
\`\`\`

During those rounds, packets for C bounce between A and B in a **routing loop**. Fixes such as **split horizon** (do not advertise a route back to the neighbour you learned it from) and **poisoned reverse** (advertise it back with cost infinity) stop this two-node loop, but not every longer loop.

## Between networks: BGP

The Internet is made of tens of thousands of separately run networks called **autonomous systems** (ASes): internet providers, universities, large companies. Inside an AS, operators choose OSPF or a similar protocol. *Between* ASes, everyone uses **BGP** (Border Gateway Protocol). BGP is a **path-vector** protocol: each advertisement lists the whole sequence of ASes the route passes through, so a router can reject any route that already contains its own AS, which prevents loops. BGP chooses routes by **policy** (business relationships and operator preferences), not just by shortest cost.

:::warning Misconception: "the Internet always takes the shortest path"
Inside one network, OSPF does find least-cost paths. Between networks, BGP follows policy, such as preferring a paying customer's link over a peer's. Real Internet paths are often longer than the geographic or hop-count minimum.
:::

## Worked example

Router A runs Dijkstra on the map in the diagram.

\`\`\`python
import heapq

graph = {
    "A": {"B": 2, "C": 5, "D": 1},
    "B": {"A": 2, "C": 3, "D": 2},
    "C": {"A": 5, "B": 3, "D": 3, "E": 1},
    "D": {"A": 1, "B": 2, "C": 3, "E": 4},
    "E": {"C": 1, "D": 4},
}

def dijkstra(graph, source):
    dist = {source: 0}
    first_hop = {}
    done = set()
    heap = [(0, source, "-")]
    while heap:
        d, node, hop = heapq.heappop(heap)
        if node in done:
            continue
        done.add(node)
        first_hop[node] = hop
        print(f"settle {node} at cost {d}")
        for nbr, cost in sorted(graph[node].items()):
            if d + cost < dist.get(nbr, float("inf")):
                dist[nbr] = d + cost
                heapq.heappush(heap, (d + cost, nbr, nbr if node == source else hop))
    return dist, first_hop

dist, hop = dijkstra(graph, "A")
for node in sorted(dist):
    print(f"{node}: cost {dist[node]}, first hop {hop[node]}")
\`\`\`

\`\`\`output
settle A at cost 0
settle D at cost 1
settle B at cost 2
settle C at cost 4
settle E at cost 5
A: cost 0, first hop -
B: cost 2, first hop B
C: cost 4, first hop D
D: cost 1, first hop D
E: cost 5, first hop D
\`\`\`

A settles itself, then D at cost 1. From D, C improves from 5 to 1 + 3 = 4 and E becomes 1 + 4 = 5. B settles at cost 2 directly; going through B would make C cost 5, which is no better. C settles at 4. Going from C to E costs 4 + 1 = 5, which only ties with the existing 5, so E stays as it is and settles last. A's forwarding table sends B traffic directly to B, and everything else to D.`,
          keyTerms: [
            { term: "Link-state routing", definition: "Every router learns the full topology by flooding and computes paths with Dijkstra's algorithm." },
            { term: "Distance-vector routing", definition: "Routers exchange their cost to each destination with neighbours and apply the Bellman-Ford equation." },
            { term: "Count to infinity", definition: "Slow convergence after a failure, when distance-vector routers keep raising costs based on each other's stale routes." },
            { term: "Autonomous system", definition: "A network under one administration that sets its own routing policy, connected to others with BGP." },
            { term: "BGP", definition: "Border Gateway Protocol: the path-vector protocol that exchanges routes between autonomous systems based on policy." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "One distance-vector update",
            prompt: `Write \`dv_update(me, links, vectors)\`.

- \`me\` is this router's name.
- \`links\` maps each neighbour to the cost of the direct link, e.g. \`{"B": 1, "C": 4}\`.
- \`vectors\` maps each neighbour to the distance vector it last advertised, e.g. \`{"B": {"B": 0, "C": 2, "D": 5}}\`.

Return a dict mapping every reachable destination to a tuple \`(cost, next_hop)\` using the Bellman-Ford equation. Include \`me: (0, me)\`. If two neighbours give the same cost, choose the alphabetically smaller neighbour. A neighbour with no vector yet is still reachable through its direct link.`,
            starter: `def dv_update(me, links, vectors):
    table = {me: (0, me)}
    for nbr, cost in links.items():
        table[nbr] = (cost, nbr)
    return table
`,
            solution: `def dv_update(me, links, vectors):
    table = {me: (0, me)}
    for nbr in sorted(links):
        vector = dict(vectors.get(nbr, {}))
        vector.setdefault(nbr, 0)
        for dest, their_cost in vector.items():
            if dest == me:
                continue
            total = links[nbr] + their_cost
            if dest not in table or total < table[dest][0]:
                table[dest] = (total, nbr)
    return table
`,
            tests: [
              { name: "direct links only", check: "dv_update('A', {'B': 1, 'C': 4}, {}) == {'A': (0, 'A'), 'B': (1, 'B'), 'C': (4, 'C')}" },
              { name: "a cheaper path via a neighbour wins", check: "dv_update('A', {'B': 1, 'C': 4}, {'B': {'B': 0, 'C': 2}})['C'] == (3, 'B')" },
              { name: "learns destinations it has no link to", check: "dv_update('A', {'B': 1, 'C': 4}, {'B': {'D': 5}, 'C': {'D': 1}})['D'] == (5, 'C')" },
              { name: "ties go to the alphabetically smaller neighbour", check: "dv_update('A', {'C': 2, 'B': 2}, {'B': {'D': 3}, 'C': {'D': 3}})['D'] == (5, 'B')" },
              { name: "a tie with a direct link also goes to the smaller neighbour", check: "dv_update('A', {'B': 1, 'C': 3}, {'B': {'B': 0, 'C': 2}})['C'] == (3, 'B')" },
              { name: "routes back to itself are ignored", check: "dv_update('A', {'B': 1}, {'B': {'A': 1, 'E': 2}}) == {'A': (0, 'A'), 'B': (1, 'B'), 'E': (3, 'B')}" },
            ],
            hints: [
              "For each neighbour N and each destination D in N's vector, the candidate cost is links[N] + vectors[N][D].",
              "Treat a neighbour's cost to itself as 0, even if its vector is missing.",
              "Process neighbours in sorted order and only replace an entry when the new cost is strictly smaller; that makes ties go to the smaller name.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why can a distance-vector protocol suffer from count to infinity while a link-state protocol does not?",
              options: [
                "Routers trust neighbours' totals without the full map",
                "Link-state routers send updates more often than distance-vector ones",
                "Distance-vector protocols use Dijkstra, which fails on changing graphs",
                "Link-state protocols forbid links with costs higher than one",
              ],
              answer: 0,
              feedback: [
                "Correct. A router cannot tell that a neighbour's route to C actually passes back through itself.",
                "Update frequency is not the cause; the problem is what information is shared, not how often.",
                "It is the other way round: link-state routers run Dijkstra, distance-vector routers use Bellman-Ford.",
                "Link-state protocols allow any positive link costs.",
              ],
              explain: "With only neighbours' summary costs, a distance-vector router can accept a route that loops back through itself. Link-state routers compute from the full topology.",
            },
            {
              type: "multi",
              prompt: "Which statements about OSPF and BGP are correct? Select all that apply.",
              options: [
                "OSPF floods link information and runs Dijkstra on the topology",
                "BGP advertisements carry the list of autonomous systems on the path",
                "BGP always picks the route with the fewest router hops",
                "OSPF is used inside one organisation's network",
                "RIP routers send their distance vectors only to neighbours",
              ],
              answers: [0, 1, 3, 4],
              feedback: [
                "Correct: OSPF is the standard example of link-state routing.",
                "Correct: BGP is a path-vector protocol, and the AS path is used to detect loops.",
                "Incorrect: BGP chooses by policy, such as business relationships, not by hop count alone.",
                "Correct: OSPF is an interior protocol; BGP connects separate autonomous systems.",
                "Correct: RIP is distance vector. Flooding link costs to every router is link-state behaviour.",
              ],
              explain: "OSPF computes least-cost paths inside a network; BGP exchanges policy-driven path-vector routes between networks.",
            },
          ],
          takeaways: [
            "Link-state routers flood link costs, share one map and run Dijkstra: fast convergence, more messages.",
            "Distance-vector routers apply Bellman-Ford to neighbours' vectors: simple, but slow to hear bad news.",
            "Count to infinity creates routing loops; split horizon and poisoned reverse reduce it.",
            "BGP connects autonomous systems with policy-based path-vector routing.",
          ],
        },
        {
          id: "nat-icmp-ipv6",
          title: "NAT, ICMP and IPv6",
          objectives: [
            "Trace how a NAT router rewrites addresses and ports and why unsolicited inbound traffic fails",
            "Explain how traceroute uses the TTL field and ICMP Time Exceeded messages",
            "Read and compress IPv6 addresses and state how IPv6 differs from IPv4",
          ],
          body: `IPv4's 4.3 billion addresses ran out long ago in practice. This lesson covers the workaround that kept IPv4 going (NAT), the protocol networks use to report problems (ICMP), and IPv4's successor (IPv6).

## NAT: many hosts, one public address

A home network typically uses private addresses from \`192.168.0.0/16\`. Those cannot appear on the public Internet. The home router performs **Network Address Translation** (NAT, more precisely port translation): for each outgoing connection it replaces the private source address and port with its own public address and a port it chooses, and records the mapping in a **translation table**. When replies arrive at that public port, it looks up the mapping and rewrites the destination back.

\`\`\`text
inside                     NAT router 203.0.113.5          outside
192.168.1.10:51000  --->   203.0.113.5:40000  --->   198.51.100.7:443
192.168.1.11:51000  --->   203.0.113.5:40001  --->   198.51.100.7:443
replies to :40001   <---   look up 40001 -> 192.168.1.11:51000
\`\`\`

\`\`\`python
PUBLIC_IP = "203.0.113.5"
nat_table = {}          # (private ip, private port) -> public port
reverse = {}            # public port -> (private ip, private port)
next_port = 40000

def outbound(src_ip, src_port, dst):
    global next_port
    key = (src_ip, src_port)
    if key not in nat_table:
        nat_table[key] = next_port
        reverse[next_port] = key
        next_port += 1
    return (PUBLIC_IP, nat_table[key], dst)

def inbound(dst_port):
    return reverse.get(dst_port, "drop: no mapping")

print(outbound("192.168.1.10", 51000, "198.51.100.7:443"))
print(outbound("192.168.1.11", 51000, "198.51.100.7:443"))
print(inbound(40001))
print(inbound(40999))
\`\`\`

\`\`\`output
('203.0.113.5', 40000, '198.51.100.7:443')
('203.0.113.5', 40001, '198.51.100.7:443')
('192.168.1.11', 51000)
drop: no mapping
\`\`\`

Two hosts used the same private port, and NAT kept them apart by giving them different public ports. The last line shows NAT's main side effect: a packet arriving at a port with no mapping has nowhere to go. Hosts behind NAT can open connections but cannot easily *accept* them, which complicates peer-to-peer applications and running servers at home. NAT also breaks the original end-to-end design, because the router must rewrite transport-layer ports and fix the checksums.

NAT can also be stacked. Many mobile and some broadband providers run **carrier-grade NAT**: customers receive addresses from the shared block \`100.64.0.0/10\`, and the provider's NAT maps many customers onto each public address. A home router behind it then performs a second translation, which makes accepting inbound connections even harder.

:::warning Misconception: "NAT is a firewall"
NAT drops unsolicited inbound packets as a side effect of having no mapping, so it can look like security. It was designed to save addresses, not to enforce a policy. Port-forwarding rules, protocols that open mappings automatically and IPv6 (where NAT is usually absent) all bypass it. Use a real firewall for protection, as Module 5 explains.
:::

## ICMP: the network's error reports

**ICMP** (Internet Control Message Protocol) carries error and diagnostic messages inside IP packets. Three message types matter most:

- **Echo request** (type 8) and **echo reply** (type 0): used by \`ping\` to test reachability and measure round-trip time.
- **Destination unreachable** (type 3): for example, no route to the network or nothing listening on a UDP port.
- **Time exceeded** (type 11): a router decremented a packet's TTL to zero and discarded it.

Every IPv4 packet has an 8-bit **TTL** (time to live) field. Each router subtracts one before forwarding. A packet whose TTL reaches zero is dropped, and the router sends back an ICMP Time Exceeded message. This stops packets caught in a routing loop from circling forever.

**traceroute** turns this into a map. It sends probes with TTL 1, then 2, then 3, and so on. The probe with TTL k expires at the k-th router, which reveals itself by sending Time Exceeded. When a probe finally reaches the destination, the destination answers instead. Routers that are configured not to send ICMP show up as \`* * *\`.

## IPv6 essentials

**IPv6** (RFC 8200) uses **128-bit** addresses, written as eight groups of four hexadecimal digits. You may drop leading zeros in each group and replace one run of all-zero groups with \`::\`. Other differences:

- A fixed **40-byte** base header with no header checksum, so routers do less work per packet.
- Routers never fragment packets; only the sending host may, after discovering the path MTU.
- **Neighbor Discovery**, built on ICMPv6, replaces ARP.
- Every interface has a **link-local** address in \`fe80::/10\`; the loopback address is \`::1\`.

The cost of IPv6 is a long transition: networks run IPv4 and IPv6 side by side (dual stack), and every device, tool and firewall rule must handle both.

## Worked example

\`\`\`python
import ipaddress

addr = ipaddress.ip_address("2001:0db8:0000:0000:0000:ff00:0042:8329")
print(addr.compressed)
print(addr.exploded)
print("bits:", addr.max_prefixlen)
print("link-local fe80::1?", ipaddress.ip_address("fe80::1").is_link_local)
print("loopback ::1?", ipaddress.ip_address("::1").is_loopback)
\`\`\`

\`\`\`output
2001:db8::ff00:42:8329
2001:0db8:0000:0000:0000:ff00:0042:8329
bits: 128
link-local fe80::1? True
loopback ::1? True
\`\`\`

To compress by hand, drop leading zeros group by group: \`0db8\` becomes \`db8\`, \`0042\` becomes \`42\`. Then replace the longest run of zero groups, three of them here, with \`::\`. You may use \`::\` only once, otherwise a reader could not tell how many zeros each one hides.`,
          keyTerms: [
            { term: "Translation table", definition: "A NAT router's record of which public port belongs to which private address and port." },
            { term: "ICMP", definition: "Internet Control Message Protocol: carries error reports and diagnostics such as echo and time exceeded." },
            { term: "TTL (IP)", definition: "A hop counter decremented by every router; a packet reaching zero is discarded." },
            { term: "Link-local address", definition: "An IPv6 address in fe80::/10 valid only on one link, present on every IPv6 interface." },
          ],
          exercise: {
            type: "predict",
            title: "Predict a traceroute",
            language: "python",
            prompt: "This program simulates traceroute through three routers, one of which does not send ICMP messages. What does it print?",
            code: `routers = [("10.0.0.1", True), ("100.64.3.1", False), ("198.51.100.9", True)]
destination = "203.0.113.80"

def probe(ttl):
    for name, sends_icmp in routers:
        ttl -= 1                      # every router decrements the TTL
        if ttl == 0:
            return f"{name} time exceeded" if sends_icmp else "*"
    return f"{destination} echo reply"

for ttl in range(1, 5):
    print(ttl, probe(ttl))
`,
            accept: ["1 10.0.0.1 time exceeded\n2 *\n3 198.51.100.9 time exceeded\n4 203.0.113.80 echo reply"],
            explain: "The probe with TTL k expires at the k-th router. Router 2 drops the packet silently, so traceroute shows an asterisk. With TTL 4 the probe survives all three routers and the destination replies.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A student runs a game server on a laptop at home, behind a typical home NAT router. Friends on the Internet cannot connect, although the student can browse the web normally.",
              prompt: "What is the most likely reason?",
              options: [
                "Incoming connections reach a public port that has no NAT mapping",
                "The laptop's private address is blocked by the friends' providers",
                "NAT rewrites outgoing packets only for traffic sent to port 443",
                "ICMP Time Exceeded messages are stopping the friends' packets",
              ],
              answer: 0,
              feedback: [
                "Correct. Mappings are created by outgoing traffic. Unsolicited inbound packets find no entry and are dropped, unless port forwarding is configured.",
                "The friends never see the private address; they connect to the router's public address.",
                "NAT translates all outgoing connections, whatever the destination port.",
                "Time Exceeded is sent when a TTL hits zero; it is unrelated to NAT mappings.",
              ],
              explain: "NAT creates mappings for outbound connections. Inbound connections need a manual port-forwarding rule or a technique that opens a mapping from inside.",
            },
            {
              type: "fill",
              prompt: "Write the compressed form of the IPv6 address 2001:0db8:0000:0000:0000:0000:0000:0001. ____",
              accept: ["2001:db8::1"],
              explain: "Drop leading zeros (0db8 becomes db8) and replace the run of six zero groups with ::.",
            },
          ],
          takeaways: [
            "NAT maps private (address, port) pairs to public ports; unsolicited inbound traffic has no mapping.",
            "NAT conserves addresses but is not a security control and breaks end-to-end reachability.",
            "Routers decrement TTL; at zero they drop the packet and send ICMP Time Exceeded, which traceroute uses.",
            "IPv6 has 128-bit addresses, a 40-byte header without a checksum, and Neighbor Discovery instead of ARP.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "fill",
            prompt: "A host has the address 203.0.113.130/25. What is the broadcast address of its subnet? ____",
            accept: ["203.0.113.255"],
            explain: "A /25 splits the last octet at 128. 130 is in 128 to 255, so the network is 203.0.113.128 and the broadcast is 203.0.113.255.",
          },
          {
            type: "single",
            prompt: "Which address is a private (RFC 1918) address?",
            options: ["172.32.0.10", "192.169.1.1", "172.20.14.3", "11.0.0.1"],
            answer: 2,
            feedback: [
              "172.16.0.0/12 runs only from 172.16.0.0 to 172.31.255.255, so 172.32 is public.",
              "The private block is 192.168.0.0/16; 192.169 is outside it.",
              "Correct. 172.20.14.3 lies within 172.16.0.0/12.",
              "Only 10.0.0.0/8 is private in that range; 11.0.0.1 is public.",
            ],
            explain: "RFC 1918 reserves 10.0.0.0/8, 172.16.0.0/12 (172.16 to 172.31) and 192.168.0.0/16.",
          },
          {
            type: "debug",
            prompt: "This longest-prefix-match function always returns None. Click the line with the bug.",
            language: "python",
            code: "import ipaddress\n\ndef lookup(table, dst):\n    addr = ipaddress.ip_address(dst)\n    best, best_len = None, -1\n    for prefix, hop in table:\n        net = ipaddress.ip_network(prefix)\n        if addr in net and net.prefixlen < best_len:\n            best, best_len = hop, net.prefixlen\n    return best",
            answerLine: 8,
            fix: "        if addr in net and net.prefixlen > best_len:",
            explain: "best_len starts at -1, and no prefix length is below -1, so nothing is ever chosen. The test must keep a match whose prefix is longer than the best so far.",
          },
          {
            type: "scenario",
            scenario: "In a RIP network, routers A, B and C form a line. The link between B and C fails. Without split horizon, A and B keep advertising ever higher costs to C to each other for several rounds.",
            prompt: "What happens to packets for C during this time?",
            options: [
              "They are delivered by A over a longer backup path",
              "B sends them back to A and they bounce in a loop until the TTL expires",
              "B buffers them until the B-C link is repaired",
              "A converts them to ICMP echo requests to probe for C",
            ],
            answer: 1,
            feedback: [
              "A has no other path to C; its only route went through B.",
              "Correct. B thinks C is reachable via A and A thinks it is reachable via B, so packets loop until their TTL reaches zero.",
              "Routers do not hold packets waiting for repairs; they forward according to the current table.",
              "Routers do not rewrite data packets into ICMP probes.",
            ],
            explain: "Count to infinity creates a temporary routing loop. The TTL field eventually discards the looping packets.",
          },
          {
            type: "multi",
            prompt: "Which are true of IPv6 compared with IPv4? Select all that apply.",
            options: [
              "Addresses are 128 bits long",
              "Routers fragment packets that are too large",
              "The base header has no checksum",
              "Neighbor Discovery replaces ARP",
              "Every address must be written out in full",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Correct: IPv6 addresses are 128 bits.",
              "Incorrect: in IPv6 only the sending host fragments; routers drop oversized packets and report back with ICMPv6.",
              "Correct: the 40-byte base header drops the checksum, leaving error detection to other layers.",
              "Correct: Neighbor Discovery, built on ICMPv6, maps addresses to link-layer addresses.",
              "Incorrect: leading zeros may be dropped and one run of zero groups may be replaced with ::.",
            ],
            explain: "IPv6 has longer addresses, a simpler fixed header without a checksum, no router fragmentation and Neighbor Discovery instead of ARP.",
          },
          {
            type: "order",
            prompt: "Put the steps of Dijkstra's algorithm in order for one iteration after initialisation.",
            items: [
              "Pick the unsettled node with the smallest known distance",
              "Mark that node as settled",
              "For each neighbour, compute the distance through the settled node",
              "If that distance is smaller, update the neighbour's distance and first hop",
              "Repeat until every reachable node is settled",
            ],
            explain: "Dijkstra settles the closest unsettled node, then relaxes its neighbours, and repeats.",
          },
        ],
      },
    },
    {
      id: "transport-layer",
      title: "The transport layer: UDP and TCP",
      summary: "Deliver data between processes with ports and UDP, build reliability from acknowledgements and windows, and follow TCP through its handshake, flow control and congestion control.",
      lessons: [
        {
          id: "ports-sockets-udp",
          title: "Ports, sockets and UDP",
          objectives: [
            "Explain how port numbers and sockets deliver data to the right process",
            "Build and parse a UDP header with Python's struct module, including its checksum",
            "Decide when UDP is a better choice than TCP and justify the trade-off",
          ],
          body: `IP delivers packets to a *host*. But a host runs many programs at once: a browser, a chat app, a music stream. The transport layer adds the last step, delivery to the right **process**. It does this with **port numbers**.

## Ports and sockets

A port is a 16-bit number, so it ranges from 0 to 65,535. Servers listen on well-known ports: DNS on 53, HTTP on 80, HTTPS on 443. IANA divides the range into well-known ports (0 to 1023), registered ports (1024 to 49151) and dynamic ports (49152 to 65535). A client usually gets a temporary **ephemeral port** chosen by the operating system for each connection.

A **socket** is the operating system's handle for one endpoint of communication: a program opens a socket, binds it to an address and port, and reads and writes through it. When a packet arrives, the kernel decides which socket gets it. This step is called **demultiplexing**:

- A UDP socket is identified by its local IP address and port. Datagrams from any sender to that port go to the same socket.
- A TCP connection is identified by a **4-tuple**: source IP, source port, destination IP, destination port. That is how one web server on port 443 keeps thousands of clients' connections apart.

## UDP: the minimal transport

**UDP** (User Datagram Protocol, RFC 768) adds almost nothing to IP. Its header is 8 bytes:

\`\`\`text
 0               16              31   (bit offsets)
+---------------+---------------+
|  source port  |   dest port   |
+---------------+---------------+
|    length     |   checksum    |
+---------------+---------------+
|  payload ...                  |
+-------------------------------+
length = header + payload in bytes
\`\`\`

There is no connection set-up, no acknowledgement, no retransmission, no ordering and no rate control. Each \`sendto\` call produces one datagram, which arrives whole, or not at all. The **checksum** is the Internet checksum from Module 1, computed over the UDP header, the payload and a **pseudo-header** holding the source IP, destination IP, protocol number (17 for UDP) and UDP length. Including the IP addresses means a datagram delivered to the wrong host fails the check. Over IPv4, a checksum field of 0 means "no checksum was computed". If the real checksum works out to 0, the sender transmits it as \`0xFFFF\` instead, which is the same value in one's complement arithmetic.

## When UDP is the right choice

UDP's lack of features is the point. Choose it when:

- **Late data is useless.** In a voice call, a packet that arrives 300 ms late is worse than a lost one. The audio codec hides a small gap, while a retransmission would add delay to every packet behind it.
- **The exchange is one request and one response.** A DNS lookup fits in one datagram each way. A TCP handshake would add a whole round trip before the question is even asked.
- **The application wants its own reliability.** QUIC, the transport under HTTP/3, runs over UDP and implements reliable streams in user space, so it can evolve without operating-system updates.

The trade-off: with UDP your application must handle loss, duplication, reordering and congestion itself, or accept them. DNS clients, for example, simply retry a query on a timer if no answer arrives.

:::warning Misconception: "UDP is faster than TCP"
UDP does not make bits travel faster. It avoids the handshake round trip and the waiting for retransmissions behind a lost packet. On a clean network, a bulk file transfer over TCP is just as fast. A UDP sender that ignores congestion can even be *slower*, because it overloads the path and loses more packets.
:::

## Worked example

Build a UDP datagram from 192.0.2.1 port 53000 to 198.51.100.53 port 53 carrying \`hello\`. The \`struct\` format \`!HHHH\` means network byte order (big-endian, \`!\`) and four unsigned 16-bit integers.

\`\`\`python
import struct, ipaddress

def checksum(data):
    if len(data) % 2:
        data += b"\\x00"
    total = 0
    for i in range(0, len(data), 2):
        total += (data[i] << 8) | data[i + 1]
        total = (total & 0xFFFF) + (total >> 16)
    return ~total & 0xFFFF

def udp_datagram(src_ip, dst_ip, src_port, dst_port, payload):
    length = 8 + len(payload)
    pseudo = (ipaddress.ip_address(src_ip).packed + ipaddress.ip_address(dst_ip).packed
              + struct.pack("!BBH", 0, 17, length))
    header = struct.pack("!HHHH", src_port, dst_port, length, 0)
    csum = checksum(pseudo + header + payload)
    return struct.pack("!HHHH", src_port, dst_port, length, csum) + payload, pseudo

dgram, pseudo = udp_datagram("192.0.2.1", "198.51.100.53", 53000, 53, b"hello")
print(dgram.hex(" "))
src, dst, length, csum = struct.unpack("!HHHH", dgram[:8])
print(f"src={src} dst={dst} length={length} checksum=0x{csum:04x} payload={dgram[8:]!r}")
print("receiver check:", checksum(pseudo + dgram))
\`\`\`

\`\`\`output
cf 08 00 35 00 0d 00 5a 68 65 6c 6c 6f
src=53000 dst=53 length=13 checksum=0x005a payload=b'hello'
receiver check: 0
\`\`\`

Read the hex dump in pairs of bytes: \`cf 08\` is 53000, \`00 35\` is 53, \`00 0d\` is 13 (8 header bytes plus 5 payload bytes), then the checksum, then the ASCII bytes of \`hello\`. The sender computes the checksum with the checksum field set to zero. The receiver sums everything, including the checksum, and gets zero after inversion, so the datagram is accepted.`,
          keyTerms: [
            { term: "Socket", definition: "An operating-system handle for one communication endpoint, bound to an address and port." },
            { term: "Ephemeral port", definition: "A temporary port the operating system assigns to the client side of a connection." },
            { term: "Demultiplexing", definition: "Using header fields such as ports to deliver an arriving segment to the right socket." },
            { term: "Pseudo-header", definition: "IP addresses, protocol and length included in the UDP or TCP checksum calculation but not sent as part of the segment." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Parse a UDP datagram",
            prompt: `Write \`parse_udp(datagram)\` that takes raw \`bytes\` and returns a dict with the int fields \`"src_port"\`, \`"dst_port"\`, \`"length"\`, \`"checksum"\` and the \`bytes\` field \`"payload"\`.

Return \`None\` if the datagram is shorter than the 8-byte header, or if the length field does not equal the number of bytes received. Use \`struct.unpack\` with network byte order.`,
            starter: `import struct


def parse_udp(datagram):
    src, dst = struct.unpack("<HH", datagram[:4])
    return {"src_port": src, "dst_port": dst}
`,
            solution: `import struct


def parse_udp(datagram):
    if len(datagram) < 8:
        return None
    src, dst, length, csum = struct.unpack("!HHHH", datagram[:8])
    if length != len(datagram):
        return None
    return {"src_port": src, "dst_port": dst, "length": length, "checksum": csum, "payload": datagram[8:]}
`,
            tests: [
              { name: "parses the worked example", check: "parse_udp(bytes.fromhex('cf080035000d005a68656c6c6f')) == {'src_port': 53000, 'dst_port': 53, 'length': 13, 'checksum': 0x005a, 'payload': b'hello'}" },
              { name: "empty payload is valid", check: "parse_udp(bytes.fromhex('1f90c35000080000')) == {'src_port': 8080, 'dst_port': 50000, 'length': 8, 'checksum': 0, 'payload': b''}" },
              { name: "too short returns None", check: "parse_udp(bytes.fromhex('cf080035')) is None" },
              { name: "length mismatch returns None", check: "parse_udp(bytes.fromhex('cf080035000e005a68656c6c6f')) is None" },
              { name: "a length field that is too small returns None", check: "parse_udp(bytes.fromhex('cf080035000c005a68656c6c6f')) is None" },
            ],
            hints: [
              "The format string '!HHHH' unpacks four big-endian unsigned 16-bit numbers from 8 bytes.",
              "Check len(datagram) < 8 before unpacking, then compare the length field with len(datagram).",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A team is building a multiplayer game that sends each player's position 30 times per second. Each update replaces the previous one.",
              prompt: "Why might they choose UDP over TCP for these updates?",
              options: [
                "UDP packets travel through routers at a higher priority",
                "A lost update is replaced soon, so retransmission only adds delay",
                "TCP cannot carry more than one message per round-trip time",
                "UDP guarantees delivery order, which positions need",
              ],
              answer: 1,
              feedback: [
                "Routers do not prioritise UDP over TCP by default; both are forwarded as IP packets.",
                "Correct. With TCP, one lost packet holds back every later update until it is retransmitted, even though the old position no longer matters.",
                "TCP can have many segments in flight per round trip; its window controls how many.",
                "UDP provides no ordering at all; the application must handle reordering itself.",
              ],
              explain: "For frequently replaced, time-sensitive data, waiting for a retransmission is worse than skipping a lost packet.",
            },
            {
              type: "fill",
              prompt: "A UDP datagram carries 512 bytes of payload. Its length field holds the value ____.",
              accept: ["520"],
              explain: "The length field counts the 8-byte header plus the payload: 8 + 512 = 520.",
            },
          ],
          takeaways: [
            "Ports deliver data to processes; TCP connections are identified by a 4-tuple of addresses and ports.",
            "UDP adds only ports, a length and a checksum to IP, in an 8-byte header.",
            "The UDP checksum covers a pseudo-header with the IP addresses, so misdelivered datagrams are caught.",
            "Use UDP when late data is useless, exchanges are tiny, or the application implements its own reliability.",
          ],
        },
        {
          id: "reliable-delivery",
          title: "Reliable delivery: stop-and-wait, Go-Back-N and selective repeat",
          objectives: [
            "Explain how acknowledgements, timers and sequence numbers recover from loss",
            "Calculate sender utilisation for stop-and-wait and for a pipelined window",
            "Compare how Go-Back-N and selective repeat recover from a lost packet",
          ],
          body: `IP may lose, duplicate or reorder packets, and it never says so. Reliable protocols such as TCP rebuild a perfect byte stream on top of it. They use the same few tools: **acknowledgements** (ACKs) to confirm arrival, **timers** to detect loss, **retransmission** to repair it and **sequence numbers** to spot duplicates and restore order.

## Stop-and-wait

The simplest reliable protocol sends one packet, then waits. If the ACK arrives, it sends the next packet. If the timer expires first, it sends the same packet again. Sequence numbers, even just alternating 0 and 1, let the receiver recognise a duplicate when an ACK was lost rather than the data.

It works, but it is painfully slow on fast, long links. The sender spends L / R seconds transmitting, then sits idle for a whole round trip.

\`\`\`text
sender    |=pkt=|------------------ idle ------------------|=pkt=|
          0     L/R                                    RTT + L/R
receiver           \\_____ arrives ____ ACK sent ______/
utilisation = (L/R) / (RTT + L/R)
\`\`\`

**Utilisation** is the fraction of time the sender is actually transmitting. The fix is **pipelining**: allow up to N unacknowledged packets in flight at once. Utilisation rises to N x (L/R) / (RTT + L/R), up to a maximum of 1. To fill the link, the window must cover the bandwidth-delay product from Module 1.

### Choosing the timeout

The retransmission timer needs care. If it is shorter than the real round-trip time, the sender retransmits packets that were merely slow, wasting bandwidth. If it is much longer, every real loss costs a long, idle wait. TCP therefore measures the RTT continually and sets its timeout from the average RTT plus a margin based on how much the RTT varies.

## Go-Back-N

In **Go-Back-N** (GBN), the sender may have up to N unacknowledged packets in flight. The receiver accepts only the next packet in order and throws away anything after a gap. Its ACKs are **cumulative**: "ACK 5" means "I have everything up to and including 5". The sender keeps one timer, for the oldest unacknowledged packet. If it expires, the sender resends that packet *and every packet after it*.

GBN keeps the receiver simple: no buffer for out-of-order packets. The cost is wasted bandwidth: one loss can trigger the retransmission of a whole window of packets that had in fact arrived.

## Selective repeat

In **selective repeat** (SR), the receiver buffers out-of-order packets and acknowledges each one individually. The sender keeps a timer per packet and resends only the ones that time out. That saves bandwidth, but costs memory and bookkeeping on both sides. SR also has a subtle rule: the window must be at most half the sequence-number space. Otherwise, after lost ACKs, the receiver cannot tell an old retransmission from a new packet with a reused number.

TCP mixes the two. Its basic ACKs are cumulative, as in GBN. But receivers buffer out-of-order data, and the selective acknowledgement (SACK) option tells the sender exactly which blocks arrived, which is close to selective repeat.

:::warning Misconception: "a bigger window always helps"
A window larger than the bandwidth-delay product cannot push utilisation above 100%. The extra packets just sit in router queues, adding delay. If the queue overflows, they cause the very losses that reliability must then repair. The right window matches the path, which is why TCP adapts it continually, as the last lesson of this module shows.
:::

## Worked example

A 1 Gbit/s link has a 30 ms RTT. Packets are 1,000 bytes.

1. Transmission time: L / R = 8,000 bits / 10^9 bit/s = 8 microseconds.
2. Stop-and-wait utilisation: 0.008 ms / (30 + 0.008) ms, about 0.027%. The sender's useful throughput is about 267 kbit/s on a 1 Gbit/s link.
3. Window needed for full utilisation: (30 + 0.008) / 0.008, which is about 3,751 packets, roughly 3.75 MB in flight. This is about one bandwidth-delay product.

\`\`\`python
def utilisation(packet_bytes, rate_bps, rtt_s, window=1):
    t = packet_bytes * 8 / rate_bps          # transmission time of one packet
    return min(1.0, window * t / (rtt_s + t))

for n in (1, 100, 1000, 3751):
    print(f"window {n:>4}: utilisation {utilisation(1000, 1e9, 0.030, n):.4%}")

def retransmissions(total, window, lost, protocol):
    """Packets resent after packet lost is dropped once (no other losses)."""
    if protocol == "SR":
        return [lost]
    last_sent = min(total - 1, lost + window - 1)   # window was full when the timer fired
    return list(range(lost, last_sent + 1))

print("Go-Back-N resends:", retransmissions(10, 4, 2, "GBN"))
print("Selective repeat resends:", retransmissions(10, 4, 2, "SR"))
\`\`\`

\`\`\`output
window    1: utilisation 0.0267%
window  100: utilisation 2.6660%
window 1000: utilisation 26.6596%
window 3751: utilisation 100.0000%
Go-Back-N resends: [2, 3, 4, 5]
Selective repeat resends: [2]
\`\`\`

In the second part, packet 2 of 10 is lost with a window of 4. By the time packet 2's timer fires, the sender has also sent 3, 4 and 5. Go-Back-N resends all four. Selective repeat resends only packet 2, because the receiver buffered 3, 4 and 5.`,
          keyTerms: [
            { term: "Acknowledgement (ACK)", definition: "A message from the receiver confirming that data arrived." },
            { term: "Cumulative ACK", definition: "An acknowledgement that confirms all data up to a given sequence number." },
            { term: "Pipelining", definition: "Sending several packets before the first is acknowledged, to keep the link busy." },
            { term: "Utilisation", definition: "The fraction of time a sender spends transmitting useful data." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "How big must the window be?",
            prompt: `Write two functions. Use the transmission time t = packet_bytes x 8 / rate_bps seconds.

- \`utilisation(packet_bytes, rate_bps, rtt_ms, window=1)\` returns window x t / (RTT + t), capped at 1.0. Note the RTT is given in **milliseconds**.
- \`window_for_full(packet_bytes, rate_bps, rtt_ms)\` returns the smallest whole number of packets N for which utilisation reaches 1.0.`,
            starter: `def utilisation(packet_bytes, rate_bps, rtt_ms, window=1):
    t = packet_bytes / rate_bps
    return window * t / rtt_ms


def window_for_full(packet_bytes, rate_bps, rtt_ms):
    return 1
`,
            solution: `import math


def utilisation(packet_bytes, rate_bps, rtt_ms, window=1):
    t = packet_bytes * 8 / rate_bps
    rtt = rtt_ms / 1000
    return min(1.0, window * t / (rtt + t))


def window_for_full(packet_bytes, rate_bps, rtt_ms):
    # (RTT + t) / t = 1 + RTT / t; one division at the end avoids rounding drift
    return 1 + math.ceil(rtt_ms * rate_bps / (packet_bytes * 8 * 1000))
`,
            tests: [
              { name: "stop-and-wait on a long fast link", check: "abs(utilisation(1000, 1e9, 30) - 0.000266596) < 1e-8" },
              { name: "a window of 1000 packets", check: "abs(utilisation(1000, 1e9, 30, 1000) - 0.266596) < 1e-5" },
              { name: "utilisation is capped at 1", check: "utilisation(1000, 1e9, 30, 10000) == 1.0" },
              { name: "window that fills the 1 Gbit/s, 30 ms path", check: "window_for_full(1000, 1e9, 30) == 3751" },
              { name: "a slow, short link needs a small window", check: "window_for_full(1500, 10e6, 2) == 3" },
              { name: "a part packet rounds up, not to the nearest", check: "window_for_full(1500, 10e6, 5) == 6" },
            ],
            hints: [
              "Convert the RTT to seconds before mixing it with t.",
              "Utilisation reaches 1 when N x t >= RTT + t, so N = ceil((RTT + t) / t).",
              "That formula is right, but floating-point error can push an exact answer up by one. (RTT + t) / t equals 1 + RTT / t, so you can multiply everything out first and divide once: 1 + ceil(rtt_ms * rate_bps / (packet_bytes * 8000)).",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Go-Back-N uses window N = 8. Packet 20 is lost; packets 21 to 27 arrive. What does the receiver do with 21 to 27?",
              options: [
                "Buffers them and acknowledges each one",
                "Discards them and keeps acknowledging 19",
                "Delivers them and asks for 20 only",
                "Reorders them once 20 is resent",
              ],
              answer: 1,
              feedback: [
                "That is selective repeat. A Go-Back-N receiver keeps no buffer for out-of-order packets.",
                "Correct. The GBN receiver accepts only in-order packets and re-sends the cumulative ACK for 19.",
                "Data must be delivered to the application in order, so nothing after the gap can be passed up yet.",
                "Reordering needs a buffer, which Go-Back-N receivers do not keep.",
              ],
              explain: "Go-Back-N receivers discard out-of-order packets and repeat the last cumulative ACK; the sender later resends from 20 onward.",
            },
            {
              type: "scenario",
              scenario: "A stop-and-wait protocol sends 1,500-byte packets over a 100 Mbit/s link with a 20 ms round-trip time.",
              prompt: "Roughly what fraction of the time is the sender transmitting?",
              options: ["About 0.6%", "About 6%", "About 60%", "About 0.06%"],
              answer: 0,
              feedback: [
                "Correct. L/R = 12,000 / 10^8 = 0.12 ms, and 0.12 / 20.12 is about 0.006.",
                "That is ten times too high; check the transmission time of 0.12 ms against the 20 ms RTT.",
                "Stop-and-wait cannot get close to this on a path whose RTT is about 170 times the transmission time.",
                "That is ten times too low; 0.12 ms out of about 20 ms is roughly 0.6%.",
              ],
              explain: "Utilisation = (L/R) / (RTT + L/R) = 0.12 / 20.12, about 0.6%.",
            },
          ],
          takeaways: [
            "Reliability comes from ACKs, timers, retransmission and sequence numbers.",
            "Stop-and-wait utilisation is (L/R) / (RTT + L/R), tiny on fast long paths.",
            "Pipelining with a window near the bandwidth-delay product keeps the link busy.",
            "Go-Back-N resends from the lost packet onward; selective repeat resends only what was lost.",
          ],
        },
        {
          id: "tcp-connections",
          title: "TCP: handshake, sequence numbers and flow control",
          objectives: [
            "Trace sequence and acknowledgement numbers through a TCP handshake, data transfer and teardown",
            "Explain how the receive window provides flow control and limits throughput",
            "Describe the purpose of the TIME_WAIT state after closing",
          ],
          body: `TCP (Transmission Control Protocol, RFC 9293) gives applications a reliable, ordered, two-way **byte stream**. Every HTTPS page load before HTTP/3, every \`git push\` and every SSH session runs over it. This lesson follows one connection from start to finish.

## Sequence numbers count bytes

TCP numbers **bytes**, not packets. Each segment's sequence number is the number of its first data byte. The acknowledgement number is the **next byte the receiver expects**. So if a segment starts at byte 4001 and carries 100 bytes, the reply is "ACK 4101".

Each side picks its own **initial sequence number** (ISN) at the start. RFC 9293 builds it from two parts. A steadily increasing clock helps keep segments from an old connection from being mistaken for part of a new one. A keyed hash of the addresses and ports, using a secret, makes the number hard for an off-path attacker to guess, so they cannot easily inject data.

## The three-way handshake

Before any data flows, the two sides agree on their starting numbers:

\`\`\`text
client                                       server
  | -- SYN  seq=4000 ----------------------->  |   client ISN 4000
  | <-- SYN-ACK  seq=9000 ack=4001 ---------  |   server ISN 9000
  | -- ACK  seq=4001 ack=9001 ------------->  |   connection open
  | -- data seq=4001 len=100 -------------->  |
  | <-- data seq=9001 len=1460 ack=4101 ----  |
\`\`\`

The SYN and FIN flags each use up one sequence number even though they carry no data. That is why the server acknowledges 4001, not 4000. The handshake costs one full round trip before the client can send its request. That cost is one reason TLS 1.3 and QUIC work hard to save round trips.

## Flow control: the receive window

Every segment carries a **receive window** (rwnd): how many more bytes the receiver has room for in its buffer. The sender must keep its unacknowledged data within this window. If the application reading the data is slow, the buffer fills, rwnd shrinks, and eventually reaches zero, at which point the sender stops sending. While the window is zero the sender sends small **window probes** from time to time, so it learns when space opens again.

Flow control protects the *receiver*. Protecting the *network* is congestion control, the subject of the next lesson. The two are easy to confuse, but they have different causes and different signals.

The window also caps throughput: a sender can deliver at most one window per round trip. The window field in the TCP header is 16 bits, so without the **window scale** option the largest window is 65,535 bytes. On a 100 ms path that limits a connection to about 65,535 x 8 / 0.1, roughly 5.2 Mbit/s, whatever the link speed. Modern stacks such as Linux negotiate window scaling in the handshake to escape this limit.

:::warning Misconception: "TCP sends messages"
TCP delivers a stream of bytes with no message boundaries. Two \`send\` calls of 100 bytes may arrive as one 200-byte read, or as reads of 37 and 163 bytes. Applications that need messages must add their own **framing**, such as a length prefix or a line ending. You will implement exactly that in Module 4.
:::

## Closing the connection

Each direction is closed separately with a **FIN**, and each FIN is acknowledged. The side that closes first enters the **TIME_WAIT** state and waits for twice the maximum segment lifetime before forgetting the connection. TIME_WAIT has two jobs. It lets the side re-send the final ACK if that ACK was lost. And it stops delayed segments from the old connection being accepted by a new connection that reuses the same ports. Busy servers that open and close many connections can accumulate many sockets in TIME_WAIT. Tools such as \`ss\` show them. This is normal behaviour, not a leak; the sockets disappear on their own when the timer expires.

## Worked example

The program replays a whole short connection, updating each side's next sequence number exactly as TCP does.

\`\`\`python
client_isn, server_isn = 4000, 9000
c_seq, s_seq = client_isn, server_isn
log = []

def send(who, flags, seq, ack, data=0):
    shown = "-" if ack is None else ack
    log.append(f"{who:<6} {flags:<8} seq={seq:<5} ack={shown:<5} len={data}")

send("client", "SYN", c_seq, None); c_seq += 1                 # SYN uses one sequence number
send("server", "SYN-ACK", s_seq, c_seq); s_seq += 1
send("client", "ACK", c_seq, s_seq)
send("client", "PSH-ACK", c_seq, s_seq, 100); c_seq += 100     # 100 bytes of request
send("server", "PSH-ACK", s_seq, c_seq, 1460); s_seq += 1460   # 1460 bytes of response
send("client", "FIN-ACK", c_seq, s_seq); c_seq += 1            # FIN also uses one number
send("server", "FIN-ACK", s_seq, c_seq); s_seq += 1
send("client", "ACK", c_seq, s_seq)
print("\\n".join(log))
\`\`\`

\`\`\`output
client SYN      seq=4000  ack=-     len=0
server SYN-ACK  seq=9000  ack=4001  len=0
client ACK      seq=4001  ack=9001  len=0
client PSH-ACK  seq=4001  ack=9001  len=100
server PSH-ACK  seq=9001  ack=4101  len=1460
client FIN-ACK  seq=4101  ack=10461 len=0
server FIN-ACK  seq=10461 ack=4102  len=0
client ACK      seq=4102  ack=10462 len=0
\`\`\`

Follow the numbers. The client's 100-byte request occupies bytes 4001 to 4100, so the server acknowledges 4101. The server's 1,460-byte response occupies 9001 to 10460, so the client's next ACK is 10461. Each FIN consumes one number, giving the final ACKs of 4102 and 10462. Here the server combined its ACK of the client's FIN with its own FIN, which is common; it could also send them as two segments.`,
          keyTerms: [
            { term: "Three-way handshake", definition: "SYN, SYN-ACK, ACK: the exchange that opens a TCP connection and synchronises sequence numbers." },
            { term: "Initial sequence number", definition: "The hard-to-predict starting sequence number for each direction of a TCP connection." },
            { term: "Flow control", definition: "Limiting the sender so it does not overflow the receiver's buffer, using the receive window." },
            { term: "TIME_WAIT", definition: "The state a TCP endpoint stays in after closing, so late segments and a lost final ACK are handled safely." },
          ],
          exercise: {
            type: "order",
            title: "Order a TCP connection",
            prompt: "A client with ISN 100 talks to a server with ISN 500. The client sends 50 bytes; the server replies with 200 bytes; the client then closes, followed by the server. Put the segments in order.",
            items: [
              "Client: SYN, seq=100",
              "Server: SYN-ACK, seq=500, ack=101",
              "Client: ACK, seq=101, ack=501",
              "Client: data, seq=101, 50 bytes",
              "Server: data, seq=501, 200 bytes, ack=151",
              "Client: FIN, seq=151, ack=701",
              "Server: ACK, ack=152",
              "Server: FIN, seq=701",
              "Client: ACK, ack=702, then TIME_WAIT",
            ],
            explain: "The handshake consumes one sequence number on each side (101, 501). Data advances the numbers by its length (151, 701). Each FIN consumes one more, so the final ACKs are 152 and 702. The side that closed first waits in TIME_WAIT.",
          },
          check: [
            {
              type: "fill",
              prompt: "A TCP segment has sequence number 7,000 and carries 1,200 bytes. If it arrives in order, the receiver's acknowledgement number is ____.",
              accept: ["8200", "8,200"],
              explain: "The ACK names the next byte expected: 7,000 + 1,200 = 8,200.",
            },
            {
              type: "scenario",
              scenario: "A phone downloads a file over a 1 Gbit/s fibre path. The app reading from the socket is stuck processing earlier data, and the receiver advertises a window of 0.",
              prompt: "What does the sender do?",
              options: [
                "Halves its congestion window to relieve the network",
                "Resets the connection after its next timer expires",
                "Pauses new data and sends small window probes",
                "Keeps sending at full rate into the network",
              ],
              answer: 2,
              feedback: [
                "A zero window is a receiver signal, not a sign of network congestion, so it is not a reason to change cwnd.",
                "A zero window is normal flow control and does not close the connection.",
                "Correct. Flow control stops the sender, and periodic probes reveal when the receiver has room again.",
                "The receiver has no buffer space; sending would only cause data to be thrown away.",
              ],
              explain: "rwnd = 0 means the receiver's buffer is full. The sender waits and probes. This is flow control, separate from congestion control.",
            },
          ],
          takeaways: [
            "TCP numbers bytes; the ACK number is the next byte expected. SYN and FIN each use one number.",
            "The three-way handshake costs one round trip before data and synchronises hard-to-guess initial sequence numbers.",
            "The receive window protects the receiver and caps throughput at one window per RTT.",
            "TCP is a byte stream without message boundaries; applications must frame their own messages.",
          ],
        },
        {
          id: "congestion-control",
          title: "TCP congestion control",
          objectives: [
            "Trace the congestion window through slow start, congestion avoidance and loss events",
            "Explain how fast retransmit and fast recovery react to three duplicate ACKs",
            "Explain why AIMD makes competing flows converge towards a fair share",
          ],
          body: `Flow control stops a sender from swamping the receiver. But between them sit routers shared by many other flows. If every sender pushed as fast as its receiver allowed, router queues would overflow, packets would be dropped and retransmitted, and useful throughput would collapse. **Congestion control** makes each TCP sender probe for spare capacity and back off when it finds the limit. RFC 5681 describes the standard algorithms.

## The congestion window

The sender keeps a **congestion window** (cwnd), measured in bytes and often discussed in units of the maximum segment size (MSS). At any time the sender may have at most min(cwnd, rwnd) unacknowledged bytes in flight. Because about one window is sent per round trip, the sending rate is roughly cwnd / RTT.

Classic TCP gets no message from the network that says "congested". It infers congestion from **loss**: a retransmission timeout, or three duplicate ACKs. (An optional extension, Explicit Congestion Notification in RFC 3168, lets routers mark packets instead of dropping them. This lesson covers the loss signal.)

## Slow start

A new connection does not know the path's capacity. It starts with a small cwnd and adds one MSS for every ACK it receives. If every segment is acknowledged, the window **doubles every round trip**. Receivers that delay ACKs, as RFC 5681 recommends, make growth somewhat slower; this course uses doubling. Despite the name, slow start grows exponentially. It continues until cwnd reaches the **slow-start threshold** (ssthresh), or a loss occurs.

## Congestion avoidance: additive increase

Above ssthresh, TCP grows cautiously: about **one MSS per round trip**. This is the *additive increase* part of **AIMD** (additive increase, multiplicative decrease).

## Reacting to loss

- **Three duplicate ACKs.** The receiver sends a duplicate ACK each time a segment arrives after a gap. Three duplicates strongly suggest one segment was lost while later ones got through, so the network is still delivering. TCP performs **fast retransmit**: it resends the missing segment at once, without waiting for the timer. Then, in **fast recovery**, it sets ssthresh to half the current window and continues from there, rather than starting again from one segment. This is the *multiplicative decrease*.
- **Timeout.** No ACKs at all for a whole timeout period suggests serious congestion. TCP sets ssthresh to half the window, drops cwnd to one segment and starts slow start again.

\`\`\`text
cwnd (segments)
 22-24 |                     * *
 19-21 |               * * *
 16-18 |         * * *                     *
 13-15 |                             * * *
 10-12 |                         * *
  7-9  |       *                                   *
  4-6  |     *                                   *
  1-3  | * *                                 * *
       +--------------------------------------------- RTT
         1       5            12          18      22
 RTTs 1-5 slow start, 6-12 avoidance, 12 three dup ACKs: 23 halves to 11,
 13-18 avoidance, 18 timeout: back to 1, then slow start again
\`\`\`

## Fairness

Why multiplicative decrease? Consider two flows sharing a bottleneck. In each round trip without loss, both add 1, so the difference between them stays the same. At each loss, both halve, so the difference halves too. Repeated over many cycles, the flows converge towards equal shares. Additive decrease would not do this, because subtracting the same amount from both flows leaves the gap unchanged.

\`\`\`python
capacity = 100            # segments per RTT the bottleneck can carry
a, b = 70, 10             # two flows start far from a fair share
for rtt in range(1, 61):
    if a + b > capacity:  # loss: both flows halve (multiplicative decrease)
        a, b = a // 2, b // 2
    else:                 # no loss: both add one (additive increase)
        a, b = a + 1, b + 1
    if rtt % 10 == 0:
        print(f"RTT {rtt:>2}: flow A {a:>3}, flow B {b:>3}, gap {a - b:>3}")
\`\`\`

\`\`\`output
RTT 10: flow A  80, flow B  20, gap  60
RTT 20: flow A  48, flow B  18, gap  30
RTT 30: flow A  58, flow B  28, gap  30
RTT 40: flow A  34, flow B  19, gap  15
RTT 50: flow A  44, flow B  29, gap  15
RTT 60: flow A  54, flow B  39, gap  15
\`\`\`

The gap shrinks from 60 to 30 to 15, halving at each loss. The fairness has a catch: a flow with a shorter RTT completes more additive-increase steps per second, so it takes a larger share. Linux's default algorithm, CUBIC, grows its window as a function of time since the last loss partly for this reason. It also cuts the window to 70% on loss, not 50%. The rules in this lesson are those of classic (Reno) TCP.

:::warning Misconception: "packet loss means the network is broken"
For classic TCP, occasional loss is the *signal* that the sender has found the capacity limit. A flow that never sees loss is usually limited by something else, such as the receive window or the application. The trouble starts when loss is frequent, or when it comes from radio noise rather than congestion, because TCP then backs off when it did not need to.
:::

## Worked example

The simulator below follows the simplified rules per round trip: slow start doubles cwnd up to ssthresh, avoidance adds 1, three duplicate ACKs halve it, and a timeout resets it to 1. Here ssthresh starts at 16 segments. Three duplicate ACKs arrive in RTT 12 and a timeout happens in RTT 18.

\`\`\`python
def simulate(rounds, ssthresh, events):
    cwnd, trace = 1, []
    for rnd in range(1, rounds + 1):
        trace.append(cwnd)
        event = events.get(rnd)
        if event == "timeout":            # severe: back to one segment
            ssthresh, cwnd = max(cwnd // 2, 2), 1
        elif event == "3dupack":          # fast retransmit + fast recovery
            ssthresh = max(cwnd // 2, 2)
            cwnd = ssthresh
        elif cwnd < ssthresh:             # slow start: double each RTT
            cwnd = min(cwnd * 2, ssthresh)
        else:                             # congestion avoidance: +1 MSS per RTT
            cwnd += 1
    return trace

trace = simulate(22, 16, {12: "3dupack", 18: "timeout"})
for rnd, w in enumerate(trace, start=1):
    print(f"RTT {rnd:>2}: cwnd {w:>2} {'#' * w}")
\`\`\`

\`\`\`output
RTT  1: cwnd  1 #
RTT  2: cwnd  2 ##
RTT  3: cwnd  4 ####
RTT  4: cwnd  8 ########
RTT  5: cwnd 16 ################
RTT  6: cwnd 17 #################
RTT  7: cwnd 18 ##################
RTT  8: cwnd 19 ###################
RTT  9: cwnd 20 ####################
RTT 10: cwnd 21 #####################
RTT 11: cwnd 22 ######################
RTT 12: cwnd 23 #######################
RTT 13: cwnd 11 ###########
RTT 14: cwnd 12 ############
RTT 15: cwnd 13 #############
RTT 16: cwnd 14 ##############
RTT 17: cwnd 15 ###############
RTT 18: cwnd 16 ################
RTT 19: cwnd  1 #
RTT 20: cwnd  2 ##
RTT 21: cwnd  4 ####
RTT 22: cwnd  8 ########
\`\`\`

RTTs 1 to 5 double: 1, 2, 4, 8, 16. At 16 the window meets ssthresh, so it grows by 1 per RTT up to 23. The loss in RTT 12 sets ssthresh to 23 // 2 = 11 and cwnd to 11. Growth resumes linearly to 16. The timeout in RTT 18 sets ssthresh to 8 and cwnd to 1, and slow start begins again, this time stopping at 8.`,
          keyTerms: [
            { term: "Slow start", definition: "The phase in which cwnd roughly doubles every round trip, from a small start until ssthresh or a loss." },
            { term: "ssthresh", definition: "Slow-start threshold: the cwnd value at which TCP switches from slow start to additive increase." },
            { term: "AIMD", definition: "Additive increase, multiplicative decrease: add about one MSS per RTT, halve on loss." },
            { term: "Fast retransmit", definition: "Resending a segment as soon as three duplicate ACKs arrive, without waiting for the timer." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Simulate the congestion window",
            prompt: `Write \`simulate(rounds, ssthresh, events)\` that returns a list with the congestion window (in segments) at the **start** of each round trip, beginning at cwnd = 1. After recording the value for round r (1-based), apply exactly one rule:

1. \`events.get(r) == "timeout"\`: ssthresh = max(cwnd // 2, 2), cwnd = 1.
2. \`events.get(r) == "3dupack"\`: ssthresh = max(cwnd // 2, 2), cwnd = ssthresh.
3. Otherwise, if cwnd < ssthresh: cwnd = min(cwnd * 2, ssthresh).
4. Otherwise: cwnd += 1.`,
            starter: `def simulate(rounds, ssthresh, events):
    cwnd, trace = 1, []
    for rnd in range(1, rounds + 1):
        trace.append(cwnd)
        cwnd *= 2
    return trace
`,
            solution: `def simulate(rounds, ssthresh, events):
    cwnd, trace = 1, []
    for rnd in range(1, rounds + 1):
        trace.append(cwnd)
        event = events.get(rnd)
        if event == "timeout":
            ssthresh = max(cwnd // 2, 2)
            cwnd = 1
        elif event == "3dupack":
            ssthresh = max(cwnd // 2, 2)
            cwnd = ssthresh
        elif cwnd < ssthresh:
            cwnd = min(cwnd * 2, ssthresh)
        else:
            cwnd += 1
    return trace
`,
            tests: [
              { name: "slow start then additive increase", check: "simulate(6, 8, {}) == [1, 2, 4, 8, 9, 10]" },
              { name: "slow start stops exactly at ssthresh", check: "simulate(5, 6, {}) == [1, 2, 4, 6, 7]" },
              { name: "three duplicate ACKs halve the window", check: "simulate(7, 8, {5: '3dupack'}) == [1, 2, 4, 8, 9, 4, 5]" },
              { name: "timeout restarts slow start", check: "simulate(8, 8, {5: '3dupack', 6: '3dupack', 7: 'timeout'}) == [1, 2, 4, 8, 9, 4, 2, 1]" },
              { name: "the worked example", check: "simulate(22, 16, {12: '3dupack', 18: 'timeout'})[11:20] == [23, 11, 12, 13, 14, 15, 16, 1, 2]" },
              { name: "a timeout also halves ssthresh", check: "simulate(24, 16, {12: '3dupack', 18: 'timeout'})[17:] == [16, 1, 2, 4, 8, 9, 10]" },
              { name: "ssthresh never drops below 2", check: "simulate(3, 8, {1: '3dupack'}) == [1, 2, 3]" },
            ],
            hints: [
              "Record cwnd first, then look up the event for this round.",
              "Check timeout and 3dupack before the growth rules, with if/elif.",
              "In slow start, cap the doubled window at ssthresh with min().",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A TCP sender has cwnd = 40 segments in congestion avoidance when three duplicate ACKs arrive. Using the simplified rules of this lesson, what are ssthresh and cwnd afterwards?",
              options: [
                "ssthresh 20, cwnd 1",
                "ssthresh 40, cwnd 20",
                "ssthresh 20, cwnd 20",
                "ssthresh 39, cwnd 39",
              ],
              answer: 2,
              feedback: [
                "Dropping to 1 is the reaction to a timeout, not to three duplicate ACKs.",
                "ssthresh is set to half the window, not left at the old window size.",
                "Correct. Fast recovery halves: ssthresh = 40 / 2 = 20 and cwnd continues from 20.",
                "Additive increase adds; it never subtracts one on loss. The decrease is multiplicative.",
              ],
              explain: "Three duplicate ACKs trigger fast retransmit and fast recovery: ssthresh = cwnd / 2 and cwnd = ssthresh.",
            },
            {
              type: "multi",
              prompt: "Which statements about TCP congestion control are true? Select all that apply.",
              options: [
                "Slow start doubles the window every round trip",
                "A timeout is treated as worse than three duplicate ACKs",
                "Congestion control protects the receiver's buffer",
                "Halving on loss helps competing flows converge to a fair share",
                "Three duplicate ACKs reset the window to one segment",
              ],
              answers: [0, 1, 3],
              feedback: [
                "True: with an ACK for every segment, as this lesson assumes, adding one MSS per ACK doubles the window each RTT.",
                "True: a timeout drops cwnd to 1, while three duplicate ACKs only halve it.",
                "False: that is flow control, through the receive window. Congestion control protects the network.",
                "True: multiplicative decrease halves the gap between flows at every loss.",
                "False: three duplicate ACKs halve the window; only a timeout drops it to one segment.",
              ],
              explain: "Slow start grows exponentially, losses are graded by severity, and AIMD drives fairness. Receiver protection is flow control's job.",
            },
          ],
          takeaways: [
            "The sender may have min(cwnd, rwnd) bytes in flight; rate is about cwnd / RTT.",
            "Slow start doubles cwnd each RTT until ssthresh; congestion avoidance then adds one MSS per RTT.",
            "Three duplicate ACKs trigger fast retransmit and halve the window; a timeout resets it to one segment.",
            "AIMD drives competing flows towards equal shares, although shorter-RTT flows gain an advantage.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Which application is the best fit for UDP rather than TCP?",
            options: [
              "Downloading a software update",
              "Sending an email to a mail server",
              "A live voice call",
              "Pushing commits to a git server",
            ],
            answer: 2,
            feedback: [
              "Every byte of an update must arrive intact and in order, which TCP provides.",
              "Mail must be delivered completely, so SMTP runs over TCP.",
              "Correct. Voice data that arrives late is useless, so retransmissions only add delay.",
              "Git transfers must be complete and exact, which suits TCP's reliable stream.",
            ],
            explain: "Real-time media prefers timely delivery over complete delivery, which suits UDP (or QUIC with unreliable extensions).",
          },
          {
            type: "fill",
            prompt: "A TCP connection without window scaling has a 65,535-byte receive window and a 100 ms RTT. Its maximum throughput is about ____ Mbit/s (to one decimal place).",
            accept: ["5.2", "5.24", "5.243"],
            explain: "One window per RTT: 65,535 x 8 / 0.1 = 5,242,800 bit/s, about 5.2 Mbit/s.",
          },
          {
            type: "code",
            prompt: "A client sends a SYN with sequence number 1000. Complete the server's reply.",
            language: "text",
            code: "SYN-ACK seq=5000 ack=____",
            accept: ["1001"],
            explain: "The SYN consumes one sequence number, so the server expects byte 1001 next.",
          },
          {
            type: "scenario",
            scenario: "A Go-Back-N sender with window 5 has sent packets 10 to 14. Packet 11 is lost; all the others arrive. The timer for packet 11 then expires.",
            prompt: "Which packets does the sender retransmit?",
            options: ["11, 12, 13 and 14", "11 only", "10 to 14, the whole window", "12, 13 and 14 only"],
            answer: 0,
            feedback: [
              "Correct. Packet 10 was acknowledged; the receiver discarded 12 to 14 because they arrived after a gap, so GBN resends from 11 on.",
              "Resending just the lost packet is selective repeat, not Go-Back-N.",
              "Packet 10 arrived and was acknowledged cumulatively, so it is not resent.",
              "The lost packet itself must be resent; the later ones are resent because they were discarded.",
            ],
            explain: "Go-Back-N resends the timed-out packet and everything sent after it.",
          },
          {
            type: "debug",
            prompt: "This function should follow the TCP rules from this module for a timeout and for three duplicate ACKs. Click the line with the bug.",
            language: "python",
            code: "def on_loss(cwnd, ssthresh, event):\n    if event == \"timeout\":\n        ssthresh = cwnd // 2\n        cwnd = ssthresh\n    elif event == \"3dupack\":\n        ssthresh = cwnd // 2\n        cwnd = ssthresh\n    return cwnd, ssthresh",
            answerLine: 4,
            fix: "        cwnd = 1",
            explain: "After a timeout TCP restarts slow start from one segment. Only three duplicate ACKs continue from the halved window.",
          },
          {
            type: "multi",
            prompt: "Which of these does the TCP receive window (rwnd) do? Select all that apply.",
            options: [
              "Limits unacknowledged data to what the receiver can buffer",
              "Caps throughput at about one window per round-trip time",
              "Detects congestion in routers along the path",
              "Doubles every round trip during slow start",
            ],
            answers: [0, 1],
            feedback: [
              "Correct. This is flow control.",
              "Correct. At most one window can be sent per RTT, so rwnd / RTT is a ceiling.",
              "Congestion is inferred from loss and handled with cwnd, not rwnd.",
              "Slow start doubles cwnd, the congestion window; rwnd is set by the receiver's free buffer.",
            ],
            explain: "rwnd protects the receiver and limits throughput; cwnd responds to network congestion.",
          },
        ],
      },
    },
    {
      id: "application-layer",
      title: "The application layer: DNS, HTTP and sockets",
      summary: "Resolve names with DNS down to the bytes of a query, follow HTTP from version 1.1 to HTTP/3, write socket programs with proper message framing, and budget the latency of a page load.",
      lessons: [
        {
          id: "dns",
          title: "DNS: names, resolvers and the message format",
          objectives: [
            "Trace an iterative DNS resolution from the root servers to an authoritative server",
            "Explain how caching and TTLs trade freshness for speed",
            "Build a DNS query message byte by byte and decode the answer in a response",
          ],
          body: `People type names such as \`www.example.org\`. IP needs addresses. The **Domain Name System** (DNS, RFC 1034 and RFC 1035) is the distributed database that connects the two. Almost every connection your browser makes starts with a DNS lookup, so its speed matters.

## A hierarchy of zones

DNS names are read right to left. The **root** sits at the top. Below it are **top-level domains** (TLDs) such as \`org\`, \`com\` and \`uk\`. Below those are domains such as \`example.org\`, which can contain further names such as \`www.example.org\`. Each part of the tree is a **zone** run by someone, and that operator runs **authoritative servers** that hold the true records for it. No single server knows every name. Each server only knows its own zone and who is responsible for the zones below it.

## Recursive and iterative resolution

Your laptop runs a small **stub resolver** that asks one **recursive resolver**, typically run by your internet provider, your organisation or a public service. The stub asks a *recursive* question: "find me the full answer". The recursive resolver then does the hard work with *iterative* queries. Each server it asks either answers or refers it one level further down.

\`\`\`text
stub ---(1) www.example.org A?---> recursive resolver
                                   | (2) ask a root server
                                   |     <- referral: org servers
                                   | (3) ask an org server
                                   |     <- referral: example.org NS
                                   | (4) ask example.org's server
                                   |     <- answer: 192.0.2.80, TTL 3600
stub <---(5) answer, cached--------+
\`\`\`

Each step can cost one round trip, so a cold lookup may take several round trips to different parts of the world.

## Caching and TTLs

Every record carries a **TTL** (time to live) in seconds. Resolvers cache answers, and referrals, for that long. The second user who asks for \`www.example.org\` within the TTL gets an answer from the cache in one short round trip. Caching is what makes DNS fast and keeps load off the root and TLD servers.

The trade-off is freshness. If the operator changes the address, resolvers holding the old record keep serving it until its TTL expires. Long TTLs mean fast, cheap lookups but slow changes. Short TTLs allow quick changes but cause more queries. Operators planning a move often lower the TTL a day in advance. There is one exception: a resolver that cannot reach the authoritative servers may serve expired data for a limited time (RFC 8767).

:::warning Misconception: "DNS changes propagate across the Internet"
Nothing is pushed out when a record changes. Each resolver simply keeps its cached copy until the TTL runs out and then asks again. "Waiting for propagation" really means waiting for caches around the world to expire.
:::

## Record types

| Type | Code | Holds |
|---|---|---|
| A | 1 | an IPv4 address |
| AAAA | 28 | an IPv6 address |
| CNAME | 5 | an alias pointing at another name |
| MX | 15 | a mail server for the domain, with a preference |
| NS | 2 | an authoritative server for a zone |
| TXT | 16 | free text, often used for domain verification |

## The message format

DNS usually travels over UDP port 53, one datagram each way. It falls back to TCP when a response is too large. A message starts with a 12-byte **header**: a 16-bit ID that matches answers to questions, a flags field, and four counts (questions, answers, authority records, additional records). A **name** is encoded as a series of labels, each preceded by its length byte and ended by a zero byte, so \`example.com\` becomes \`07 example 03 com 00\`. A label is at most 63 bytes and a whole name at most 255, so the top two bits of a length byte are always 0. The flags value \`0x0100\` sets **RD** (recursion desired). A response sets the top bit, **QR**. To save space, a response can replace a repeated name with a two-byte **pointer**, recognisable because its top two bits are 1, whose other 14 bits give the offset where the name already appears.

## Worked example

Build a query for the A record of \`example.com\`, then decode a matching response.

\`\`\`python
import struct, ipaddress

def encode_name(name):
    out = b""
    for label in name.rstrip(".").split("."):
        out += bytes([len(label)]) + label.encode("ascii")
    return out + b"\\x00"

def build_query(qid, name, qtype=1):
    header = struct.pack("!HHHHHH", qid, 0x0100, 1, 0, 0, 0)   # RD flag set, 1 question
    return header + encode_name(name) + struct.pack("!HH", qtype, 1)   # class IN

query = build_query(0x1234, "example.com")
print(len(query), "bytes:", query.hex(" "))

# A response a resolver might send back: same ID, QR=1, one answer.
answer = struct.pack("!HHHIH", 0xC00C, 1, 1, 3600, 4) + ipaddress.ip_address("192.0.2.80").packed
response = struct.pack("!HHHHHH", 0x1234, 0x8180, 1, 1, 0, 0) + query[12:] + answer

qid, flags, qd, an, ns, ar = struct.unpack("!HHHHHH", response[:12])
pos = 12 + len(encode_name("example.com")) + 4         # skip the question section
ptr, rtype, rclass, ttl, rdlen = struct.unpack("!HHHIH", response[pos:pos + 12])
addr = ipaddress.ip_address(response[pos + 12:pos + 12 + rdlen])
print(f"id=0x{qid:04x} response={bool(flags & 0x8000)} answers={an}")
print(f"name pointer -> offset {ptr & 0x3FFF}, type={rtype}, ttl={ttl}s, address={addr}")
\`\`\`

\`\`\`output
29 bytes: 12 34 01 00 00 01 00 00 00 00 00 00 07 65 78 61 6d 70 6c 65 03 63 6f 6d 00 00 01 00 01
id=0x1234 response=True answers=1
name pointer -> offset 12, type=1, ttl=3600s, address=192.0.2.80
\`\`\`

The query is 29 bytes: a 12-byte header, a 13-byte encoded name and 4 bytes of type and class. In the response, the answer's name is \`c0 0c\`: the top two bits mark a pointer, and the offset 12 points back at the name in the question, saving 11 bytes. Then come type 1 (A), class 1 (IN), a 32-bit TTL of 3,600 seconds, a length of 4 and the four address bytes. Real resolvers such as BIND and Unbound parse exactly these fields, with careful checks, because DNS responses come from the network and cannot be trusted.`,
          keyTerms: [
            { term: "Authoritative server", definition: "A DNS server that holds the original records for a zone." },
            { term: "Recursive resolver", definition: "A server that answers a client's query completely by querying other servers and caching the results." },
            { term: "Iterative query", definition: "A query whose answer may be a referral to another server rather than the final answer." },
            { term: "Resource record", definition: "One DNS entry: a name, type, class, TTL and data such as an address." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Build a DNS query",
            prompt: `Write \`encode_name(name)\` and \`build_query(qid, name, qtype=1)\`.

- \`encode_name\` returns the DNS wire form of a name: for each label, a length byte then the ASCII label, ending with a zero byte. Ignore one trailing dot if present. You may assume every label is 1 to 63 bytes long.
- \`build_query\` returns the full query bytes: a 12-byte header (ID \`qid\`, flags \`0x0100\`, 1 question, 0 answers, 0 authority, 0 additional), then the encoded name, then the 16-bit type and class 1 (IN). All numbers are big-endian.`,
            starter: `import struct


def encode_name(name):
    return name.encode("ascii") + bytes(1)


def build_query(qid, name, qtype=1):
    return struct.pack("!H", qid) + encode_name(name)
`,
            solution: `import struct


def encode_name(name):
    out = b""
    for label in name.rstrip(".").split("."):
        out += bytes([len(label)]) + label.encode("ascii")
    return out + bytes(1)


def build_query(qid, name, qtype=1):
    header = struct.pack("!HHHHHH", qid, 0x0100, 1, 0, 0, 0)
    return header + encode_name(name) + struct.pack("!HH", qtype, 1)
`,
            tests: [
              { name: "labels are length-prefixed", check: "encode_name('a.b').hex() == '0161016200'" },
              { name: "trailing dot is ignored", check: "encode_name('example.com.') == encode_name('example.com')" },
              { name: "A query for example.com", check: "build_query(0x1234, 'example.com').hex() == '123401000001000000000000076578616d706c6503636f6d0000010001'" },
              { name: "AAAA query (type 28)", check: "build_query(0xabcd, 'www.python.org.', 28).hex() == 'abcd010000010000000000000377777706707974686f6e036f726700001c0001'" },
              { name: "header is exactly 12 bytes", check: "len(build_query(1, 'x.org')) == 12 + 7 + 4" },
            ],
            hints: [
              "Split the name on '.', and for each label add bytes([len(label)]) followed by label.encode('ascii').",
              "struct.pack('!HHHHHH', ...) builds the 12-byte header; struct.pack('!HH', qtype, 1) builds the end of the question.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A company moves its website to a new server and updates the A record. The record had a TTL of 86,400 seconds. Two hours later, some users still reach the old server.",
              prompt: "Why?",
              options: [
                "Resolvers cached the old record for a day",
                "The root servers have not yet copied the new record from the company",
                "DNS needs a day to push the change to every resolver",
                "Browsers ignore DNS changes until the computer restarts",
              ],
              answer: 0,
              feedback: [
                "Correct. A cached record stays valid until its TTL of 86,400 s (24 hours) expires.",
                "Root servers hold referrals to TLD servers, not the company's own records.",
                "DNS does not push changes; caches expire on their own schedule.",
                "Browsers and operating systems also cache, but respect TTLs; a restart is not required.",
              ],
              explain: "Resolvers that fetched the record before the change keep the old answer until the TTL expires. Lowering the TTL before a move shortens this window.",
            },
            {
              type: "single",
              prompt: "In a DNS response, an answer's name field is the two bytes c0 0c. What does it mean?",
              options: [
                "The name is empty and refers to the root zone",
                "The record type is 0x0c, a pointer record",
                "The name is the one stored at byte offset 12",
                "The response was truncated and needs TCP",
              ],
              answer: 2,
              feedback: [
                "The root name is a single zero byte, not c0 0c.",
                "The type comes after the name as a separate 16-bit field.",
                "Correct. The top two bits mark a compression pointer; the remaining bits give offset 12, where the question's name starts.",
                "Truncation is signalled by the TC flag in the header, not by the name field.",
              ],
              explain: "Name compression replaces a repeated name with a pointer: 0xC000 marks it, and 0x00C is the offset, right after the 12-byte header.",
            },
          ],
          takeaways: [
            "DNS is a hierarchy of zones: root, TLDs and domains, each served by authoritative servers.",
            "Stub resolvers ask a recursive resolver, which queries iteratively and caches answers for their TTL.",
            "Long TTLs mean fast, cheap lookups and slow changes; changes are not pushed.",
            "A DNS message is a 12-byte header plus sections of length-prefixed names, types, classes and TTLs.",
          ],
        },
        {
          id: "http-versions",
          title: "HTTP/1.1, HTTP/2 and HTTP/3",
          objectives: [
            "Read and parse the parts of an HTTP/1.1 request",
            "Explain persistent connections and head-of-line blocking",
            "Compare how HTTP/2 and HTTP/3 multiplex requests and what problem each solves",
          ],
          body: `HTTP is the protocol of the web, and of most APIs. Its **semantics** stay the same across versions: methods such as GET and POST, status codes such as 200 and 404, and headers (RFC 9110). What changes between versions is how those messages are put on the wire.

## An HTTP/1.1 message

HTTP/1.1 (RFC 9112) is text. A request is a **request line** (method, target, version), then **header fields**, one per line, then an empty line, then an optional **body**. Every line ends with CR LF (\`\\r\\n\`).

\`\`\`text
POST /api/notes HTTP/1.1          <- request line
Host: example.org                 <- headers: name, colon, value
Content-Type: application/json
Content-Length: 16
                                  <- empty line ends the headers
{"text":"hello"}                  <- body, exactly 16 bytes
\`\`\`

\`Host\` is required in HTTP/1.1, so one server address can host many sites. \`Content-Length\` tells the receiver where the body ends. Without it, or the alternative \`Transfer-Encoding: chunked\`, a request is taken to have no body, so any body bytes would be misread as the start of the next request. A response has the same shape with a **status line**, such as \`HTTP/1.1 200 OK\`.

## Persistent connections and head-of-line blocking

HTTP/1.0 typically opened a new TCP connection for every request: a handshake round trip each time. HTTP/1.1 made **persistent connections** the default, so one connection carries many requests one after another.

But on one connection, HTTP/1.1 responses must come back in order. A slow response holds up everything queued behind it. This is **head-of-line blocking**. Browsers work around it by opening several connections to each server. Each connection costs its own handshakes and its own congestion-control ramp-up.

## HTTP/2: binary frames, many streams

HTTP/2 (RFC 9113) keeps the semantics but changes the encoding. Messages are split into binary **frames**. Each request-response pair gets a **stream** ID, and frames from many streams are interleaved on one TCP connection. That is **multiplexing**: a slow response no longer blocks the others at the HTTP level. Headers are compressed with HPACK, which saves a lot because many requests repeat the same headers.

HTTP/2 has a remaining weakness. All streams share one TCP byte stream. If one TCP segment is lost, TCP will not deliver *any* later bytes until the retransmission arrives, even bytes that belong to unaffected streams. Head-of-line blocking has moved down from HTTP to TCP.

## HTTP/3: over QUIC

HTTP/3 (RFC 9114) runs over **QUIC** (RFC 9000), a transport protocol built on UDP. QUIC provides streams itself, and each stream is delivered independently: a lost packet stalls only the streams whose data it carried. QUIC builds TLS 1.3 into its handshake, so a new connection is ready for requests after one round trip, instead of separate TCP and TLS handshakes. QUIC connections are identified by **connection IDs** rather than the address 4-tuple, so a phone moving from Wi-Fi to mobile data can keep its connection.

The trade-off: QUIC runs in user space and encrypts nearly all of its headers, so it costs more CPU than kernel TCP, and middleboxes that block or limit UDP can force a fallback to HTTP/2.

| | HTTP/1.1 | HTTP/2 | HTTP/3 |
|---|---|---|---|
| Encoding | text | binary frames | binary frames |
| Transport | TCP | TCP | QUIC over UDP |
| Parallel requests | several connections | streams on one connection | independent streams |

:::warning Misconception: "HTTP/2 and HTTP/3 are new APIs"
A web application does not change its URLs, methods or status codes to use HTTP/2 or HTTP/3. Browsers and servers negotiate the version. A server that speaks all three serves the same resources; only the framing and transport underneath differ.
:::

## Worked example

Parse the request above with the rules of HTTP/1.1: split the head from the body at the first empty line, split the request line on spaces, and split each header at its first colon. Header names are case-insensitive, so they are stored in lowercase.

\`\`\`javascript
const CRLF = "\\r\\n";
const raw = [
  "POST /api/notes HTTP/1.1",
  "Host: example.org",
  "Content-Type: application/json",
  "Content-Length: 16",
  "",
  '{"text":"hello"}',
].join(CRLF);

function parseRequest(raw) {
  const split = raw.indexOf(CRLF + CRLF);          // blank line ends the headers
  const head = raw.slice(0, split).split(CRLF);
  const [method, target, version] = head[0].split(" ");
  const headers = {};
  for (const line of head.slice(1)) {
    const colon = line.indexOf(":");
    headers[line.slice(0, colon).toLowerCase()] = line.slice(colon + 1).trim();
  }
  const body = raw.slice(split + 4);
  return { method, target, version, headers, body };
}

const req = parseRequest(raw);
console.log(req.method, req.target, req.version);
console.log(req.headers);
const byteLength = (text) => new TextEncoder().encode(text).length;
console.log("body bytes:", byteLength(req.body), "declared:", Number(req.headers["content-length"]));
console.log("total request bytes:", byteLength(raw));
\`\`\`

\`\`\`output
POST /api/notes HTTP/1.1
{
  host: 'example.org',
  'content-type': 'application/json',
  'content-length': '16'
}
body bytes: 16 declared: 16
total request bytes: 115
\`\`\`

Splitting at the *first* colon matters: a header such as \`Host: localhost:8080\` contains a second colon inside its value. The example keeps error handling out of the way, but a real server must be strict: it must answer 400 to a request with whitespace between a header name and its colon, or with conflicting \`Content-Length\` values. When two servers read such a request differently, attackers can smuggle a hidden request past one of them. The whole request is 115 bytes, and the body's 16 bytes match \`Content-Length\`, which counts bytes, not characters: \`é\` is one character but two bytes in UTF-8. In HTTP/2 the same request would travel as a compressed HEADERS frame and a DATA frame, with no text request line at all.`,
          keyTerms: [
            { term: "Request line", definition: "The first line of an HTTP/1.1 request: method, target and version." },
            { term: "Persistent connection", definition: "A TCP connection reused for several HTTP requests, the default in HTTP/1.1." },
            { term: "Head-of-line blocking", definition: "When one delayed item at the front of a queue holds up everything behind it." },
            { term: "Multiplexing", definition: "Interleaving several independent streams of messages over one connection." },
            { term: "QUIC", definition: "A UDP-based transport with built-in TLS 1.3 and independent streams, used by HTTP/3." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Parse an HTTP/1.1 request",
            prompt: `Write \`parseRequest(raw)\` for a raw HTTP/1.1 request string whose lines end in \`\\r\\n\`.

Return \`{ method, target, version, headers, body }\`, where \`headers\` maps **lowercase** names to trimmed values (split each header at its **first** colon) and \`body\` is everything after the first empty line (\`""\` if none).

Return \`null\` if there is no empty line ending the headers, if the request line does not have exactly three parts, or if any header line has no colon, an empty name or whitespace in its name (as in \`Host : a\`).`,
            starter: `function parseRequest(raw) {
  const lines = raw.split("\\n");
  const [method, target, version] = lines[0].split(" ");
  return { method, target, version, headers: {}, body: "" };
}
`,
            solution: `function parseRequest(raw) {
  const end = raw.indexOf("\\r\\n\\r\\n");
  if (end === -1) return null;
  const lines = raw.slice(0, end).split("\\r\\n");
  const parts = lines[0].split(" ");
  if (parts.length !== 3) return null;
  const [method, target, version] = parts;
  const headers = {};
  for (const line of lines.slice(1)) {
    const colon = line.indexOf(":");
    const name = line.slice(0, colon);
    if (colon < 1 || /\\s/.test(name)) return null;
    headers[name.toLowerCase()] = line.slice(colon + 1).trim();
  }
  return { method, target, version, headers, body: raw.slice(end + 4) };
}
`,
            tests: [
              { name: "request line is split into three parts", check: "(() => { const r = parseRequest('GET /index.html HTTP/1.1\\r\\nHost: example.org\\r\\n\\r\\n'); return r.method === 'GET' && r.target === '/index.html' && r.version === 'HTTP/1.1' && r.body === ''; })()" },
              { name: "header names are lowercased and values trimmed", check: "parseRequest('GET / HTTP/1.1\\r\\nAccept:   text/html  \\r\\nHOST: a\\r\\n\\r\\n').headers.accept === 'text/html' && parseRequest('GET / HTTP/1.1\\r\\nHOST: a\\r\\n\\r\\n').headers.host === 'a'" },
              { name: "values may contain colons", check: "parseRequest('GET / HTTP/1.1\\r\\nHost: localhost:8080\\r\\n\\r\\n').headers.host === 'localhost:8080'" },
              { name: "body is returned", check: "parseRequest('POST /n HTTP/1.1\\r\\nContent-Length: 5\\r\\n\\r\\nhello').body === 'hello'" },
              { name: "missing blank line gives null", check: "parseRequest('GET / HTTP/1.1\\r\\nHost: a\\r\\n') === null" },
              { name: "bad request line gives null", check: "parseRequest('GET /\\r\\nHost: a\\r\\n\\r\\n') === null" },
              { name: "four-part request line gives null", check: "parseRequest('GET / x HTTP/1.1\\r\\nHost: a\\r\\n\\r\\n') === null" },
              { name: "space before the colon gives null", check: "parseRequest('GET / HTTP/1.1\\r\\nHost : a\\r\\n\\r\\n') === null" },
              { name: "space inside a header name gives null", check: "parseRequest('GET / HTTP/1.1\\r\\nHo st: a\\r\\n\\r\\n') === null" },
              { name: "header line without a colon gives null", check: "parseRequest('GET / HTTP/1.1\\r\\nHost: a\\r\\nbad line\\r\\n\\r\\n') === null" },
              { name: "empty header name gives null", check: "parseRequest('GET / HTTP/1.1\\r\\n: a\\r\\n\\r\\n') === null" },
            ],
            hints: [
              "Find the end of the headers with raw.indexOf('\\r\\n\\r\\n'); everything after it (+4 characters) is the body.",
              "Split the head on '\\r\\n'; the first line is the request line.",
              "Use line.indexOf(':') to find the first colon, then slice the name and value around it. Trim only the value, and check the name before you store it.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A page loads 40 images over one HTTP/2 connection. One TCP segment carrying image data is lost. What happens to the other images' data that arrives after it?",
              options: [
                "It is delivered at once, as HTTP/2 streams are independent",
                "TCP holds it back until the lost segment is retransmitted",
                "The browser opens 40 new connections to fetch it again",
                "The server switches the connection to HTTP/1.1 mid-stream",
              ],
              answer: 1,
              feedback: [
                "Streams are independent at the HTTP level, but they share one TCP byte stream, which must be delivered in order.",
                "Correct. TCP delivers bytes strictly in order, so a single loss stalls every stream. HTTP/3 over QUIC fixes this.",
                "Browsers do not abandon an HTTP/2 connection because of a single lost segment; TCP simply retransmits it.",
                "Versions are negotiated when the connection starts and are not changed because of loss.",
              ],
              explain: "HTTP/2 removed head-of-line blocking at the HTTP level but not at the TCP level; QUIC's independent streams remove it there too.",
            },
            {
              type: "multi",
              prompt: "Which statements about HTTP/3 are correct? Select all that apply.",
              options: [
                "It runs over QUIC, which runs over UDP",
                "It leaves out TLS to save a round trip",
                "It changes HTTP methods and status codes",
                "A loss stalls only the streams it affects",
                "It opens a new TCP connection per stream",
              ],
              answers: [0, 3],
              feedback: [
                "Correct: QUIC is a UDP-based transport.",
                "Incorrect: QUIC builds TLS 1.3 into its handshake, so transport and encryption are set up together in one round trip.",
                "Incorrect: HTTP semantics are shared by all versions; only the wire format and transport change.",
                "Correct: QUIC streams are delivered independently, so one lost packet does not block unrelated streams.",
                "Incorrect: HTTP/3 does not use TCP at all; its streams share one QUIC connection over UDP.",
              ],
              explain: "HTTP/3 keeps HTTP semantics and moves to QUIC, which brings independent streams and an integrated TLS 1.3 handshake.",
            },
          ],
          takeaways: [
            "HTTP semantics (methods, status codes, headers) are shared by every version.",
            "HTTP/1.1 is text with CR LF line endings; Content-Length marks where a body ends on a persistent connection.",
            "HTTP/2 multiplexes binary streams over one TCP connection but still suffers TCP head-of-line blocking.",
            "HTTP/3 uses QUIC over UDP for independent streams and a combined transport and TLS handshake.",
          ],
        },
        {
          id: "socket-programming",
          title: "Socket programming and message framing",
          objectives: [
            "Trace, run and adapt a minimal TCP echo server and client in Python",
            "Explain why reads from a TCP socket do not match the sender's writes",
            "Implement length-prefixed message framing that handles partial data",
          ],
          body: `Every networked program, from a web server to a chat client, sits on the **sockets API**. It was introduced in BSD Unix and is now available, in very similar form, in Linux, macOS, Windows and every major programming language. Python's \`socket\` module wraps it closely, so the calls you see here map directly onto what Nginx or PostgreSQL do in C.

## The life of a TCP server and client

\`\`\`text
server                              client
socket()                            socket()
bind(("127.0.0.1", port))
listen()
accept()  <---- three-way handshake ---- connect()
recv() <------------ data -------------- sendall()
sendall() ----------- data ------------> recv()
close()   <------------ FIN ------------ close()
\`\`\`

- \`bind\` attaches the socket to a local address and port. Binding to port 0 asks the operating system for any free port.
- \`listen\` marks it as a listening socket with a queue of pending connections.
- \`accept\` waits until a client completes the handshake, then returns a **new** socket for that one connection. The listening socket keeps waiting for others.
- \`recv(n)\` returns *up to* n bytes, and returns empty bytes when the other side has closed its direction.
- \`sendall\` keeps calling \`send\` until every byte has been handed to the kernel.

## Worked example

This echo server returns everything it receives in upper case. To keep the example in one program, the server runs in a thread and handles a single connection. Everything uses the loopback address \`127.0.0.1\`, so no traffic leaves the machine.

\`\`\`python
import socket, threading

server = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
server.bind(("127.0.0.1", 0))      # port 0: let the OS choose a free port
server.listen(1)
port = server.getsockname()[1]

def serve_one():
    conn, _addr = server.accept()
    with conn:
        while True:
            data = conn.recv(1024)
            if not data:           # empty bytes: the client closed its side
                break
            conn.sendall(data.upper())

thread = threading.Thread(target=serve_one)
thread.start()

with socket.create_connection(("127.0.0.1", port), timeout=2) as client:
    client.sendall(b"hello, ")
    client.sendall(b"network")
    client.shutdown(socket.SHUT_WR)    # send FIN: no more data from us
    received = b""
    while chunk := client.recv(1024):
        received += chunk
print("client received:", received)
thread.join()
server.close()
\`\`\`

\`\`\`output
client received: b'HELLO, NETWORK'
\`\`\`

Walk through it. \`create_connection\` performs the three-way handshake. The client makes two separate \`sendall\` calls. \`shutdown(SHUT_WR)\` sends a FIN, telling the server that no more data will come, while the client can still read. The server's \`recv\` loop ends when it sees the empty read that the FIN produces. It then closes, and the client's own read loop ends the same way. The client collects whatever chunks arrive until then.

## Serving many clients

This server handles one connection and stops. A real server must serve many clients at once. One approach gives each connection its own thread. Another uses a single thread and an **event loop** that asks the operating system which sockets are ready, with \`select\` or Linux's \`epoll\`. Python's \`asyncio\` and Node.js are built on event loops. Threads are simpler to write; event loops use less memory per connection, which matters with thousands of mostly idle clients.

## Reads do not match writes

The client called \`sendall\` twice. The server may have received the data in one \`recv\` of 14 bytes, in two reads of 7, or even in single bytes. TCP is a **byte stream**: it keeps the order of bytes but not the boundaries between writes. Loopback usually delivers writes in one piece, which hides the problem during testing. Across a real network, segment sizes, Nagle's algorithm (which merges small writes) and lost packets split and merge data unpredictably.

:::warning Misconception: "one recv() returns one message"
Code that assumes each \`recv\` returns exactly one complete message works on a laptop and fails in production. A JSON document may arrive in three pieces, or two small messages may arrive glued together. The receiver must collect bytes in a buffer and extract complete messages itself.
:::

## Framing: putting the boundaries back

The application must add its own **framing**. Two common designs:

1. **Delimiters.** End each message with a special byte sequence. HTTP/1.1 headers and many text protocols end lines with CR LF. It is simple, but the delimiter must never appear inside a message, or must be escaped.
2. **Length prefixes.** Send the message length first, as a fixed-size number, then the message. The receiver reads the length, then waits until that many bytes have arrived. Any bytes can be carried, and the receiver knows in advance how much memory to expect.

A common choice is a 4-byte big-endian unsigned length: \`struct.pack("!I", len(msg))\`. The format \`!I\` allows messages up to 2^32 - 1 bytes. A careful receiver also sets a smaller maximum, so a corrupt or malicious length cannot make it reserve gigabytes. The cost of framing is small: 4 bytes per message, and a buffer that holds partial data between reads.

In this course's exercises, sockets are not available in the browser. So you will write the framing logic as pure functions over \`bytes\`, which is also how you would unit-test it in a real project. Then try both parts together on your own computer: save the echo program, run it, and change the client to send two messages with your \`frame\`. Have the server collect bytes in a buffer, call \`deframe\` and answer each complete message.`,
          keyTerms: [
            { term: "Listening socket", definition: "A socket that waits for incoming connections; accept() returns a new socket for each one." },
            { term: "Loopback address", definition: "127.0.0.1 (::1 in IPv6): an address that delivers traffic back to the same machine." },
            { term: "Message framing", definition: "Marking where each message begins and ends inside a byte stream, with delimiters or length prefixes." },
            { term: "Half-close", definition: "Closing one direction of a TCP connection with shutdown() while still reading from the other." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Length-prefixed framing",
            prompt: `Write two functions for messages framed with a 4-byte big-endian length prefix.

- \`frame(message)\` returns the prefix followed by the message bytes.
- \`deframe(buffer)\` takes the bytes received so far and returns a tuple \`(messages, remainder)\`: a list of every **complete** message in order, and the leftover bytes that belong to an incomplete message (including a partial 4-byte prefix).`,
            starter: `import struct


def frame(message):
    return message + b"\\n"


def deframe(buffer):
    return buffer.split(b"\\n")[:-1], b""
`,
            solution: `import struct


def frame(message):
    return struct.pack("!I", len(message)) + message


def deframe(buffer):
    messages = []
    while len(buffer) >= 4:
        (length,) = struct.unpack("!I", buffer[:4])
        if len(buffer) < 4 + length:
            break
        messages.append(buffer[4:4 + length])
        buffer = buffer[4 + length:]
    return messages, buffer
`,
            tests: [
              { name: "prefix is 4 bytes, big-endian", check: "frame(b'hi') == bytes.fromhex('00000002') + b'hi'" },
              { name: "two complete messages", check: "deframe(frame(b'a') + frame(b'bc')) == ([b'a', b'bc'], b'')" },
              { name: "incomplete message stays in the buffer", check: "deframe(frame(b'hello')[:6]) == ([], frame(b'hello')[:6])" },
              { name: "partial length prefix stays in the buffer", check: "deframe((frame(b'one') + frame(b'two'))[:9]) == ([b'one'], bytes.fromhex('0000'))" },
              { name: "empty messages are allowed", check: "deframe(frame(b'') + frame(b'x')) == ([b'', b'x'], b'')" },
              { name: "messages may contain newlines", check: "deframe(frame(bytes([10, 10])))[0] == [bytes([10, 10])]" },
            ],
            hints: [
              "struct.pack('!I', n) gives 4 big-endian bytes; struct.unpack('!I', buffer[:4]) returns a one-item tuple.",
              "Loop while at least 4 bytes remain; stop if the buffer is shorter than 4 + length.",
              "After extracting a message, cut it off the front: buffer = buffer[4 + length:].",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A chat client sends two JSON messages with two send calls in quick succession. The server calls recv(4096) once and passes the result to json.loads, which fails with 'Extra data'.",
              prompt: "What went wrong?",
              options: [
                "The TCP checksum failed, so the payload was corrupted in transit",
                "Both arrived in one read; TCP has no boundaries",
                "recv(4096) cut the first message off at 4,096 bytes",
                "The server must call accept() again before each message",
              ],
              answer: 1,
              feedback: [
                "A failed checksum causes TCP to drop and retransmit the segment; corrupted data is not passed to the application.",
                "Correct. TCP delivered the bytes of both writes together. The application needs framing to separate them.",
                "Two small chat messages are far below 4,096 bytes, and 'Extra data' means there was too much, not too little.",
                "accept() is called once per connection, not once per message.",
              ],
              explain: "TCP preserves byte order but not message boundaries. Length prefixes or delimiters let the receiver split the stream back into messages.",
            },
            {
              type: "fill",
              prompt: "With a 4-byte length prefix, the framed form of a 250-byte message is ____ bytes long.",
              accept: ["254"],
              explain: "4 bytes of length prefix plus 250 bytes of message = 254 bytes.",
            },
          ],
          takeaways: [
            "A server binds, listens and accepts; accept() returns a new socket per connection.",
            "recv() returns up to n bytes and returns empty bytes when the peer has closed its direction.",
            "TCP keeps byte order but not write boundaries, so applications must frame messages.",
            "Length prefixes carry any bytes and tell the receiver exactly how much to wait for.",
          ],
        },
        {
          id: "caching-cdns-performance",
          title: "Caching, CDNs and page-load performance",
          objectives: [
            "Build a latency budget for the round trips needed to fetch a page",
            "Explain how HTTP caching headers control freshness and revalidation",
            "Explain how a CDN reduces latency and where it cannot help",
          ],
          body: `A fast page is mostly about **round trips**. Bandwidth matters for large files, but most page loads are dominated by how many times data must cross the network and back before anything useful arrives. This lesson puts together what you have learned about DNS, TCP, TLS and HTTP into a **latency budget**.

## The round trips before the first byte

A browser opening a fresh HTTPS connection to a new site typically needs:

1. A **DNS lookup**, if the name is not cached: about one round trip to the recursive resolver, more if the resolver's cache is cold.
2. A **TCP handshake**: one round trip.
3. A **TLS 1.3 handshake**: one more round trip. TLS 1.2 needed two.
4. The **HTTP request and response**: one round trip plus the server's processing time.

\`\`\`text
client                                   server   (RTT = 80 ms, resolver 10 ms)
  |-- DNS query --> resolver --> answer  |   10 ms
  |-- SYN ---------------------------->  |
  |<------------------------- SYN-ACK -- |   80 ms
  |-- TLS ClientHello ---------------->  |
  |<-------------- ServerHello ... ---  |   80 ms
  |-- GET / -------------------------->  |
  |<--------------- 200 OK (+20 ms) ---  |  100 ms
  first byte after about 270 ms
\`\`\`

HTTP/3 over QUIC merges the transport and TLS handshakes into one round trip, which saves one RTT on every new connection.

## Worked example

Compare a user 80 ms away from the origin server with the same user 10 ms away from a nearby CDN server. The DNS resolver is 10 ms away in both cases, and the server needs 20 ms to produce the response.

\`\`\`python
def time_to_first_byte(rtt_ms, server_ms, dns_rtt_ms=10, dns_cached=False, tls=True):
    steps = []
    if not dns_cached:
        steps.append(("DNS lookup", dns_rtt_ms))
    steps.append(("TCP handshake", rtt_ms))
    if tls:
        steps.append(("TLS 1.3 handshake", rtt_ms))
    steps.append(("HTTP request + response", rtt_ms + server_ms))
    return steps

for label, rtt in [("origin far away", 80), ("CDN edge nearby", 10)]:
    steps = time_to_first_byte(rtt, server_ms=20)
    total = sum(ms for _, ms in steps)
    print(f"{label}: " + " + ".join(f"{ms}" for _, ms in steps) + f" = {total} ms")

reused = time_to_first_byte(80, server_ms=20, dns_cached=True)[-1][1]
print(f"next request on the same connection: {reused} ms")
\`\`\`

\`\`\`output
origin far away: 10 + 80 + 80 + 100 = 270 ms
CDN edge nearby: 10 + 10 + 10 + 30 = 60 ms
next request on the same connection: 100 ms
\`\`\`

Line by line: far away, 10 + 80 + 80 + (80 + 20) = 270 ms. Near a CDN edge, 10 + 10 + 10 + (10 + 20) = 60 ms. Same bandwidth, same server speed, but the first byte arrives in less than a quarter of the time. The DNS step stays the same, because a CDN does not move your resolver. Once the connection is open, later requests on it cost only the last step, 100 ms, which is why connection reuse matters so much. This simple model ignores the extra round trips that TCP slow start adds to large responses, which also shrink when the RTT does.

## HTTP caching: not asking at all

The fastest request is the one never sent. HTTP responses carry headers that tell caches, in the browser or in between, what they may keep:

- \`Cache-Control: max-age=3600\` means the response is **fresh** for an hour. Within that time a cache may reuse it without contacting the server.
- \`Cache-Control: no-cache\` allows storing, but the cache must **revalidate** with the server before each use.
- \`Cache-Control: no-store\` forbids storing the response anywhere. Use it for sensitive data.
- \`Cache-Control: private\` allows only the user's own browser to store it, not shared caches such as CDNs.

**Revalidation** is cheap. The server sends a validator such as an \`ETag\` (an identifier for the version of a resource). Later the cache asks "has it changed?" with \`If-None-Match\`. If not, the server replies \`304 Not Modified\` with no body. That still costs a round trip, but saves the transfer.

A common pattern for static files is to put a content hash in the file name, such as \`app.3f9a1c.js\`, and serve it with a very long \`max-age\`. When the code changes, the name changes, so caches never serve stale code.

## Content delivery networks

A **CDN** runs servers in many locations and directs each user to a nearby one, usually through DNS answers or anycast routing. The edge server caches responses from the origin. A **cache hit** is served locally with a short RTT. A **cache miss** must still go back to the origin, so the user pays the long round trip, plus a little more.

:::warning Misconception: "a CDN makes everything faster"
A CDN helps with content that can be cached and with handshakes that end at the nearby edge. A personalised page marked \`private\` or \`no-store\`, or an API call that must reach one central database, still has to travel to the origin. For those, the CDN mostly saves the handshake round trips, not the request itself.
:::

The trade-off of caching in general is **staleness**. Every cache trades the cost of asking the source against the risk of serving an outdated copy. You met the same trade-off in DNS TTLs, and you will meet it again in operating systems and databases. The usual answer is the same everywhere: cache aggressively what rarely changes, and make change visible through new names or validators.`,
          keyTerms: [
            { term: "Latency budget", definition: "A breakdown of where the time goes in a request, step by step, to see which steps to remove or shorten." },
            { term: "Freshness", definition: "The period, set by max-age, during which a cached response may be reused without asking the server." },
            { term: "Revalidation", definition: "Asking the server whether a cached copy is still current, using a validator such as an ETag." },
            { term: "CDN", definition: "Content delivery network: servers in many locations that cache content close to users." },
          ],
          exercise: {
            type: "classify",
            title: "What may a cache do with this response?",
            prompt: "Classify each response by how a browser or CDN cache may treat it.",
            categories: [
              "Any cache may reuse it while fresh",
              "Store, but revalidate before every use",
              "Only the user's browser may store it",
              "Must not be stored by any cache",
            ],
            items: [
              { text: "app.3f9a1c.js with Cache-Control: public, max-age=31536000", category: "Any cache may reuse it while fresh" },
              { text: "A news home page with Cache-Control: max-age=60", category: "Any cache may reuse it while fresh" },
              { text: "A price list with Cache-Control: no-cache and an ETag", category: "Store, but revalidate before every use" },
              { text: "A user's dashboard with Cache-Control: private, max-age=300", category: "Only the user's browser may store it" },
              { text: "A bank statement with Cache-Control: no-store", category: "Must not be stored by any cache" },
              { text: "A one-time login token response with Cache-Control: no-store", category: "Must not be stored by any cache" },
            ],
            explain: "max-age sets a freshness lifetime for any cache allowed to store the response; no-cache allows storage but forces revalidation; private restricts storage to the user's own browser; no-store forbids storage entirely.",
          },
          check: [
            {
              type: "single",
              prompt: "A user is 50 ms (RTT) from a site's server, and the DNS lookup also costs one 50 ms round trip. With nothing cached, using TCP and TLS 1.3 and a server that responds instantly, about how long until the first byte of the page arrives?",
              options: ["About 50 ms", "About 100 ms", "About 150 ms", "About 200 ms"],
              answer: 3,
              feedback: [
                "One round trip covers only the HTTP exchange; the lookup and handshakes come first.",
                "That would need DNS to be cached and the transport and TLS handshakes to be combined, as in QUIC.",
                "That leaves out one step: DNS, TCP, TLS and HTTP each take a round trip.",
                "Correct. DNS + TCP + TLS 1.3 + HTTP = 4 round trips = 200 ms.",
              ],
              explain: "A cold HTTPS fetch costs about four round trips: DNS lookup, TCP handshake, TLS 1.3 handshake, then the request and response.",
            },
            {
              type: "scenario",
              scenario: "A site serves its logo with Cache-Control: no-cache and an ETag. The logo has not changed for months.",
              prompt: "What happens on each page view after the first?",
              options: [
                "The browser downloads the full logo again each time",
                "The browser uses its copy with no network request at all",
                "The browser revalidates and receives 304 Not Modified",
                "The browser is not allowed to keep the logo at all",
              ],
              answer: 2,
              feedback: [
                "With an ETag, the server can reply to a conditional request without sending the body again.",
                "no-cache does not allow reuse without checking; that would need a max-age.",
                "Correct. no-cache means store but revalidate; the server confirms with 304 and no body, costing one round trip.",
                "That describes no-store. no-cache allows the browser to keep the logo.",
              ],
              explain: "no-cache forces revalidation before use. The ETag makes revalidation cheap: a 304 with no body. A long max-age on a hashed file name would avoid the request entirely.",
            },
          ],
          takeaways: [
            "Page latency is dominated by round trips: DNS, TCP, TLS and HTTP each cost about one RTT when cold.",
            "Reusing connections and moving servers closer (CDNs) cut latency more than extra bandwidth does.",
            "max-age allows reuse without asking; no-cache forces revalidation; no-store forbids storage; private keeps shared caches out.",
            "Every cache trades the cost of asking against the risk of serving stale data.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "order",
            prompt: "Order the steps of a cold lookup of www.example.org by a recursive resolver with an empty cache.",
            items: [
              "The stub resolver sends the query to the recursive resolver",
              "The recursive resolver asks a root server and receives a referral to the org servers",
              "It asks an org server and receives a referral to example.org's servers",
              "It asks an example.org authoritative server and receives the A record",
              "It caches the answer for its TTL and returns it to the stub resolver",
            ],
            explain: "Resolution walks down the hierarchy from the root, following referrals, then caches the final answer.",
          },
          {
            type: "fill",
            prompt: "The DNS record type number for an AAAA (IPv6 address) record is ____.",
            accept: ["28"],
            explain: "AAAA is type 28; A is type 1.",
          },
          {
            type: "single",
            prompt: "Why does HTTP/1.1 need a Content-Length header (or chunked encoding) on a request with a body?",
            options: [
              "It lets routers allocate bandwidth for the transfer",
              "It shows where this message ends on a reused connection",
              "It is used to compute the TCP checksum of the body",
              "It tells the server how many TCP segments to expect",
            ],
            answer: 1,
            feedback: [
              "Routers do not read HTTP headers; they forward IP packets.",
              "Correct. On a persistent connection, the receiver must know where one message ends and the next begins. A request with neither header is taken to have no body.",
              "TCP computes its checksum over each segment's bytes; it never reads HTTP headers.",
              "Segment boundaries are invisible to HTTP and may differ from the sender's writes.",
            ],
            explain: "HTTP/1.1 frames messages on a byte stream; Content-Length tells the receiver how many body bytes belong to this message.",
          },
          {
            type: "code",
            prompt: "Complete the length prefix for message framing: 4 bytes, big-endian, unsigned.",
            language: "python",
            code: "import struct\n\ndef frame(message):\n    return struct.pack(\"____\", len(message)) + message",
            accept: ["!I", ">I", "!L", ">L"],
            explain: "! (or >) selects big-endian network byte order and I (or L) a 4-byte unsigned integer.",
          },
          {
            type: "scenario",
            scenario: "An online shop puts a CDN in front of its site. Product images load much faster, but the checkout API, which reads and writes a central database on every request, barely improves.",
            prompt: "What is the best explanation?",
            options: [
              "The CDN caches only images and never handles API traffic",
              "The CDN slows APIs because its servers are overloaded by images",
              "API responses cannot be cached, so each request reaches the origin",
              "API calls use UDP, which CDNs are unable to forward",
            ],
            answer: 2,
            feedback: [
              "CDNs proxy API traffic too; the issue is that those responses cannot be served from a cache.",
              "Nothing suggests overload; the API simply cannot be answered at the edge.",
              "Correct. Personalised, state-changing requests must reach the origin, so the CDN saves at most the handshake round trips.",
              "Web APIs run over HTTP on TCP or QUIC, both of which CDNs handle.",
            ],
            explain: "A CDN cuts latency for cacheable content. Uncacheable requests still travel to the origin.",
          },
          {
            type: "multi",
            prompt: "Which statements about DNS caching are true? Select all that apply.",
            options: [
              "Each record's TTL limits how long a resolver may cache it",
              "A record change is pushed to all resolvers within seconds",
              "Lowering a TTL before a migration shortens the stale period",
              "Caching reduces the load on root and TLD servers",
              "A TTL counts the routers a DNS reply may cross",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Correct: the TTL, in seconds, sets the caching lifetime.",
              "Incorrect: DNS has no push; resolvers refresh only when their cached copy expires.",
              "Correct: with a shorter TTL, old copies expire sooner after the change.",
              "Correct: cached referrals mean resolvers rarely need to ask the root or TLD servers.",
              "Incorrect: that is the TTL field of an IP packet. A DNS TTL is a caching lifetime in seconds.",
            ],
            explain: "DNS relies on TTL-limited caching for speed and scale; changes take effect as caches expire.",
          },
        ],
      },
    },
    {
      id: "security-and-operations",
      title: "Security and operations",
      summary: "See what TLS protects and how, understand common network attacks and their defences, design firewall rules and segmented networks, and diagnose faults methodically from tool output.",
      lessons: [
        {
          id: "tls",
          title: "TLS: confidentiality, integrity and authentication",
          objectives: [
            "Name the three guarantees TLS provides and the mechanism behind each",
            "Describe the TLS 1.3 handshake at a conceptual level",
            "Explain how a certificate chain lets a browser trust a server it has never met",
          ],
          body: `Every packet you send crosses networks you do not control: a café's Wi-Fi, your provider's routers, links between countries. Anyone on that path can read or change unprotected traffic. **TLS** (Transport Layer Security; version 1.3 is specified in RFC 9846, which replaced RFC 8446) is the protocol behind \`https://\` addresses. It runs on top of TCP, or inside QUIC, and gives a connection three guarantees.

## The three guarantees

| Guarantee | Question it answers | Mechanism |
|---|---|---|
| Confidentiality | Can anyone else read this? | symmetric encryption with keys only the two ends know |
| Integrity | Was it changed on the way? | an authentication tag on every record (AEAD) |
| Authentication | Am I talking to the real server? | a certificate and a signature made with the server's private key |

**Symmetric encryption** uses one shared key to encrypt and decrypt. It is fast, but both sides need the same key, and they must agree on it over a network that eavesdroppers can read. TLS 1.3 encrypts records with **AEAD** ciphers (authenticated encryption with associated data, such as AES-GCM), which encrypt the data and produce a tag in one step. Changing a single bit makes the tag check fail, and the record is rejected.

## Agreeing on a key in public

The trick is **Diffie-Hellman key exchange**. Each side picks a private random number, sends a public value derived from it, and combines its own private number with the other side's public value. Both arrive at the same secret, but an eavesdropper who sees only the public values cannot compute it in practice. In TLS 1.3 every full handshake uses a fresh exchange, usually with an elliptic-curve group, often combined with a post-quantum method. So even if the server's long-term key leaks later, recorded old sessions stay secret. This property is called **forward secrecy**.

## The TLS 1.3 handshake

\`\`\`text
client                                         server
ClientHello: versions, cipher suites,
             key share (DH public value) ---->
                         <---- ServerHello: chosen suite, key share
                               (both sides now derive handshake keys)
                         <---- encrypted: Certificate,
                               CertificateVerify (signature), Finished
Finished ------------------------------------->
HTTP request (encrypted) ---------------->   one round trip in total
\`\`\`

After the client's first message and the server's reply, both sides can derive keys. Everything after ServerHello, including the certificate, is encrypted. The **CertificateVerify** message is a signature over the handshake made with the server's private key. It proves that the server holds the key that matches its certificate. The **Finished** messages confirm that neither side's view of the handshake was tampered with. A full TLS 1.3 handshake costs one round trip; TLS 1.2 needed two.

## Certificates and chains of trust

A **certificate** binds a public key to a name, such as \`www.example.org\`, for a limited time. It is signed by a **certificate authority** (CA). The browser checks that:

1. the name in the certificate matches the host it wanted,
2. the current date lies within the validity period,
3. each certificate is signed by the next one up the **chain**, ending at a **root CA** in the operating system's or browser's **trust store**.

Servers usually send their own certificate plus one or more **intermediate** certificates. Root keys are kept offline, and intermediates do the day-to-day signing. If an intermediate is compromised, it can be revoked without replacing roots on billions of devices.

:::warning Misconception: "a secure connection means the site is safe"
Some browsers show a padlock for HTTPS; in 2023 Chrome announced a neutral settings icon in its place. Either way, HTTPS means the connection is encrypted and the server proved it controls the name in the address bar. It says nothing about whether the site is honest. A phishing site at a look-alike name can hold a perfectly valid certificate for *its* name. TLS also does not hide which server you connect to from your network: the IP address is always visible, and so is the requested name in most deployments.
:::

## Worked example

The program shows each guarantee in miniature, using only the standard library. The Diffie-Hellman numbers are a classic textbook example and far too small to be secure. Real TLS usually uses an elliptic-curve group such as X25519, with keys of about 256 bits. Many browsers and servers now combine it with the post-quantum ML-KEM, so that traffic recorded today stays safe from future quantum computers.

\`\`\`python
import hmac, hashlib

# 1. Key agreement: textbook Diffie-Hellman with tiny numbers, for illustration only
p, g = 23, 5
a, b = 6, 15                       # private values, never sent
A, B = pow(g, a, p), pow(g, b, p)  # public values, sent in the clear
print("public values:", A, B)
print("shared secret:", pow(B, a, p), pow(A, b, p))

# 2. Integrity: a keyed MAC cannot be recomputed without the key
key = b"session-key-from-handshake"
record = b"amount=10"
tag = hmac.new(key, record, hashlib.sha256).hexdigest()
tampered = b"amount=99"
forged = hmac.new(b"attacker-guess", tampered, hashlib.sha256).hexdigest()
expected = hmac.new(key, tampered, hashlib.sha256).hexdigest()
print("tag prefix:", tag[:16])
print("forged tag accepted?", hmac.compare_digest(forged, expected))

# 3. Authentication: walk a certificate chain up to a trusted root
certs = {
    "www.example.org": "Example Issuing CA",
    "Example Issuing CA": "Example Root CA",
    "Example Root CA": "Example Root CA",       # roots sign themselves
    "bank.example": "bank.example",             # an attacker's self-signed certificate
}
trust_store = {"Example Root CA"}
for name in ("www.example.org", "bank.example"):
    chain = [name]
    while chain[-1] not in trust_store and certs[chain[-1]] != chain[-1]:
        chain.append(certs[chain[-1]])         # move up to the issuer
    print(" -> ".join(chain), "| trusted:", chain[-1] in trust_store)
\`\`\`

\`\`\`output
public values: 8 19
shared secret: 2 2
tag prefix: 2efedf4d1e1e0264
forged tag accepted? False
www.example.org -> Example Issuing CA -> Example Root CA | trusted: True
bank.example | trusted: False
\`\`\`

Step 1: 5^6 mod 23 = 8 and 5^15 mod 23 = 19 travel in the clear. Each side raises the other's value to its own private number: 19^6 mod 23 = 2 and 8^15 mod 23 = 2. Step 2: unlike the Internet checksum, an attacker who changes the record cannot produce a valid tag without the key. Step 3: the first chain ends at a root in the trust store. The self-signed certificate for \`bank.example\` leads only to itself, so it is not trusted. A real browser also verifies each signature, the dates and the name. The cost of all this is one handshake round trip, some CPU for the public-key operations and a little per-record overhead. Hardware AES support makes the symmetric part cheap on modern processors.`,
          keyTerms: [
            { term: "Forward secrecy", definition: "Past sessions stay secret even if a server's long-term private key is later stolen, because each session used fresh key-exchange values." },
            { term: "AEAD", definition: "Authenticated encryption with associated data: encrypts and produces an integrity tag in one operation." },
            { term: "Certificate authority", definition: "An organisation whose signature on a certificate vouches that a public key belongs to a name." },
            { term: "Trust store", definition: "The set of root CA certificates that an operating system or browser trusts." },
          ],
          exercise: {
            type: "classify",
            title: "Which guarantee is at work?",
            prompt: "Classify each TLS mechanism or attack defence by the guarantee it mainly provides.",
            categories: ["Confidentiality", "Integrity", "Authentication"],
            items: [
              { text: "Records are encrypted with AES-GCM using session keys", category: "Confidentiality" },
              { text: "A Diffie-Hellman exchange keeps the session key off the wire", category: "Confidentiality" },
              { text: "A record whose tag fails to verify is rejected", category: "Integrity" },
              { text: "An attacker flips bits in a record and the connection is closed", category: "Integrity" },
              { text: "The browser checks the certificate's name matches the host", category: "Authentication" },
              { text: "The server signs the handshake with its private key in CertificateVerify", category: "Authentication" },
            ],
            explain: "Encryption and key exchange keep data secret; authentication tags detect changes; certificates, chains and signatures prove the server's identity.",
          },
          check: [
            {
              type: "scenario",
              scenario: "An attacker on a café Wi-Fi network intercepts a TLS connection and presents a self-signed certificate for bank.example to the victim's browser.",
              prompt: "What stops the attack in a standard browser?",
              options: [
                "It does not chain to a trusted root",
                "TLS encryption hides the bank's address from the attacker",
                "The attacker cannot finish the Diffie-Hellman exchange",
                "Wi-Fi encryption blocks forged packets on the network",
              ],
              answer: 0,
              feedback: [
                "Correct. A self-signed certificate is not signed by any trusted CA, so the browser shows an error instead of connecting.",
                "The attacker already sits in the path and can see the address; hiding it would not stop interception.",
                "The attacker can complete a key exchange with the victim. Without a trusted certificate, though, it cannot prove to be the bank.",
                "The attacker may be on the same Wi-Fi with the same key; link encryption does not authenticate the far server.",
              ],
              explain: "Authentication is what defeats an interceptor: key exchange alone gives a secret channel, but possibly with the wrong party.",
            },
            {
              type: "single",
              prompt: "Why does TLS 1.3 use a fresh Diffie-Hellman exchange for every connection?",
              options: [
                "So old sessions stay secret if the key leaks",
                "Because certificates expire after each connection",
                "To let routers read the session key for troubleshooting",
                "To shorten the handshake to zero round trips every time",
              ],
              answer: 0,
              feedback: [
                "Correct. This is forward secrecy: session keys never depend on the long-term key alone.",
                "Certificates last for months; they are reused across many connections.",
                "Routers never learn session keys; that would defeat confidentiality.",
                "A full TLS 1.3 handshake takes one round trip; the fresh exchange is about secrecy, not speed.",
              ],
              explain: "Ephemeral key exchange gives forward secrecy: a stolen server key cannot decrypt sessions recorded earlier.",
            },
          ],
          takeaways: [
            "TLS provides confidentiality (encryption), integrity (authentication tags) and authentication (certificates and signatures).",
            "Diffie-Hellman lets two parties agree a secret in public; fresh exchanges give forward secrecy.",
            "A TLS 1.3 handshake takes one round trip, and everything after ServerHello is encrypted.",
            "Browsers trust a certificate by checking its name, dates and chain to a root in the trust store.",
          ],
        },
        {
          id: "network-attacks",
          title: "Common network attacks and their defences",
          objectives: [
            "Explain how ARP spoofing and DNS spoofing exploit protocols without authentication",
            "Describe how SYN floods and amplified DDoS attacks exhaust resources",
            "Match each attack to effective mitigations and estimate attack odds and scale",
          ],
          body: `Many core protocols were designed for a small network of cooperating researchers. They trust whatever arrives. This lesson explains four classic attacks so that you can recognise them and defend against them. Each one exploits a specific missing check, and each defence adds that check back.

## ARP spoofing

Recall from Module 1 that ARP has no authentication. Hosts accept ARP replies, and many accept replies they never asked for. An attacker on the same local network sends forged replies: "192.168.1.1 is at *the attacker's MAC*". Victims update their caches and send traffic meant for the router to the attacker. The attacker can then read it, change it or forward it on, a **man-in-the-middle** position.

\`\`\`text
before:  victim --frames--> router (MAC 11:11...)
forged reply: "192.168.1.1 is at 66:66:66:66:66:66"
after:   victim --frames--> attacker --frames--> router
\`\`\`

**Defences.** Managed switches can perform **dynamic ARP inspection**, which drops ARP replies that do not match the addresses the switch handed out or recorded. Segmentation keeps untrusted devices off sensitive subnets. Above all, end-to-end TLS means an attacker in the middle sees only ciphertext and cannot impersonate servers.

## DNS spoofing and cache poisoning

A resolver accepts the first response whose question and 16-bit query ID match an outstanding query. An off-path attacker who triggers a lookup can flood the resolver with forged responses, guessing the ID. One success **poisons the cache**: every user of that resolver is sent to the attacker's address until the TTL expires.

**Defences.** Resolvers randomise the UDP **source port** as well as the ID, so the attacker must guess both. **DNSSEC** goes further: zones sign their records, and validating resolvers reject answers whose signatures fail. TLS again limits the damage, because a spoofed address cannot present a valid certificate for the real name.

## SYN floods

A TCP server that receives a SYN allocates state for the half-open connection and replies with a SYN-ACK. An attacker sends huge numbers of SYNs from forged source addresses and never completes the handshake. The server's queue of half-open connections fills, and real clients cannot connect.

**Defence.** **SYN cookies** encode the connection details into the server's initial sequence number, a value that is cryptographically checked. The server keeps no state until the final ACK returns with that number plus one. Linux supports SYN cookies and uses them when its SYN queue overflows.

## DDoS and amplification

A **distributed denial-of-service** (DDoS) attack uses many machines, often a botnet of compromised devices, to exhaust a target's bandwidth, connection tables or CPU. **Amplification** makes it cheaper. The attacker sends small UDP requests to open servers, such as misconfigured DNS resolvers, with the victim's address forged as the source. The servers send much larger replies to the victim.

**Defences.** Providers should drop packets that arrive from a customer network with a source address that does not belong to that customer (**ingress filtering**), which stops address forging near the source. Open resolvers should be closed to outsiders. Targets use rate limiting and absorb attacks with large distributed networks: CDNs and scrubbing services spread traffic across many sites, often with anycast. No single server can outlast a large DDoS alone.

:::warning Misconception: "a firewall in front of my server stops DDoS"
A firewall can drop unwanted packets, but a volumetric attack fills the *link* before the packets ever reach the firewall. If your connection is 1 Gbit/s and 5 Gbit/s arrives, legitimate traffic is lost upstream. Large attacks must be absorbed or filtered further upstream, by your provider or a DDoS protection service.
:::

## Worked example

How effective are these defences in numbers? The program estimates the chance that blind DNS forgeries succeed, and the effect of amplification.

\`\`\`python
# Odds that blind forged DNS responses hit the right query
def spoof_success(forged_packets, id_bits=16, port_bits=0):
    space = 2 ** (id_bits + port_bits)
    return 1 - (1 - 1 / space) ** forged_packets

for n in (1_000, 50_000):
    print(f"{n:>6} forgeries, ID only:      {spoof_success(n):.4%}")
    print(f"{n:>6} forgeries, ID + port:    {spoof_success(n, port_bits=16):.6%}")

# Amplification: a small spoofed request triggers a large reply to the victim
request, response = 60, 3000
attackers_bandwidth_mbps = 100
print(f"amplification x{response // request}: "
      f"{attackers_bandwidth_mbps} Mbit/s becomes {attackers_bandwidth_mbps * response // request} Mbit/s")
\`\`\`

\`\`\`output
  1000 forgeries, ID only:      1.5143%
  1000 forgeries, ID + port:    0.000023%
 50000 forgeries, ID only:      53.3709%
 50000 forgeries, ID + port:    0.001164%
amplification x50: 100 Mbit/s becomes 5000 Mbit/s
\`\`\`

Each forgery has a 1 in 2^16 = 65,536 chance if only the ID is random. If each forgery guesses at random, the chance that at least one of n succeeds is 1 - (1 - 1/65,536)^n. With 50,000 forgeries that is over 50%, which is very achievable. An attacker who never repeats an ID does better still: 50,000 / 65,536 is about 76%. Randomising the source port multiplies the search space by up to another 65,536, cutting the odds to about a thousandth of a percent. The amplification line uses illustrative sizes: a 60-byte request that triggers a 3,000-byte response multiplies an attacker's 100 Mbit/s into 5 Gbit/s aimed at the victim, which is why open resolvers are dangerous to everyone else.`,
          keyTerms: [
            { term: "Man-in-the-middle", definition: "An attacker positioned between two parties who can read, change or relay their traffic." },
            { term: "Cache poisoning", definition: "Inserting a forged record into a DNS resolver's cache so that it gives wrong answers to many users." },
            { term: "SYN cookie", definition: "A server technique that encodes connection state in the SYN-ACK's sequence number, so half-open connections use no memory." },
            { term: "Amplification attack", definition: "A DDoS that sends small spoofed requests to servers whose large replies flood the victim." },
          ],
          exercise: {
            type: "match",
            title: "Match each attack to its defence",
            prompt: "Match each attack to the defence that addresses its root cause most directly.",
            pairs: [
              ["ARP spoofing on a switched office network", "Dynamic ARP inspection on the switch"],
              ["Forged DNS answers guessing the query ID", "Random source ports and DNSSEC validation"],
              ["A flood of SYNs from forged addresses", "SYN cookies, so half-open connections hold no state"],
              ["Reflected traffic from open DNS resolvers", "Ingress filtering of forged source addresses and closing open resolvers"],
              ["A 50 Gbit/s volumetric flood against a 1 Gbit/s link", "Upstream scrubbing or a CDN that absorbs traffic across many sites"],
            ],
            explain: "Each defence restores the missing check: switches validate ARP, resolvers make answers unguessable or signed, SYN cookies remove per-connection state, filtering stops forged sources, and only upstream capacity can absorb volume larger than your link.",
          },
          check: [
            {
              type: "single",
              prompt: "Why are SYN cookies effective against SYN floods?",
              options: [
                "They block every SYN that comes from a forged source address",
                "They let the server avoid storing state for half-open connections",
                "They encrypt the handshake so attackers cannot read sequence numbers",
                "They make the client solve a puzzle before it is allowed to connect",
              ],
              answer: 1,
              feedback: [
                "The server cannot tell a forged source address from a real one when a SYN arrives.",
                "Correct. The connection details are encoded in the sequence number and checked when the final ACK returns, so the backlog cannot fill.",
                "SYN cookies do not encrypt anything; the handshake remains plain TCP.",
                "No puzzle is involved; legitimate clients complete the normal handshake unchanged.",
              ],
              explain: "A SYN flood works by exhausting the server's memory for half-open connections. SYN cookies remove that memory requirement.",
            },
            {
              type: "fill",
              prompt: "An attacker sends 64-byte spoofed requests that each trigger a 3,200-byte reply. The amplification factor is ____.",
              accept: ["50", "50x", "x50"],
              explain: "3,200 / 64 = 50: every byte the attacker sends becomes 50 bytes at the victim.",
            },
          ],
          takeaways: [
            "ARP and classic DNS accept unauthenticated answers; spoofing them redirects traffic.",
            "Switch-level ARP inspection, random source ports, DNSSEC and end-to-end TLS restore the missing checks.",
            "SYN floods exhaust half-open connection state; SYN cookies remove that state.",
            "Volumetric and amplified DDoS must be absorbed upstream; ingress filtering stops address spoofing near the source.",
          ],
        },
        {
          id: "firewalls-vpns-segmentation",
          title: "Firewalls, VPNs and network segmentation",
          objectives: [
            "Evaluate an ordered firewall rule set with first-match and default-deny semantics",
            "Contrast stateless and stateful packet filtering",
            "Explain what a VPN tunnel protects, what it costs and how segmentation limits damage",
          ],
          body: `TLS protects a conversation. A **firewall** decides which conversations may happen at all. Together with **VPNs** and **segmentation**, firewalls let you control who can reach what, so one compromised laptop does not mean a compromised company.

## Rules, order and the default

A firewall compares each packet with an **ordered list of rules**. Each rule matches some fields, such as protocol, source address, destination address and port, and says *allow* or *deny*. Unlike routing, most firewalls use **first match**: the first rule that matches decides, and later rules are never consulted. If nothing matches, a **default policy** applies.

Good practice is **default deny**: allow only what is needed, and drop everything else. A default-allow firewall must list every bad thing in advance, and the list is never complete.

Order is where mistakes hide. A broad allow rule placed above a narrow deny rule **shadows** it, so the deny never fires. Linux's \`nftables\` and \`iptables\`, and the ordered rule lists in cloud networks and routers, all need the same care. Some systems work differently: AWS security groups, for example, hold only allow rules and have no order.

## Stateless and stateful filtering

A **stateless** filter judges each packet alone. To let replies back in, it must allow broad ranges of ports, which attackers can also use. A **stateful** firewall keeps a **connection-tracking table**. When an inside host opens a connection, the firewall records it, and reply packets that belong to that connection are allowed automatically. Unsolicited inbound packets still meet the rules. The cost is memory per connection and a table that attackers may try to fill, but the rules become far simpler and tighter. Linux's netfilter connection tracking works this way.

\`\`\`text
           internet
               |
        [ edge firewall ]           default deny inbound
          /           \\
   [ DMZ subnet ]   [ internal firewall ]
   web, mail          /          \\
                [ staff LAN ]  [ servers / database ]
                               only app servers -> db:5432
\`\`\`

## Segmentation

**Segmentation** splits a network into zones, using separate subnets or VLANs (virtual LANs that divide one physical switch into separate link-layer networks), and puts filters between them. Public-facing servers live in a **DMZ**. Staff laptops cannot reach the database directly; only the application servers can. If an attacker compromises one laptop, segmentation limits how far they can move. This follows the principle of **least privilege**: every device gets only the network access its job needs. Taken further, "zero trust" designs authenticate every connection rather than trusting anything just because it is on the inside network.

## VPNs

A **VPN** (virtual private network) builds an encrypted **tunnel**: complete IP packets are encrypted and encapsulated inside other packets. To the network they are just UDP or ESP traffic between two endpoints. IPsec and WireGuard are common VPN protocols. A remote worker's laptop appears to be on the office network, and the café's Wi-Fi sees only encrypted traffic to the VPN server.

The cost is overhead and latency. Each packet gains an outer IP header, a UDP or ESP header and encryption fields. That shrinks the room for the inner packet, so the tunnel's MTU is smaller than the link's. If a tunnel adds 60 bytes, the inner packet must be at most 1,500 - 60 = 1,440 bytes. Misconfigured MTUs are a classic VPN fault: small pages load, large transfers stall. All traffic may also detour through the VPN server, adding round-trip time.

:::warning Misconception: "a VPN makes me anonymous and secure"
A VPN moves trust; it does not remove it. The tunnel hides your traffic from the local network, but the VPN provider or office now sees it, and the destination still sees everything you send it. A VPN also does nothing about malware on your laptop or a phishing site you visit. It is one layer of defence, not a complete one.
:::

## Worked example

Here is a first-match firewall with a connection-tracking table. The intent was "allow HTTPS from anywhere, SSH from the internal 10.0.0.0/8 network, DNS from internal hosts, but block the untrusted lab subnet 10.66.0.0/16 completely".

\`\`\`python
import ipaddress

RULES = [  # evaluated top to bottom; the first match wins
    {"action": "allow", "proto": "tcp", "src": "0.0.0.0/0",    "port": 443},
    {"action": "allow", "proto": "tcp", "src": "10.0.0.0/8",   "port": 22},
    {"action": "deny",  "proto": "any", "src": "10.66.0.0/16", "port": "any"},
    {"action": "allow", "proto": "udp", "src": "10.0.0.0/8",   "port": 53},
]

def matches(rule, pkt):
    return (rule["proto"] in ("any", pkt["proto"])
            and ipaddress.ip_address(pkt["src"]) in ipaddress.ip_network(rule["src"])
            and rule["port"] in ("any", pkt["port"]))

def decide(pkt, established):
    flow = (pkt["src"], pkt["port"], pkt["proto"])
    if flow in established:                 # stateful: replies to known flows pass
        return "allow (established)"
    for i, rule in enumerate(RULES, start=1):
        if matches(rule, pkt):
            return f"{rule['action']} (rule {i})"
    return "deny (default)"

established = {("198.51.100.7", 51234, "tcp")}
packets = [
    {"src": "203.0.113.9", "proto": "tcp", "port": 443},
    {"src": "10.66.4.2",   "proto": "tcp", "port": 22},
    {"src": "10.66.4.2",   "proto": "udp", "port": 53},
    {"src": "203.0.113.9", "proto": "tcp", "port": 22},
    {"src": "198.51.100.7", "proto": "tcp", "port": 51234},
]
for pkt in packets:
    print(f"{pkt['src']:<13} {pkt['proto']} {pkt['port']:<5} -> {decide(pkt, established)}")
\`\`\`

\`\`\`output
203.0.113.9   tcp 443   -> allow (rule 1)
10.66.4.2     tcp 22    -> allow (rule 2)
10.66.4.2     udp 53    -> deny (rule 3)
203.0.113.9   tcp 22    -> deny (default)
198.51.100.7  tcp 51234 -> allow (established)
\`\`\`

The second line reveals a bug. The lab host 10.66.4.2 reached SSH because rule 2 (all of 10.0.0.0/8) matched before the deny in rule 3. Its DNS packet was blocked, because by then the deny came first. The fix is to move the specific deny above the broad allows. The fourth packet shows default deny working: SSH from the Internet matches no rule. The last packet is a reply on a connection the firewall already tracks, so it passes without needing a rule. The table here is simplified: a real one matches the protocol, both addresses and both ports, so only the right inside host and port gets the reply.`,
          keyTerms: [
            { term: "Default deny", definition: "A firewall policy that drops everything not explicitly allowed." },
            { term: "Stateful firewall", definition: "A firewall that tracks connections and automatically allows packets belonging to established ones." },
            { term: "Shadowed rule", definition: "A rule that can never match because an earlier rule already matches every packet it would." },
            { term: "Segmentation", definition: "Dividing a network into zones with controlled access between them, to limit the spread of an attack." },
            { term: "VPN tunnel", definition: "Encrypted encapsulation of whole packets between two endpoints across an untrusted network." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "A first-match packet filter",
            prompt: `Write \`evaluate(rules, packet)\` that returns \`"allow"\` or \`"deny"\`.

- \`rules\` is a list of tuples \`(action, proto, src_cidr, port)\`. \`proto\` is \`"tcp"\`, \`"udp"\` or \`"any"\`; \`port\` is an int or \`None\` for any port.
- \`packet\` is a tuple \`(proto, src_ip, port)\`.
- The **first** matching rule decides. If no rule matches, return \`"deny"\` (default deny).

Also write \`shadowed(rules)\` that returns the 0-based indexes of rules that can never match because an **earlier** rule with the same or a broader protocol, a source network that contains theirs, and the same port or \`None\` matches every packet they would.`,
            starter: `import ipaddress


def evaluate(rules, packet):
    for action, proto, src, port in rules:
        if proto == packet[0]:
            return action
    return "allow"


def shadowed(rules):
    return []
`,
            solution: `import ipaddress


def evaluate(rules, packet):
    proto, src_ip, port = packet
    addr = ipaddress.ip_address(src_ip)
    for action, r_proto, r_src, r_port in rules:
        if r_proto not in ("any", proto):
            continue
        if addr not in ipaddress.ip_network(r_src):
            continue
        if r_port is not None and r_port != port:
            continue
        return action
    return "deny"


def covers(earlier, later):
    _, p1, s1, port1 = earlier
    _, p2, s2, port2 = later
    proto_ok = p1 == "any" or p1 == p2
    net_ok = ipaddress.ip_network(s2).subnet_of(ipaddress.ip_network(s1))
    port_ok = port1 is None or port1 == port2
    return proto_ok and net_ok and port_ok


def shadowed(rules):
    return [j for j in range(len(rules)) if any(covers(rules[i], rules[j]) for i in range(j))]
`,
            tests: [
              { name: "first match wins", check: "evaluate([('allow', 'tcp', '10.0.0.0/8', 22), ('deny', 'any', '10.66.0.0/16', None)], ('tcp', '10.66.4.2', 22)) == 'allow'" },
              { name: "specific deny placed first", check: "evaluate([('deny', 'any', '10.66.0.0/16', None), ('allow', 'tcp', '10.0.0.0/8', 22)], ('tcp', '10.66.4.2', 22)) == 'deny'" },
              { name: "default deny", check: "evaluate([('allow', 'tcp', '0.0.0.0/0', 443)], ('tcp', '203.0.113.9', 22)) == 'deny'" },
              { name: "protocol must match", check: "evaluate([('allow', 'udp', '0.0.0.0/0', 53)], ('tcp', '192.0.2.1', 53)) == 'deny'" },
              { name: "finds the shadowed deny", check: "shadowed([('allow', 'tcp', '10.0.0.0/8', 22), ('deny', 'tcp', '10.66.0.0/16', 22), ('allow', 'udp', '10.0.0.0/8', 53)]) == [1]" },
              { name: "a narrower earlier rule does not shadow", check: "shadowed([('deny', 'any', '10.66.0.0/16', None), ('allow', 'tcp', '10.0.0.0/8', 22)]) == []" },
              { name: "the source address must match", check: "evaluate([('allow', 'tcp', '10.0.0.0/8', 22)], ('tcp', '203.0.113.9', 22)) == 'deny'" },
              { name: "a rule for another port does not shadow", check: "shadowed([('allow', 'tcp', '10.0.0.0/8', 22), ('deny', 'tcp', '10.66.0.0/16', 80)]) == []" },
              { name: "a rule for another protocol does not shadow", check: "shadowed([('allow', 'tcp', '10.0.0.0/8', 53), ('deny', 'udp', '10.66.0.0/16', 53)]) == []" },
              { name: "'any' and None cover every protocol and port", check: "shadowed([('deny', 'any', '10.20.0.0/16', None), ('allow', 'tcp', '10.20.5.0/24', 5432)]) == [1]" },
              { name: "a later, broader rule does not shadow", check: "shadowed([('allow', 'tcp', '10.66.0.0/16', 22), ('deny', 'tcp', '10.0.0.0/8', 22)]) == []" },
            ],
            hints: [
              "In evaluate, skip a rule as soon as one field fails to match; return the action of the first rule that survives all three checks.",
              "ipaddress.ip_network(a).subnet_of(ipaddress.ip_network(b)) is True when network a lies inside b.",
              "Rule j is shadowed if any rule i < j covers it on protocol, source network and port.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A stateless filter on a small office router has one inbound rule: allow TCP to port 443 on the web server. Staff then report that they can no longer browse any website from their own laptops.",
              prompt: "What is the most likely cause?",
              options: [
                "Port 443 is blocked for outgoing connections by default",
                "Replies to staff connections arrive on ephemeral ports with no rule",
                "The rule should allow UDP rather than TCP traffic",
                "Stateless filters cannot inspect TCP port numbers",
              ],
              answer: 1,
              feedback: [
                "The problem is inbound replies; outgoing requests are not filtered by this inbound rule set.",
                "Correct. A stateless filter judges each packet alone, so replies to the laptops' ephemeral ports are dropped. A stateful firewall would allow them as part of established connections.",
                "HTTPS here runs over TCP; switching to UDP would break the web server too.",
                "Stateless filters read ports all the time; what they lack is memory of connections.",
              ],
              explain: "Stateless filtering requires explicit rules for reply traffic. Stateful connection tracking allows replies to connections opened from inside automatically.",
            },
            {
              type: "fill",
              prompt: "A VPN tunnel adds 80 bytes of headers to every packet on a link with a 1,500-byte MTU. The largest inner packet that avoids fragmentation is ____ bytes.",
              accept: ["1420", "1,420"],
              explain: "1,500 - 80 = 1,420 bytes are left for the inner packet.",
            },
          ],
          takeaways: [
            "Firewalls apply ordered rules, usually first match; use default deny and put specific rules before broad ones.",
            "Stateful firewalls track connections so replies pass without wide-open rules.",
            "Segmentation and least privilege limit how far an attacker can move after one compromise.",
            "VPNs encrypt and tunnel whole packets, at the cost of overhead, a smaller MTU and trust in the VPN endpoint.",
          ],
        },
        {
          id: "troubleshooting",
          title: "A troubleshooting method and its tools",
          objectives: [
            "Apply a layer-by-layer method to isolate a network fault",
            "Read the output of ping, traceroute, dig, curl and ss to locate a problem",
            "Write a fault report that separates evidence, diagnosis and fix",
          ],
          body: `"The Internet is down" is a symptom, not a diagnosis. Good engineers find faults by **testing one layer at a time**, starting from the bottom, and changing one thing at a time. Each test either clears a layer or points at it. The tools are small and standard. What matters is reading their output carefully.

## The method

\`\`\`text
 7  application  curl -v https://site      HTTP status, TLS errors
 4  transport    ss -tlnp, curl, nc        listening? reachable?
 -  names        dig site / nslookup site  resolves correctly?
 3  network      ping ip, traceroute ip    route, loss, last reply
 2  link         ip link, ip neigh         link up? gateway MAC known?
 1  physical     cable, Wi-Fi signal       lights, association
\`\`\`

Work upward. First, is the interface up with a sensible address and mask? Then, can you ping the default gateway? Then a public IP address? Then does the name resolve? Then does the service answer on its port? Then does the application return what you expect? At each step, write down what you ran and what you saw. Testing by **IP address before name** is the key move. It separates "the network is broken" from "DNS is broken", which look the same to a user.

Three habits make the method work. **Compare** a failing host with a working one: if a colleague on the same network is fine, the fault is probably local to the failing machine. **Ask what changed**: a new laptop, a firewall update or a certificate renewal is often the cause. **Change one thing at a time** and test again, or you will not know which change fixed the problem, and you may introduce a new one.

## Reading the tools

**ping** sends ICMP echo requests. It shows round-trip times, the TTL left in each reply, and a loss summary.

\`\`\`text
$ ping -c 4 192.0.2.10
64 bytes from 192.0.2.10: icmp_seq=1 ttl=57 time=12.4 ms
64 bytes from 192.0.2.10: icmp_seq=3 ttl=57 time=48.9 ms
64 bytes from 192.0.2.10: icmp_seq=4 ttl=57 time=13.0 ms
--- 192.0.2.10 ping statistics ---
4 packets transmitted, 3 received, 25% packet loss, time 3004ms
rtt min/avg/max/mdev = 12.4/24.8/48.9/17.1 ms
\`\`\`

Sequence 2 is missing, and one reply took four times longer than the others: loss and jitter, often a sign of congestion or a weak Wi-Fi link. Remember that many hosts and firewalls block ICMP, so a failed ping on its own does not prove a host is down.

**traceroute** lists the routers on the path, using the TTL trick from Module 2. Asterisks at one hop followed by normal hops just mean that router does not answer probes. Asterisks from some hop *to the end* mean that no more replies came back. Packets may stop there, or a firewall or the destination may be ignoring the probes. Confirm with a test of the real service, such as \`curl\`.

**dig** queries DNS directly and shows the status, the answer and its TTL.

\`\`\`text
$ dig www.example.org A
;; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 4660
;; ANSWER SECTION:
www.example.org.   3600   IN   A   192.0.2.80
\`\`\`

\`NXDOMAIN\` means the name does not exist; \`SERVFAIL\` means the resolver could not get an answer, for example because the authoritative servers are broken. Running \`dig @another-resolver\` compares answers.

**curl -v** shows each stage of an HTTP request: the resolved address, the TCP connection, the TLS handshake and certificate, then the request (lines starting \`>\`) and the response (\`<\`). A connection that is *refused* usually means the host answered but nothing listens on that port. A firewall set to reject can look the same, so check with \`ss\` on the server. A connection that *times out* suggests packets are being dropped, often by a firewall.

**ss** lists sockets on the local machine. \`ss -tlnp\` shows listening TCP sockets and their processes:

\`\`\`text
State   Recv-Q  Send-Q  Local Address:Port  Peer Address:Port  Process
LISTEN  0       4096    127.0.0.1:5432      0.0.0.0:*          postgres
LISTEN  0       511     0.0.0.0:443         0.0.0.0:*          nginx
\`\`\`

The database listens only on \`127.0.0.1\`, so other machines cannot reach it, however the firewall is set. The web server listens on every interface.

:::warning Misconception: "if ping works, the network is fine"
Ping tests ICMP between two IP addresses, nothing more. DNS, a firewall rule for one port, an MTU problem that only affects large packets, a service bound to the wrong address or an expired certificate can all break an application while ping succeeds. Ping clears layers 1 to 3 only, and only for small packets.
:::

## Finding a path MTU problem

A link's MTU is the largest packet it can carry. TCP senders usually set the IPv4 **DF** (don't fragment) bit. A router that meets a packet too big for the next link then drops it and reports back: ICMP type 3, code 4 ("fragmentation needed") in IPv4, or **Packet Too Big** in ICMPv6. The sender switches to smaller packets. This is **path MTU discovery**.

If a firewall blocks those messages, the sender never learns. Small packets pass, full-size ones vanish and large transfers stall: a **path MTU black hole**. To find the limit on Linux, ping with DF set and vary the payload size:

\`\`\`text
$ ping -M do -s 1392 host    replies: 1392 + 8 ICMP + 20 IPv4 = 1,420 bytes fits
$ ping -M do -s 1400 host    fails:   1400 + 28 = 1,428 bytes is too big
\`\`\`

Here the path MTU is at least 1,420 bytes and below 1,428. Fix it by lowering the tunnel interface's MTU, or by **clamping** the TCP maximum segment size (MSS): a router or VPN device rewrites the MSS that each side announces in its SYN. For IPv4, MSS = MTU - 40 (20 bytes of IP header and 20 of TCP), so an MTU of 1,420 needs an MSS of 1,380.

## Worked example

Tools produce text, and scripts often need to summarise it. The program extracts the loss, the timings and the missing sequence numbers from the ping output above.

\`\`\`python
import re

ping_output = """PING 192.0.2.10 (192.0.2.10) 56(84) bytes of data.
64 bytes from 192.0.2.10: icmp_seq=1 ttl=57 time=12.4 ms
64 bytes from 192.0.2.10: icmp_seq=3 ttl=57 time=48.9 ms
64 bytes from 192.0.2.10: icmp_seq=4 ttl=57 time=13.0 ms

--- 192.0.2.10 ping statistics ---
4 packets transmitted, 3 received, 25% packet loss, time 3004ms
rtt min/avg/max/mdev = 12.4/24.8/48.9/17.1 ms"""

times = [float(t) for t in re.findall(r"time=([\\d.]+) ms", ping_output)]
sent, received = map(int, re.search(r"(\\d+) packets transmitted, (\\d+) received", ping_output).groups())
print("replies:", times)
print(f"loss: {(sent - received) / sent:.0%}")
print(f"avg: {sum(times) / len(times):.1f} ms, spread: {max(times) - min(times):.1f} ms")
missing = sorted(set(range(1, sent + 1)) - {int(s) for s in re.findall(r"icmp_seq=(\\d+)", ping_output)})
print("missing sequence numbers:", missing)
\`\`\`

\`\`\`output
replies: [12.4, 48.9, 13.0]
loss: 25%
avg: 24.8 ms, spread: 36.5 ms
missing sequence numbers: [2]
\`\`\`

## Writing it up

A useful **fault report** has four parts: the **symptom** as users saw it, the **evidence** (each command and the relevant output lines), the **diagnosis** (which layer failed and why the evidence shows it) and the **fix**, together with how you verified it. Someone else should be able to repeat your steps and reach the same conclusion. Quote only the output lines that matter, and say what result you expected to see. A report that says "DNS was broken" is a claim; one that shows \`status: SERVFAIL\` from one resolver and \`NOERROR\` from another is evidence. The capstone asks you to write exactly this kind of report.`,
          keyTerms: [
            { term: "Bottom-up troubleshooting", definition: "Testing layers in order from physical upward, so each passing test rules out everything beneath it." },
            { term: "NXDOMAIN", definition: "A DNS response code meaning the queried name does not exist." },
            { term: "Connection refused", definition: "An active rejection, usually a TCP reset from a host with nothing listening on that port; a firewall set to reject can cause it too." },
            { term: "Path MTU black hole", definition: "A path where oversized packets are dropped and the ICMP messages reporting it are blocked, so large transfers stall." },
            { term: "Fault report", definition: "A write-up giving the symptom, the evidence, the diagnosis and the verified fix." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Summarise ping output",
            prompt: `Write \`parse_ping(text)\` that reads the summary lines of Linux ping output and returns a dict:

- \`"sent"\` and \`"received"\`: ints from the \`packets transmitted\` line,
- \`"loss"\`: the packet-loss percentage as a float (it may have decimals, such as \`33.3333\`),
- \`"avg_ms"\`: the average from the \`rtt min/avg/max/mdev\` line as a float, or \`None\` if that line is missing (which happens when every packet is lost).

Note that the summary line may contain extra fields such as \`+2 errors\`. Use the \`re\` module.`,
            starter: `import re


def parse_ping(text):
    numbers = re.findall(r"\\d+", text)
    return {"sent": int(numbers[0]), "received": int(numbers[1]), "loss": 0.0, "avg_ms": None}
`,
            solution: `import re


def parse_ping(text):
    counts = re.search(r"(\\d+) packets transmitted, (\\d+) received", text)
    loss = re.search(r"([\\d.]+)% packet loss", text)
    rtt = re.search(r"= ([\\d.]+)/([\\d.]+)/([\\d.]+)/([\\d.]+) ms", text)
    return {
        "sent": int(counts.group(1)),
        "received": int(counts.group(2)),
        "loss": float(loss.group(1)),
        "avg_ms": float(rtt.group(2)) if rtt else None,
    }
`,
            tests: [
              { name: "healthy link", check: "parse_ping('4 packets transmitted, 4 received, 0% packet loss, time 3003ms\\nrtt min/avg/max/mdev = 9.8/10.2/10.9/0.4 ms') == {'sent': 4, 'received': 4, 'loss': 0.0, 'avg_ms': 10.2}" },
              { name: "partial loss", check: "parse_ping('4 packets transmitted, 3 received, 25% packet loss, time 3004ms\\nrtt min/avg/max/mdev = 12.4/24.8/48.9/17.1 ms')['avg_ms'] == 24.8" },
              { name: "fractional loss percentage", check: "parse_ping('3 packets transmitted, 2 received, 33.3333% packet loss, time 2002ms\\nrtt min/avg/max/mdev = 20.1/20.5/20.9/0.4 ms')['loss'] == 33.3333" },
              { name: "total loss has no rtt line", check: "parse_ping('3 packets transmitted, 0 received, 100% packet loss, time 2050ms') == {'sent': 3, 'received': 0, 'loss': 100.0, 'avg_ms': None}" },
              { name: "extra error field", check: "parse_ping('5 packets transmitted, 3 received, +2 errors, 40% packet loss, time 4005ms\\nrtt min/avg/max/mdev = 1.0/2.0/3.0/0.8 ms')['loss'] == 40.0" },
            ],
            hints: [
              "Search for '(\\d+) packets transmitted, (\\d+) received' to get the two counts.",
              "The loss is the number directly before '% packet loss'; allow digits and a dot.",
              "The average is the second of the four slash-separated numbers after 'rtt min/avg/max/mdev ='. Return None if re.search finds nothing.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A user cannot open https://intranet.example.org. You find: ping 10.1.1.20 (the intranet server's IP) succeeds; dig intranet.example.org returns status NXDOMAIN; curl -v https://10.1.1.20 connects, receives the server's certificate, then stops with an error because the certificate name does not match.",
              prompt: "Which layer is at fault?",
              options: [
                "Network: the route to the server is broken",
                "Transport: nothing listens on port 443",
                "DNS: the name does not resolve to the server",
                "Application: the web server is returning errors",
              ],
              answer: 2,
              feedback: [
                "Ping to the server's IP works, so routing is fine.",
                "curl connected and received a certificate, so port 443 is listening.",
                "Correct. NXDOMAIN shows the name is missing from DNS, while everything below works by IP. The certificate error is expected, because curl was given an IP address instead of the name. A better test is curl --resolve intranet.example.org:443:10.1.1.20 https://intranet.example.org, which keeps the name.",
                "The server presents its certificate as usual; curl stopped before sending a request, so there is no sign of an application error.",
              ],
              explain: "Testing by IP first isolates DNS: the network works and the port answers with a certificate, but the name does not exist in DNS.",
            },
            {
              type: "single",
              prompt: "curl to a server's port 8080 fails immediately with 'Connection refused'. What does that tell you?",
              options: [
                "The host most likely has no listener on 8080",
                "A firewall silently dropped the SYN somewhere on the path",
                "The server's name could not be resolved by the DNS resolver",
                "The TLS certificate presented by the server has expired",
              ],
              answer: 0,
              feedback: [
                "Correct. A refusal is usually the host's TCP stack replying with a reset. A firewall set to reject can look the same, so confirm with ss -tlnp on the server.",
                "A silent drop produces a timeout after a delay, not an immediate refusal.",
                "A DNS failure stops curl before it connects, with a 'could not resolve host' error.",
                "Certificate problems appear after the TCP connection succeeds, during the TLS handshake.",
              ],
              explain: "Refused means something actively rejected the connection, usually a host with no listener on that port. Timeouts point to drops on the path.",
            },
          ],
          takeaways: [
            "Troubleshoot bottom-up and test by IP before name to separate network faults from DNS faults.",
            "ping clears layers 1 to 3 only; traceroute shows which routers reply; dig shows DNS status and TTLs.",
            "curl -v reveals the connect, TLS and HTTP stages; 'refused' usually means no listener, a timeout suggests drops.",
            "A fault report records the symptom, evidence, diagnosis and verified fix.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "A browser connects to https://shop.example and the server presents a valid, CA-signed certificate for www.other.example. What does the browser do?",
            options: [
              "Connects, because the certificate chains to a trusted root",
              "Warns or refuses, because the name does not match",
              "Connects, but without encryption for this session",
              "Asks the DNS resolver to confirm the server's identity",
            ],
            answer: 1,
            feedback: [
              "A valid chain is necessary but not sufficient; the certificate must also be for the requested name.",
              "Correct. The name check is what ties the certificate to the site you meant to visit.",
              "Browsers never silently fall back to unencrypted connections because of a certificate problem.",
              "DNS cannot vouch for identity; that is the job of the certificate and its chain.",
            ],
            explain: "Browsers check the chain, the dates and the name. A trusted certificate for a different name fails the name check.",
          },
          {
            type: "scenario",
            scenario: "A small web server becomes unresponsive. ss shows thousands of connections in the SYN-RECV state from many different source addresses, and almost none complete.",
            prompt: "What is the most suitable immediate defence on the server?",
            options: [
              "Enable SYN cookies so half-open connections need no state",
              "Block every source address that appears in SYN-RECV",
              "Drop all incoming SYN packets until the flood ends",
              "Keep half-open connections for longer before giving up",
            ],
            answer: 0,
            feedback: [
              "Correct. This is a SYN flood; SYN cookies stop the half-open backlog from filling.",
              "The source addresses are probably forged, so the list never ends and you may block real users.",
              "Every new client starts with a SYN, so this would finish the attacker's job by refusing everyone.",
              "Holding entries for longer fills the queue sooner. The aim is to hold less state, not more.",
            ],
            explain: "Many SYN-RECV entries from varied sources indicate a SYN flood. SYN cookies remove the per-connection state it exhausts.",
          },
          {
            type: "multi",
            prompt: "Which statements about firewalls are correct? Select all that apply.",
            options: [
              "With first match, a broad allow above a narrow deny can shadow it",
              "Default deny blocks only traffic that a rule names",
              "NAT provides the same protection as a stateful firewall",
              "Stateful firewalls let replies to established connections in",
            ],
            answers: [0, 3],
            feedback: [
              "Correct: the earlier rule decides first, so the deny never fires.",
              "Incorrect: that describes default allow. With default deny, anything not matched by an allow rule is dropped.",
              "Incorrect: NAT drops unmapped inbound packets as a side effect, but it is not a policy engine and is easily bypassed.",
              "Correct: connection tracking admits reply packets without broad rules.",
            ],
            explain: "Rule order, a default-deny policy and stateful tracking are the core of firewall design; NAT is not a substitute.",
          },
          {
            type: "debug",
            prompt: "This troubleshooting script should report a DNS problem when the IP is reachable but the name does not resolve. Click the line with the bug.",
            language: "python",
            code: "def diagnose(ping_ip_ok, dns_status, port_open):\n    if not ping_ip_ok:\n        return \"network\"\n    if dns_status == \"NOERROR\":\n        return \"dns\"\n    if not port_open:\n        return \"transport\"\n    return \"application\"",
            answerLine: 4,
            fix: "    if dns_status != \"NOERROR\":",
            explain: "NOERROR means DNS succeeded. The check must flag any other status, such as NXDOMAIN or SERVFAIL, as a DNS fault.",
          },
          {
            type: "fill",
            prompt: "In textbook Diffie-Hellman with p = 23 and g = 5, Alice's private value is 6. Her public value, 5^6 mod 23, is ____.",
            accept: ["8"],
            explain: "5^6 = 15,625, and 15,625 mod 23 = 8.",
          },
          {
            type: "short",
            prompt: "Users report that small web pages load over the company VPN but large downloads stall. Ping works. Explain the likely cause and how you would confirm it.",
            modelAnswer: "The VPN adds encapsulation headers, so the tunnel's MTU is smaller than 1,500 bytes. Small packets fit, but full-size packets are too large; if the ICMP messages that report this are blocked, large transfers stall (a path MTU black hole). Confirm by pinging across the tunnel with the do-not-fragment flag and increasing sizes to find where replies stop, then lower the tunnel interface MTU or clamp the TCP MSS.",
            keyPoints: [
              "Tunnel overhead reduces the usable MTU below the link MTU",
              "Small packets fit, full-size packets are dropped, so ping and small pages still work",
              "Blocked ICMP 'too big' messages stop path MTU discovery from adapting",
              "Confirm with do-not-fragment pings of increasing size; fix by lowering the MTU or clamping MSS",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "Network diagnostics toolkit and fault report",
    brief: `You have joined the support team of a small company with an office network, a VPN for remote staff and a few internal services. Tickets arrive with vague symptoms such as "the Internet is down" or "the database is unreachable". Your job is to build a small **Python diagnostics toolkit** and use it, together with the evidence attached to each ticket, to write a professional **fault report**.

**Part 1: the toolkit** (one Python module, standard library only, each function unit-tested):

- \`subnet_info(cidr)\` and \`gateway_ok(host_cidr, gateway)\`: a subnet calculator, and a check that a host's default gateway lies inside its own subnet.
- \`route(table, dst)\`: a longest-prefix-match router over a list of \`(prefix, next_hop)\` pairs.
- \`internet_checksum(data)\`: the RFC 1071 checksum, usable both to compute and to verify an IPv4 header.
- \`parse_http_request(raw)\`: an HTTP/1.1 request parser that returns the method, target, version, lowercase headers and body, or \`None\` for a malformed request.
- \`max_ping_payload(mtu)\`: the largest ICMP echo payload that fits in a given MTU without fragmentation (20-byte IPv4 header and 8-byte ICMP header).

**Part 2: the fault report.** Five simulated tickets, each with its evidence:

1. **Wrong subnet mask.** A new desktop is configured as \`192.168.1.130/25\` with gateway \`192.168.1.1\`. It can reach the printer at \`192.168.1.200\` but nothing else, not even the gateway.
2. **DNS misconfiguration.** A laptop can \`ping 198.51.100.20\` but \`dig portal.example.org\` returns \`SERVFAIL\` from its configured resolver \`192.0.2.53\`. \`dig @192.0.2.54 portal.example.org\` returns \`NOERROR\` with an A record of \`198.51.100.20\`.
3. **MTU over the VPN.** Remote staff can load small pages but large downloads stall. Do-not-fragment pings across the tunnel succeed with 1,392-byte payloads and fail with 1,400-byte payloads.
4. **Firewall drop.** The application server \`10.20.5.17\` times out connecting to the database on TCP 5432. The firewall rules, in order, are: allow tcp from \`10.0.0.0/8\` to port 22; deny any from \`10.20.0.0/16\` to any port; allow tcp from \`10.20.5.0/24\` to port 5432; default deny.
5. **Service bound to loopback.** After a database upgrade, \`curl\` and client connections from other machines to port 5432 fail at once with "Connection refused". On the database host, \`ss -tlnp\` shows \`LISTEN 0 4096 127.0.0.1:5432\`.

For each ticket, the report states the symptom, the evidence (including toolkit output where relevant), the layer at fault and why, the fix, and how the fix would be verified.`,
    requirements: [
      "subnet_info returns network, netmask, broadcast, first and last usable host, and usable count for any IPv4 CIDR string with a prefix from /8 to /30, accepting host bits set",
      "gateway_ok returns True only when the gateway address lies inside the host's own subnet",
      "route implements longest-prefix match that does not depend on table order and returns None when nothing matches",
      "internet_checksum handles odd-length data and returns 0 when run over an IPv4 header that contains a correct checksum",
      "parse_http_request splits headers at the first colon, lowercases names, keeps the body and returns None for a missing blank line, a malformed request line, or a header line with no colon or with whitespace in its name",
      "max_ping_payload returns the MTU minus 28 bytes",
      "Each toolkit function has at least three unit tests, including edge cases",
      "The fault report covers all five tickets with symptom, evidence, layer at fault, fix and verification",
    ],
    milestones: [
      {
        id: "addressing-tools",
        title: "Addressing tools",
        description: "Implement subnet_info and gateway_ok with the ipaddress module and test them.",
        checks: [
          "subnet_info('10.42.17.200/21') reports network 10.42.16.0/21, broadcast 10.42.23.255 and 2046 usable hosts",
          "gateway_ok('192.168.1.130/25', '192.168.1.1') returns False and gateway_ok('192.168.1.130/24', '192.168.1.1') returns True",
        ],
      },
      {
        id: "router",
        title: "Longest-prefix-match router",
        description: "Implement route(table, dst) and test it with overlapping prefixes in shuffled order.",
        checks: [
          "The four destinations in the router test case give printers, lab, core and isp",
          "Reversing the table order does not change any result",
        ],
      },
      {
        id: "packet-tools",
        title: "Checksum, HTTP parser and MTU helper",
        description: "Implement internet_checksum, parse_http_request and max_ping_payload with tests.",
        checks: [
          "The IPv4 header test case gives 0xb1e6, and verifies to 0 once the checksum is inserted",
          "A request without the blank line returns None, and so does one with the header line 'Host : a'",
          "max_ping_payload(1500) returns 1472",
          "Every toolkit function, including those from the earlier milestones, has at least three passing unit tests",
        ],
      },
      {
        id: "fault-report",
        title: "Fault report",
        description: "Diagnose the five tickets, using toolkit output as evidence, and write the report.",
        checks: [
          "Each ticket names one layer at fault and cites the evidence lines that prove it",
          "Each fix includes a concrete verification step, such as a command and its expected output",
        ],
      },
    ],
    testCases: [
      {
        name: "Subnet calculator",
        steps: "Call subnet_info('10.42.17.200/21').",
        expected: "{'network': '10.42.16.0/21', 'netmask': '255.255.248.0', 'broadcast': '10.42.23.255', 'first': '10.42.16.1', 'last': '10.42.23.254', 'usable': 2046}",
      },
      {
        name: "Gateway outside the subnet (ticket 1)",
        steps: "Call gateway_ok('192.168.1.130/25', '192.168.1.1'), then gateway_ok('192.168.1.130/24', '192.168.1.1').",
        expected: "False, then True: with /25 the host's subnet is 192.168.1.128 to .255, so the gateway .1 is off-subnet; the correct mask is /24.",
      },
      {
        name: "Longest-prefix match",
        steps: "table = [('0.0.0.0/0', 'isp'), ('172.16.0.0/12', 'core'), ('172.16.64.0/18', 'lab'), ('172.16.70.0/24', 'printers')]; call route(table, d) for d in '172.16.70.1', '172.16.71.9', '172.20.0.1', '8.8.4.4'.",
        expected: "'printers', 'lab', 'core', 'isp'",
      },
      {
        name: "IPv4 header checksum",
        steps: "Call internet_checksum(bytes.fromhex('4500003c1c46400040060000ac100a63ac100a0c')), then internet_checksum(bytes.fromhex('4500003c1c4640004006b1e6ac100a63ac100a0c')).",
        expected: "0xb1e6 (45542), then 0",
      },
      {
        name: "HTTP request parser",
        steps: "Call parse_http_request('GET /status HTTP/1.1\\r\\nHost: api.example.org\\r\\nAccept: */*\\r\\n\\r\\n'), then the same string without the final blank line.",
        expected: "{'method': 'GET', 'target': '/status', 'version': 'HTTP/1.1', 'headers': {'host': 'api.example.org', 'accept': '*/*'}, 'body': ''}, then None",
      },
      {
        name: "MTU helper (ticket 3)",
        steps: "Call max_ping_payload(1500) and max_ping_payload(1420).",
        expected: "1472 and 1392. A 1,392-byte payload succeeding while 1,400 fails is consistent with a tunnel path MTU of 1,420 bytes.",
      },
      {
        name: "Firewall verdict (ticket 4)",
        steps: "Evaluate the ticket 4 rule list with first-match semantics for a TCP packet from 10.20.5.17 to port 5432.",
        expected: "Denied by rule 2: the broad deny for 10.20.0.0/16 shadows the later allow for 10.20.5.0/24. Moving the allow above the deny fixes it.",
      },
      {
        name: "Resolver fault (ticket 2)",
        steps: "Compare the two dig results in ticket 2 with the successful ping to 198.51.100.20.",
        expected: "The network path works, and the name resolves through 192.0.2.54, so the fault is with resolver 192.0.2.53 or the laptop's choice of it. Repair that resolver or configure a working one. Verify that a plain dig portal.example.org returns NOERROR with 198.51.100.20 and that the site opens by name.",
      },
      {
        name: "Loopback listener (ticket 5)",
        steps: "Read the ss line in ticket 5 together with the immediate 'Connection refused'.",
        expected: "The database listens only on 127.0.0.1, so the host rejects connections to its other addresses. Set the database to listen on the server's internal address and restrict access with the firewall. Verify that ss -tlnp shows the new address and that an application server can connect.",
      },
      {
        name: "Accepted layer for each ticket",
        steps: "Compare the layer named in each part of your report with this list.",
        expected: "1: network (host addressing). 2: application (DNS name resolution). 3: network (tunnel MTU). 4: network or transport (a firewall rule that filters on address and port). 5: transport or application (the service's listening address). Another layer is acceptable when your evidence supports it.",
      },
    ],
    rubric: [
      {
        criterion: "Correctness of the toolkit",
        levels: {
          excellent: "Every function passes all the test cases above and further edge cases, such as odd-length data, /0 routes and headers with colons in values.",
          proficient: "All functions pass the given test cases; one or two edge cases are not handled.",
          developing: "One or more functions fail a given test case.",
        },
      },
      {
        criterion: "Tests and code quality",
        levels: {
          excellent: "Each function has focused unit tests, including edge cases; the code is readable, uses the standard library well and avoids hand-rolled parsing where ipaddress or struct fits.",
          proficient: "Tests cover the main paths; the code is clear with minor duplication.",
          developing: "Few or no tests; the code is hard to follow or relies on fragile string handling.",
        },
      },
      {
        criterion: "Diagnosis",
        levels: {
          excellent: "All five tickets are assigned to an accepted layer, or to another layer that the evidence supports, with a clear chain of reasoning from the evidence, including why other layers are ruled out.",
          proficient: "At least four tickets are diagnosed correctly with reasonable justification.",
          developing: "Diagnoses are guesses, or they contradict the evidence.",
        },
      },
      {
        criterion: "Report communication",
        levels: {
          excellent: "Each ticket follows symptom, evidence, diagnosis, fix and verification, with concise wording a colleague could act on and repeat.",
          proficient: "The structure is followed with occasional gaps in the evidence or the verification.",
          developing: "The report is unstructured or omits fixes or verification steps.",
        },
      },
    ],
    estimatedMinutes: 720,
    stretch: [
      "Add a parse_dig(text) function that extracts the status, the answer records and their TTLs from dig output, and use it in ticket 2.",
      "Write a shadowed_rules(rules) checker that flags firewall rules which can never match, and run it on the ticket 4 rule list.",
      "Extend route() to IPv6 prefixes and test it with a table that mixes ::/0, 2001:db8::/32 and 2001:db8:1::/48.",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "single",
        prompt: "How long does it take to transmit a 1,500-byte packet onto a 1 Gbit/s link?",
        options: ["1.5 microseconds", "12 microseconds", "12 milliseconds", "120 microseconds"],
        answer: 1,
        feedback: [
          "That treats bytes as bits. 1,500 bytes is 12,000 bits.",
          "Correct. 12,000 bits / 10^9 bit/s = 0.000012 s.",
          "That is 1,000 times too long; it would be the answer for a 1 Mbit/s link.",
          "That is ten times too long; it would be the answer for a 100 Mbit/s link.",
        ],
        explain: "Transmission delay = L / R = 12,000 bits / 1,000,000,000 bit/s = 12 microseconds.",
      },
      {
        type: "scenario",
        scenario: "A switch has learned that host X is on port 3. X's cable is moved to port 7, and X stays silent. Host Y then sends a frame to X.",
        prompt: "What happens to Y's frame?",
        options: [
          "The switch floods it to all ports",
          "The switch sends it to port 7 at once",
          "It goes to port 3, its stale entry",
          "The switch replies with an ARP error",
        ],
        answer: 2,
        feedback: [
          "X is still in the table, so the switch does not flood; it trusts its stale entry.",
          "The switch only learns port 7 when X sends a frame from there.",
          "Correct. The table still maps X to port 3 until X sends a frame or the entry ages out.",
          "Switches do not send ARP messages; ARP is a host protocol.",
        ],
        explain: "Switches learn from source addresses. Until X transmits from its new port or the old entry ages out, frames follow the stale entry.",
      },
      {
        type: "fill",
        prompt: "A /23 subnet has ____ usable host addresses.",
        accept: ["510"],
        explain: "A /23 has 9 host bits: 2^9 = 512 addresses, minus network and broadcast = 510.",
      },
      {
        type: "scenario",
        scenario: "A router has the entries 10.0.0.0/8 via R1, 10.8.0.0/13 via R2 and 10.12.0.0/14 via R3, plus a default route via R0.",
        prompt: "Where is a packet for 10.11.200.4 sent?",
        options: ["R3, the most specific route", "R1, the first matching entry", "R2, via the longest match", "R0, as no route is exact"],
        answer: 2,
        feedback: [
          "10.12.0.0/14 covers 10.12.0.0 to 10.15.255.255, so 10.11.200.4 is outside it.",
          "Forwarding does not use the first match; a longer matching prefix exists.",
          "Correct. 10.8.0.0/13 covers 10.8.0.0 to 10.15.255.255 and is longer than /8.",
          "Routes match prefixes, not exact addresses; the /8 and /13 both contain the address.",
        ],
        explain: "Check containment: /14 fails, /13 and /8 match, and /13 is the longest match.",
      },
      {
        type: "multi",
        prompt: "Which pairs of routing protocol and description are correct? Select all that apply.",
        options: [
          "OSPF: link state, Dijkstra inside one network",
          "RIP: link state, flooding costs to all routers",
          "BGP: shortest-hop routing inside a LAN",
          "BGP: policy-based path vector between ASes",
        ],
        answers: [0, 3],
        feedback: [
          "Correct: OSPF floods link state and runs Dijkstra inside an autonomous system.",
          "Incorrect: RIP is a distance-vector protocol. Its routers send vectors to neighbours and treat 16 as unreachable.",
          "Incorrect: BGP connects autonomous systems and chooses routes by policy, not hops on a LAN.",
          "Correct: BGP carries AS paths and applies operator policy.",
        ],
        explain: "OSPF and RIP are interior protocols with different algorithms; BGP is the policy-driven protocol between networks.",
      },
      {
        type: "code",
        prompt: "A client's segment has seq=2001 and carries 500 bytes. Complete the server's acknowledgement.",
        language: "text",
        code: "ACK ack=____",
        accept: ["2501"],
        explain: "The ACK number is the next byte expected: 2,001 + 500 = 2,501.",
      },
      {
        type: "single",
        prompt: "Selective repeat and Go-Back-N use the same window size. Over a path that often loses single packets, why does selective repeat usually waste less bandwidth?",
        options: [
          "It sends acknowledgements less often",
          "It uses a longer retransmission timer",
          "It resends only the lost packets",
          "It needs no sequence numbers",
        ],
        answer: 2,
        feedback: [
          "Both protocols acknowledge regularly; the saving comes from what is retransmitted.",
          "A longer timer would slow recovery, not reduce wasted retransmissions.",
          "Correct. The receiver buffers out-of-order packets, so the sender repeats only the gaps.",
          "Selective repeat depends on sequence numbers to buffer and acknowledge individual packets.",
        ],
        explain: "Go-Back-N resends a whole window after one loss; selective repeat resends only what was lost.",
      },
      {
        type: "fill",
        prompt: "A TCP sender has cwnd = 30 segments when its retransmission timer expires. Following this course's rules, ssthresh becomes ____ segments.",
        accept: ["15"],
        explain: "On a timeout, ssthresh = cwnd / 2 = 15 and cwnd restarts at 1 in slow start.",
      },
      {
        type: "debug",
        prompt: "This function should encode a DNS name as length-prefixed labels, but resolvers reject its queries. Click the line with the bug.",
        language: "python",
        code: "def encode_name(name):\n    out = b\"\"\n    for label in name.split(\".\"):\n        out += bytes([len(name)]) + label.encode(\"ascii\")\n    return out + b\"\\x00\"",
        answerLine: 4,
        fix: "        out += bytes([len(label)]) + label.encode(\"ascii\")",
        explain: "Each label must be preceded by its own length, not the length of the whole name.",
      },
      {
        type: "scenario",
        scenario: "A video site moves from HTTP/2 to HTTP/3. Users on a lossy mobile network report that pages with many small images load more smoothly.",
        prompt: "What is the main reason?",
        options: [
          "Each QUIC stream is delivered independently",
          "HTTP/3 compresses images before sending them",
          "UDP packets have priority on mobile networks",
          "HTTP/3 opens one TCP connection per image",
        ],
        answer: 0,
        feedback: [
          "Correct. With HTTP/2 over TCP, one lost segment holds back every stream until it is retransmitted.",
          "HTTP/3 does not recompress images; header compression changed, not content.",
          "Mobile networks do not generally prioritise UDP over TCP.",
          "HTTP/3 uses QUIC over UDP, not TCP, and multiplexes streams on one connection.",
        ],
        explain: "QUIC removes transport-level head-of-line blocking, which matters most on lossy links.",
      },
      {
        type: "multi",
        prompt: "Which Cache-Control directives allow a browser to store a response? Select all that apply.",
        options: ["max-age=600", "no-cache", "no-store", "private"],
        answers: [0, 1, 3],
        feedback: [
          "Correct: the response may be stored and reused for 600 seconds.",
          "Correct: it may be stored, but must be revalidated before each use.",
          "Incorrect: no-store forbids storing the response in any cache.",
          "Correct: the user's own browser may store it; shared caches may not.",
        ],
        explain: "Only no-store forbids storage. no-cache means store but revalidate; private keeps it out of shared caches.",
      },
      {
        type: "order",
        prompt: "Put the TLS 1.3 handshake in order.",
        items: [
          "Client sends ClientHello with its key share",
          "Server sends ServerHello with its key share",
          "Server sends its Certificate and CertificateVerify, encrypted",
          "Server sends Finished",
          "Client verifies the certificate chain and sends Finished",
          "Encrypted application data flows",
        ],
        explain: "Key shares come first so everything after ServerHello can be encrypted; the server authenticates itself, both sides confirm with Finished, then data flows.",
      },
      {
        type: "single",
        prompt: "Which defence most directly stops an attacker on the same LAN from redirecting traffic with forged ARP replies?",
        options: [
          "SYN cookies on the default gateway",
          "ARP inspection on the switches",
          "DNSSEC on the internal resolver",
          "A stateful firewall at the edge",
        ],
        answer: 1,
        feedback: [
          "SYN cookies protect against SYN floods, not ARP forgery.",
          "Correct. The switch drops ARP replies whose address pairing does not match its trusted records.",
          "DNSSEC lets a resolver detect forged DNS records. ARP replies are not DNS and are never checked by it.",
          "ARP stays inside the local network, so forged replies between hosts never reach the edge firewall.",
        ],
        explain: "ARP spoofing exploits unauthenticated ARP replies; dynamic ARP inspection validates them at the switch.",
      },
      {
        type: "scenario",
        scenario: "From a laptop, ping 192.0.2.80 succeeds, but ping www.example.org fails with 'Temporary failure in name resolution'. A colleague's laptop on another network loads the site normally.",
        prompt: "What should you investigate first?",
        options: [
          "The laptop's route to the server",
          "The web server's TLS certificate",
          "The laptop's DNS resolver settings",
          "The firewall rule for TCP port 443",
        ],
        answer: 2,
        feedback: [
          "Pinging the IP works, so the route is fine.",
          "The failure happens before any connection; TLS is never reached.",
          "Correct. Reachability by IP is fine and the name fails to resolve, which isolates DNS on this laptop.",
          "Ping uses ICMP and fails at name lookup; port 443 has not been tried.",
        ],
        explain: "Test by IP before name: IP works, name lookup fails, so the fault is in name resolution.",
      },
    ],
  },
};
