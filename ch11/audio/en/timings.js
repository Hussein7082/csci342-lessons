window.TIMINGS = {
 "intro": {
  "dur": 10.512,
  "marks": {
   "plan": 3.097,
   "parts": 6.287
  },
  "cues": [
   [
    0.1,
    "Module eleven: IPv4 addressing."
   ],
   [
    3.097,
    "This first lesson is about the structure of an address: its network part, its host part, and the mask that tells them apart."
   ]
  ]
 },
 "parts": {
  "dur": 26.88,
  "marks": {
   "addr": 3.487,
   "bits": 11.404,
   "two": 15.076,
   "net": 17.342,
   "host": 21.365,
   "street": 24.178
  },
  "cues": [
   [
    0.1,
    "Every device on an IP network needs an address."
   ],
   [
    3.487,
    "An IPv4 address like 192.168.10.10 is written as four numbers, called octets."
   ],
   [
    11.404,
    "Underneath, it is thirty-two bits: eight bits per octet."
   ],
   [
    15.076,
    "Those bits split into two portions."
   ],
   [
    17.342,
    "The network portion is the same for every device on the same network."
   ],
   [
    21.365,
    "The host portion is unique to each device."
   ],
   [
    24.178,
    "It is like a street name and a house number."
   ]
  ]
 },
 "binary": {
  "dur": 17.832,
  "marks": {
   "cols": 2.42,
   "pick": 11.274,
   "res": 14.49
  },
  "cues": [
   [
    0.1,
    "How does 192 become eight bits?"
   ],
   [
    2.42,
    "Each bit has a place value: 128, sixty-four, thirty-two, sixteen, eight, four, two and one."
   ],
   [
    11.274,
    "192 is 128 plus sixty-four, so its bits are one, one, then six zeros."
   ]
  ]
 },
 "mask": {
  "dur": 19.488,
  "marks": {
   "mask": 4.412,
   "ones": 11.339,
   "zeros": 13.501,
   "compare": 15.363
  },
  "cues": [
   [
    0.1,
    "So where does the network portion end?"
   ],
   [
    2.251,
    "The address alone does not say."
   ],
   [
    4.412,
    "That is the job of the subnet mask, here 255.255.255.0."
   ],
   [
    11.339,
    "A one in the mask marks a network bit, and a zero marks a host bit."
   ],
   [
    15.363,
    "The mask is compared with the address bit by bit, from left to right."
   ]
  ]
 },
 "anding": {
  "dur": 24.288,
  "marks": {
   "rule": 2.211,
   "rule2": 5.349,
   "apply": 7.563,
   "o123": 10.688,
   "o4": 15.154,
   "result": 18.501
  },
  "cues": [
   [
    0.1,
    "That comparison is called anding."
   ],
   [
    2.211,
    "The logical AND gives one only when both bits are one."
   ],
   [
    5.349,
    "Anything with a zero gives zero."
   ],
   [
    7.563,
    "AND the address with the mask, one octet at a time."
   ],
   [
    10.688,
    "Where the mask is 255, the octet passes through unchanged."
   ],
   [
    15.154,
    "Where the mask is zero, the octet becomes zero."
   ],
   [
    18.501,
    "The result is the network address: 192.168.10.0."
   ]
  ]
 },
 "q1": {
  "dur": 3.024,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    1.131,
    "AND an address with its mask."
   ]
  ]
 },
 "prefix": {
  "dur": 29.112,
  "marks": {
   "count": 4.79,
   "slash": 11.886,
   "table": 15.089,
   "last": 16.639
  },
  "cues": [
   [
    0.1,
    "Writing the whole mask is long, so we usually write a prefix length instead."
   ],
   [
    4.79,
    "Count the ones in the mask: 255.255.255.0 has twenty-four."
   ],
   [
    11.886,
    "Write that after a slash: slash twenty-four."
   ],
   [
    15.089,
    "Here are the common masks."
   ],
   [
    16.639,
    "In the last octet, each extra one bit adds the next place value: 128, then 192, 224, 240, 248, and 252, which is slash thirty."
   ]
  ]
 },
 "q2": {
  "dur": 3.192,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    1.131,
    "Match masks and prefixes."
   ]
  ]
 },
 "three": {
  "dur": 30.24,
  "marks": {
   "netaddr": 3.422,
   "first": 8.8,
   "last": 12.433,
   "bc": 16.704,
   "usable": 22.784
  },
  "cues": [
   [
    0.1,
    "Inside every network there are three kinds of addresses."
   ],
   [
    3.422,
    "With all host bits set to zero, you get the network address: it names the network itself."
   ],
   [
    8.8,
    "Host bits ending in a single one give the first host address."
   ],
   [
    12.433,
    "Host bits all ones, except the last, give the last host address."
   ],
   [
    16.704,
    "And with all host bits set to one, you get the broadcast address, which reaches every host on the network."
   ],
   [
    22.784,
    "So a slash twenty-four network has two hundred fifty-six addresses, and two hundred fifty-four of them can be given to hosts."
   ]
  ]
 },
 "q3": {
  "dur": 3.096,
  "marks": {},
  "cues": [
   [
    0.1,
    "Your turn."
   ],
   [
    1.131,
    "Find the special addresses."
   ]
  ]
 },
 "wrap": {
  "dur": 23.856,
  "marks": {
   "w1": 1.118,
   "w2": 6.482,
   "w3": 10.792,
   "w4": 16.73,
   "end": 21.886
  },
  "cues": [
   [
    0.1,
    "To sum up."
   ],
   [
    1.118,
    "An IPv4 address is thirty-two bits: a network portion and a host portion."
   ],
   [
    6.482,
    "The subnet mask marks them: ones for network, zeros for host."
   ],
   [
    10.792,
    "ANDing the address with the mask gives the network address, and the prefix length counts the mask's ones."
   ],
   [
    16.73,
    "Host bits all zeros give the network address; all ones give the broadcast address."
   ],
   [
    21.886,
    "Now try the lesson practice."
   ]
  ]
 },
 "final1": {
  "dur": 2.928,
  "marks": {},
  "cues": [
   [
    0.1,
    "Lesson practice."
   ],
   [
    1.547,
    "Put it all together."
   ]
  ]
 },
 "finish": {
  "dur": 6.36,
  "marks": {},
  "cues": [
   [
    0.1,
    "Well done."
   ],
   [
    1.092,
    "Next: unicast, broadcast and multicast, and the types of addresses."
   ]
  ]
 }
};
