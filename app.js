'use strict';
/* ═══════════════════════════════════════════════════════
   CONCEPTIFY — app.js
   Visual Learning Platform — All Logic & Topic Data
═══════════════════════════════════════════════════════ */

// ════════════════════════════════════════════════════
// TOPIC DATA — 8 fully-built visual lessons
// ════════════════════════════════════════════════════
const TOPICS = {

  dns: {
    id:'dns', title:'How DNS Works', subtitle:'Domain Name System Resolution',
    category:'networking', categoryLabel:'Networking', icon:'🌐',
    color:'#06B6D4', gradient:'linear-gradient(135deg,#06B6D4,#0284C7)',
    difficulty:'Beginner', duration:'8 min',
    tags:['dns','networking','internet','domain','ip address','web','how dns works','domain name'],
    description:'Discover how your browser converts "google.com" into an IP address in milliseconds',
    nodes:[
      {id:'browser',  label:'Your Browser',    icon:'💻', x:90,  y:195, color:'#7C3AED', description:'Your browser initiates the DNS lookup. It first checks its own local cache. If not cached, it begins the resolution chain.'},
      {id:'resolver', label:'DNS Resolver',    icon:'🔍', x:275, y:195, color:'#06B6D4', description:"Your ISP's DNS resolver is a recursive server that queries multiple servers on your behalf and caches results to speed up future lookups."},
      {id:'root',     label:'Root Server',     icon:'🌍', x:460, y:95,  color:'#10B981', description:'There are 13 root server addresses worldwide (hundreds of physical servers). They know which TLD server manages each top-level domain.'},
      {id:'tld',      label:'.com TLD Server', icon:'📂', x:645, y:195, color:'#F59E0B', description:'TLD servers manage all domains under their extension (.com, .org, .net). They point to the authoritative nameserver for the specific domain.'},
      {id:'auth',     label:'Authoritative NS',icon:'📍', x:460, y:315, color:'#EC4899', description:'The authoritative nameserver is the final authority. It holds the actual DNS records and returns the definitive IP address.'},
      {id:'website',  label:'Web Server',      icon:'🖥️', x:90,  y:345, color:'#10B981', description:'Once the browser has the IP, it connects directly to the web server. The entire DNS process took milliseconds!'},
    ],
    edges:[
      {id:'e1',from:'browser', to:'resolver',label:'"Where is google.com?"', color:'#7C3AED', curve:-28},
      {id:'e2',from:'resolver',to:'root',    label:'Ask Root Server',        color:'#06B6D4', curve:-20},
      {id:'e3',from:'root',    to:'tld',     label:'Try .com server',        color:'#10B981', curve:-20},
      {id:'e4',from:'tld',     to:'auth',    label:'Try auth. NS',           color:'#F59E0B', curve:-20},
      {id:'e5',from:'auth',    to:'resolver',label:'IP: 142.250.80.46',      color:'#EC4899', curve:-20},
      {id:'e6',from:'resolver',to:'browser', label:"Here's the IP!",         color:'#06B6D4', curve:28},
      {id:'e7',from:'browser', to:'website', label:'HTTP Connect!',           color:'#7C3AED', curve:0},
    ],
    steps:[
      {id:1, title:'You Type a URL',
       desc:'You type "google.com". Computers only understand IP addresses like 142.250.80.46. DNS is the system that translates human-readable names into machine-readable addresses.',
       activeNodes:['browser'], activeEdges:[], focus:'browser',
       fact:'💡 DNS = Domain Name System — the internet\'s phonebook, handling 3.7 trillion lookups per day.'},
      {id:2, title:'Asking the DNS Resolver',
       desc:'Your browser asks your ISP\'s DNS Resolver: "What\'s the IP for google.com?" The resolver checks its cache first. Popular domains resolve instantly. If not cached, the journey begins…',
       activeNodes:['browser','resolver'], activeEdges:['e1'], focus:'resolver',
       fact:'⚡ Your OS and browser both cache DNS results. Popular sites like google.com resolve in <1ms from cache.'},
      {id:3, title:'Contacting the Root Server',
       desc:'The resolver asks a Root Server: "Who manages .com domains?" Root servers don\'t know the IP, but they know exactly which TLD server is responsible for every top-level domain.',
       activeNodes:['browser','resolver','root'], activeEdges:['e1','e2'], focus:'root',
       fact:'🌍 There are 13 root server addresses (A through M), but 1,500+ physical servers around the world behind them.'},
      {id:4, title:'The TLD Server',
       desc:'The .com TLD server says: "Google\'s nameservers are ns1.google.com!" The TLD server knows who manages google.com specifically — Google\'s own authoritative nameservers.',
       activeNodes:['browser','resolver','root','tld'], activeEdges:['e1','e2','e3'], focus:'tld',
       fact:'📂 ICANN manages the root zone and delegates TLD management (e.g. Verisign manages .com).'},
      {id:5, title:'The Authoritative Answer',
       desc:'Google\'s authoritative nameserver is the final word. It holds the actual A record: "142.250.80.46". This answer is sent back to the resolver, which caches it and passes it to your browser.',
       activeNodes:['browser','resolver','root','tld','auth'], activeEdges:['e1','e2','e3','e4','e5'], focus:'auth',
       fact:'📍 DNS records have a TTL (Time to Live). After TTL expires, the resolver must re-query. Google\'s TTL is ~300 seconds.'},
      {id:6, title:'Connection Established! 🎉',
       desc:'The resolver returns the IP to your browser, which caches it. Your browser then directly connects to 142.250.80.46 using HTTP/HTTPS. The website loads! The entire DNS process took <100ms.',
       activeNodes:['browser','resolver','root','tld','auth','website'], activeEdges:['e1','e2','e3','e4','e5','e6','e7'], focus:'website',
       fact:'⚡ The entire DNS resolution chain typically completes in 20–120ms. After caching, it\'s near-instant.'},
    ],
    chatResponses:{
      default:"DNS (Domain Name System) is the internet's phonebook — it converts 'google.com' into an IP address like 142.250.80.46 that computers use. What would you like to dive deeper into?",
      'ip':'An IP address is a unique numerical label for a device on a network. IPv4 looks like 192.168.1.1 (4 numbers 0–255). IPv6 looks like 2001:0db8::1 (128-bit). DNS maps human-friendly domain names to these addresses.',
      'cache':'DNS caching stores recently resolved domain-IP pairs so they don\'t need to be looked up again. Your browser, OS, and ISP\'s resolver all maintain caches. This dramatically speeds up repeat visits to the same domains.',
      'ttl':'TTL (Time to Live) is how long a DNS record can be cached before it must be refreshed. A TTL of 300 means the record is valid for 5 minutes. Lower TTLs allow faster DNS updates but increase server load.',
      'root':'Root servers sit at the top of DNS hierarchy. There are 13 root server addresses (A–M root), but hundreds of physical machines via anycast. They don\'t know domain IPs but know which TLD servers to contact.',
      'resolver':"The resolver (recursive resolver) is usually your ISP's server that does DNS lookups for you. It queries root servers, TLD servers, and authoritative servers, caching results along the way.",
      'ip address':'An IP address is a unique numerical label for a device on a network. IPv4 uses 4 numbers (e.g. 192.168.1.1), IPv6 uses 8 hex groups. Every website has at least one public IP that DNS resolves to.',
    },
    suggestedQuestions:['What is an IP address?','What is DNS caching?','What is TTL?','How long does DNS take?'],
  },

  http: {
    id:'http', title:'How HTTP Works', subtitle:'HyperText Transfer Protocol',
    category:'web', categoryLabel:'Web Dev', icon:'🔗',
    color:'#F59E0B', gradient:'linear-gradient(135deg,#F59E0B,#D97706)',
    difficulty:'Beginner', duration:'7 min',
    tags:['http','https','web','request','response','server','client','protocol','status code'],
    description:'See how browsers and web servers communicate to deliver web pages to you',
    nodes:[
      {id:'browser',  label:'Browser (Client)',icon:'🌐', x:100, y:190, color:'#7C3AED', description:'The browser is an HTTP client. It sends requests and renders the responses — HTML, CSS, JS, images — into the visual page you see.'},
      {id:'cache',    label:'Browser Cache',  icon:'💾', x:100, y:340, color:'#6B7280', description:'The browser cache stores local copies of resources. If a resource is cached and still valid, it\'s used without a network request, making pages load faster.'},
      {id:'server',   label:'Web Server',     icon:'🖥️', x:440, y:190, color:'#F59E0B', description:'The web server (Nginx, Apache) receives HTTP requests and serves responses. For static files it responds directly; for dynamic pages, it delegates to the app server.'},
      {id:'app',      label:'App Server',     icon:'⚙️', x:630, y:100, color:'#10B981', description:'The application server runs backend code (Node.js, Python, PHP) that generates dynamic content, handles business logic, and reads/writes data.'},
      {id:'db',       label:'Database',       icon:'🗄️', x:630, y:300, color:'#EC4899', description:'The database stores all persistent data. The app server queries it to fetch user data, posts, products, etc. and returns results to generate the response.'},
    ],
    edges:[
      {id:'e1',from:'browser',to:'server', label:'GET /index.html', color:'#7C3AED',curve:-26},
      {id:'e2',from:'server', to:'app',   label:'Process request',  color:'#F59E0B',curve:0},
      {id:'e3',from:'app',    to:'db',    label:'SELECT * FROM…',   color:'#10B981',curve:0},
      {id:'e4',from:'db',     to:'app',   label:'Return data',      color:'#EC4899',curve:0},
      {id:'e5',from:'app',    to:'server',label:'Generated HTML',   color:'#10B981',curve:0},
      {id:'e6',from:'server', to:'browser',label:'200 OK + Content',color:'#F59E0B',curve:26},
      {id:'e7',from:'browser',to:'cache', label:'Cache response',   color:'#6B7280',curve:0},
    ],
    steps:[
      {id:1,title:'The HTTP Request',
       desc:'When you click a link, your browser sends an HTTP request. It contains: method (GET, POST…), the URL path, headers (browser info, cookies, accepted formats), and optionally a body (for POST requests with form data).',
       activeNodes:['browser'],activeEdges:[],focus:'browser',
       fact:'💡 HTTP = HyperText Transfer Protocol. It\'s the language browsers and servers use to communicate.'},
      {id:2,title:'Request Reaches the Server',
       desc:'Your GET request travels over TCP/IP to the web server. The server parses it: what page is asked for? What browser? Any session cookies? It decides how to handle it.',
       activeNodes:['browser','server'],activeEdges:['e1'],focus:'server',
       fact:'🔒 HTTPS adds TLS encryption. Your request is scrambled in transit — no middlemen can read it.'},
      {id:3,title:'App Server Processes It',
       desc:'For dynamic pages, the web server hands off to an application server running your backend code. This code decides what content to return based on who\'s asking and what they want.',
       activeNodes:['browser','server','app'],activeEdges:['e1','e2'],focus:'app',
       fact:'⚙️ Static files (images, CSS, JS) are served directly by the web server — no app server needed — much faster!'},
      {id:4,title:'Querying the Database',
       desc:'If the page needs data (your profile, posts, products), the app server queries a database. The DB returns matching rows, the app formats them into HTML/JSON.',
       activeNodes:['browser','server','app','db'],activeEdges:['e1','e2','e3','e4'],focus:'db',
       fact:'🗄️ Databases like MySQL, PostgreSQL, and MongoDB store the structured data that powers dynamic websites.'},
      {id:5,title:'The HTTP Response',
       desc:'The server sends back an HTTP response: status code (200 OK, 404 Not Found, 500 Server Error), headers (content type, caching rules, cookies), and the body (HTML, JSON, or file).',
       activeNodes:['browser','server','app','db'],activeEdges:['e1','e2','e3','e4','e5','e6'],focus:'server',
       fact:'📊 Status codes: 2xx=Success, 3xx=Redirect, 4xx=Client Error, 5xx=Server Error.'},
      {id:6,title:'Browser Renders & Caches',
       desc:'The browser receives the response, parses HTML, applies CSS, executes JavaScript, and renders the visual page. It also caches resources (images, CSS) for faster future loads.',
       activeNodes:['browser','cache','server','app','db'],activeEdges:['e1','e2','e3','e4','e5','e6','e7'],focus:'cache',
       fact:'⚡ HTTP/2 allows multiplexing — multiple requests over one connection simultaneously. HTTP/3 uses UDP for even faster connections!'},
    ],
    chatResponses:{
      default:'HTTP (HyperText Transfer Protocol) is the foundation of web communication. It\'s a request-response protocol: your browser sends requests, servers send back responses with status codes and content. What would you like to know?',
      'status code':'Status codes: 200 OK (success), 201 Created, 301 Moved Permanently (redirect), 304 Not Modified (use cache), 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 429 Too Many Requests, 500 Internal Server Error.',
      'get':'GET requests data without modifying anything. Parameters are in the URL (?key=value). They can be bookmarked, cached, and stay in browser history. Never use GET for sensitive data or state changes.',
      'post':'POST sends data in the request body (not URL). Used for form submissions, creating resources, login. Not cached by default. Safe for sensitive data. The body can be JSON, form data, or file uploads.',
      'https':'HTTPS = HTTP + TLS encryption. Your browser and server perform a TLS handshake (exchange certificates, agree on encryption keys), then all data is encrypted. The padlock icon means the connection is secure.',
      'header':'HTTP headers are key-value metadata pairs. Request headers: Accept, Authorization, Cookie, User-Agent. Response headers: Content-Type, Set-Cookie, Cache-Control, Access-Control-Allow-Origin (CORS).',
      'rest':'REST (Representational State Transfer) is an architectural style for APIs using HTTP methods. GET=read, POST=create, PUT=replace, PATCH=update, DELETE=remove. URLs represent resources. Stateless — each request is self-contained.',
    },
    suggestedQuestions:['What are HTTP status codes?','What is HTTPS?','GET vs POST?','What are HTTP headers?'],
  },

  recursion: {
    id:'recursion', title:'What is Recursion?', subtitle:'Functions That Call Themselves',
    category:'programming', categoryLabel:'Programming', icon:'🔄',
    color:'#A855F7', gradient:'linear-gradient(135deg,#A855F7,#7C3AED)',
    difficulty:'Intermediate', duration:'9 min',
    tags:['recursion','programming','function','algorithm','call stack','base case','factorial'],
    description:'Understand how functions solve complex problems by calling themselves elegantly',
    nodes:[
      {id:'f5',    label:'factorial(5)',    icon:'🎯', x:210, y:50,  color:'#A855F7', description:'We want factorial(5) = 5×4×3×2×1 = 120. Recursion breaks it into factorial(5) = 5 × factorial(4) — a smaller version of the same problem!'},
      {id:'f4',    label:'factorial(4)',    icon:'📦', x:210, y:130, color:'#7C3AED', description:'factorial(5) calls factorial(4) and waits for the result. The call is pushed onto the call stack — a LIFO structure tracking active functions.'},
      {id:'f3',    label:'factorial(3)',    icon:'📦', x:210, y:210, color:'#6D28D9', description:'Each recursive call adds a frame to the call stack. The function pauses, waiting for the inner call to return before it can compute its own result.'},
      {id:'f2',    label:'factorial(2)',    icon:'📦', x:210, y:290, color:'#5B21B6', description:'The call stack keeps growing. Each frame holds its own local variables and the point to return to. We\'re building up to the base case.'},
      {id:'base',  label:'factorial(1)=1', icon:'✅', x:210, y:370, color:'#10B981', description:'BASE CASE! If n===1, return 1. No more recursive calls. This is the stopping condition — every recursive function MUST have one or it runs forever.'},
      {id:'result',label:'Result: 120',    icon:'🎉', x:580, y:205, color:'#F59E0B', description:'Returns bubble back up the stack: 1→2→6→24→120. Each frame can now compute its value using the result from below. Final answer: 120!'},
    ],
    edges:[
      {id:'e1',from:'f5',  to:'f4',   label:'calls',       color:'#A855F7',curve:0},
      {id:'e2',from:'f4',  to:'f3',   label:'calls',       color:'#7C3AED',curve:0},
      {id:'e3',from:'f3',  to:'f2',   label:'calls',       color:'#6D28D9',curve:0},
      {id:'e4',from:'f2',  to:'base', label:'calls',       color:'#5B21B6',curve:0},
      {id:'e5',from:'base',to:'result',label:'returns 1',  color:'#10B981',curve:0},
      {id:'e6',from:'result',to:'f5', label:'→ 120',       color:'#F59E0B',curve:40},
    ],
    steps:[
      {id:1,title:'The Problem: factorial(5)',
       desc:'Factorial of 5 = 5 × 4 × 3 × 2 × 1 = 120. Instead of a loop, recursion uses a beautiful trick: factorial(5) = 5 × factorial(4). We break the problem into a smaller version of itself!',
       activeNodes:['f5'],activeEdges:[],focus:'f5',
       fact:'💡 Recursion: a function that calls itself with a progressively simpler input, until it hits a base case.'},
      {id:2,title:'The First Recursive Call',
       desc:'factorial(5) doesn\'t compute the answer directly. It calls factorial(4) and waits. This call is pushed onto the "call stack" — a memory structure tracking all active function calls.',
       activeNodes:['f5','f4'],activeEdges:['e1'],focus:'f4',
       fact:'📚 The call stack is LIFO (Last In, First Out) — like a stack of plates. The last function called is the first to return.'},
      {id:3,title:'Going Deeper…',
       desc:'factorial(4) calls factorial(3), which calls factorial(2). The call stack grows with each call. Each frame waits for the one below. We\'re breaking the problem down to its atomic level.',
       activeNodes:['f5','f4','f3','f2'],activeEdges:['e1','e2','e3'],focus:'f3',
       fact:'⚠️ No base case = infinite recursion = Stack Overflow! (Yes, that\'s how the website got its name!)'},
      {id:4,title:'The Base Case — Recursion Stops Here',
       desc:'factorial(2) calls factorial(1). This is the BASE CASE: if n === 1, return 1. No recursive call is made. This is what stops the recursion. It\'s the most important part of any recursive function.',
       activeNodes:['f5','f4','f3','f2','base'],activeEdges:['e1','e2','e3','e4'],focus:'base',
       fact:'🛑 Every recursive function needs: (1) A base case to stop recursion, (2) A recursive case that moves toward the base case.'},
      {id:5,title:'Returns Bubble Back Up → 120! 🎉',
       desc:'factorial(1) returns 1. factorial(2) = 2×1 = 2, returns 2. factorial(3) = 3×2 = 6. factorial(4) = 4×6 = 24. factorial(5) = 5×24 = 120. The call stack unwinds — every frame gets its answer!',
       activeNodes:['f5','f4','f3','f2','base','result'],activeEdges:['e1','e2','e3','e4','e5','e6'],focus:'result',
       fact:'🔄 The "unwinding" phase: returns travel back up: 1→2→6→24→120. Beautiful!'},
    ],
    chatResponses:{
      default:"Recursion is when a function calls itself to solve a smaller version of the same problem. It needs two parts: (1) a base case to stop, (2) a recursive case that moves toward the base case. Think of Russian nesting dolls!",
      'base case':'The base case is the stopping condition. Without it, the function calls itself forever, causing a Stack Overflow. For factorial: if n===1, return 1. Always ensure your recursive calls move CLOSER to the base case.',
      'stack overflow':'A stack overflow happens when too many recursive calls fill up the call stack before hitting the base case. Common causes: missing base case, base case never reached, or extremely deep recursion. Python\'s default limit is ~1000 calls.',
      'call stack':'The call stack is a LIFO data structure tracking all active function calls. Each call adds a "frame" (local variables, return address). When a function returns, its frame is popped. With recursion, many frames stack up before resolving.',
      'memoization':'Memoization caches the result of expensive function calls so they\'re not recomputed. Fibonacci recursion computes the same subproblems repeatedly (exponential time). With memoization, it becomes linear time by storing already-computed results.',
      'tree':'Tree traversal is a perfect use case for recursion! function traverse(node) { visit(node); traverse(node.left); traverse(node.right); } The tree\'s recursive structure maps perfectly to recursive code. Depth-first search works this way.',
      'tail recursion':'Tail recursion is when the recursive call is the last operation. Some languages (not JS/Python) optimize this to avoid growing the stack. In tail-recursive factorial, you pass the accumulator: factorial(n, acc=1) calls factorial(n-1, acc*n).',
    },
    suggestedQuestions:['What is a base case?','What is a call stack?','What is stack overflow?','What is memoization?'],
  },

  blockchain: {
    id:'blockchain', title:'How Blockchain Works', subtitle:'Distributed Ledger Technology',
    category:'tech', categoryLabel:'Technology', icon:'⛓️',
    color:'#F59E0B', gradient:'linear-gradient(135deg,#F59E0B,#EF4444)',
    difficulty:'Intermediate', duration:'10 min',
    tags:['blockchain','bitcoin','crypto','distributed','ledger','hash','decentralized','ethereum'],
    description:"Understand the tech behind Bitcoin — and why it's called 'trustless'",
    nodes:[
      {id:'b0', label:'Block 0 (Genesis)',icon:'🏁', x:80,  y:185, color:'#10B981', description:'The Genesis Block is the very first block. It has no previous hash. Every blockchain starts here — Bitcoin\'s was mined by Satoshi Nakamoto on Jan 3, 2009.'},
      {id:'b1', label:'Block 1',          icon:'📦', x:248, y:185, color:'#06B6D4', description:'Block 1 contains transactions, a timestamp, nonce, and the HASH of Block 0. This "previous hash" link is what makes the chain tamper-evident.'},
      {id:'b2', label:'Block 2',          icon:'📦', x:416, y:185, color:'#7C3AED', description:'Change any data in Block 1, and Block 1\'s hash changes. Block 2\'s "previous hash" now doesn\'t match — the chain breaks. You\'d have to redo ALL subsequent blocks.'},
      {id:'b3', label:'Block 3',          icon:'📦', x:584, y:185, color:'#EC4899', description:'The chain grows as miners validate and add new blocks. The deeper a block is in the chain, the more computationally expensive it is to alter history.'},
      {id:'net',label:'P2P Network',      icon:'🌐', x:330, y:345, color:'#F59E0B', description:'Thousands of nodes worldwide each hold a complete copy of the blockchain. No central server. To tamper with history, you\'d need to control >51% of the entire network.'},
    ],
    edges:[
      {id:'e1',from:'b0', to:'b1',  label:'prev hash →', color:'#10B981',curve:0},
      {id:'e2',from:'b1', to:'b2',  label:'prev hash →', color:'#06B6D4',curve:0},
      {id:'e3',from:'b2', to:'b3',  label:'prev hash →', color:'#7C3AED',curve:0},
      {id:'e4',from:'net',to:'b1',  label:'validates',   color:'#F59E0B',curve:-20},
      {id:'e5',from:'net',to:'b2',  label:'validates',   color:'#F59E0B',curve:0},
      {id:'e6',from:'net',to:'b3',  label:'validates',   color:'#F59E0B',curve:20},
    ],
    steps:[
      {id:1,title:'What is a Block?',
       desc:'A block is a container for data. In Bitcoin it holds: recent transactions (who sent BTC to whom), a timestamp, a nonce (a number miners find), and the hash of the previous block. Each block is ~1MB.',
       activeNodes:['b0'],activeEdges:[],focus:'b0',
       fact:'🏁 Bitcoin\'s Genesis Block contains a hidden message: "Chancellor on brink of second bailout for banks" — a newspaper headline from Jan 3, 2009.'},
      {id:2,title:'The Chain — Linked by Hashes',
       desc:'Each block stores the HASH of the previous block. A hash is a unique cryptographic fingerprint — change even one character of input, and the output completely changes. This is what chains the blocks together immutably.',
       activeNodes:['b0','b1'],activeEdges:['e1'],focus:'b1',
       fact:'🔐 SHA-256 hash: "hello" → "2cf24dba5f..." Change "hello" to "Hello" → completely different hash. Mathematically one-way.'},
      {id:3,title:'Why It\'s Tamper-Proof',
       desc:'If someone alters a transaction in Block 1, Block 1\'s hash changes. Block 2 holds the OLD hash of Block 1 — so Block 2 is now invalid. Every block after it is invalid too. Changing history means redoing ALL subsequent blocks.',
       activeNodes:['b0','b1','b2'],activeEdges:['e1','e2'],focus:'b2',
       fact:'⛏️ Redoing even one block requires solving a cryptographic puzzle (Proof of Work) that takes ~10 minutes. And you\'d need to outpace the entire network.'},
      {id:4,title:'The Full Chain Grows',
       desc:'As miners validate and add new blocks every ~10 minutes, the chain grows. Each new block reinforces all previous ones. A 6-block-deep transaction is considered final and practically impossible to reverse.',
       activeNodes:['b0','b1','b2','b3'],activeEdges:['e1','e2','e3'],focus:'b3',
       fact:'📊 Bitcoin has produced 800,000+ blocks since 2009. Each block can hold ~2,700 transactions. The chain is ~600GB total.'},
      {id:5,title:'Decentralized Network',
       desc:'Thousands of computers (nodes) worldwide each hold an identical, full copy of the blockchain. There\'s no central server to hack or shut down. To rewrite history, you\'d need to control 51%+ of all mining power simultaneously — practically impossible.',
       activeNodes:['b0','b1','b2','b3','net'],activeEdges:['e1','e2','e3','e4','e5','e6'],focus:'net',
       fact:'🌍 Bitcoin has 15,000+ active nodes worldwide. This redundancy makes it virtually impossible to censor or shut down.'},
    ],
    chatResponses:{
      default:'Blockchain is a distributed, immutable ledger. Blocks of data are cryptographically linked via hashes, forming a chain. Thousands of computers hold identical copies — no central authority. What would you like to explore?',
      'hash':'A cryptographic hash converts any input into a fixed-size output (fingerprint). Properties: (1) Same input → same output. (2) Tiny change → completely different output. (3) Cannot be reversed. SHA-256 produces a 64-character hex string.',
      'mining':'Mining is the process of adding new blocks using Proof of Work. Miners compete to find a "nonce" that makes the block\'s hash start with many zeros. This requires massive computation — making block production expensive and tampering infeasible.',
      'proof of work':'Proof of Work (PoW) requires miners to solve a computationally hard puzzle (find a nonce). The difficulty adjusts so blocks take ~10 minutes. This energy cost is a security feature — attacking the network requires buying 51% of global hash power.',
      'smart contract':'Smart contracts are self-executing code on the blockchain (pioneered by Ethereum). When predefined conditions are met, they automatically execute. No middlemen needed. Used for DeFi, NFTs, DAOs, token creation, and decentralized exchanges.',
      'consensus':'Consensus mechanisms are how the network agrees on the valid blockchain. Bitcoin: Proof of Work (miners compete). Ethereum: Proof of Stake (validators stake ETH as collateral). Both prevent double-spending and ensure one authoritative version of truth.',
      '51% attack':'A 51% attack is when a single entity controls >51% of mining power. They could mine a secret longer chain and replace the real one, enabling double-spending. Bitcoin is safe from this in practice — it would cost billions of dollars.',
    },
    suggestedQuestions:['What is a cryptographic hash?','What is mining?','What is a smart contract?','What is Proof of Work?'],
  },

  ml: {
    id:'ml', title:'How Machine Learning Works', subtitle:'Teaching Computers to Learn from Data',
    category:'ai', categoryLabel:'AI & ML', icon:'🤖',
    color:'#10B981', gradient:'linear-gradient(135deg,#10B981,#059669)',
    difficulty:'Beginner', duration:'10 min',
    tags:['machine learning','ai','neural network','training','model','data','algorithm','deep learning'],
    description:'Discover how AI learns from examples to make predictions without being explicitly programmed',
    nodes:[
      {id:'data',    label:'Training Data',    icon:'📊', x:85,  y:185, color:'#06B6D4', description:'ML starts with labeled examples: input-output pairs. For spam detection: thousands of emails labeled "spam" or "not spam." Quality and quantity of data is everything.'},
      {id:'features',label:'Feature Extraction',icon:'🔧',x:265, y:185, color:'#7C3AED', description:'Raw data must be converted to numbers. Images → pixel arrays. Text → word vectors. Sounds → spectrograms. Deep learning automates this — networks learn which features matter.'},
      {id:'model',   label:'ML Model',         icon:'🧠', x:445, y:185, color:'#10B981', description:'The model is a mathematical function with adjustable parameters (weights). Initially random — it makes terrible predictions. Training will fix this iteratively.'},
      {id:'train',   label:'Training Loop',    icon:'🔄', x:445, y:335, color:'#F59E0B', description:'Training: (1) Predict, (2) Calculate error (loss), (3) Compute gradients (backprop), (4) Update weights (gradient descent). Repeat thousands of times until loss is minimized.'},
      {id:'eval',    label:'Evaluation',       icon:'📈', x:625, y:185, color:'#EC4899', description:'Test on unseen data (validation set). If it performs great on training data but fails on new data, that\'s "overfitting" — the model memorized instead of generalizing.'},
      {id:'predict', label:'Prediction',       icon:'🎯', x:625, y:335, color:'#06B6D4', description:'The trained model makes predictions on new, never-seen data. This is "inference." A trained image classifier identifies objects in photos it has never seen!'},
    ],
    edges:[
      {id:'e1',from:'data',   to:'features',label:'preprocess',    color:'#06B6D4',curve:0},
      {id:'e2',from:'features',to:'model',  label:'input',         color:'#7C3AED',curve:0},
      {id:'e3',from:'model',  to:'eval',    label:'predictions',   color:'#10B981',curve:0},
      {id:'e4',from:'eval',   to:'train',   label:'calculate loss', color:'#EC4899',curve:0},
      {id:'e5',from:'train',  to:'model',   label:'update weights', color:'#F59E0B',curve:0},
      {id:'e6',from:'eval',   to:'predict', label:'deploy model',  color:'#06B6D4',curve:0},
    ],
    steps:[
      {id:1,title:'It All Starts with Data',
       desc:'Machine learning doesn\'t follow explicit rules — it discovers patterns from examples. You need labeled training data: input-output pairs. For spam detection: thousands of emails labeled "spam"/"not spam." More data = better model.',
       activeNodes:['data'],activeEdges:[],focus:'data',
       fact:'📊 GPT-4 was trained on ~1 trillion tokens of text. Data quantity and quality are the #1 factor in ML success.'},
      {id:2,title:'Extracting Features',
       desc:'Raw data can\'t usually go straight into models — it must be converted to numbers. Images become pixel arrays. Text becomes word embeddings. This preprocessing is crucial. Deep learning automates feature learning end-to-end.',
       activeNodes:['data','features'],activeEdges:['e1'],focus:'features',
       fact:'🔧 Deep learning\'s biggest innovation: learning features automatically from raw data, no manual feature engineering!'},
      {id:3,title:'The Model: Adjustable Parameters',
       desc:'The model is a math function with millions of adjustable parameters (weights). A neural network arranges them in layers. Initially random — the model makes terrible predictions. Training is how we fix that.',
       activeNodes:['data','features','model'],activeEdges:['e1','e2'],focus:'model',
       fact:'🧠 GPT-4 has an estimated 1.76 trillion parameters. Each is a small number that shapes how the model thinks.'},
      {id:4,title:'The Training Loop',
       desc:'Training repeats: (1) Feed data through model → get prediction, (2) Compare to correct answer → calculate loss (error), (3) Backpropagation calculates how each weight contributed to the error, (4) Gradient descent adjusts weights to reduce error. Thousands of iterations.',
       activeNodes:['data','features','model','train','eval'],activeEdges:['e1','e2','e3','e4','e5'],focus:'train',
       fact:'🔄 One "epoch" = one full pass through all training data. Models often train for 10–100+ epochs over hours or days.'},
      {id:5,title:'Evaluate, Deploy & Predict',
       desc:'After training, we test on held-out data the model never saw. If accuracy is good, we deploy it. The trained model now makes predictions on real-world inputs — recognizing faces, translating languages, recommending videos.',
       activeNodes:['data','features','model','train','eval','predict'],activeEdges:['e1','e2','e3','e4','e5','e6'],focus:'predict',
       fact:'🎯 After training, inference (making predictions) is fast — milliseconds. Training takes hours; serving is near-instant.'},
    ],
    chatResponses:{
      default:'Machine learning teaches computers to learn from data without being explicitly programmed. You show it thousands of examples, it finds patterns, then predicts on new data it\'s never seen. What would you like to explore?',
      'neural network':'A neural network is layers of mathematical functions loosely inspired by the brain. Each layer transforms data, learning increasingly abstract features. Input layer → Hidden layers → Output layer. "Deep" learning = many hidden layers.',
      'overfitting':'Overfitting is when a model memorizes training data instead of generalizing. It scores 99% on training data but poorly on new data. Solutions: more training data, regularization (dropout, L1/L2), simpler architecture, early stopping.',
      'gradient descent':'Gradient descent adjusts model weights to minimize the loss function. It calculates the gradient (direction of steepest increase) and takes a small step opposite to it. Learning rate = step size. Too large → unstable; too small → slow.',
      'backpropagation':'Backpropagation computes how much each weight contributed to the prediction error. It applies the chain rule of calculus, propagating error gradients from the output layer backward through all layers. It tells gradient descent exactly how to update each weight.',
      'transformer':'Transformers (powering GPT, BERT, Gemini) use "self-attention" to weigh the importance of different words when processing text. Unlike RNNs, they process all tokens in parallel. This architecture revolutionized NLP in 2017 (the "Attention Is All You Need" paper).',
      'llm':'Large Language Models (GPT-4, Gemini, Claude) are transformers trained on massive text corpora to predict the next token. Through this simple task, they learn grammar, facts, reasoning, and code. Fine-tuning and RLHF align them to follow instructions helpfully.',
    },
    suggestedQuestions:['What is a neural network?','What is overfitting?','What is gradient descent?','How do LLMs work?'],
  },

  git: {
    id:'git', title:'How Git Works', subtitle:'Version Control System',
    category:'devops', categoryLabel:'DevOps', icon:'🌿',
    color:'#F97316', gradient:'linear-gradient(135deg,#F97316,#DC2626)',
    difficulty:'Beginner', duration:'8 min',
    tags:['git','version control','github','commit','branch','merge','repository','push','pull'],
    description:'Master how code flows from your editor to a shared repository — the foundation of teamwork',
    nodes:[
      {id:'wd',    label:'Working Directory',icon:'📁', x:80,  y:185, color:'#6B7280', description:'Your working directory is where you edit files. Changes here are "unstaged" — Git sees them but isn\'t tracking them yet. Run git status to see what\'s changed.'},
      {id:'stage', label:'Staging Area',     icon:'📋', x:255, y:185, color:'#F59E0B', description:'The staging area (index) is your preparation zone. You choose exactly which changes to include in the next commit. git add moves changes here.'},
      {id:'local', label:'Local Repository', icon:'💾', x:440, y:185, color:'#7C3AED', description:'Your local repo (.git folder) stores the full commit history. git commit permanently saves the staged snapshot. Each commit gets a unique SHA hash.'},
      {id:'remote',label:'Remote Repository',icon:'☁️', x:620, y:185, color:'#06B6D4', description:'The remote repo (GitHub, GitLab) is the shared version. git push uploads your commits; git pull downloads others\' changes. This is how teams collaborate.'},
      {id:'branch',label:'Feature Branch',  icon:'🌿', x:440, y:335, color:'#10B981', description:'Branches let you work on features without touching main code. A branch is just a pointer to a commit — creating one is instantaneous. Merge when ready.'},
    ],
    edges:[
      {id:'e1',from:'wd',    to:'stage', label:'git add',          color:'#F59E0B',curve:0},
      {id:'e2',from:'stage', to:'local', label:'git commit',       color:'#7C3AED',curve:0},
      {id:'e3',from:'local', to:'remote',label:'git push',         color:'#06B6D4',curve:-20},
      {id:'e4',from:'remote',to:'local', label:'git pull/fetch',   color:'#10B981',curve:20},
      {id:'e5',from:'local', to:'branch',label:'git checkout -b',  color:'#10B981',curve:0},
      {id:'e6',from:'branch',to:'local', label:'git merge',        color:'#EC4899',curve:0},
    ],
    steps:[
      {id:1,title:'The Working Directory',
       desc:'When you create or edit a file, changes live in the Working Directory. They\'re "untracked" or "modified" — Git sees them but hasn\'t committed to tracking them. git status shows you everything that\'s changed.',
       activeNodes:['wd'],activeEdges:[],focus:'wd',
       fact:'💡 Git tracks SNAPSHOTS, not deltas. Every commit is a complete snapshot of your entire project at that point in time.'},
      {id:2,title:'Staging with git add',
       desc:'"git add file.js" moves changes to the staging area. This is your curation step — you pick exactly what goes into the next commit. You can stage some files and leave others unstaged.',
       activeNodes:['wd','stage'],activeEdges:['e1'],focus:'stage',
       fact:'🎯 Pro tip: "git add -p" lets you stage individual lines (hunks) within a file — surgically precise commits!'},
      {id:3,title:'Committing with git commit',
       desc:'"git commit -m \'Add login feature\'" permanently saves the staged snapshot. Each commit gets a unique 40-character SHA hash. Commits are immutable — they can\'t be changed, only reverted. The .git folder is your database.',
       activeNodes:['wd','stage','local'],activeEdges:['e1','e2'],focus:'local',
       fact:'📸 Git can reconstruct ANY version of your project from its commit history. Every commit is an insurance policy.'},
      {id:4,title:'Feature Branches',
       desc:'"git checkout -b feature/login" creates a new branch. Work happens here safely without affecting main. A branch is just a 41-byte file containing a commit hash — creating branches is nearly free!',
       activeNodes:['wd','stage','local','branch'],activeEdges:['e1','e2','e5','e6'],focus:'branch',
       fact:'🌿 git merge integrates changes. If the same lines were edited in both branches: merge conflict! You manually resolve which version to keep.'},
      {id:5,title:'Sharing: push & pull',
       desc:'"git push" uploads your commits to the remote (GitHub). Teammates git pull to get your changes. This is the collaboration model — everyone has a complete local copy; GitHub is the shared truth.',
       activeNodes:['wd','stage','local','remote','branch'],activeEdges:['e1','e2','e3','e4','e5','e6'],focus:'remote',
       fact:'🤝 Pull Requests (PRs) on GitHub are requests to merge your branch, with a built-in code review process before merging.'},
    ],
    chatResponses:{
      default:'Git is a distributed version control system. It tracks code changes, enables branches for isolated work, and syncs via remote repos. Core flow: edit → git add → git commit → git push. What do you want to know?',
      'commit':'A commit is a snapshot of your staged changes, permanently stored in .git. It contains: changed files, a commit message, a reference to the parent commit, and metadata (author, timestamp). Identified by a unique SHA hash like "a1b2c3d4..."',
      'branch':'A branch is a lightweight pointer to a commit. git checkout -b feature creates one. You commit on it without touching main. git merge feature brings those commits into main. git branch -d feature deletes it after merging.',
      'merge':'Merging integrates changes from one branch into another. If changes don\'t overlap → automatic fast-forward or merge commit. If the same lines were changed in both branches → merge conflict. You open the file, pick which version to keep, git add, git commit.',
      'rebase':'git rebase replays your commits on top of another branch, creating a linear history. Unlike merge (adds a merge commit), rebase makes it look like you branched from the latest commit. Cleaner history, but rewrites commit hashes — never rebase public branches!',
      'pull request':'A Pull Request (PR/MR) is a proposal to merge your branch into main. It shows a diff, allows discussion, requires code review approval. Once approved, the branch is merged. It\'s the core workflow on GitHub/GitLab for team development.',
      'gitignore':'.gitignore is a file listing patterns of files Git should ignore. Examples: node_modules/, *.log, .env, build/. Ignored files won\'t appear in git status or be committed. Crucial for keeping repos clean and avoiding committing secrets.',
    },
    suggestedQuestions:['What is a commit?','How do branches work?','What is a merge conflict?','What is rebasing?'],
  },

  api: {
    id:'api', title:'What is an API?', subtitle:'Application Programming Interface',
    category:'web', categoryLabel:'Web Dev', icon:'🔌',
    color:'#EC4899', gradient:'linear-gradient(135deg,#EC4899,#7C3AED)',
    difficulty:'Beginner', duration:'7 min',
    tags:['api','rest','json','endpoint','request','web','backend','integration','graphql'],
    description:'Learn how applications talk to each other — the universal language of the internet',
    nodes:[
      {id:'app',     label:'Your App',      icon:'📱', x:90,  y:185, color:'#7C3AED', description:'Your application — website, mobile app, or any software — that needs data or functionality from an external service. The API is how it asks.'},
      {id:'auth',    label:'Auth Layer',    icon:'🔑', x:300, y:80,  color:'#F59E0B', description:'APIs use authentication to control access. Common methods: API Keys (token in header), OAuth 2.0 (delegated access), JWT (signed, self-contained tokens). Never expose keys in frontend code!'},
      {id:'api',     label:'API Layer',     icon:'🔌', x:300, y:185, color:'#EC4899', description:'The API is the defined interface — a set of endpoints with rules for requests and responses. It\'s the contract between client and server. REST, GraphQL, and gRPC are common styles.'},
      {id:'service', label:'Backend Service',icon:'⚙️',x:520, y:185, color:'#10B981', description:'The backend processes the validated request, applies business logic, and returns a result. Could be a weather service, payment processor, or social media platform.'},
      {id:'db',      label:'Database',      icon:'🗄️', x:680, y:305, color:'#6B7280', description:'Data is often fetched from or written to a database based on the API request. The database holds all persistent state.'},
      {id:'resp',    label:'JSON Response', icon:'📄', x:90,  y:340, color:'#06B6D4', description:'APIs respond with structured data — usually JSON (JavaScript Object Notation). Your app parses this and displays it to users. {"temp": 22, "city": "New York"}'},
    ],
    edges:[
      {id:'e1',from:'app',    to:'auth',   label:'API Key / Token',                color:'#F59E0B',curve:-30},
      {id:'e2',from:'app',    to:'api',    label:'GET /weather?city=NY',            color:'#7C3AED',curve:0},
      {id:'e3',from:'api',    to:'service',label:'validated request',              color:'#EC4899',curve:0},
      {id:'e4',from:'service',to:'db',     label:'query data',                     color:'#10B981',curve:0},
      {id:'e5',from:'db',     to:'service',label:'return rows',                    color:'#6B7280',curve:0},
      {id:'e6',from:'service',to:'resp',   label:'{"temp":22,"city":"NY"}',        color:'#06B6D4',curve:0},
      {id:'e7',from:'resp',   to:'app',    label:'render data',                    color:'#7C3AED',curve:0},
    ],
    steps:[
      {id:1,title:'What is an API?',
       desc:'API = Application Programming Interface. It\'s a defined way for apps to talk to each other. Like a restaurant: you (app) use the menu (API) to order; you don\'t enter the kitchen (backend). The API is the menu + waiter.',
       activeNodes:['app'],activeEdges:[],focus:'app',
       fact:'💡 APIs power everything: Google login on websites, Stripe payments, Google Maps embeds — all APIs!'},
      {id:2,title:'Authentication — Proving Identity',
       desc:'Most APIs require authentication. You send an API key or token in the request header. The API checks: "Is this an authorized caller?" Only then does it proceed. This prevents abuse and enables usage tracking.',
       activeNodes:['app','auth','api'],activeEdges:['e1','e2'],focus:'auth',
       fact:'🔑 NEVER put API keys in frontend code (it\'s visible to anyone!). Always store them in server-side environment variables.'},
      {id:3,title:'Making an API Request',
       desc:'Your app sends an HTTP request to an API endpoint: "GET https://api.weather.com/v1/current?city=NY". The method (GET, POST, PUT, DELETE) tells the API what to do. The URL path identifies the resource.',
       activeNodes:['app','auth','api','service'],activeEdges:['e1','e2','e3'],focus:'api',
       fact:'🌐 REST APIs are stateless — each request contains everything needed. The server doesn\'t remember previous requests.'},
      {id:4,title:'Backend Processing',
       desc:'The service validates your request, applies business logic, and often queries a database. For a weather API: fetch real-time sensor data, run calculations, format results. This all happens server-side in milliseconds.',
       activeNodes:['app','auth','api','service','db'],activeEdges:['e1','e2','e3','e4','e5'],focus:'service',
       fact:'⚡ Good APIs respond in <200ms. Slow APIs frustrate users and affect app quality. Response time is a key metric.'},
      {id:5,title:'The JSON Response',
       desc:'The API returns a JSON response: {"temperature": 22, "city": "New York", "unit": "celsius", "humidity": 65}. Your app parses this structured data and displays it beautifully. JSON is the universal language of APIs.',
       activeNodes:['app','auth','api','service','db','resp'],activeEdges:['e1','e2','e3','e4','e5','e6','e7'],focus:'resp',
       fact:'📄 JSON (JavaScript Object Notation) is readable by both humans and machines, and supported by every programming language.'},
    ],
    chatResponses:{
      default:'An API (Application Programming Interface) is a set of rules for how apps communicate. When your weather app shows today\'s forecast, it\'s using a weather API. APIs make the internet\'s ecosystem of connected services possible. What would you like to know?',
      'rest':'REST (REpresentational State Transfer) is the most common API style. REST APIs use HTTP methods on URL endpoints. Stateless — each request is self-contained. Resources are nouns: GET /users, POST /users, DELETE /users/42. Response is usually JSON.',
      'json':'JSON (JavaScript Object Notation) is the standard data format. {"name":"Alice","age":30,"scores":[95,87,92]}. It supports strings, numbers, booleans, null, arrays, and nested objects. Every major language has JSON parsing built in.',
      'endpoint':'An API endpoint is a specific URL + method that performs one operation. GET /users → list all users. GET /users/42 → get user #42. POST /users → create a new user. DELETE /users/42 → delete user #42. Each endpoint = one well-defined action.',
      'graphql':'GraphQL is an alternative to REST. One endpoint, you specify exactly what data you need in your query. Avoids over-fetching (getting too much data) and under-fetching (needing multiple requests). Used by GitHub, Shopify, Facebook.',
      'rate limit':'Rate limiting caps how many API requests you can make in a time period (e.g., 100 req/min). Exceeding it returns HTTP 429 Too Many Requests. APIs use it to prevent abuse and ensure fair usage. Paid tiers usually have higher limits.',
      'webhook':'A webhook is a "reverse API" — instead of you polling for updates, the service calls YOUR endpoint when something happens. Example: Stripe sends a webhook to your server when a payment succeeds. Event-driven, much more efficient than polling.',
    },
    suggestedQuestions:['What is REST?','What is JSON?','What is an endpoint?','What is GraphQL?'],
  },

  cryptography: {
    id:'cryptography', title:'Public Key Cryptography', subtitle:'How HTTPS & Digital Signatures Work',
    category:'security', categoryLabel:'Security', icon:'🔐',
    color:'#EF4444', gradient:'linear-gradient(135deg,#EF4444,#DC2626)',
    difficulty:'Advanced', duration:'12 min',
    tags:['cryptography','encryption','public key','private key','https','ssl','rsa','digital signature','security'],
    description:'Understand the math behind HTTPS, digital signatures, and why the internet is secure',
    nodes:[
      {id:'alice',     label:'Alice (Sender)',  icon:'👩', x:100, y:175, color:'#7C3AED', description:'Alice wants to send a secret message to Bob over the internet. Anyone can intercept network traffic — so she needs to encrypt it in a way that only Bob can decrypt.'},
      {id:'alice_key', label:"Alice's Keys",   icon:'🗝️', x:100, y:330, color:'#A855F7', description:"Alice has a key pair: a public key (shared with the world) and a private key (secret, never shared). Data encrypted with one key can ONLY be decrypted with the other."},
      {id:'encrypted', label:'Encrypted Msg',  icon:'🔒', x:390, y:175, color:'#EF4444', description:'The encrypted ciphertext is unreadable gibberish to anyone without the right key. Even with the world\'s most powerful computers, breaking AES-256 would take longer than the age of the universe.'},
      {id:'bob',       label:'Bob (Receiver)', icon:'👨', x:680, y:175, color:'#06B6D4', description:"Bob receives Alice's encrypted message. Only his private key can decrypt it. Even Alice can't decrypt her own message now — the encryption is asymmetric."},
      {id:'bob_key',   label:"Bob's Keys",    icon:'🗝️', x:680, y:330, color:'#0284C7', description:"Bob's public key is freely distributed — Alice uses it to encrypt. Bob's private key is his secret — only he can decrypt. This asymmetry solves the key distribution problem!"},
    ],
    edges:[
      {id:'e1',from:'bob_key',  to:'alice',    label:"Bob's public key (shared freely)", color:'#06B6D4',curve:-25},
      {id:'e2',from:'alice',    to:'encrypted',label:"encrypt with Bob's public key",    color:'#7C3AED',curve:-18},
      {id:'e3',from:'encrypted',to:'bob',      label:'send over the internet',           color:'#EF4444',curve:-18},
      {id:'e4',from:'bob_key',  to:'bob',      label:"decrypt with Bob's private key",   color:'#0284C7',curve:18},
      {id:'e5',from:'alice_key',to:'bob',      label:'digital signature (proves sender)',color:'#A855F7',curve:25},
    ],
    steps:[
      {id:1,title:'The Problem: Secure Communication',
       desc:'Alice wants to send a secret to Bob. Anyone can intercept internet packets. Symmetric encryption (same key for encrypt/decrypt) requires sharing the key first — but how do you share a key securely? That\'s the key exchange problem.',
       activeNodes:['alice','bob'],activeEdges:[],focus:'alice',
       fact:'🤔 Before public key crypto (1976), every pair of communicating parties needed a pre-shared secret key. Impractical for the internet scale.'},
      {id:2,title:'Key Pairs — Public & Private',
       desc:'The breakthrough: each person generates a KEY PAIR. A public key (share with the world — post it on your website!) and a private key (absolutely secret — never share). Data encrypted with one can ONLY be decrypted with the other.',
       activeNodes:['alice','bob','alice_key','bob_key'],activeEdges:[],focus:'bob_key',
       fact:'🔐 RSA relies on the difficulty of factoring large prime products. Given n=p×q, finding p and q from n alone is computationally infeasible for 2048-bit keys.'},
      {id:3,title:"Encrypting with Bob's Public Key",
       desc:"Alice gets Bob's public key (it's public — that's fine!). She encrypts her message using it. Now only Bob's private key can decrypt it. Even Alice herself can no longer decrypt the message. This is asymmetric encryption.",
       activeNodes:['alice','bob','alice_key','bob_key','encrypted'],activeEdges:['e1','e2'],focus:'encrypted',
       fact:"⚡ In practice, HTTPS uses public key crypto ONLY to exchange a temporary symmetric key (AES), then switches to fast symmetric encryption for the actual data."},
      {id:4,title:'Only Bob Can Decrypt',
       desc:"The encrypted message travels across the internet. Hackers can intercept it — all they see is unreadable ciphertext. When Bob receives it, he uses his private key to decrypt and read Alice's original message. 🎉",
       activeNodes:['alice','bob','alice_key','bob_key','encrypted'],activeEdges:['e1','e2','e3','e4'],focus:'bob',
       fact:'🛡️ AES-256 (used in HTTPS) is so strong that brute-forcing it would take longer than the age of the universe, even with all computing power on Earth.'},
      {id:5,title:'Digital Signatures — Proving Identity',
       desc:"There's another trick: Alice signs a message with her PRIVATE key. Anyone with her PUBLIC key can verify the signature — proving Alice sent it and it wasn't tampered with. This is how SSL certificates, code signing, and GPG work.",
       activeNodes:['alice','bob','alice_key','bob_key','encrypted'],activeEdges:['e1','e2','e3','e4','e5'],focus:'alice_key',
       fact:'✍️ HTTPS padlock = the website proved its identity with a digital certificate signed by a trusted Certificate Authority (CA) like Let\'s Encrypt.'},
    ],
    chatResponses:{
      default:"Public key cryptography uses mathematically linked key pairs. A public key (shared freely) encrypts data; only the private key (kept secret) can decrypt it. This solves the key distribution problem that plagued symmetric cryptography. What would you like to explore?",
      'https':"HTTPS = HTTP + TLS. During the TLS handshake: (1) Server sends its certificate (public key + CA signature), (2) Browser verifies the certificate, (3) They agree on a shared symmetric key using public key crypto, (4) All subsequent data uses fast AES symmetric encryption.",
      'rsa':"RSA is based on the mathematical difficulty of factoring large numbers. You pick two primes p and q, compute n=p×q. n is your public modulus. Given only n, finding p and q is computationally infeasible for large primes. RSA key sizes: 2048-bit minimum, 4096-bit for paranoid security.",
      'symmetric':"Symmetric encryption uses ONE key for both encrypting and decrypting (e.g., AES). It's very fast. Problem: how do you securely share the key? Asymmetric (public key) crypto solves this. HTTPS uses both: asymmetric to exchange a symmetric key, then symmetric for speed.",
      'certificate':"A digital certificate binds a public key to an identity (domain name). It's signed by a Certificate Authority (CA) like Let's Encrypt. Your browser trusts CAs built into it. If a certificate is valid and CA-signed, your browser shows the padlock.",
      'aes':"AES (Advanced Encryption Standard) is the symmetric cipher used in HTTPS for actual data encryption. AES-256 uses a 256-bit key and 14 rounds of transformation. It's extremely fast in hardware. The NSA uses AES-256 for top-secret data. It's effectively unbreakable.",
      'quantum':"Quantum computers threaten RSA and ECC by solving factoring/discrete log efficiently (Shor's algorithm). Post-quantum cryptography (CRYSTALS-Kyber, CRYSTALS-Dilithium) uses problems quantum computers can't solve efficiently. NIST standardized these in 2024.",
    },
    suggestedQuestions:['How does HTTPS work?','What is RSA?','Symmetric vs Asymmetric?','What is a digital certificate?'],
  },
};

// ════════════════════════════════════════════════════
// STATE
// ════════════════════════════════════════════════════
const state = {
  currentTopicId: null,
  currentStep: 0,
  visitedSteps: new Set(),
};

// ════════════════════════════════════════════════════
// UTILITIES
// ════════════════════════════════════════════════════
function hexToRgba(hex, a) {
  const r = parseInt(hex.slice(1,3),16), g = parseInt(hex.slice(3,5),16), b = parseInt(hex.slice(5,7),16);
  return `rgba(${r},${g},${b},${a})`;
}
function clampText(str, max) { return str.length > max ? str.slice(0,max-1)+'…' : str; }

const MARKER_MAP = {
  '#7C3AED':'arr-purple','#A855F7':'arr-purple','#6D28D9':'arr-purple','#5B21B6':'arr-purple',
  '#06B6D4':'arr-cyan','#0284C7':'arr-cyan',
  '#10B981':'arr-green','#059669':'arr-green',
  '#F59E0B':'arr-amber','#D97706':'arr-amber',
  '#EC4899':'arr-pink',
  '#EF4444':'arr-red','#DC2626':'arr-red',
  '#F97316':'arr-orange',
  '#6B7280':'arr-gray',
};
function markerFor(color) { return MARKER_MAP[color] || 'arr-gray'; }

// ════════════════════════════════════════════════════
// SEARCH & SCORING
// ════════════════════════════════════════════════════
function scoreTopic(topic, q) {
  if (!q) return 1;
  const words = q.split(/\s+/).filter(w => w.length > 1);
  let score = 0;
  const title = topic.title.toLowerCase();
  const sub   = topic.subtitle.toLowerCase();
  if (title === q) score += 100;
  else if (title.includes(q)) score += 80;
  topic.tags.forEach(tag => {
    if (tag === q) score += 70;
    else if (tag.includes(q) || q.includes(tag)) score += 50;
    else words.forEach(w => { if (w.length > 2 && (tag.includes(w) || w.includes(tag))) score += 25; });
  });
  if (sub.includes(q)) score += 35;
  words.forEach(w => { if (w.length > 2 && sub.includes(w)) score += 15; });
  return score;
}

function searchTopics(raw) {
  const q = raw.toLowerCase().trim();
  if (!q) return Object.values(TOPICS);
  return Object.values(TOPICS)
    .map(t => ({ t, s: scoreTopic(t, q) }))
    .filter(x => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .map(x => x.t);
}

function showSearchDropdown(inputEl, dropEl, query) {
  if (!query.trim()) { dropEl.innerHTML = ''; return; }
  const results = searchTopics(query).slice(0, 5);
  if (!results.length) { dropEl.innerHTML = ''; return; }
  dropEl.innerHTML = results.map(t => `
    <div class="s-option" data-topic="${t.id}">
      <span class="s-opt-icon">${t.icon}</span>
      <div class="s-opt-info">
        <div class="s-opt-title">${t.title}</div>
        <div class="s-opt-cat">${t.categoryLabel}</div>
      </div>
    </div>`).join('');
  dropEl.querySelectorAll('.s-option').forEach(el => {
    el.addEventListener('click', () => {
      dropEl.innerHTML = '';
      inputEl.value = '';
      loadTopic(el.dataset.topic);
    });
  });
}

// ════════════════════════════════════════════════════
// HOME SCREEN
// ════════════════════════════════════════════════════
let activeFilter = 'all';

function renderTopicCards(cat = 'all') {
  activeFilter = cat;
  const grid = document.getElementById('topics-grid');
  grid.innerHTML = '';
  const list = cat === 'all' ? Object.values(TOPICS) : Object.values(TOPICS).filter(t => t.category === cat);
  list.forEach((topic, i) => {
    const el = document.createElement('div');
    el.className = 'topic-card';
    el.style.cssText = `--c-color:${topic.color};--c-bg:${hexToRgba(topic.color,.1)};--c-border:${hexToRgba(topic.color,.22)};animation-delay:${i*0.06}s`;
    el.innerHTML = `
      <div class="card-top">
        <div class="card-icon">${topic.icon}</div>
        <span class="card-cat">${topic.categoryLabel}</span>
      </div>
      <div class="card-title">${topic.title}</div>
      <div class="card-desc">${topic.description}</div>
      <div class="card-foot">
        <div class="card-badges">
          <span class="card-badge">📊 ${topic.difficulty}</span>
          <span class="card-badge">⏱ ${topic.duration}</span>
        </div>
        <span class="card-cta">Start Learning →</span>
      </div>`;
    el.addEventListener('click', () => loadTopic(topic.id));
    grid.appendChild(el);
  });
}

// ════════════════════════════════════════════════════
// DIAGRAM ENGINE
// ════════════════════════════════════════════════════
const NODE_W = 65, NODE_H = 28; // half-dimensions

function getConnectionPts(from, to) {
  const dx = to.x - from.x, dy = to.y - from.y;
  const adx = Math.abs(dx), ady = Math.abs(dy);
  let sx, sy, ex, ey;
  if (adx > ady * 1.3) {
    sx = from.x + Math.sign(dx)*NODE_W; sy = from.y;
    ex = to.x - Math.sign(dx)*NODE_W;   ey = to.y;
  } else if (ady > adx * 1.3) {
    sx = from.x; sy = from.y + Math.sign(dy)*NODE_H;
    ex = to.x;   ey = to.y - Math.sign(dy)*NODE_H;
  } else {
    sx = from.x + Math.sign(dx)*NODE_W; sy = from.y + Math.sign(dy)*NODE_H*.5;
    ex = to.x - Math.sign(dx)*NODE_W;   ey = to.y - Math.sign(dy)*NODE_H*.5;
  }
  return {sx,sy,ex,ey};
}

function curvePath(sx,sy,ex,ey,curve=0) {
  const dx=ex-sx, dy=ey-sy, len=Math.sqrt(dx*dx+dy*dy)||1;
  const px=-dy/len, py=dx/len; // perpendicular unit vector
  const mx=(sx+ex)/2, my=(sy+ey)/2;
  const cx1=mx+px*curve+dx*.06, cy1=my+py*curve+dy*.06;
  const cx2=mx+px*curve-dx*.06, cy2=my+py*curve-dy*.06;
  return `M${sx.toFixed(1)} ${sy.toFixed(1)} C${cx1.toFixed(1)} ${cy1.toFixed(1)} ${cx2.toFixed(1)} ${cy2.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
}

function svgEl(tag, attrs={}) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  Object.entries(attrs).forEach(([k,v]) => el.setAttribute(k,v));
  return el;
}

function renderDiagram(topic, stepIdx) {
  const gEdges   = document.getElementById('g-edges');
  const gElabels = document.getElementById('g-elabels');
  const gNodes   = document.getElementById('g-nodes');
  const gParticles = document.getElementById('g-particles');
  gEdges.innerHTML = gElabels.innerHTML = gNodes.innerHTML = gParticles.innerHTML = '';

  const step = topic.steps[stepIdx];
  const activeNodes = new Set(step.activeNodes);
  const activeEdges = new Set(step.activeEdges);
  const nodeMap = Object.fromEntries(topic.nodes.map(n => [n.id, n]));

  // ── Draw edges first ──
  topic.edges.forEach(edge => {
    const fn = nodeMap[edge.from], tn = nodeMap[edge.to];
    if (!fn || !tn) return;
    const {sx,sy,ex,ey} = getConnectionPts(fn,tn);
    const d = curvePath(sx,sy,ex,ey,edge.curve||0);
    const isActive = activeEdges.has(edge.id);

    const path = svgEl('path', {
      id: `path-${edge.id}`, d,
      class: `sedge${isActive?' active':''}`,
      stroke: isActive ? edge.color : '#2D333B',
      'marker-end': isActive ? `url(#${markerFor(edge.color)})` : '',
    });
    gEdges.appendChild(path);

    // Edge label (only when active)
    if (isActive && edge.label) {
      const mx = (sx+ex)/2, my = (sy+ey)/2;
      const txt = clampText(edge.label, 24);
      const bg = svgEl('rect', {
        x: mx-txt.length*3.1, y: my-9, width: txt.length*6.2+4, height: 16,
        fill: '#161B22', 'fill-opacity':'.88', rx:'4', class:'selabel-bg'
      });
      const label = svgEl('text', { x:mx, y:my+1, class:'selabel active', fill:'#9CA3AF' });
      label.textContent = txt;
      gElabels.appendChild(bg);
      gElabels.appendChild(label);
    }

    // Animated particle
    if (isActive) {
      [0, 1.2].forEach(delay => {
        const circle = svgEl('circle', { r:'4', fill:edge.color, opacity:'.85' });
        const motion = document.createElementNS('http://www.w3.org/2000/svg','animateMotion');
        motion.setAttribute('dur','2.2s');
        motion.setAttribute('repeatCount','indefinite');
        motion.setAttribute('begin', `${delay}s`);
        const mpath = document.createElementNS('http://www.w3.org/2000/svg','mpath');
        mpath.setAttribute('href', `#path-${edge.id}`);
        mpath.setAttributeNS('http://www.w3.org/1999/xlink','xlink:href',`#path-${edge.id}`);
        motion.appendChild(mpath);
        circle.appendChild(motion);
        gParticles.appendChild(circle);
      });
    }
  });

  // ── Draw nodes ──
  topic.nodes.forEach(node => {
    const isActive = activeNodes.has(node.id);
    const isFocus  = node.id === step.focus;

    const g = svgEl('g', { class:`snode${isActive?' active':''}${isFocus?' focus':''}`, id:`snode-${node.id}`, transform:`translate(${node.x},${node.y})` });

    const rect = svgEl('rect', {
      x:-NODE_W, y:-NODE_H, width:NODE_W*2, height:NODE_H*2, rx:'10', class:'nrect',
      fill: isActive ? hexToRgba(node.color, isFocus?0.22:0.13) : '#21262D',
      stroke: isActive ? node.color : '#30363D',
      'stroke-width': isFocus ? '2.5' : isActive ? '2' : '1.5',
    });
    g.appendChild(rect);

    const icon = svgEl('text', { x:'0', y:'-8', class:'nicon', opacity: isActive?'1':'0.35' });
    icon.textContent = node.icon;
    g.appendChild(icon);

    const lbl = svgEl('text', { x:'0', y:'14', class:'nlabel', fill: isActive?'#E6EDF3':'#6B7280' });
    lbl.textContent = clampText(node.label, 18);
    g.appendChild(lbl);

    if (isFocus) g.style.filter = `drop-shadow(0 0 14px ${node.color})`;
    else if (isActive) g.style.filter = `drop-shadow(0 0 6px ${hexToRgba(node.color,.6)})`;

    g.style.opacity = isActive ? '1' : '0.35';
    g.addEventListener('click', () => showNodePanel(node));
    gNodes.appendChild(g);
  });
}

function showNodePanel(node) {
  document.getElementById('np-icon').textContent  = node.icon;
  document.getElementById('np-title').textContent = node.label;
  document.getElementById('np-desc').textContent  = node.description;
  document.getElementById('node-panel').classList.remove('hidden');
}

// ════════════════════════════════════════════════════
// STEP NAVIGATION
// ════════════════════════════════════════════════════
function goToStep(idx) {
  const topic = TOPICS[state.currentTopicId];
  if (!topic || idx < 0 || idx >= topic.steps.length) return;
  state.currentStep = idx;
  state.visitedSteps.add(idx);

  const step = topic.steps[idx];
  const total = topic.steps.length;

  // Animate step card
  const card = document.getElementById('step-card');
  card.style.animation = 'none'; void card.offsetWidth; card.style.animation = '';

  document.getElementById('step-tag').textContent  = `Step ${idx+1}`;
  document.getElementById('step-title').textContent = step.title;
  document.getElementById('step-desc').textContent  = step.desc;
  document.getElementById('step-fact').textContent  = step.fact;

  // Progress bar & label
  const pct = ((idx+1)/total)*100;
  document.getElementById('l-prog-fill').style.width = `${pct}%`;
  document.getElementById('l-progress-txt').textContent = `Step ${idx+1} of ${total}`;

  // Dots
  const dotsEl = document.getElementById('step-dots');
  dotsEl.innerHTML = '';
  for (let i=0; i<total; i++) {
    const dot = document.createElement('div');
    dot.className = `sdot${i===idx?' active':i<idx?' done':''}`;
    dot.addEventListener('click', () => goToStep(i));
    dotsEl.appendChild(dot);
  }

  // Outline
  document.querySelectorAll('.ol-item').forEach((el, i) => {
    el.classList.toggle('active', i===idx);
    el.classList.toggle('done', i<idx);
    const num = el.querySelector('.ol-num');
    if (i < idx) num.textContent = '✓';
    else num.textContent = i+1;
  });

  // Buttons
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  prevBtn.disabled = idx === 0;

  if (idx === total-1) {
    nextBtn.innerHTML = '🎉 Complete!';
    nextBtn.style.background = 'linear-gradient(135deg,#10B981,#059669)';
    nextBtn.onclick = () => showHome();
  } else {
    nextBtn.innerHTML = `Next <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="15" height="15"><path d="M9 18l6-6-6-6"/></svg>`;
    nextBtn.style.background = '';
    nextBtn.onclick = () => goToStep(state.currentStep+1);
  }

  // Stats
  document.getElementById('ol-stats').textContent =
    `${state.visitedSteps.size} of ${total} steps explored`;

  // Render diagram
  renderDiagram(topic, idx);
}

// ════════════════════════════════════════════════════
// LOAD TOPIC
// ════════════════════════════════════════════════════
function loadTopic(topicId) {
  const topic = TOPICS[topicId];
  if (!topic) { showNotFound(topicId); return; }

  state.currentTopicId = topicId;
  state.currentStep = 0;
  state.visitedSteps = new Set([0]);

  // Switch screens
  document.getElementById('home-screen').style.display = 'none';
  const ls = document.getElementById('learn-screen');
  ls.classList.remove('hidden');

  // Populate nav
  document.getElementById('l-icon').textContent = topic.icon;
  document.getElementById('l-title').textContent = topic.title;
  document.getElementById('l-sub').textContent   = topic.subtitle;

  // Outline
  document.getElementById('ol-icon').textContent = topic.icon;
  document.getElementById('ol-name').textContent = topic.title;
  document.getElementById('ol-diff').textContent = `📊 ${topic.difficulty}`;
  document.getElementById('ol-dur').textContent  = `⏱ ${topic.duration}`;
  const olSteps = document.getElementById('ol-steps');
  olSteps.innerHTML = '';
  topic.steps.forEach((step,i) => {
    const item = document.createElement('div');
    item.className = 'ol-item';
    item.innerHTML = `<div class="ol-num">${i+1}</div><div class="ol-label">${step.title}</div>`;
    item.addEventListener('click', () => goToStep(i));
    olSteps.appendChild(item);
  });

  // Reset chat
  initChat(topic);

  // Go to step 0
  goToStep(0);
}

function showHome() {
  state.currentTopicId = null;
  document.getElementById('learn-screen').classList.add('hidden');
  document.getElementById('home-screen').style.display = '';
  document.getElementById('node-panel').classList.add('hidden');
}

// ════════════════════════════════════════════════════
// CHAT SYSTEM
// ════════════════════════════════════════════════════
function initChat(topic) {
  const msgs = document.getElementById('chat-msgs');
  msgs.innerHTML = `<div class="msg ai"><div class="bubble">👋 Hi! I'm your visual tutor for <strong>${topic.title}</strong>. Ask me anything!</div><div class="msg-time">Just now</div></div>`;

  const sugg = document.getElementById('chat-sugg');
  sugg.innerHTML = `<div class="sugg-lbl">Suggested questions</div>` +
    topic.suggestedQuestions.map(q => `<button class="sugg-btn">${q}</button>`).join('');
  sugg.querySelectorAll('.sugg-btn').forEach(btn => {
    btn.addEventListener('click', () => sendChat(btn.textContent, topic));
  });

  document.getElementById('chat-in').value = '';
}

function getAIResponse(topic, userMsg) {
  const q = userMsg.toLowerCase();
  for (const [kw, resp] of Object.entries(topic.chatResponses)) {
    if (kw === 'default') continue;
    if (q.includes(kw)) return resp;
  }
  return topic.chatResponses.default;
}

function sendChat(text, topic) {
  if (!text.trim()) return;
  const msgs = document.getElementById('chat-msgs');

  // User message
  const userDiv = document.createElement('div');
  userDiv.className = 'msg user';
  userDiv.innerHTML = `<div class="bubble">${text}</div><div class="msg-time">Just now</div>`;
  msgs.appendChild(userDiv);
  msgs.scrollTop = msgs.scrollHeight;

  // Typing indicator
  const typingDiv = document.createElement('div');
  typingDiv.className = 'msg ai';
  typingDiv.innerHTML = `<div class="bubble" style="color:var(--muted)">Thinking…</div>`;
  msgs.appendChild(typingDiv);
  msgs.scrollTop = msgs.scrollHeight;

  setTimeout(() => {
    typingDiv.querySelector('.bubble').innerHTML = getAIResponse(topic, text);
    typingDiv.querySelector('.bubble').style.color = '';
    msgs.scrollTop = msgs.scrollHeight;
  }, 600 + Math.random()*400);

  document.getElementById('chat-in').value = '';
}

// ════════════════════════════════════════════════════
// NOT FOUND
// ════════════════════════════════════════════════════
function showNotFound(query) {
  const overlay = document.getElementById('nf-overlay');
  document.getElementById('nf-desc').textContent =
    `We don't have a visual lesson for "${query}" yet — but here are some related topics you can explore right now:`;
  const sugg = document.getElementById('nf-sugg');
  const closest = Object.values(TOPICS).slice(0, 4);
  sugg.innerHTML = closest.map(t =>
    `<button class="nf-chip" data-topic="${t.id}">${t.icon} ${t.title}</button>`).join('');
  sugg.querySelectorAll('.nf-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      overlay.classList.add('hidden');
      loadTopic(btn.dataset.topic);
    });
  });
  overlay.classList.remove('hidden');
}

// ════════════════════════════════════════════════════
// EVENT LISTENERS
// ════════════════════════════════════════════════════
function initEventListeners() {
  // Nav search
  const navInput = document.getElementById('nav-search-input');
  const navDrop  = document.getElementById('nav-drop');
  navInput.addEventListener('input', () => showSearchDropdown(navInput, navDrop, navInput.value));
  navInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const results = searchTopics(navInput.value);
      navDrop.innerHTML = '';
      if (results.length) loadTopic(results[0].id);
      else showNotFound(navInput.value);
    }
  });
  document.addEventListener('click', e => {
    if (!navInput.contains(e.target)) navDrop.innerHTML = '';
  });

  // Hero search
  const heroInput = document.getElementById('hero-input');
  const heroBtn   = document.getElementById('hero-btn');
  const doHeroSearch = () => {
    const q = heroInput.value.trim();
    if (!q) return;
    const results = searchTopics(q);
    if (results.length) loadTopic(results[0].id);
    else showNotFound(q);
  };
  heroBtn.addEventListener('click', doHeroSearch);
  heroInput.addEventListener('keydown', e => { if (e.key === 'Enter') doHeroSearch(); });

  // Quick chips
  document.querySelectorAll('.q-chip').forEach(btn => {
    btn.addEventListener('click', () => loadTopic(btn.dataset.topic));
  });

  // Category filters
  document.querySelectorAll('.f-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.f-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderTopicCards(btn.dataset.cat);
    });
  });

  // Back button
  document.getElementById('back-btn').addEventListener('click', showHome);

  // Prev / Next steps
  document.getElementById('prev-btn').addEventListener('click', () => goToStep(state.currentStep - 1));
  // next-btn onclick set dynamically in goToStep

  // Node panel close
  document.getElementById('node-panel-close').addEventListener('click', () => {
    document.getElementById('node-panel').classList.add('hidden');
  });

  // Chat send
  const chatIn   = document.getElementById('chat-in');
  const chatSend = document.getElementById('chat-send');
  const doSend   = () => {
    const topic = TOPICS[state.currentTopicId];
    if (topic) sendChat(chatIn.value, topic);
  };
  chatSend.addEventListener('click', doSend);
  chatIn.addEventListener('keydown', e => { if (e.key === 'Enter') doSend(); });

  // Not found close
  document.getElementById('nf-close').addEventListener('click', () => {
    document.getElementById('nf-overlay').classList.add('hidden');
  });
}

// ════════════════════════════════════════════════════
// INIT
// ════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  renderTopicCards('all');
  initEventListeners();
});
