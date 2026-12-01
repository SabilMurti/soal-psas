import type { Dataset } from '../../types/quiz';

export const XI_INGGRIS_DATASET: Dataset = {
  "id": "inggris",
  "title": "Bahasa Inggris — Kelas XI",
  "subtitle": "PSAS Gasal 2026/2027",
  "sourceLabel": "Sumber: 11/INGGRIS11/PSAS GASAL 2026_2027 BAHASA INGGRIS KELAS XI.pdf & XI/jawaban-inggris-xi.txt",
  "keyNote": "Seluruh 20 butir soal bersumber dari naskah PDF PSAS Bahasa Inggris Kelas XI beserta transkrip lengkap seluruh dialog, narasi, prosedur, dan teks eksposisi.",
  "defaultMinutes": 60,
  "instructions": [
    "Nomor 1–15 dan 18 (Pilihan Ganda): Pilih satu jawaban yang paling tepat berdasarkan teks.",
    "Nomor 16–17 (PG Kompleks / MCMA): Pilih seluruh pernyataan yang sesuai dengan struktur Analytical Exposition.",
    "Nomor 19–20 (True / False Grid): Tentukan True atau False pada setiap baris pernyataan."
  ],
  "questions": [
    {
      "id": "ing11-1",
      "number": 1,
      "type": "pg",
      "genre": "Telephone Handling",
      "topic": "Leaving a Message",
      "passage": "Operator: Good morning, BRI Patimura, May I help you?\nMr. Hermanto: Could you put me through to Mr. Wibisana, a credit analyser, please?\nOperator: Would you hold a moment. I'll put you through.\n(a few minutes later)\nOperator: I'm sorry. I'm not getting any reply. Would you like to leave a message?\nMr. Hermanto: Yes, tell him Mr. Hermanto phoned. I'll come to see at two thirty this afternoon.\nOperator: Certainly, Mr. Hermanto, I'll give the message to him.\nMr. Hermanto: Thank you.\nOperator: You are welcome.",
      "prompt": "What was the message of Mr. Hermanto?",
      "options": [
        {
          "key": "A",
          "text": "Mr. Hermanto Phoned."
        },
        {
          "key": "B",
          "text": "Mr. Wibisana Phoned."
        },
        {
          "key": "C",
          "text": "Mr. Hermanto Phoned and would come to see 03.30.P.M."
        },
        {
          "key": "D",
          "text": "Mr. Wibisana Phoned and would come to see 02.30.P.M"
        },
        {
          "key": "E",
          "text": "Mr. Hermanto Phoned and would come to see him 02.30.P.M."
        }
      ],
      "answer": "E",
      "explanation": "Dalam dialog telepon, saat diminta meninggalkan pesan, Mr. Hermanto berkata: \"Yes, tell him Mr. Hermanto phoned. I'll come to see at two thirty this afternoon.\" Waktu \"two thirty this afternoon\" berarti pukul 02.30 P.M. dan peneleponnya adalah Mr. Hermanto (bukan Mr. Wibisana sebagai penerima yang ditelepon). Jadi jawaban yang tepat adalah E."
    },
    {
      "id": "ing11-2",
      "number": 2,
      "type": "pg",
      "genre": "Telephone Handling",
      "topic": "Responding to Unavailable Recipient",
      "passage": "Operator: Good morning, BRI Patimura, May I help you?\nMr. Hermanto: Could you put me through to Mr. Wibisana, a credit analyser, please?\nOperator: Would you hold a moment. I'll put you through.\n(a few minutes later)\nOperator: I'm sorry. I'm not getting any reply. Would you like to leave a message?\nMr. Hermanto: Yes, tell him Mr. Hermanto phoned. I'll come to see at two thirty this afternoon.\nOperator: Certainly, Mr. Hermanto, I'll give the message to him.\nMr. Hermanto: Thank you.\nOperator: You are welcome.",
      "prompt": "What does the Operator ask him to do when Mr. Wibisana is unavailable?",
      "options": [
        {
          "key": "A",
          "text": "give a message"
        },
        {
          "key": "B",
          "text": "Wait in the office"
        },
        {
          "key": "C",
          "text": "Send an email"
        },
        {
          "key": "D",
          "text": "Call again tomorrow"
        },
        {
          "key": "E",
          "text": "Meet Mr. Wibisana directly"
        }
      ],
      "answer": "A",
      "explanation": "Ketika sambungan ke Mr. Wibisana tidak mendapat jawaban, operator berkata: \"I'm sorry. I'm not getting any reply. Would you like to leave a message?\" Frasa \"leave a message\" bermakna sama dengan \"give a message\" (meninggalkan/memberikan pesan), sehingga jawabannya adalah A."
    },
    {
      "id": "ing11-3",
      "number": 3,
      "type": "pg",
      "genre": "Telephone Handling",
      "topic": "Caller Identity",
      "passage": "Receptionist: Good morning, PT Nusantara Technology. This is Rina speaking. May I help you?\n\nCaller: Good morning. This is Andi Pratama from CV Maju Jaya. May I speak to Mr. Rahmat, the Marketing Manager, please?\n\nReceptionist: Certainly, Mr. Pratama. Could you hold the line for a moment, please? I'll check whether he is available.\n\nCaller: Yes, of course. Thank you.\n\nReceptionist: Thank you for waiting. I'm sorry, but Mr. Rahmat is in a meeting at the moment. Would you like to leave a message?\n\nCaller: Yes, please. Could you tell him that I called to confirm our meeting on Thursday at 10 a.m.? I would also like to ask him to call me back before Wednesday afternoon.\n\nReceptionist: Of course. May I have your phone number, please?\n\nCaller: Yes, it's 0812-3456-7890.\n\nReceptionist: Thank you, Mr. Pratama. I will pass your message to Mr. Rahmat as soon as he is available.\n\nCaller: Thank you very much. Goodbye.\n\nReceptionist: You're welcome. Goodbye.",
      "prompt": "Who is Mr. Andi Pratama?",
      "options": [
        {
          "key": "A",
          "text": "The receptionist at PT Nusantara Technology"
        },
        {
          "key": "B",
          "text": "The marketing manager of PT Nusantara Technology"
        },
        {
          "key": "C",
          "text": "A caller from CV Maju Jaya"
        },
        {
          "key": "D",
          "text": "A student at SMK"
        },
        {
          "key": "E",
          "text": "Mr. Rahmat’s assistant"
        }
      ],
      "answer": "C",
      "explanation": "Pada giliran bicara pertama penelepon, ia memperkenalkan diri: \"Good morning. This is Andi Pratama from CV Maju Jaya.\" Sementara Rina adalah resepsionis PT Nusantara Technology dan Mr. Rahmat adalah Marketing Manager-nya. Maka Mr. Andi Pratama adalah penelepon dari CV Maju Jaya (C)."
    },
    {
      "id": "ing11-4",
      "number": 4,
      "type": "pg",
      "genre": "Telephone Handling",
      "topic": "Purpose of Calling",
      "passage": "Receptionist: Good morning, PT Nusantara Technology. This is Rina speaking. May I help you?\n\nCaller: Good morning. This is Andi Pratama from CV Maju Jaya. May I speak to Mr. Rahmat, the Marketing Manager, please?\n\nReceptionist: Certainly, Mr. Pratama. Could you hold the line for a moment, please? I'll check whether he is available.\n\nCaller: Yes, of course. Thank you.\n\nReceptionist: Thank you for waiting. I'm sorry, but Mr. Rahmat is in a meeting at the moment. Would you like to leave a message?\n\nCaller: Yes, please. Could you tell him that I called to confirm our meeting on Thursday at 10 a.m.? I would also like to ask him to call me back before Wednesday afternoon.\n\nReceptionist: Of course. May I have your phone number, please?\n\nCaller: Yes, it's 0812-3456-7890.\n\nReceptionist: Thank you, Mr. Pratama. I will pass your message to Mr. Rahmat as soon as he is available.\n\nCaller: Thank you very much. Goodbye.\n\nReceptionist: You're welcome. Goodbye.",
      "prompt": "Why does Andi call the company?",
      "options": [
        {
          "key": "A",
          "text": "To apply for a job"
        },
        {
          "key": "B",
          "text": "To ask for a discount"
        },
        {
          "key": "C",
          "text": "To buy a smartphone"
        },
        {
          "key": "D",
          "text": "To report a problem with a product"
        },
        {
          "key": "E",
          "text": "To confirm a meeting with Mr. Rahmat"
        }
      ],
      "answer": "E",
      "explanation": "Dalam pesan yang dititipkan kepada resepsionis, Andi menyampaikan tujuannya: \"Could you tell him that I called to confirm our meeting on Thursday at 10 a.m.?\" Jadi Andi menelepon untuk mengonfirmasi rapat bersama Mr. Rahmat (E)."
    },
    {
      "id": "ing11-5",
      "number": 5,
      "type": "pg",
      "genre": "Telephone Handling",
      "topic": "Handling Unavailable Staff",
      "passage": "Receptionist: Good morning, PT Nusantara Technology. This is Rina speaking. May I help you?\n\nCaller: Good morning. This is Andi Pratama from CV Maju Jaya. May I speak to Mr. Rahmat, the Marketing Manager, please?\n\nReceptionist: Certainly, Mr. Pratama. Could you hold the line for a moment, please? I'll check whether he is available.\n\nCaller: Yes, of course. Thank you.\n\nReceptionist: Thank you for waiting. I'm sorry, but Mr. Rahmat is in a meeting at the moment. Would you like to leave a message?\n\nCaller: Yes, please. Could you tell him that I called to confirm our meeting on Thursday at 10 a.m.? I would also like to ask him to call me back before Wednesday afternoon.\n\nReceptionist: Of course. May I have your phone number, please?\n\nCaller: Yes, it's 0812-3456-7890.\n\nReceptionist: Thank you, Mr. Pratama. I will pass your message to Mr. Rahmat as soon as he is available.\n\nCaller: Thank you very much. Goodbye.\n\nReceptionist: You're welcome. Goodbye.",
      "prompt": "What does the receptionist ask Andi to do when Mr. Rahmat is unavailable?",
      "options": [
        {
          "key": "A",
          "text": "Send an email"
        },
        {
          "key": "B",
          "text": "Wait in the office"
        },
        {
          "key": "C",
          "text": "Leave a message"
        },
        {
          "key": "D",
          "text": "Call again tomorrow"
        },
        {
          "key": "E",
          "text": "Meet Mr. Rahmat directly"
        }
      ],
      "answer": "C",
      "explanation": "Resepsionis Rina mengatakan: \"I'm sorry, but Mr. Rahmat is in a meeting at the moment. Would you like to leave a message?\" Oleh karena itu, resepsionis meminta Andi untuk meninggalkan pesan (C. Leave a message)."
    },
    {
      "id": "ing11-6",
      "number": 6,
      "type": "pg",
      "genre": "Offering Help & Suggestion",
      "topic": "Understanding Speaker's Situation",
      "passage": "Rina: Hi, Dina. You look tired. Is everything okay?\n\nDina: Hi, Rina. Not really. I have to finish my English assignment, but I don't understand how to make a report about our school event.\n\nRina: Would you like me to help you with it?\n\nDina: That would be great. Thank you. But I don't know what information I should include.\n\nRina: First, you should write the title, date, place, and purpose of the event. Then, explain the activities and add some photos if you have them.\n\nDina: That sounds helpful. Should I write the report in formal language?\n\nRina: Yes, you should. You had better use complete sentences and avoid informal words. You can also check the spelling before submitting it.\n\nDina: Okay. By the way, could you help me check my draft tomorrow morning?\n\nRina: Of course. I'll be in the Library at 7 a.m. You can bring your laptop or your handwritten draft.\n\nDina: Thank you so much, Rina. You are very helpful.\n\nRina: You're welcome. I'm sure you can make a good report.",
      "prompt": "Why does Dina look tired?",
      "options": [
        {
          "key": "A",
          "text": "She has to clean the classroom."
        },
        {
          "key": "B",
          "text": "She has to practice for a competition."
        },
        {
          "key": "C",
          "text": "She has to prepare for a job interview."
        },
        {
          "key": "D",
          "text": "She has to attend a school meeting."
        },
        {
          "key": "E",
          "text": "She has to finish her English assignment."
        }
      ],
      "answer": "E",
      "explanation": "Saat Rina bertanya mengapa ia tampak lelah, Dina menjawab: \"Not really. I have to finish my English assignment, but I don't understand how to make a report about our school event.\" Jadi alasan Dina terlihat lelah adalah harus menyelesaikan tugas Bahasa Inggrisnya (E)."
    },
    {
      "id": "ing11-7",
      "number": 7,
      "type": "pg",
      "genre": "Offering Help & Suggestion",
      "topic": "Expression of Offering Help",
      "passage": "Rina: Hi, Dina. You look tired. Is everything okay?\n\nDina: Hi, Rina. Not really. I have to finish my English assignment, but I don't understand how to make a report about our school event.\n\nRina: Would you like me to help you with it?\n\nDina: That would be great. Thank you. But I don't know what information I should include.\n\nRina: First, you should write the title, date, place, and purpose of the event. Then, explain the activities and add some photos if you have them.\n\nDina: That sounds helpful. Should I write the report in formal language?\n\nRina: Yes, you should. You had better use complete sentences and avoid informal words. You can also check the spelling before submitting it.\n\nDina: Okay. By the way, could you help me check my draft tomorrow morning?\n\nRina: Of course. I'll be in the Library at 7 a.m. You can bring your laptop or your handwritten draft.\n\nDina: Thank you so much, Rina. You are very helpful.\n\nRina: You're welcome. I'm sure you can make a good report.",
      "prompt": "What does Rina offer to do?",
      "options": [
        {
          "key": "A",
          "text": "Write the report for Dina"
        },
        {
          "key": "B",
          "text": "Ask the teacher for help."
        },
        {
          "key": "C",
          "text": "Borrow Dina a dictionary"
        },
        {
          "key": "D",
          "text": "Help Dina with her assignment"
        },
        {
          "key": "E",
          "text": "Take photos of the school event"
        }
      ],
      "answer": "D",
      "explanation": "Rina menggunakan ungkapan menawarkan bantuan (offering help): \"Would you like me to help you with it?\" Kata \"it\" merujuk pada tugas Bahasa Inggris Dina, sehingga Rina menawarkan bantuan mengerjakan tugas Dina (D), bukan menuliskan laporannya secara penuh."
    },
    {
      "id": "ing11-8",
      "number": 8,
      "type": "pg",
      "genre": "Offering Help & Suggestion",
      "topic": "Following Written Advice",
      "passage": "Rina: Hi, Dina. You look tired. Is everything okay?\n\nDina: Hi, Rina. Not really. I have to finish my English assignment, but I don't understand how to make a report about our school event.\n\nRina: Would you like me to help you with it?\n\nDina: That would be great. Thank you. But I don't know what information I should include.\n\nRina: First, you should write the title, date, place, and purpose of the event. Then, explain the activities and add some photos if you have them.\n\nDina: That sounds helpful. Should I write the report in formal language?\n\nRina: Yes, you should. You had better use complete sentences and avoid informal words. You can also check the spelling before submitting it.\n\nDina: Okay. By the way, could you help me check my draft tomorrow morning?\n\nRina: Of course. I'll be in the Library at 7 a.m. You can bring your laptop or your handwritten draft.\n\nDina: Thank you so much, Rina. You are very helpful.\n\nRina: You're welcome. I'm sure you can make a good report.",
      "prompt": "Which information should Dina include in her report?",
      "options": [
        {
          "key": "A",
          "text": "Only the names of the students"
        },
        {
          "key": "B",
          "text": "The teacher’s personal address"
        },
        {
          "key": "C",
          "text": "Only the school principal’s speech"
        },
        {
          "key": "D",
          "text": "The price of the school uniform"
        },
        {
          "key": "E",
          "text": "The title, date, place, and purpose of the event"
        }
      ],
      "answer": "E",
      "explanation": "Rina memberi saran (giving suggestion): \"First, you should write the title, date, place, and purpose of the event.\" Informasi inilah yang sesuai langsung dengan isi dialog, yaitu opsi E."
    },
    {
      "id": "ing11-9",
      "number": 9,
      "type": "pg",
      "genre": "Narrative Text",
      "topic": "Character Inference",
      "passage": "True Friends\n\nOnce upon a time, there were two close friends who were walking through the forest together. They knew that anything dangerous could happen any time in the forest. So they promised each other that they would always be together in any case of danger.\nSuddenly, they saw a large bear getting closer toward them. One of them climbed a nearby tree at once. But unfortunately the other one did not know how to climb up the tree. So being led by his common sense, he lay down on the ground breathless and pretended to be a dead man.\nThe bear came near the one who was lying on the ground. It smelt in his ears, and slowly left the place because the bears do not want to touch the dead creatures. After that, the friend on the tree came down and asked his friend who was on the ground, \"Friend, what did the bear whisper into your ears?\" The other friend replied, \"Just now the bear advised me not to believe a false friend.\"",
      "prompt": "What can be inferred about the character of the friend who climbed the tree?",
      "options": [
        {
          "key": "A",
          "text": "He was brave but selfish, ignoring his friend's danger."
        },
        {
          "key": "B",
          "text": "He was wise and always kept his promises during crises."
        },
        {
          "key": "C",
          "text": "He panicked and abandoned his friend without thinking twice."
        },
        {
          "key": "D",
          "text": "He was loyal but lacked the skill to help effectively."
        },
        {
          "key": "E",
          "text": "He tried to save both but failed due to the bear's speed."
        }
      ],
      "answer": "C",
      "explanation": "Meskipun sebelumnya berjanji akan selalu bersama dalam bahaya, begitu melihat beruang datang, teman itu langsung memanjat pohon seketika (\"climbed a nearby tree at once\") tanpa memedulikan temannya yang tidak bisa memanjat. Tindakan melarikan diri sendirian menunjukkan kepanikan dan sikap meninggalkan sahabat tanpa berpikir panjang (C), bukan sifat pemberani (brave) seperti pada pengecoh A."
    },
    {
      "id": "ing11-10",
      "number": 10,
      "type": "pg",
      "genre": "Narrative Text",
      "topic": "Moral Value",
      "passage": "True Friends\n\nOnce upon a time, there were two close friends who were walking through the forest together. They knew that anything dangerous could happen any time in the forest. So they promised each other that they would always be together in any case of danger.\nSuddenly, they saw a large bear getting closer toward them. One of them climbed a nearby tree at once. But unfortunately the other one did not know how to climb up the tree. So being led by his common sense, he lay down on the ground breathless and pretended to be a dead man.\nThe bear came near the one who was lying on the ground. It smelt in his ears, and slowly left the place because the bears do not want to touch the dead creatures. After that, the friend on the tree came down and asked his friend who was on the ground, \"Friend, what did the bear whisper into your ears?\" The other friend replied, \"Just now the bear advised me not to believe a false friend.\"",
      "prompt": "What is the moral lesson of the story based on the resolution?",
      "options": [
        {
          "key": "A",
          "text": "Always climb trees to escape wild animals quickly."
        },
        {
          "key": "B",
          "text": "Pretending to be dead works against all predators."
        },
        {
          "key": "C",
          "text": "True friends stand by each other only when it's easy."
        },
        {
          "key": "D",
          "text": "A real friend reveals their true nature in times of danger."
        },
        {
          "key": "E",
          "text": "Bears give advice to humans they encounter."
        }
      ],
      "answer": "D",
      "explanation": "Di bagian resolusi cerita, tokoh di tanah berkata bahwa beruang menasihatinya \"not to believe a false friend\" (jangan memercayai teman palsu). Pesan moral yang tepat adalah sifat asli seorang sahabat baru terlihat saat menghadapi bahaya atau kesulitan (D)."
    },
    {
      "id": "ing11-11",
      "number": 11,
      "type": "pg",
      "genre": "Procedure Text",
      "topic": "Understanding Goal",
      "passage": "How to Use a Photocopier\n\nRina: Good morning, Mr. Andi. Could you show me how to use this photocopier? I need to copy twenty pages for the meeting.\n\nMr. Andi: Good morning, Rina. Of course. First, make sure the photocopier is turned on and has enough paper.\n\nRina: Okay. The power light is on, and the paper tray is full. What should I do next?\n\nMr. Andi: Next, open the lid and place your document face down on the glass screen. Make sure it is straight.\n\nRina: Should I choose the number of copies now?\n\nMr. Andi: Yes. Press the number buttons to select twenty copies. Then, choose black-and-white or color copying. For a regular document, black-and-white is better.\n\nRina: I see. What do I press after that?\n\nMr. Andi: Press the \"Start\" button. Wait for a few seconds, and the photocopier will begin copying the documents.\n\nRina: What should I do if the paper gets stuck?\n\nMr. Andi: Do not pull the paper roughly. Open the cover carefully, remove the stuck paper slowly, and close the cover again. If it happens often, call the office technician.\n\nRina: Thank you very much, Mr. Andi. Now I understand how to use it.\n\nMr. Andi: You're welcome. Remember to follow the steps carefully to avoid damage to the machine.",
      "prompt": "What does Rina want to do?",
      "options": [
        {
          "key": "A",
          "text": "Print a document from a computer"
        },
        {
          "key": "B",
          "text": "Copy twenty pages for a meeting"
        },
        {
          "key": "C",
          "text": "Scan a photo for her assignment"
        },
        {
          "key": "D",
          "text": "Repair the photocopier"
        },
        {
          "key": "E",
          "text": "Send an email to her teacher"
        }
      ],
      "answer": "B",
      "explanation": "Pada pembukaan dialog, Rina menyampaikan kebutuhannya secara eksplisit: \"Could you show me how to use this photocopier? I need to copy twenty pages for the meeting.\" (B)."
    },
    {
      "id": "ing11-12",
      "number": 12,
      "type": "pg",
      "genre": "Procedure Text",
      "topic": "Initial Preparation Step",
      "passage": "How to Use a Photocopier\n\nRina: Good morning, Mr. Andi. Could you show me how to use this photocopier? I need to copy twenty pages for the meeting.\n\nMr. Andi: Good morning, Rina. Of course. First, make sure the photocopier is turned on and has enough paper.\n\nRina: Okay. The power light is on, and the paper tray is full. What should I do next?\n\nMr. Andi: Next, open the lid and place your document face down on the glass screen. Make sure it is straight.\n\nRina: Should I choose the number of copies now?\n\nMr. Andi: Yes. Press the number buttons to select twenty copies. Then, choose black-and-white or color copying. For a regular document, black-and-white is better.\n\nRina: I see. What do I press after that?\n\nMr. Andi: Press the \"Start\" button. Wait for a few seconds, and the photocopier will begin copying the documents.\n\nRina: What should I do if the paper gets stuck?\n\nMr. Andi: Do not pull the paper roughly. Open the cover carefully, remove the stuck paper slowly, and close the cover again. If it happens often, call the office technician.\n\nRina: Thank you very much, Mr. Andi. Now I understand how to use it.\n\nMr. Andi: You're welcome. Remember to follow the steps carefully to avoid damage to the machine.",
      "prompt": "What should Rina check before using the photocopier?",
      "options": [
        {
          "key": "A",
          "text": "The Wi-Fi connection"
        },
        {
          "key": "B",
          "text": "The color of the paper"
        },
        {
          "key": "C",
          "text": "The name of the technician"
        },
        {
          "key": "D",
          "text": "The price of the copies"
        },
        {
          "key": "E",
          "text": "Whether the machine is on and has enough paper"
        }
      ],
      "answer": "E",
      "explanation": "Langkah pertama yang dijelaskan Mr. Andi adalah: \"First, make sure the photocopier is turned on and has enough paper.\" Hal ini sesuai persis dengan pilihan E."
    },
    {
      "id": "ing11-13",
      "number": 13,
      "type": "pg",
      "genre": "Procedure Text",
      "topic": "Social Function / Purpose",
      "passage": "How to Use a Paper Shredder\n\nGoal:\nHow to use a paper shredder to destroy confidential documents safely.\n\nMaterials:\n1. Paper shredder\n2. Confidential documents\n3. Electricity source\n4. Waste bin\n\nSteps:\n5. First, make sure the paper shredder is plugged into a proper electricity source.\n6. Then, turn on the machine using the power button.\n7. Next, check the maximum number of sheets that can be shredded at one time.\n8. After that, remove staples, paper clips, and other metal objects from the documents.\n9. Insert only a small number of sheets into the shredder slot.\n10. Wait until the machine finishes shredding the documents.\n11. Finally, turn off the shredder and empty the waste bin into the appropriate trash container.\n\nWarning:\nDo not put your fingers near the shredder slot while the machine is operating. Keep children away from the machine.",
      "prompt": "What is the purpose of the text?",
      "options": [
        {
          "key": "A",
          "text": "To describe the parts of a paper shredder"
        },
        {
          "key": "B",
          "text": "To compare two types of shredders"
        },
        {
          "key": "C",
          "text": "To tell a story about an office worker"
        },
        {
          "key": "D",
          "text": "To explain how to use a paper shredder safely"
        },
        {
          "key": "E",
          "text": "To advertise a new office machine"
        }
      ],
      "answer": "D",
      "explanation": "Pada bagian Goal (tujuan teks prosedur) tertulis jelas: \"How to use a paper shredder to destroy confidential documents safely.\" Jadi tujuan teks tersebut adalah menjelaskan cara menggunakan mesin penghancur kertas secara aman (D)."
    },
    {
      "id": "ing11-14",
      "number": 14,
      "type": "pg",
      "genre": "Procedure Text",
      "topic": "Sequential Steps",
      "passage": "How to Use a Paper Shredder\n\nGoal:\nHow to use a paper shredder to destroy confidential documents safely.\n\nMaterials:\n1. Paper shredder\n2. Confidential documents\n3. Electricity source\n4. Waste bin\n\nSteps:\n5. First, make sure the paper shredder is plugged into a proper electricity source.\n6. Then, turn on the machine using the power button.\n7. Next, check the maximum number of sheets that can be shredded at one time.\n8. After that, remove staples, paper clips, and other metal objects from the documents.\n9. Insert only a small number of sheets into the shredder slot.\n10. Wait until the machine finishes shredding the documents.\n11. Finally, turn off the shredder and empty the waste bin into the appropriate trash container.\n\nWarning:\nDo not put your fingers near the shredder slot while the machine is operating. Keep children away from the machine.",
      "prompt": "What should you do before turning on the shredder?",
      "options": [
        {
          "key": "A",
          "text": "Call the technician"
        },
        {
          "key": "B",
          "text": "Empty the waste bin"
        },
        {
          "key": "C",
          "text": "Put many papers into the slot"
        },
        {
          "key": "D",
          "text": "Remove the power button"
        },
        {
          "key": "E",
          "text": "Plug it into a proper electricity source"
        }
      ],
      "answer": "E",
      "explanation": "Urutan langkah pada teks menyebutkan langkah sebelum menyalakan tombol daya (step 6) adalah step 5: \"First, make sure the paper shredder is plugged into a proper electricity source.\" (E)."
    },
    {
      "id": "ing11-15",
      "number": 15,
      "type": "pg",
      "genre": "Procedure Text",
      "topic": "Document Placement Step",
      "passage": "How to Use a Photocopier\n\nRina: Good morning, Mr. Andi. Could you show me how to use this photocopier? I need to copy twenty pages for the meeting.\n\nMr. Andi: Good morning, Rina. Of course. First, make sure the photocopier is turned on and has enough paper.\n\nRina: Okay. The power light is on, and the paper tray is full. What should I do next?\n\nMr. Andi: Next, open the lid and place your document face down on the glass screen. Make sure it is straight.\n\nRina: Should I choose the number of copies now?\n\nMr. Andi: Yes. Press the number buttons to select twenty copies. Then, choose black-and-white or color copying. For a regular document, black-and-white is better.\n\nRina: I see. What do I press after that?\n\nMr. Andi: Press the \"Start\" button. Wait for a few seconds, and the photocopier will begin copying the documents.\n\nRina: What should I do if the paper gets stuck?\n\nMr. Andi: Do not pull the paper roughly. Open the cover carefully, remove the stuck paper slowly, and close the cover again. If it happens often, call the office technician.\n\nRina: Thank you very much, Mr. Andi. Now I understand how to use it.\n\nMr. Andi: You're welcome. Remember to follow the steps carefully to avoid damage to the machine.",
      "prompt": "How should Rina place the document on the glass screen?",
      "options": [
        {
          "key": "A",
          "text": "Face up and sideways"
        },
        {
          "key": "B",
          "text": "Face down and straight"
        },
        {
          "key": "C",
          "text": "Face up and folded"
        },
        {
          "key": "D",
          "text": "Face down and upside down"
        },
        {
          "key": "E",
          "text": "Face sideways and folded"
        }
      ],
      "answer": "B",
      "explanation": "Mengacu pada prosedur penggunaan mesin fotokopi (soal 11–12), Mr. Andi menginstruksikan Rina: \"Next, open the lid and place your document face down on the glass screen. Make sure it is straight.\" (B)."
    },
    {
      "id": "ing11-16",
      "number": 16,
      "type": "pgk",
      "genre": "Analytical Exposition",
      "topic": "Thesis Statement",
      "passage": "The Benefits of Online Learning\n\nOnline learning has revolutionized education by making it more accessible, flexible, and effective for students worldwide.\n\nFirstly, it allows access to quality education regardless of location. Students in remote areas like rural Indonesia can join classes from top universities without traveling.\n\nSecondly, flexible schedules suit working adults and parents. They can study at night or weekends, balancing work and learning.\n\nThirdly, interactive tools like videos and quizzes improve engagement and retention. Research shows 75% of online learners perform better in assessments.\n\nIn conclusion, online learning's accessibility, flexibility, and interactivity make it superior to traditional methods.",
      "prompt": "Which sentences are the best functions as the thesis statement?",
      "options": [
        {
          "key": "A",
          "text": "States main idea: revolutionized education"
        },
        {
          "key": "B",
          "text": "Lists benefits: accessible, flexible, effective"
        },
        {
          "key": "C",
          "text": "Mentions location advantage"
        },
        {
          "key": "D",
          "text": "Concludes superiority"
        },
        {
          "key": "E",
          "text": "States the weakness of online learning"
        }
      ],
      "answer": [
        "A",
        "B"
      ],
      "explanation": "Thesis statement berada pada paragraf pembuka: \"Online learning has revolutionized education by making it more accessible, flexible, and effective for students worldwide.\" Pernyataan yang merepresentasikan thesis statement adalah A (ide utama: revolutionized education) dan B (daftar manfaat awal: accessible, flexible, effective). Opsi C adalah bagian argumen pertama, D bagian kesimpulan/reiteration, dan E tidak terdapat dalam bacaan."
    },
    {
      "id": "ing11-17",
      "number": 17,
      "type": "pgk",
      "genre": "Analytical Exposition",
      "topic": "Supporting Arguments",
      "passage": "The Benefits of Online Learning\n\nOnline learning has revolutionized education by making it more accessible, flexible, and effective for students worldwide.\n\nFirstly, it allows access to quality education regardless of location. Students in remote areas like rural Indonesia can join classes from top universities without traveling.\n\nSecondly, flexible schedules suit working adults and parents. They can study at night or weekends, balancing work and learning.\n\nThirdly, interactive tools like videos and quizzes improve engagement and retention. Research shows 75% of online learners perform better in assessments.\n\nIn conclusion, online learning's accessibility, flexibility, and interactivity make it superior to traditional methods.",
      "prompt": "Which are examples of supporting arguments?",
      "options": [
        {
          "key": "A",
          "text": "Flexible schedules for adults"
        },
        {
          "key": "B",
          "text": "Traditional methods inferior"
        },
        {
          "key": "C",
          "text": "Flexible schedules for children"
        },
        {
          "key": "D",
          "text": "Remote areas access top universities"
        },
        {
          "key": "E",
          "text": "Research on 75% better performance"
        }
      ],
      "answer": [
        "A",
        "D",
        "E"
      ],
      "explanation": "Ketiga argumen pendukung (\"Firstly\", \"Secondly\", \"Thirdly\") secara berturut-turut diwakili oleh: D (akses dari daerah terpencil ke universitas terbaik), A (jadwal fleksibel untuk pekerja dewasa/orang tua), dan E (riset menunjukkan 75% peserta tampil lebih baik). Opsi B merupakan simpulan akhir, sedangkan C keliru karena teks menyebut \"working adults and parents\", bukan anak-anak."
    },
    {
      "id": "ing11-18",
      "number": 18,
      "type": "pg",
      "genre": "Analytical Exposition",
      "topic": "Language Features",
      "passage": "The Benefits of Online Learning\n\nOnline learning has revolutionized education by making it more accessible, flexible, and effective for students worldwide.\n\nFirstly, it allows access to quality education regardless of location. Students in remote areas like rural Indonesia can join classes from top universities without traveling.\n\nSecondly, flexible schedules suit working adults and parents. They can study at night or weekends, balancing work and learning.\n\nThirdly, interactive tools like videos and quizzes improve engagement and retention. Research shows 75% of online learners perform better in assessments.\n\nIn conclusion, online learning's accessibility, flexibility, and interactivity make it superior to traditional methods.",
      "prompt": "Which language features are typical of exposition texts in this passage?",
      "options": [
        {
          "key": "A",
          "text": "Connectives: Firstly, Secondly, Thirdly"
        },
        {
          "key": "B",
          "text": "Factual evidence: 75% of learners"
        },
        {
          "key": "C",
          "text": "Adds new argument on costs"
        },
        {
          "key": "D",
          "text": "Superior to traditional methods"
        },
        {
          "key": "E",
          "text": "Traditional methods to superior"
        }
      ],
      "answer": "A",
      "explanation": "Dalam teks eksposisi, ciri kebahasaan (language feature) yang paling khas untuk merangkai urutan argumen adalah kata hubung/konjungsi pengurut (internal connectives) seperti \"Firstly, Secondly, Thirdly\" (A). Angka riset 75% pada opsi B merupakan bukti pendukung isi argumen (evidence), opsi C tidak ada dalam teks, serta D–E hanya penggalan frasa."
    },
    {
      "id": "ing11-19",
      "number": 19,
      "type": "kategori",
      "genre": "True / False Grid",
      "topic": "The Importance of Critical Thinking",
      "passage": "The Importance of Critical Thinking\n\nCritical thinking is a vital skill that helps individuals make better decisions and solve problems more effectively. In today's fast-paced world, the ability to analyze information carefully and objectively is essential. People who think critically tend to evaluate evidence thoroughly before accepting any claims, avoiding biases and emotional influences.\n\nOne crucial aspect of critical thinking is questioning assumptions. Instead of accepting information at face value, critical thinkers ask why something is true and seek multiple perspectives. This approach helps to uncover hidden flaws or gaps in arguments. For example, when reading news articles, a critical thinker will check the source's credibility and verify facts from reliable references.\n\nMoreover, critical thinking fosters creativity. By challenging existing ideas and exploring alternatives, individuals can develop innovative solutions. This skill is especially important in education, where students must understand complex concepts and apply them in various contexts.\n\nHowever, critical thinking is not innate; it requires practice and commitment. Encouraging discussions, debates, and reflective thinking can improve this skill over time. In summary, critical thinking empowers people to think independently, make informed decisions, and adapt to changing environments.",
      "prompt": "Read the sentence below and decide whether each of them is true or false based on the text. Mark in the correct column for each statement!",
      "columns": [
        "True",
        "False"
      ],
      "rows": [
        {
          "id": "r1",
          "text": "Critical thinking helps people make decisions without considering evidence.",
          "answer": "False"
        },
        {
          "id": "r2",
          "text": "Critical thinkers usually accept information as it is presented to them.",
          "answer": "False"
        },
        {
          "id": "r3",
          "text": "Practicing discussions and debates can improve critical thinking skills.",
          "answer": "True"
        }
      ],
      "explanation": "1) False: Paragraf 1 menjelaskan pemikir kritis justru mengevaluasi bukti secara menyeluruh sebelum menerima klaim (\"evaluate evidence thoroughly\"). 2) False: Paragraf 2 menegaskan pemikir kritis tidak menerima informasi mentah-mentah (\"Instead of accepting information at face value...\"). 3) True: Paragraf 4 menyatakan diskusi, debat, dan berpikir reflektif meningkatkan keterampilan berpikir kritis (\"Encouraging discussions, debates, and reflective thinking can improve this skill\")."
    },
    {
      "id": "ing11-20",
      "number": 20,
      "type": "kategori",
      "genre": "True / False Grid",
      "topic": "Benefits of Critical Thinking",
      "passage": "The Importance of Critical Thinking\n\nCritical thinking is a vital skill that helps individuals make better decisions and solve problems more effectively. In today's fast-paced world, the ability to analyze information carefully and objectively is essential. People who think critically tend to evaluate evidence thoroughly before accepting any claims, avoiding biases and emotional influences.\n\nOne crucial aspect of critical thinking is questioning assumptions. Instead of accepting information at face value, critical thinkers ask why something is true and seek multiple perspectives. This approach helps to uncover hidden flaws or gaps in arguments. For example, when reading news articles, a critical thinker will check the source's credibility and verify facts from reliable references.\n\nMoreover, critical thinking fosters creativity. By challenging existing ideas and exploring alternatives, individuals can develop innovative solutions. This skill is especially important in education, where students must understand complex concepts and apply them in various contexts.\n\nHowever, critical thinking is not innate; it requires practice and commitment. Encouraging discussions, debates, and reflective thinking can improve this skill over time. In summary, critical thinking empowers people to think independently, make informed decisions, and adapt to changing environments.",
      "prompt": "Read the following sentences and conclude whether each of them is true or false according to the text. Mark in the correct column for each statement!",
      "columns": [
        "True",
        "False"
      ],
      "rows": [
        {
          "id": "r1",
          "text": "Critical thinking empowers people to think independently.",
          "answer": "True"
        },
        {
          "id": "r2",
          "text": "Critical thinking empowers people to adapt to changing environments.",
          "answer": "True"
        },
        {
          "id": "r3",
          "text": "Critical thinking requires practice and commitment.",
          "answer": "True"
        }
      ],
      "explanation": "Ketiga pernyataan sesuai langsung dengan paragraf terakhir teks: 1) True (\"empowers people to think independently\"), 2) True (\"adapt to changing environments\"), dan 3) True (\"critical thinking is not innate; it requires practice and commitment\")."
    }
  ],
  "grade": "11"
};
