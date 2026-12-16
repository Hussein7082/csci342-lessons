window.TIMINGS = {
 "intro": {
  "dur": 8.803,
  "marks": {
   "tcp": 2.434,
   "how": 5.7
  },
  "cues": [
   [
    0.1,
    "Module fourteen: the transport layer."
   ],
   [
    2.434,
    "Its two protocols, TCP and UDP, and how they carry data between applications."
   ]
  ]
 },
 "role": {
  "dur": 31.765,
  "marks": {
   "apps": 3.108,
   "logical": 9.957,
   "segment": 15.205,
   "header": 18.514,
   "mux": 20.376,
   "reasm": 25.341
  },
  "cues": [
   [
    0.1,
    "IP gets a packet from one host to another."
   ],
   [
    3.108,
    "But inside each host, many applications are talking at once: a browser, email, a chat."
   ],
   [
    9.957,
    "The transport layer gives them a logical link, application to application."
   ],
   [
    15.205,
    "It cuts each application's data into segments, adds a header to each one, and interleaves the segments of different conversations on the same network."
   ],
   [
    25.341,
    "At the other end, it reassembles each conversation and hands it to the right application."
   ]
  ]
 },
 "two": {
  "dur": 30.407,
  "marks": {
   "tcp": 2.318,
   "tcp2": 7.218,
   "udp": 14.044,
   "udp2": 17.589,
   "pick": 22.519
  },
  "cues": [
   [
    0.1,
    "The transport layer has two protocols."
   ],
   [
    2.318,
    "TCP is connection-oriented."
   ],
   [
    5.232,
    "It sets up a session first, numbers every segment, acknowledges what arrives, resends what is lost, and delivers it all in order."
   ],
   [
    14.044,
    "UDP is connectionless."
   ],
   [
    16.056,
    "It just sends datagrams, with no acknowledgments and no resending: best effort, but very little overhead."
   ],
   [
    22.519,
    "If every byte must arrive, in order, use TCP."
   ],
   [
    26.501,
    "If speed matters more than a lost piece, use UDP."
   ]
  ]
 },
 "q1": {
  "dur": 2.038,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    0.592,
    "TCP or UDP?"
   ]
  ]
 },
 "headers": {
  "dur": 28.447,
  "marks": {
   "tcp": 2.515,
   "ports": 5.836,
   "seq": 9.04,
   "flags": 12.512,
   "win": 17.922,
   "udp": 21.881,
   "udpf": 24.54
  },
  "cues": [
   [
    0.1,
    "You can see the difference in the headers."
   ],
   [
    2.515,
    "The TCP header is at least twenty bytes."
   ],
   [
    5.836,
    "It starts with the source and destination ports, then a sequence number and an acknowledgment number, the header length, and six control flags, such as SYN, ACK and FIN, then a window size, a checksum and an urgent pointer."
   ],
   [
    21.881,
    "The UDP header is just eight bytes: source port, destination port, length and checksum."
   ]
  ]
 },
 "ports": {
  "dur": 44.304,
  "marks": {
   "src": 4.211,
   "dst": 7.914,
   "socket": 13.173,
   "pair": 16.823,
   "groups": 22.914,
   "wk": 24.969,
   "reg": 28.986,
   "dyn": 35.987
  },
  "cues": [
   [
    0.1,
    "How does a segment find the right application?"
   ],
   [
    2.91,
    "Port numbers."
   ],
   [
    4.211,
    "The source port identifies the application on the sending host, and the destination port the service on the other side: eighty for a web server."
   ],
   [
    13.173,
    "An IP address together with a port is called a socket, and a source socket with a destination socket is a socket pair."
   ],
   [
    21.091,
    "It names one conversation."
   ],
   [
    22.914,
    "Ports come in three ranges."
   ],
   [
    24.969,
    "Zero to ten twenty-three are well-known ports, for common services."
   ],
   [
    28.986,
    "Ten twenty-four to forty-nine thousand one fifty-one are registered ports, assigned by IANA to applications."
   ],
   [
    35.987,
    "And forty-nine thousand one fifty-two to sixty-five thousand five thirty-five are dynamic ports, which clients pick for themselves."
   ]
  ]
 },
 "common": {
  "dur": 32.914,
  "marks": {
   "t1": 2.392,
   "t2": 11.935,
   "t3": 19.223,
   "netstat": 25.33
  },
  "cues": [
   [
    0.1,
    "Here are well-known ports worth remembering."
   ],
   [
    2.392,
    "File transfer, FTP, uses twenty and twenty-one."
   ],
   [
    6.107,
    "SSH is twenty-two, Telnet twenty-three, and mail, SMTP, twenty-five."
   ],
   [
    11.935,
    "DNS is fifty-three."
   ],
   [
    13.711,
    "DHCP uses sixty-seven and sixty-eight, and TFTP sixty-nine."
   ],
   [
    19.223,
    "The web uses eighty for HTTP, and four forty-three for HTTPS."
   ],
   [
    25.33,
    "The netstat command lists a host's open connections with their sockets: a quick way to spot connections that should not be there."
   ]
  ]
 },
 "q2": {
  "dur": 1.75,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    0.662,
    "Match the ports."
   ]
  ]
 },
 "handshake": {
  "dur": 35.474,
  "marks": {
   "syn": 3.529,
   "synack": 8.913,
   "ack": 14.741,
   "why": 19.733,
   "fin": 24.935,
   "fin2": 29.637,
   "fin3": 31.622,
   "fin4": 33.387
  },
  "cues": [
   [
    0.1,
    "TCP opens a session with a three-way handshake."
   ],
   [
    3.529,
    "First, the client sends a segment with the SYN flag: it asks to open a session."
   ],
   [
    8.913,
    "The server answers with SYN and ACK: it accepts, and asks for a session back."
   ],
   [
    14.741,
    "The client replies with ACK."
   ],
   [
    19.733,
    "The session is open, and data can flow."
   ],
   [
    19.733,
    "The handshake proves that the server is there, and listening on that port."
   ],
   [
    24.935,
    "Closing takes four steps."
   ],
   [
    27.558,
    "The client sends FIN, the server acknowledges it, then sends its own FIN, and the client acknowledges that."
   ]
  ]
 },
 "q3": {
  "dur": 1.489,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    0.592,
    "The handshake."
   ]
  ]
 },
 "reliable": {
  "dur": 27.35,
  "marks": {
   "seq": 2.798,
   "order": 5.944,
   "ack": 9.16,
   "lost": 13.351,
   "resend": 17.008,
   "sack": 20.418
  },
  "cues": [
   [
    0.1,
    "Segments can arrive out of order, or not at all."
   ],
   [
    2.798,
    "TCP gives every segment a sequence number, so the receiver can put the data back in the right order."
   ],
   [
    9.16,
    "The receiver acknowledges with the number of the next byte it expects."
   ],
   [
    13.351,
    "If a segment is lost, its data is never acknowledged, so after a timeout, the sender sends it again."
   ],
   [
    20.418,
    "With selective acknowledgment, the receiver can also say exactly which later segments it already has."
   ]
  ]
 },
 "flow": {
  "dur": 36.624,
  "marks": {
   "win": 3.003,
   "slow": 9.888,
   "mss": 14.021,
   "calc": 18.99,
   "cong": 29.799
  },
  "cues": [
   [
    0.1,
    "TCP also controls the flow."
   ],
   [
    3.003,
    "The window size tells the sender how many bytes it may send before it must wait for an acknowledgment."
   ],
   [
    9.888,
    "A busy receiver shrinks the window; a free one grows it."
   ],
   [
    14.021,
    "The maximum segment size is the most data one segment can carry."
   ],
   [
    18.99,
    "On Ethernet, the MTU is fifteen hundred bytes."
   ],
   [
    22.531,
    "Take away twenty bytes of IP header and twenty bytes of TCP header, and you get fourteen sixty."
   ],
   [
    29.799,
    "When routers are congested and drop packets, TCP slows down, to avoid making it worse."
   ]
  ]
 },
 "udp": {
  "dur": 33.881,
  "marks": {
   "no": 2.295,
   "order": 8.32,
   "apps": 15.879,
   "apps2": 20.987,
   "apps3": 26.803
  },
  "cues": [
   [
    0.1,
    "UDP skips all of this."
   ],
   [
    2.295,
    "No session, no acknowledgments, no window: just an eight-byte header."
   ],
   [
    8.32,
    "Datagrams are handed to the application in the order they arrive, even if that is not the order they were sent."
   ],
   [
    15.879,
    "That suits live voice and video, where a late packet is useless anyway, and simple request and reply services, like DNS and DHCP."
   ],
   [
    26.803,
    "Some applications, like TFTP and SNMP, add their own checks when they need them."
   ]
  ]
 },
 "wrap": {
  "dur": 26.828,
  "marks": {
   "w1": 0.937,
   "w2": 6.509,
   "w3": 15.588,
   "w4": 20.998,
   "end": 24.713
  },
  "cues": [
   [
    0.1,
    "To sum up."
   ],
   [
    0.937,
    "The transport layer carries data between applications, using port numbers and sockets."
   ],
   [
    6.509,
    "TCP is connection-oriented: a three-way handshake, sequence numbers, acknowledgments, resending, and flow control."
   ],
   [
    15.588,
    "UDP is connectionless: an eight-byte header, and best-effort delivery."
   ],
   [
    20.998,
    "Well-known ports run from zero to ten twenty-three."
   ],
   [
    24.713,
    "Now try the lesson practice."
   ]
  ]
 },
 "final1": {
  "dur": 2.273,
  "marks": {},
  "cues": [
   [
    0.1,
    "Lesson practice."
   ],
   [
    1.018,
    "Put it all together."
   ]
  ]
 },
 "finish": {
  "dur": 3.944,
  "marks": {},
  "cues": [
   [
    0.1,
    "Well done."
   ],
   [
    0.685,
    "That is the end of module fourteen: the transport layer."
   ]
  ]
 }
};
