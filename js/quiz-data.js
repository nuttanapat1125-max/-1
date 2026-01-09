const quizData = [
    // 1. History of AI (7 questions)
    {
        question: "บิดาแห่งวิทยาการคอมพิวเตอร์และปัญญาประดิษฐ์คือใคร?",
        options: ["Steve Jobs", "Bill Gates", "Alan Turing", "Elon Musk"],
        correct: 2,
        category: "History"
    },
    {
        question: "คำว่า 'Artificial Intelligence' (AI) ถูกใช้ครั้งแรกในปี ค.ศ. ใด?",
        options: ["1956", "1980", "2000", "2010"],
        correct: 0,
        category: "History"
    },
    {
        question: "ยุค AI Winter หมายถึงอะไร?",
        options: ["ยุคที่ AI ฉลาดที่สุด", "ยุคที่การพัฒนา AI หยุดชะงักและขาดแคลนทุนวิจัย", "ยุคที่ AI ถูกใช้ในตู้เย็น", "ยุคที่คอมพิวเตอร์ทำงานได้เร็วขึ้น"],
        correct: 1,
        category: "History"
    },
    {
        question: "การทดสอบ Turing Test มีจุดประสงค์เพื่ออะไร?",
        options: ["ทดสอบความเร็วอินเทอร์เน็ต", "ทดสอบว่าเครื่องจักรสามารถแสดงพฤติกรรมคล้ายมนุษย์ได้หรือไม่", "ทดสอบความทนทานของฮาร์ดแวร์", "ทดสอบระบบไฟฟ้า"],
        correct: 1,
        category: "History"
    },
    {
        question: "Deep Blue ของ IBM มีชื่อเสียงจากการทำอะไร?",
        options: ["ชนะแชมป์โลกหมากรุก", "ขับรถอัตโนมัติ", "วาดรูป", "แต่งเพลง"],
        correct: 0,
        category: "History"
    },
    {
        question: "Generative AI แตกต่างจาก AI แบบดั้งเดิมอย่างไร?",
        options: ["ประมวลผลเร็วกว่า", "สามารถสร้างเนื้อหาใหม่ได้ (Text, Image, Audio)", "ใช้พลังงานน้อยกว่า", "ราคาถูกกว่า"],
        correct: 1,
        category: "History"
    },
    {
        question: "โมเดล GPT ย่อมาจากอะไร?",
        options: ["Generative Pre-trained Transformer", "General Processing Technology", "Google Processing Tool", "Graphic Performance Test"],
        correct: 0,
        category: "History"
    },

    // 2. AI for Education (7 questions)
    {
        question: "Personalized Learning คืออะไร?",
        options: ["การเรียนแบบกลุ่มใหญ่", "การเรียนรู้ที่ปรับให้เหมาะกับความต้องการรายบุคคล", "การเรียนโดยไม่มีครู", "การเรียนผ่านหนังสือเรียนเท่านั้น"],
        correct: 1,
        category: "Education"
    },
    {
        question: "AI สามารถช่วยครูผู้สอนในเรื่องใดได้บ้าง?",
        options: ["ดูแลเด็กแทนครู", "ช่วยทำงานธุรการและวิเคราะห์ผลการเรียน", "สอนแทนครูทั้งหมด", "ทำความสะอาดห้องเรียน"],
        correct: 1,
        category: "Education"
    },
    {
        question: "Intelligent Tutoring Systems (ITS) คืออะไร?",
        options: ["ระบบคอมพิวเตอร์ที่จำลองการสอนแบบตัวต่อตัว", "ระบบลงทะเบียนเรียน", "ระบบจัดการเอกสาร", "ระบบจองห้องเรียน"],
        correct: 0,
        category: "Education"
    },
    {
        question: "ข้อใดไม่ใช่ประโยชน์ของ AI ในการศึกษา?",
        options: ["ช่วยลดภาระงานซ้ำซ้อนของครู", "ช่วยให้นักเรียนเข้าถึงแหล่งความรู้ได้ง่าย", "ทำให้นักเรียนไม่ต้องคิดเองเลย", "ช่วยวิเคราะห์จุดอ่อนของผู้เรียน"],
        correct: 2,
        category: "Education"
    },
    {
        question: "Adaptive Learning Platform ทำงานอย่างไร?",
        options: ["ใช้เนื้อหาเดียวกันกับทุกคน", "ปรับระดับความยากง่ายตามความสามารถของผู้เรียน", "สุ่มคำถามมั่วๆ", "ให้ผู้เรียนเลือกบทเรียนเองทั้งหมด"],
        correct: 1,
        category: "Education"
    },
    {
        question: "การใช้ AI ตรวจข้อสอบอัตนัย (Essay) มีข้อดีอย่างไร?",
        options: ["ไม่มีข้อดีเลย", "ช่วยประหยัดเวลาและลดความลำเอียงในการให้คะแนน", "ทำให้นักเรียนสอบผ่านทุกคน", "ทำให้ข้อสอบยากขึ้น"],
        correct: 1,
        category: "Education"
    },
    {
        question: "Virtual Reality (VR) ร่วมกับ AI ช่วยการเรียนการสอนอย่างไร?",
        options: ["ทำให้ปวดตา", "สร้างสถานการณ์จำลองที่สมจริงเพื่อการฝึกฝน", "แทนที่การมาโรงเรียน", "ทำให้ค่าเทอมถูกลง"],
        correct: 1,
        category: "Education"
    },

    // 3. AI Tools for Classroom (6 questions)
    {
        question: "ChatGPT คือเครื่องมือประเภทใด?",
        options: ["Image Generator", "Large Language Model (Chatbot)", "Video Editor", "Spreadsheet"],
        correct: 1,
        category: "Tools"
    },
    {
        question: "Canva มีฟีเจอร์ AI ชื่อว่าอะไรที่ช่วยออกแบบ?",
        options: ["Magic Design", "Smart Paint", "Auto Art", "Design Bot"],
        correct: 0,
        category: "Tools"
    },
    {
        question: "Quizizz ใช้ AI ทำอะไร?",
        options: ["สร้างข้อสอบจากเนื้อหาโดยอัตโนมัติ", "คุมสอบออนไลน์", "สั่งการบ้าน", "เช็คชื่อ"],
        correct: 0,
        category: "Tools"
    },
    {
        question: "Curipod เป็นเครื่องมือสำหรับทำอะไร?",
        options: ["สร้าง Interactive Slides ด้วย AI", "ตัดต่อวิดีโอ", "เขียนโค้ด", "ทำบัญชี"],
        correct: 0,
        category: "Tools"
    },
    {
        question: "เครื่องมือใดเหมาะสำหรับการสรุปเนื้อหาวิดีโอ YouTube?",
        options: ["Midjourney", "ChatPDF", "YouTube Summarizer หรือ ChatGPT Extensions", "Photoshop"],
        correct: 2,
        category: "Tools"
    },
    {
        question: "Gemini เป็น AI ของบริษัทใด?",
        options: ["OpenAI", "Microsoft", "Google", "Facebook"],
        correct: 2,
        category: "Tools"
    },

    // 4. Infographics & Presentation (6 questions)
    {
        question: "Prompt Engineering มีความสำคัญอย่างไรในการสร้าง Infographic ด้วย AI?",
        options: ["ไม่สำคัญเลย", "ช่วยให้ AI เข้าใจและสร้างภาพได้ตรงตามความต้องการ", "ทำให้ AI ทำงานช้าลง", "ใช้สำหรับเขียนโค้ดเท่านั้น"],
        correct: 1,
        category: "Infographics"
    },
    {
        question: "องค์ประกอบใดสำคัญที่สุดใน Infographic?",
        options: ["สีที่ฉูดฉาด", "ข้อมูลที่ถูกต้องและเข้าใจง่าย", "ขนาดภาพที่ใหญ่", "จำนวนตัวอักษรที่เยอะ"],
        correct: 1,
        category: "Infographics"
    },
    {
        question: "หากต้องการภาพสไตล์เรียบง่าย แบนๆ ควรใช้คำสั่ง (Prompt) ว่าอะไร?",
        options: ["Realistic", "3D Render", "Flat Design", "Oil Painting"],
        correct: 2,
        category: "Infographics"
    },
    {
        question: "Data Visualization คืออะไร?",
        options: ["การแปลงข้อมูลเป็นภาพกราฟิก", "การลบข้อมูล", "การสำรองข้อมูล", "การเข้ารหัสข้อมูล"],
        correct: 0,
        category: "Infographics"
    },
    {
        question: "AI เครื่องมือใดเน้นการสร้างภาพประกอบสวยงาม?",
        options: ["Excel", "Midjourney", "Word", "Notepad"],
        correct: 1,
        category: "Infographics"
    },
    {
        question: "ข้อควรระวังในการใช้ข้อมูลจาก AI มาทำ Infographic คือ?",
        options: ["ข้อมูลอาจจะเก่าหรือผิดพลาด (Hallucination)", "ภาพสวยเกินไป", "ทำงานเร็วเกินไป", "ไม่มีข้อควรระวัง"],
        correct: 0,
        category: "Infographics"
    },

    // 5. Lesson Plans (7 questions)
    {
        question: "ครูสามารถใช้ AI ช่วยเขียนแผนการสอนในส่วนใดได้บ้าง?",
        options: ["วัตถุประสงค์การเรียนรู้", "กิจกรรมการเรียนรู้แบบ Active Learning", "เกณฑ์การวัดผลประเมินผล", "ถูกทุกข้อ"],
        correct: 3,
        category: "Lesson Plans"
    },
    {
        question: "Active Learning คืออะไร?",
        options: ["การเรียนแบบนั่งฟังบรรยาย", "การเรียนรู้ที่ผู้เรียนได้ลงมือทำและมีส่วนร่วม", "การเรียนผ่านทีวี", "การเรียนที่ไม่ต้องเข้าห้องเรียน"],
        correct: 1,
        category: "Lesson Plans"
    },
    {
        question: "Bloom's Taxonomy มักถูกนำมาใช้ร่วมกับ AI เพื่ออะไร?",
        options: ["กำหนดระดับพฤติกรรมการเรียนรู้", "กำหนดราคาหนังสือ", "เลือกสีห้องเรียน", "วัดส่วนสูงนักเรียน"],
        correct: 0,
        category: "Lesson Plans"
    },
    {
        question: "Prompt ที่ดีสำหรับการให้ AI เขียนแผนการสอนควรระบุอะไรบ้าง?",
        options: ["ระดับชั้น, วิชา, หัวข้อ, เวลา, รูปแบบการสอน", "แค่ชื่อวิชา", "แค่ชื่อครู", "ไม่ต้องระบุอะไรเลย"],
        correct: 0,
        category: "Lesson Plans"
    },
    {
        question: "AI ช่วยออกแบบ Rubric Score ได้หรือไม่?",
        options: ["ไม่ได้", "ได้", "เฉพาะภาษาอังกฤษ", "เฉพาะวิชาเลข"],
        correct: 1,
        category: "Lesson Plans"
    },
    {
        question: "ข้อใดคือประโยชน์ของการใช้ AI ช่วยเตรียมสอน?",
        options: ["ครูมีเวลาโฟกัสกับนักเรียนมากขึ้น", "ครูเอาเวลาไปนอน", "ครูไม่ต้องเข้าสอน", "ครูไม่ต้องมีความรู้"],
        correct: 0,
        category: "Lesson Plans"
    },
    {
        question: "หาก AI แนะนำกิจกรรมที่ไม่เหมาะสมกับบริบทโรงเรียน ครูควรทำอย่างไร?",
        options: ["ทำตาม AI ไปเลย", "ปรับปรุงและแก้ไขให้เหมาะสม", "เลิกใช้ AI", "ฟ้องบริษัท AI"],
        correct: 1,
        category: "Lesson Plans"
    },

    // 6. Image Generation (7 questions)
    {
        question: "Text-to-Image Generation คืออะไร?",
        options: ["แปลงภาพเป็นข้อความ", "สร้างภาพจากคำบรรยาย (Prompt)", "แก้ไขภาพถ่าย", "สแกนเอกสาร"],
        correct: 1,
        category: "Image Gen"
    },
    {
        question: "Style Transfer ใน AI หมายถึงอะไร?",
        options: ["การโอนเงิน", "การนำสไตล์ศิลปะของภาพหนึ่งไปใช้กับอีกภาพหนึ่ง", "การเปลี่ยนฟอนต์", "การเปลี่ยนภาษา"],
        correct: 1,
        category: "Image Gen"
    },
    {
        question: "ข้อจำกัดของ AI วาดรูปในปัจจุบัน (2024) ที่มักพบคือ?",
        options: ["วาดนิ้วมือผิดพลาดหรือตัวหนังสือไม่เป็นคำ", "วาดสวยเกินไป", "ใช้สีเยอะเกินไป", "ไม่มีข้อจำกัด"],
        correct: 0,
        category: "Image Gen"
    },
    {
        question: "Inpainting คือเทคนิคอะไร?",
        options: ["การทาสีบ้าน", "การลบหรือแก้ไขวัตถุเฉพาะจุดภายในภาพ", "การวาดภาพใหม่ทั้งหมด", "การปริ้นภาพ"],
        correct: 1,
        category: "Image Gen"
    },
    {
        question: "Stable Diffusion เป็นโมเดลประเภทใด?",
        options: ["Open Source Image Generation Model", "Chatbot", "Search Engine", "Browser"],
        correct: 0,
        category: "Image Gen"
    },
    {
        question: "ลิขสิทธิ์ภาพที่สร้างโดย AI ในปัจจุบัน (ส่วนใหญ่) เป็นอย่างไร?",
        options: ["เป็นของ AI", "ยังมีความคลุมเครือและแตกต่างกันไปตามกฎหมายแต่ละประเทศ", "เป็นของรัฐบาล", "ไม่มีลิขสิทธิ์เลย"],
        correct: 1,
        category: "Image Gen"
    },
    {
        question: "Upscaling คืออะไร?",
        options: ["การดาวน์โหลด", "การเพิ่มความละเอียดของภาพให้ชัดขึ้นด้วย AI", "การย่อภาพ", "การลบภาพ"],
        correct: 1,
        category: "Image Gen"
    }
];
