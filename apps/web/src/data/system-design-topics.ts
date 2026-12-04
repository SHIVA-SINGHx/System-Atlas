export type QuestionDifficulty = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
export type QuestionCategory = 'Concept' | 'Scenario' | 'Trade-off' | 'Production';

export interface SystemDesignQA {
  id: string;
  question: string;
  difficulty: QuestionDifficulty;
  category: QuestionCategory;
  shortAnswer: string;
  simpleExplanation: string;
  example: string;
  interviewTip: string;
}

export interface SystemDesignLessonSummary {
  slug: string;
  title: string;
  minutes: number;
  summary: string;
  keyTakeaways: string[];
}

export interface SystemDesignTopic {
  slug: string;
  title: string;
  group: 'Foundations & Math' | 'Networking & Edge' | 'Data & Caching' | 'Distributed Systems';
  iconName: 'Compass' | 'Calculator' | 'Globe' | 'Zap' | 'Database' | 'Cpu' | 'Radio' | 'Shield';
  shortDesc: string;
  description: string;
  levelCounts: {
    beginner: number;
    intermediate: number;
    advanced: number;
  };
  lessons: SystemDesignLessonSummary[];
  questions: SystemDesignQA[];
}

export const SYSTEM_DESIGN_TOPICS: SystemDesignTopic[] = [
  {
    slug: 'system-design-foundations',
    title: 'Foundations & Requirements',
    group: 'Foundations & Math',
    iconName: 'Compass',
    shortDesc: 'Functional vs non-functional scope, SLAs, QPS math, and monolith vs microservices.',
    description:
      'Every senior system design interview starts with clarifying ambiguous prompts, setting latency/availability targets, and bounding scope in the first 5 minutes.',
    levelCounts: { beginner: 3, intermediate: 2, advanced: 1 },
    lessons: [
      {
        slug: 'functional-vs-nonfunctional',
        title: '1. Functional vs Non-Functional Requirements',
        minutes: 15,
        summary: 'How to scope core user journeys vs reliability, latency, and consistency SLAs.',
        keyTakeaways: [
          'Pick 3-4 core functional capabilities; defer billing/notifications unless requested.',
          'Quantify non-functional targets: p99 < 100ms, 99.99% uptime, read-to-write ratio.',
        ],
      },
      {
        slug: 'back-of-the-envelope-math',
        title: '2. Back-of-the-Envelope Capacity Math',
        minutes: 20,
        summary: 'Mental estimation shortcuts for QPS, peak multipliers, 5-year storage, and cache RAM.',
        keyTakeaways: [
          '86,400 seconds/day ≈ 100,000 for instant mental division.',
          'Pareto 80/20 rule: cache top 20% of daily hot reads.',
        ],
      },
      {
        slug: 'monolith-vs-microservices',
        title: '3. Monolith vs Microservices Trade-offs',
        minutes: 18,
        summary: 'When to keep a modular monolith and when independent scaling justifies service splits.',
        keyTakeaways: [
          'Microservices introduce network hops, partial failures, and eventual consistency.',
          'Split along domain ownership and differing scaling/compliance profiles.',
        ],
      },
    ],
    questions: [
      {
        id: 'sdf-1',
        question: 'What is the difference between Functional and Non-Functional Requirements?',
        difficulty: 'BEGINNER',
        category: 'Concept',
        shortAnswer:
          'Functional requirements define WHAT the system does (features and APIs). Non-functional requirements define HOW WELL it operates (latency, availability, scalability, durability).',
        simpleExplanation:
          'Think of a car: functional requirements are steering, braking, and accelerating. Non-functional requirements are fuel efficiency, top speed, safety rating, and surviving 200,000 miles without breaking down.',
        example:
          'For TinyURL: Functional = "Given a long URL, return a 7-char short URL and redirect visitors." Non-Functional = "Redirections complete in < 15ms at p99 with 99.99% availability and 100:1 read/write scale."',
        interviewTip:
          'Write both columns visibly on the whiteboard in the first 4 minutes. Always ask the interviewer whether they prioritize strong consistency or high availability.',
      },
      {
        id: 'sdf-2',
        question: 'How do you quickly calculate QPS and Peak QPS during a live interview?',
        difficulty: 'BEGINNER',
        category: 'Scenario',
        shortAnswer:
          'Divide Daily Active Requests by 86,400 (or ~100,000 for quick math) to get Average QPS, then multiply by 2x to 3x for Peak QPS.',
        simpleExplanation:
          'Traffic is never flat across 24 hours; evening peaks or breaking events double or triple average load. Rounding 86,400 seconds in a day to 10^5 lets you calculate cleanly in seconds without a calculator.',
        example:
          '100M DAU × 5 feed loads/day = 500M reads/day. Divided by 100,000s = 5,000 Avg QPS. Peak QPS = 5,000 × 3 = 15,000 reads/sec.',
        interviewTip:
          'Say out loud: "I will approximate 86,400 seconds per day as 100,000 for clean mental math." Interviewers appreciate structured estimation over exact arithmetic.',
      },
      {
        id: 'sdf-3',
        question: 'What does "Four Nines" (99.99%) availability actually mean in downtime?',
        difficulty: 'BEGINNER',
        category: 'Concept',
        shortAnswer:
          '99.99% availability allows at most ~52.6 minutes of unplanned downtime per entire year (or ~4.3 minutes per month).',
        simpleExplanation:
          'Each extra "nine" reduces allowed outage time by a factor of 10. 99.9% permits ~8.76 hours/year, whereas 99.999% ("Five Nines") permits only ~5.26 minutes/year.',
        example:
          'Payment gateways and edge DNS target 99.99%–99.999%, requiring active-active multi-AZ redundancy with zero manual failover steps.',
        interviewTip:
          'Remember that serial dependencies multiply failure rates: two services each at 99.9% uptime chained synchronously yield 99.8% combined availability.',
      },
      {
        id: 'sdf-4',
        question: 'When should you recommend a Modular Monolith over Microservices?',
        difficulty: 'INTERMEDIATE',
        category: 'Trade-off',
        shortAnswer:
          'Start with a modular monolith when latency inside transactions matters, team size is small, or domain boundaries are still evolving.',
        simpleExplanation:
          'Microservices solve organizational scaling and independent resource isolation, not raw code speed. Splitting too early trades local in-memory function calls for unreliable network RPCs and distributed transactions.',
        example:
          'An early checkout flow needing ACID guarantees across inventory and orders runs cleaner in one service with one PostgreSQL transaction than across 4 services using Sagas.',
        interviewTip:
          'Show architectural maturity: say "I would start with a core service and split out Video Transcoding as a separate microservice because it is CPU/GPU heavy and asynchronous."',
      },
      {
        id: 'sdf-5',
        question: 'How do you estimate Redis cache memory size using the 80/20 rule?',
        difficulty: 'INTERMEDIATE',
        category: 'Scenario',
        shortAnswer:
          'Multiply daily read traffic volume by 20% (0.2) and by average record payload size, since 20% of hot keys typically serve 80% of requests.',
        simpleExplanation:
          'Caching 100% of a 10 TB database in RAM is astronomically expensive. Following Pareto distributions, viral posts, trending URLs, and active users concentrate most reads in a small hot working set.',
        example:
          'If TinyURL gets 330M redirects/day and each mapping is 500 bytes: 330M × 0.2 × 500 bytes ≈ 33 GB RAM — fits cleanly in one or two Redis nodes.',
        interviewTip:
          'Always distinguish between unique hot items and total requests when estimating RAM so you do not over-provision cache clusters.',
      },
      {
        id: 'sdf-6',
        question: 'Why does Tail Latency (p99) matter more than Average Latency?',
        difficulty: 'ADVANCED',
        category: 'Production',
        shortAnswer:
          'Average latency hides slow outliers, whereas in fan-out microservices one slow downstream call stalls the entire parent page load.',
        simpleExplanation:
          'If a homepage calls 20 backend services in parallel and each has a 1% chance of taking >500ms, the probability that at least one call is slow jumps to 1 - 0.99^20 ≈ 18% of all page loads!',
        example:
          'Amazon found even 100ms extra p99 latency reduced conversion measurably, leading to hedged requests and strict circuit-breaker timeouts.',
        interviewTip:
          'Quote p95 or p99 targets (e.g., "p99 read latency < 50ms") instead of vague "fast responses".',
      },
    ],
  },
  {
    slug: 'networking-and-routing',
    title: 'Networking, DNS, CDN & Load Balancers',
    group: 'Networking & Edge',
    iconName: 'Globe',
    shortDesc: 'Anycast BGP, Push vs Pull CDNs, L4 vs L7 Load Balancing, and API Gateways.',
    description:
      'Trace how packets enter your architecture securely from across the globe with minimal RTT using GeoDNS, Anycast, Edge CDNs, and reverse proxies.',
    levelCounts: { beginner: 2, intermediate: 3, advanced: 1 },
    lessons: [
      {
        slug: 'dns-and-anycast-routing',
        title: '1. DNS, Anycast & Global Request Routing',
        minutes: 15,
        summary: 'How GeoDNS and Anycast route clients to the nearest PoP.',
        keyTakeaways: [
          'Anycast advertises the same IP prefix from dozens of edge PoPs via BGP.',
          'DNS TTL caching prevents instant DNS-based failover.',
        ],
      },
      {
        slug: 'cdn-topologies-and-edge-caching',
        title: '2. CDNs: Push vs Pull & Cache Invalidation',
        minutes: 20,
        summary: 'Offloading 90% of static/media traffic at the edge.',
        keyTakeaways: [
          'Pull CDNs fetch on first cache miss; Push CDNs pre-populate origin uploads.',
          'Use content-hashed filenames (app.a8f3.js) to make invalidation trivial.',
        ],
      },
      {
        slug: 'layer-4-vs-layer-7-load-balancing',
        title: '3. Layer 4 vs Layer 7 Load Balancing',
        minutes: 20,
        summary: 'Packet-level TCP forwarding vs HTTP-aware application routing.',
        keyTakeaways: [
          'L4 routes on IP/Port at kernel/NIC speed without TLS termination.',
          'L7 inspects URLs, headers, and cookies for canary routing and path splits.',
        ],
      },
    ],
    questions: [
      {
        id: 'net-1',
        question: 'What is the difference between a Layer 4 and a Layer 7 Load Balancer?',
        difficulty: 'BEGINNER',
        category: 'Concept',
        shortAnswer:
          'A Layer 4 LB routes packets using IP and TCP/UDP ports without reading payload data. A Layer 7 LB terminates HTTP/TLS and routes based on URL paths, headers, or cookies.',
        simpleExplanation:
          'L4 is like a mail sorter reading only the zip code on a sealed envelope — blazing fast. L7 opens the letter to check whether it belongs to Billing, Search, or Video before forwarding it.',
        example:
          'Route `/api/v1/videos/*` to GPU streaming nodes and `/api/v1/auth/*` to auth pods using an L7 ALB/NGINX behind an L4 NLB.',
        interviewTip:
          'Explain why production stacks often pair L4 at the outer edge (for raw throughput & WebSockets) with L7 behind it (for smart HTTP routing).',
      },
      {
        id: 'net-2',
        question: 'When should you choose a Pull CDN vs a Push CDN?',
        difficulty: 'BEGINNER',
        category: 'Trade-off',
        shortAnswer:
          'Use a Pull CDN for high-traffic sites with unpredictable reads so edge PoPs cache automatically on demand; use a Push CDN for smaller, infrequent updates you want pre-warmed.',
        simpleExplanation:
          'With a Pull CDN, the edge grabs a photo from S3 only when the first user in Tokyo requests it, then caches it for everyone else in Tokyo. With a Push CDN, you upload the file straight to every edge server ahead of time.',
        example:
          'Instagram/YouTube use Pull CDNs for billions of user uploads (90% of old videos are rarely watched, so pushing everywhere wastes edge SSDs).',
        interviewTip:
          'Always pair Pull CDN answers with `Cache-Control` headers and versioned asset keys to solve cache invalidation cleanly.',
      },
      {
        id: 'net-3',
        question: 'Why is DNS alone not enough for sub-second failover?',
        difficulty: 'INTERMEDIATE',
        category: 'Scenario',
        shortAnswer:
          'ISPs, browsers, and operating systems cache DNS records aggressively and sometimes ignore short TTL values.',
        simpleExplanation:
          'Even if you set a 30-second DNS TTL, an enterprise resolver or mobile OS might hold onto the dead datacenter IP for minutes or hours.',
        example:
          'To handle whole-region failures seamlessly, Cloudflare and Google terminate traffic via BGP Anycast IPs at the edge and re-route healthy backends internally in milliseconds.',
        interviewTip:
          'Contrast DNS-level Geo-routing (regional affinity) with BGP Anycast + Load Balancer health checks (fast failover).',
      },
      {
        id: 'net-4',
        question: 'What responsibilities belong in an API Gateway vs individual Microservices?',
        difficulty: 'INTERMEDIATE',
        category: 'Concept',
        shortAnswer:
          'Put cross-cutting perimeter concerns in the API Gateway: TLS termination, JWT verification, rate limiting, CORS, and correlation ID injection. Keep business rules inside microservices.',
        simpleExplanation:
          'An API Gateway is airport security — it checks passports, limits bag weight, and stamps a tracking tag before letting passengers reach their gate.',
        example:
          'System Atlas routes all client calls through `api-gateway` (port 3001), which applies Redis rate limits and AuthVerifyGuard before proxying to `learning-service` or `progress-service`.',
        interviewTip:
          'Warn against turning an API Gateway into a bloated monolith with complex business orchestration logic.',
      },
      {
        id: 'net-5',
        question: 'How does Consistent Hashing improve Load Balancing or Cache Routing?',
        difficulty: 'INTERMEDIATE',
        category: 'Scenario',
        shortAnswer:
          'Consistent hashing maps both servers and keys onto a circular hash ring so adding or removing a node only remaps ~1/N of keys instead of nearly all keys.',
        simpleExplanation:
          'With naive `hash(key) % N`, if one server crashes (`N` changes from 4 to 3), almost every key changes destination, causing a catastrophic cache miss storm. A hash ring moves only the slice owned by the dead node.',
        example:
          'Using 150 Virtual Nodes (Vnodes) per physical Redis shard guarantees balanced key spread and smooth rebalancing when scaling from 10 to 12 nodes.',
        interviewTip:
          'Always mention Virtual Nodes! Without Vnodes, small cluster counts lead to severe load imbalance.',
      },
      {
        id: 'net-6',
        question: 'How would you handle sticky sessions vs stateless servers behind a Load Balancer?',
        difficulty: 'ADVANCED',
        category: 'Production',
        shortAnswer:
          'Keep HTTP REST servers 100% stateless using external Redis/JWT stores; reserve sticky or registry-based routing strictly for stateful WebSockets.',
        simpleExplanation:
          'Sticky sessions break even load distribution and drop user state whenever an instance autoscales down. Externalizing session state lets any server handle any request.',
        example:
          'For WhatsApp WebSockets, use L4 routing plus a Redis Session Registry mapping `userId -> gatewayHost` instead of relying on HTTP sticky cookies.',
        interviewTip:
          'State: "Stateless compute tiers unlock instant horizontal autoscaling and zero-downtime rolling deploys."',
      },
    ],
  },
  {
    slug: 'distributed-caching',
    title: 'Distributed Caching & Redis',
    group: 'Data & Caching',
    iconName: 'Zap',
    shortDesc: 'Cache-aside, write-through, thundering herd stampedes, and Bloom filters.',
    description:
      'Protect databases from traffic spikes and deliver sub-5ms reads with proven caching topologies, eviction policies, and stampede mitigation.',
    levelCounts: { beginner: 2, intermediate: 3, advanced: 2 },
    lessons: [
      {
        slug: 'cache-aside-vs-write-through',
        title: '1. Cache-Aside vs Write-Through vs Write-Behind',
        minutes: 20,
        summary: 'Choosing the right read/write synchronization pattern.',
        keyTakeaways: [
          'Cache-Aside is resilient: cache failures still fall back cleanly to DB.',
          'Write-Behind maximizes write throughput at the risk of losing buffered writes on crash.',
        ],
      },
      {
        slug: 'cache-stampede-mitigation',
        title: '2. Cache Stampede, Penetration & Avalanche',
        minutes: 25,
        summary: 'Handling thundering herds, fake-key attacks, and synchronized expirations.',
        keyTakeaways: [
          'Mutex locking or XFetch prevents 10,000 concurrent DB rebuilds.',
          'Bloom filters stop Cache Penetration for non-existent IDs.',
        ],
      },
    ],
    questions: [
      {
        id: 'cac-1',
        question: 'Compare Cache-Aside, Write-Through, and Write-Behind caching.',
        difficulty: 'BEGINNER',
        category: 'Trade-off',
        shortAnswer:
          'Cache-Aside loads lazily on read miss. Write-Through updates cache and DB synchronously together. Write-Behind updates cache immediately and flushes to DB asynchronously.',
        simpleExplanation:
          'Cache-Aside checks your desk first; if missing, walk to the archive room and keep a copy. Write-Through updates both your desk and the archive at once. Write-Behind writes on a sticky note and files it in the archive later.',
        example:
          'Use Cache-Aside for user profiles/URLs; Write-Through for financial balances where stale reads are unacceptable; Write-Behind for gaming leaderboards or view counters.',
        interviewTip:
          'Cache-Aside is the safest default for 90% of read-heavy interview designs because only actually requested data occupies RAM.',
      },
      {
        id: 'cac-2',
        question: 'What is a Cache Stampede (Thundering Herd) and how do you stop it?',
        difficulty: 'INTERMEDIATE',
        category: 'Scenario',
        shortAnswer:
          'A Cache Stampede occurs when a heavily requested key expires and thousands of concurrent requests miss the cache and hammer the database simultaneously.',
        simpleExplanation:
          'Imagine 5,000 people asking for a viral post the exact millisecond its Redis TTL hits zero. All 5,000 hit PostgreSQL with the exact same heavy query.',
        example:
          'Fix it with: (1) Singleflight / Distributed Mutex Lock so only 1 worker queries the DB while others wait briefly; (2) Probabilistic Early Expiration (refreshing slightly before TTL ends).',
        interviewTip:
          'Mentioning Go `singleflight` or Redis `SET NX` locks for stampede control immediately signals production backend experience.',
      },
      {
        id: 'cac-3',
        question: 'How do you prevent Cache Penetration from malicious non-existent ID lookups?',
        difficulty: 'INTERMEDIATE',
        category: 'Production',
        shortAnswer:
          'Use an in-memory Bloom Filter in front of the cache to reject non-existent keys in O(1), or cache null placeholders with a short TTL.',
        simpleExplanation:
          'If an attacker requests `/users/invalid-id-999999` a million times, the cache always misses and every request hits the database.',
        example:
          'A Bloom Filter holding 100M valid URL keys takes ~120 MB of RAM and guarantees 0% false negatives — invalid IDs are rejected before touching Redis or DB.',
        interviewTip:
          'Always distinguish Stampede (hot valid key expires), Penetration (invalid key bypasses cache), and Avalanche (many keys expire at once — fixed by TTL jitter).',
      },
      {
        id: 'cac-4',
        question: 'Why should you add random jitter to Redis TTLs?',
        difficulty: 'BEGINNER',
        category: 'Production',
        shortAnswer:
          'Adding random jitter (e.g., 300s ± random 30s) prevents Cache Avalanche, where thousands of batch-loaded keys expire at the exact same second.',
        simpleExplanation:
          'If a midnight cron job warms 1 million cache keys all with `EXPIRE 3600`, all 1 million expire together at 1:00 AM, crashing the database.',
        example:
          '`ttl = BASE_TTL + Math.floor(Math.random() * 60)` spreads cache refreshes smoothly over a full minute.',
        interviewTip:
          'Adding jitter applies equally to cache TTLs and exponential backoff retries — it is a universal distributed systems trick.',
      },
      {
        id: 'cac-5',
        question: 'How does LRU Eviction work internally in O(1) time?',
        difficulty: 'INTERMEDIATE',
        category: 'Concept',
        shortAnswer:
          'LRU combines a Hash Map (key -> node pointer for O(1) lookup) with a Doubly Linked List (O(1) promotion to head on access and O(1) tail eviction).',
        simpleExplanation:
          'Every time an item is read, the Hash Map locates its node immediately and moves it to the front of the list. When memory is full, the node at the very back is removed.',
        example:
          'Redis `maxmemory-policy allkeys-lru` evicts least recently accessed keys smoothly using an approximated sampling LRU algorithm to save pointer memory.',
        interviewTip:
          'Connect DSA directly to System Design! Explaining Hash Map + Doubly Linked List shows cross-round fluency.',
      },
      {
        id: 'cac-6',
        question: 'How would you avoid hot-key bottlenecks in a Redis Cluster?',
        difficulty: 'ADVANCED',
        category: 'Production',
        shortAnswer:
          'Replicate hot keys with randomized key suffixes (`hot_key#1..#N`) across multiple Redis shards, or add a small in-process local L1 cache (e.g., 2s TTL) on app nodes.',
        simpleExplanation:
          'Even in a 50-shard Redis cluster, a single celebrity profile key hashes to only ONE shard, which can saturate that single node\'s NIC.',
        example:
          'App instances keep a 2-second local LRU cache for ultra-hot config/celebrity objects, slashing Redis QPS on that shard by 99%.',
        interviewTip:
          'Combining L1 local memory (microseconds, short TTL) + L2 Redis Cluster (milliseconds) is how Netflix/Meta survive viral spikes.',
      },
    ],
  },
  {
    slug: 'database-partitioning',
    title: 'Database Sharding & Replication',
    group: 'Data & Caching',
    iconName: 'Database',
    shortDesc: 'SQL vs NoSQL, replication lag, shard keys, B-Trees vs LSM-Trees, and quorum reads.',
    description:
      'Design persistent storage layers capable of petabytes and hundreds of thousands of writes per second without hot-spot failures.',
    levelCounts: { beginner: 2, intermediate: 3, advanced: 2 },
    lessons: [
      {
        slug: 'sql-vs-nosql-taxonomy',
        title: '1. SQL vs NoSQL: Making the Pragmatic Choice',
        minutes: 20,
        summary: 'Relational ACID integrity vs horizontal write scale.',
        keyTakeaways: [
          'Use PostgreSQL/MySQL when ACID transactions, complex joins, or strict schemas are central.',
          'Use Cassandra/DynamoDB for massive append-only writes or simple key-value access.',
        ],
      },
      {
        slug: 'horizontal-sharding-patterns',
        title: '2. Horizontal Sharding & Shard Key Selection',
        minutes: 25,
        summary: 'Avoiding hot partitions, cross-shard joins, and resharding pain.',
        keyTakeaways: [
          'Pick high-cardinality shard keys matching your dominant query pattern (e.g., `userId` or `shortKey`).',
          'Avoid sequential timestamp or auto-increment shard keys for write-heavy workloads.',
        ],
      },
    ],
    questions: [
      {
        id: 'db-1',
        question: 'How do you decide between SQL (PostgreSQL) and NoSQL (DynamoDB / Cassandra)?',
        difficulty: 'BEGINNER',
        category: 'Trade-off',
        shortAnswer:
          'Choose SQL for structured schemas, multi-table joins, and strict ACID transactions. Choose NoSQL for predictable horizontal sharding, unstructured payloads, or extreme write throughput.',
        simpleExplanation:
          'SQL is like a tightly indexed accounting ledger; great for consistency and cross-referencing. NoSQL is like massive filing cabinets partitioned by ID; fast horizontal expansion when you do not need joins.',
        example:
          'Stripe balances & user billing live in PostgreSQL; WhatsApp 40B/day chat messages live in Cassandra.',
        interviewTip:
          'Never say "SQL cannot scale." Modern Postgres with read replicas, partitioning, and Citus scales very far—only move to NoSQL when write sharding or key-value access clearly demands it.',
      },
      {
        id: 'db-2',
        question: 'What is Replication Lag and how do you guarantee Read-Your-Own-Writes?',
        difficulty: 'INTERMEDIATE',
        category: 'Scenario',
        shortAnswer:
          'Replication lag is the delay between committing a write on the Primary DB and applying it on Read Replicas. Fix Read-Your-Own-Writes by routing a user\'s own reads to the Primary for a brief window after their write.',
        simpleExplanation:
          'A user edits their bio, hits refresh, and sees their old bio because the read hit a replica that is 200ms behind the master.',
        example:
          'Track `last_write_timestamp` in a session cookie/Redis for 5 seconds; if recent, send that user\'s read directly to the Primary DB, while other viewers read replicas.',
        interviewTip:
          'Naming "Read-Your-Own-Writes consistency" after introducing read replicas shows strong distributed database instincts.',
      },
      {
        id: 'db-3',
        question: 'What makes a good vs terrible Shard Key?',
        difficulty: 'INTERMEDIATE',
        category: 'Scenario',
        shortAnswer:
          'A good shard key has high cardinality, distributes writes evenly, and aligns with frequent queries. Sequential timestamps or low-cardinality enums make terrible shard keys.',
        simpleExplanation:
          'If you shard orders by `created_date`, 100% of today\'s traffic hits ONE server (today\'s shard) while older servers sit idle.',
        example:
          'Shard Instagram posts by `user_id` (so loading a user profile hits 1 shard) rather than `post_id` or `country` (which creates US/India hot spots).',
        interviewTip:
          'If one celebrity user causes a hot partition even on `user_id`, explain compound/salted shard keys (`user_id + hash(post_id) % 10`).',
      },
      {
        id: 'db-4',
        question: 'Explain B-Tree vs LSM-Tree storage engines.',
        difficulty: 'ADVANCED',
        category: 'Concept',
        shortAnswer:
          'B-Trees (PostgreSQL/MySQL) update fixed-size pages in-place for blazing reads. LSM-Trees (Cassandra/RocksDB) append sequentially to memory + SSTables for superior write throughput.',
        simpleExplanation:
          'B-Trees keep pages neatly sorted on disk—fast lookups, but random disk seeks slow down heavy updates. LSM-Trees write fast to an in-memory log (MemTable) and merge sorted files in the background (Compaction).',
        example:
          'Write-heavy telemetry and chat logs (Cassandra, Kafka indexes) run on LSM-Trees; read-optimized OLTP apps run on B-Trees.',
        interviewTip:
          'Mention read amplification vs write amplification trade-offs when justifying Cassandra vs PostgreSQL.',
      },
      {
        id: 'db-5',
        question: 'What is Dynamo-style Quorum Consistency (N, W, R)?',
        difficulty: 'ADVANCED',
        category: 'Concept',
        shortAnswer:
          'If `N` is replication factor, `W` is write nodes required, and `R` is read nodes queried, setting `W + R > N` guarantees at least one overlapping node holds the latest write.',
        simpleExplanation:
          'With 3 copies of data (`N=3`), if a write succeeds on 2 nodes (`W=2`) and a read checks 2 nodes (`R=2`), their sets must overlap on at least 1 up-to-date node.',
        example:
          'For write-heavy low-latency logs, set `N=3, W=1, R=3`; for balanced strong reads, set `N=3, W=2, R=2`.',
        interviewTip:
          'Clarify that `W + R > N` achieves tunable consistency, while vector clocks/LWW resolve concurrent write conflicts.',
      },
    ],
  },
  {
    slug: 'async-messaging-kafka',
    title: 'Queues, Kafka & Event-Driven Systems',
    group: 'Distributed Systems',
    iconName: 'Radio',
    shortDesc: 'RabbitMQ/SQS vs Apache Kafka, consumer groups, DLQs, and idempotency keys.',
    description:
      'Decouple slow or bursty background pipelines (transcoding, notifications, fan-out) with durable event streaming and safe retry semantics.',
    levelCounts: { beginner: 2, intermediate: 3, advanced: 1 },
    lessons: [
      {
        slug: 'queues-vs-event-streams',
        title: '1. Message Queues (SQS) vs Event Logs (Kafka)',
        minutes: 20,
        summary: 'Task dispatch queues vs replayable partitioned commit logs.',
        keyTakeaways: [
          'Kafka retains events by retention period; multiple independent consumer groups can replay history.',
          'SQS/RabbitMQ delete messages upon worker acknowledgement.',
        ],
      },
      {
        slug: 'at-least-once-and-idempotency',
        title: '2. Delivery Semantics & Idempotent Consumers',
        minutes: 20,
        summary: 'Handling duplicate deliveries without double-charging users.',
        keyTakeaways: [
          'Real networks guarantee At-Least-Once, not exactly-once without idempotency.',
          'Store processed `idempotency_key` atomically alongside business state updates.',
        ],
      },
    ],
    questions: [
      {
        id: 'mq-1',
        question: 'When do you use Apache Kafka vs RabbitMQ / AWS SQS?',
        difficulty: 'BEGINNER',
        category: 'Trade-off',
        shortAnswer:
          'Use Kafka for high-throughput event streaming, ordering per key, and multi-consumer replay. Use SQS/RabbitMQ for discrete worker jobs with per-message retries and priority routing.',
        simpleExplanation:
          'SQS is a to-do mailbox: once a worker completes the task, the letter is shredded. Kafka is an append-only ledger book: Analytics, Billing, and Search can each read pages at their own pace.',
        example:
          'Kafka streams YouTube view events to Flink analytics + recommendation updates simultaneously; SQS handles individual PDF invoice generation jobs.',
        interviewTip:
          'Remember Kafka scales consumers strictly up to the number of partitions in a topic!',
      },
      {
        id: 'mq-2',
        question: 'How do you make a consumer Idempotent under At-Least-Once delivery?',
        difficulty: 'INTERMEDIATE',
        category: 'Production',
        shortAnswer:
          'Attach a unique `idempotencyKey` (UUID) to every event and check/insert it in a unique DB constraint or Redis `SET NX` before committing side effects.',
        simpleExplanation:
          'If a worker charges a credit card, crashes before sending ACK, and receives the same message again, an idempotent check sees the key was already processed and safely skips the second charge.',
        example:
          'Insert into `processed_events(event_id)` in the same SQL transaction as `UPDATE balances`, guaranteeing atomic exactly-once side effects.',
        interviewTip:
          'Always mention idempotency whenever payments, emails, or inventory updates sit behind a message queue.',
      },
      {
        id: 'mq-3',
        question: 'What is a Dead Letter Queue (DLQ) and why is it critical?',
        difficulty: 'BEGINNER',
        category: 'Concept',
        shortAnswer:
          'A DLQ isolates malformed or repeatedly failing "poison pill" messages after N retries so they do not block healthy messages behind them.',
        simpleExplanation:
          'If one corrupted JSON message crashes your worker every time it retries infinitely, the entire pipeline stalls. Moving it to a DLQ after 3 retries keeps traffic flowing.',
        example:
          'Configure 3 exponential-backoff retries -> route to `orders.dlq` -> trigger PagerDuty alert for inspection and replay.',
        interviewTip:
          'Mentioning DLQs + alerting shows you think about operational failure modes, not just happy paths.',
      },
      {
        id: 'mq-4',
        question: 'How does Kafka guarantee ordering while scaling horizontally?',
        difficulty: 'INTERMEDIATE',
        category: 'Scenario',
        shortAnswer:
          'Kafka guarantees strict ordering ONLY within a single Partition. Route related events to the same partition by hashing an entity key (e.g., `orderId` or `userId`).',
        simpleExplanation:
          'Global ordering across 100 servers creates a single-threaded bottleneck. Ordering per `userId` ensures User A\'s "Create -> Edit -> Delete" events arrive in sequence while Users B–Z process in parallel.',
        example:
          'Partition chat events by `conversationId` so every message in a chat keeps strict sequence order across partitions.',
        interviewTip:
          'Clarify: "Kafka orders within a partition, not globally across the entire topic."',
      },
      {
        id: 'mq-5',
        question: 'What is Backpressure and how do you handle sudden queue spikes?',
        difficulty: 'ADVANCED',
        category: 'Production',
        shortAnswer:
          'Backpressure prevents fast producers from overwhelming slow consumers via bounded queues, consumer lag autoscaling (KEDA), rate shedding, or priority isolation.',
        simpleExplanation:
          'If a promotional blast dumps 5M emails into one shared queue, urgent OTP messages starve unless high-priority topics are isolated and workers autoscale on queue depth.',
        example:
          'Isolate `notifications.high` (OTPs) from `notifications.low` (marketing) and autoscale pods using Kafka consumer lag metrics.',
        interviewTip:
          'Splitting queues by priority tier is a huge bonus point in Notification, Uber, and Webhook designs.',
      },
    ],
  },
  {
    slug: 'rate-limiting-and-consensus',
    title: 'CAP, Consensus & Rate Limiting',
    group: 'Distributed Systems',
    iconName: 'Shield',
    shortDesc: 'CAP & PACELC theorems, Raft, Distributed Locks, Rate Limiters, and Circuit Breakers.',
    description:
      'Master distributed theoretical guarantees and resilience patterns that protect global services from cascading outages and abuse.',
    levelCounts: { beginner: 1, intermediate: 3, advanced: 3 },
    lessons: [
      {
        slug: 'rate-limiting-algorithms-comparison',
        title: '1. Token Bucket vs Sliding Window Rate Limiting',
        minutes: 20,
        summary: 'Handling bursts cleanly and atomic Redis Lua increments.',
        keyTakeaways: [
          'Token Bucket permits controlled short bursts; Leaky Bucket smooths outflow rate.',
          'Redis Lua scripts prevent check-then-increment race conditions.',
        ],
      },
      {
        slug: 'circuit-breaker-hystrix-pattern',
        title: '2. Circuit Breakers, Retries & Jitter',
        minutes: 20,
        summary: 'Stopping cascading dependency failures before thread pools exhaust.',
        keyTakeaways: [
          'Closed -> Open -> Half-Open state machine isolates failing downstreams.',
          'Always combine exponential backoff with full jitter.',
        ],
      },
    ],
    questions: [
      {
        id: 'res-1',
        question: 'Explain CAP Theorem & PACELC in plain English.',
        difficulty: 'INTERMEDIATE',
        category: 'Concept',
        shortAnswer:
          'CAP states that during a Network Partition (P), a distributed system must choose between Consistency (C) and Availability (A). PACELC adds that even Else (E) with no partition, you trade Latency (L) vs Consistency (C).',
        simpleExplanation:
          'If the cable between New York and London cuts (Partition), either refuse writes until reconnected (CP: safe, unavailable) or accept writes on both sides and reconcile later (AP: always up, briefly stale).',
        example:
          'DynamoDB/Cassandra lean AP (PA/EL — low latency, eventual consistency); Google Spanner/ZooKeeper choose CP (PC/EC — linearizable safety).',
        interviewTip:
          'Never say "Pick CA." In distributed systems across networks, partitions will happen, so P is mandatory.',
      },
      {
        id: 'res-2',
        question: 'How does Token Bucket differ from Sliding Window Counter rate limiting?',
        difficulty: 'INTERMEDIATE',
        category: 'Trade-off',
        shortAnswer:
          'Token Bucket allows brief bursts up to bucket capacity while refilling steadily. Sliding Window Counter blends current and previous minute counts to avoid boundary-burst spikes using only 2 counters.',
        simpleExplanation:
          'Fixed minute windows let an attacker hit 100 requests at 00:59 and 100 at 01:01 (200 in 2 seconds). Sliding Window Counter prevents that spike smoothly.',
        example:
          'Stripe and Cloudflare use Sliding Window / Token Bucket hybrid rules executed atomically via Redis Lua scripts.',
        interviewTip:
          'Always mention returning HTTP `429 Too Many Requests` with `Retry-After` and `X-RateLimit-Remaining` headers.',
      },
      {
        id: 'res-3',
        question: 'What is a Fencing Token in Distributed Locking (and why Redlock alone isn\'t enough)?',
        difficulty: 'ADVANCED',
        category: 'Production',
        shortAnswer:
          'A Fencing Token is a monotonically increasing number issued with every distributed lock lease so storage rejects stale writes from a paused lock-holder whose TTL expired.',
        simpleExplanation:
          'Suppose Worker 1 grabs a Redis lock, pauses for 15 seconds due to JVM garbage collection, and its lock expires. Worker 2 grabs the new lock and writes. When Worker 1 wakes up, it still thinks it holds the lock — unless storage checks the monotonic token!',
        example:
          'ZooKeeper/etcd returns a sequential `zxid` / `revision` with every lock; the database rejects writes with token `< current_max_token`.',
        interviewTip:
          'Bringing up GC pauses + Fencing Tokens (Martin Kleppmann\'s critique) shows Staff-level distributed systems depth.',
      },
      {
        id: 'res-4',
        question: 'How does the Circuit Breaker pattern prevent cascading outages?',
        difficulty: 'BEGINNER',
        category: 'Concept',
        shortAnswer:
          'When downstream errors exceed a threshold, a Circuit Breaker trips to OPEN state and fails fast with fallback responses instead of letting threads hang on timeouts.',
        simpleExplanation:
          'Like an electrical breaker in your house, it cuts the faulty connection immediately so one failing recommendation service doesn\'t freeze every worker thread in the API Gateway.',
        example:
          'In Half-Open state after 30s cooldown, it lets 5 probe requests through; if they succeed, it closes the circuit and restores normal traffic.',
        interviewTip:
          'Pair Circuit Breakers with graceful degradation (e.g., showing popular trending items when personalized ML service fails).',
      },
      {
        id: 'res-5',
        question: 'Why must retries always include Exponential Backoff + Full Jitter?',
        difficulty: 'INTERMEDIATE',
        category: 'Production',
        shortAnswer:
          'Plain retries amplify outages by hammering struggling servers synchronously; exponential backoff slows retry frequency and random jitter spreads them out over time.',
        simpleExplanation:
          'If 10,000 clients all fail at once and retry after 1s, 2s, 4s in lockstep, they keep knocking the recovering server back offline every wave.',
        example:
          '`sleep = random(0, min(MAX_CAP, BASE * 2^attempt))` desynchronizes client retry storms cleanly.',
        interviewTip:
          'Mention bounding max retries (e.g., 3 tries) AND checking idempotency before retrying non-GET operations.',
      },
    ],
  },
];

export const ALL_SD_QUESTIONS = SYSTEM_DESIGN_TOPICS.flatMap((topic) =>
  topic.questions.map((q) => ({
    ...q,
    topicSlug: topic.slug,
    topicTitle: topic.title,
    group: topic.group,
  }))
);
