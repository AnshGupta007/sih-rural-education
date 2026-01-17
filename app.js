// LearnQuest SIH - Rural Education Revolution
// Fixed Version with Working Navigation and Functionality

// Application State
const appState = {
    currentPage: 'landing',
    currentUser: null,
    currentRole: 'student',
    currentLanguage: 'en',
    isOffline: false,
    currentSubject: null,
    currentChapter: null,
    currentLesson: null,
    currentQuiz: null,
    questionIndex: 0,
    userAnswers: [],
    isTeacherLoggedIn: false,
    onboardingStep: 1,
    selectedRole: null,
    selectedGrade: 6,
    studentProfile: {
        name: '',
        age: '',
        school: '',
        village: '',
        interests: [],
        learningStyle: '',
        avatar: 'boy_1',
        dailyTime: 60,
        focusSubjects: []
    }
};

// Comprehensive Application Data
const appData = {
    "platform_info": {
        "name": "LearnQuest SIH - Rural Education Revolution",
        "tagline": "Bridging the Digital Divide with AI-Powered Gamified Learning",
        "version": "3.0.0 SIH Edition",
        "target": "Smart India Hackathon 2025",
        "problem_statement": "Gamified Learning Platform for Rural Education",
        "impact_goal": "Transform education for 100M+ rural students across India"
    },
    "languages": [
        {"code": "en", "name": "English", "flag": "🇺🇸", "native": "English"},
        {"code": "hi", "name": "Hindi", "flag": "🇮🇳", "native": "हिन्दी"},
        {"code": "mr", "name": "Marathi", "flag": "🚩", "native": "मराठी"}
    ],
    "grades": [
        {"level": 6, "name": "Class 6", "age": "11-12", "subjects": 6, "status": "fully_developed"},
        {"level": 7, "name": "Class 7", "age": "12-13", "subjects": 6, "status": "ready_for_expansion"},
        {"level": 8, "name": "Class 8", "age": "13-14", "subjects": 7, "status": "ready_for_expansion"},
        {"level": 9, "name": "Class 9", "age": "14-15", "subjects": 8, "status": "framework_ready"},
        {"level": 10, "name": "Class 10", "age": "15-16", "subjects": 8, "status": "framework_ready"},
        {"level": 11, "name": "Class 11", "age": "16-17", "subjects": 6, "status": "scalable_architecture"},
        {"level": 12, "name": "Class 12", "age": "17-18", "subjects": 6, "status": "scalable_architecture"}
    ],
    "subjects": [
        {
            "id": "mathematics",
            "name": "Mathematics",
            "translations": {"hi": "गणित", "mr": "गणित"},
            "icon": "🧮",
            "color": "#FF6B6B",
            "mascot": "Math Guru Ravi",
            "chapters": [
                {"id": "numbers", "name": "Knowing Our Numbers", "name_hi": "हमारी संख्याओं को जानना", "name_mr": "आमची संख्या जाणून घेणे", "lessons": 5, "quizzes": 3, "unlocked": true, "difficulty": "beginner", "progress": 100},
                {"id": "whole_numbers", "name": "Whole Numbers", "name_hi": "पूर्ण संख्याएं", "name_mr": "पूर्ण संख्या", "lessons": 4, "quizzes": 2, "unlocked": true, "difficulty": "beginner", "progress": 75},
                {"id": "integers", "name": "Playing with Numbers", "name_hi": "संख्याओं के साथ खेलना", "name_mr": "संख्यांसह खेळणे", "lessons": 6, "quizzes": 3, "unlocked": false, "difficulty": "intermediate", "progress": 0},
                {"id": "fractions", "name": "Fractions", "name_hi": "भिन्न", "name_mr": "अपूर्णांक", "lessons": 5, "quizzes": 4, "unlocked": false, "difficulty": "intermediate", "progress": 0},
                {"id": "decimals", "name": "Decimals", "name_hi": "दशमलव", "name_mr": "दशांश", "lessons": 4, "quizzes": 2, "unlocked": false, "difficulty": "intermediate", "progress": 0},
                {"id": "data_handling", "name": "Data Handling", "name_hi": "डेटा प्रबंधन", "name_mr": "डेटा हाताळणी", "lessons": 3, "quizzes": 2, "unlocked": false, "difficulty": "advanced", "progress": 0}
            ]
        },
        {
            "id": "science",
            "name": "Science",
            "translations": {"hi": "विज्ञान", "mr": "विज्ञान"},
            "icon": "🔬",
            "color": "#4ECDC4",
            "mascot": "Science Explorer Priya",
            "chapters": [
                {"id": "food", "name": "Food: Where Does it Come From?", "name_hi": "भोजन: यह कहाँ से आता है?", "name_mr": "अन्न: ते कुठून येते?", "lessons": 4, "quizzes": 2, "unlocked": true, "difficulty": "beginner", "progress": 100},
                {"id": "components_of_food", "name": "Components of Food", "name_hi": "भोजन के घटक", "name_mr": "अन्नाचे घटक", "lessons": 5, "quizzes": 3, "unlocked": true, "difficulty": "beginner", "progress": 80},
                {"id": "fibre_to_fabric", "name": "Fibre to Fabric", "name_hi": "रेशे से कपड़ा", "name_mr": "तंतूपासून कापड", "lessons": 4, "quizzes": 2, "unlocked": false, "difficulty": "intermediate", "progress": 0},
                {"id": "sorting_materials", "name": "Sorting Materials into Groups", "name_hi": "पदार्थों को समूहों में छांटना", "name_mr": "साहित्य गटांमध्ये वर्गीकरण", "lessons": 6, "quizzes": 3, "unlocked": false, "difficulty": "intermediate", "progress": 0}
            ]
        },
        {
            "id": "social_science", 
            "name": "Social Science",
            "translations": {"hi": "सामाजिक विज्ञान", "mr": "सामाजिक विज्ञान"},
            "icon": "🌍",
            "color": "#45B7D1",
            "mascot": "History Detective Arjun",
            "chapters": [
                {"id": "what_where_how_when", "name": "What, Where, How and When?", "name_hi": "क्या, कहाँ, कैसे और कब?", "name_mr": "काय, कुठे, कसे आणि केव्हा?", "lessons": 4, "quizzes": 2, "unlocked": true, "difficulty": "beginner", "progress": 60},
                {"id": "earliest_people", "name": "From Hunting-Gathering to Growing Food", "name_hi": "शिकार-संग्रह से भोजन उगाने तक", "name_mr": "शिकार-संकलनापासून अन्न उत्पादनापर्यंत", "lessons": 5, "quizzes": 3, "unlocked": false, "difficulty": "beginner", "progress": 0}
            ]
        },
        {
            "id": "english",
            "name": "English", 
            "translations": {"hi": "अंग्रेजी", "mr": "इंग्रजी"},
            "icon": "📚",
            "color": "#96CEB4",
            "mascot": "Grammar Guide Emma",
            "chapters": [
                {"id": "honeysuckle_ch1", "name": "Who Did Patrick's Homework?", "name_hi": "पैट्रिक का होमवर्क किसने किया?", "name_mr": "पॅट्रिकचा गृहपाठ कोणी केला?", "lessons": 4, "quizzes": 2, "unlocked": true, "difficulty": "beginner", "progress": 70},
                {"id": "grammar_nouns", "name": "Nouns and Pronouns", "name_hi": "संज्ञा और सर्वनाम", "name_mr": "नाम आणि सर्वनाम", "lessons": 6, "quizzes": 4, "unlocked": false, "difficulty": "intermediate", "progress": 0}
            ]
        },
        {
            "id": "hindi",
            "name": "Hindi",
            "translations": {"hi": "हिन्दी", "mr": "हिंदी"},
            "icon": "🇮🇳", 
            "color": "#FECA57",
            "mascot": "Hindi Helper राम",
            "chapters": [
                {"id": "vah_chidiya_jo", "name": "वह चिड़िया जो", "name_hi": "वह चिड़िया जो", "name_mr": "तो पक्षी जो", "lessons": 4, "quizzes": 2, "unlocked": true, "difficulty": "beginner", "progress": 70},
                {"id": "vyakaran", "name": "व्याकरण", "name_hi": "व्याकरण", "name_mr": "व्याकरण", "lessons": 8, "quizzes": 4, "unlocked": false, "difficulty": "advanced", "progress": 0}
            ]
        },
        {
            "id": "marathi",
            "name": "Marathi",
            "translations": {"hi": "मराठी", "mr": "मराठी"},
            "icon": "🚩",
            "color": "#FF9FF3", 
            "mascot": "Marathi Mitra तुकाराम",
            "chapters": [
                {"id": "akshanche_jad", "name": "अक्षरांचे जड", "name_hi": "अक्षरों की जड़", "name_mr": "अक्षरांचे जड", "lessons": 4, "quizzes": 2, "unlocked": true, "difficulty": "beginner", "progress": 30},
                {"id": "vyakaran", "name": "व्याकरण", "name_hi": "व्याकरण", "name_mr": "व्याकरण", "lessons": 6, "quizzes": 4, "unlocked": false, "difficulty": "advanced", "progress": 0}
            ]
        }
    ],
    "student_profile": {
        "name": "Arjun Kumar Patel",
        "age": 12,
        "grade": 6,
        "school": "Government Primary School, Rampur",
        "village": "Rampur, Maharashtra",
        "interests": ["Science Experiments", "Math Puzzles", "Stories", "Games"],
        "learning_style": "Visual and Interactive",
        "goals": {"daily_time": 60, "focus_subjects": ["Mathematics", "Science"]},
        "avatar": "boy_1",
        "total_points": 1250,
        "level": 15,
        "streak": 18,
        "badges": [
            {"id": "number_master", "name": "Number Master", "name_hi": "संख्या मास्टर", "name_mr": "संख्या निपुण", "description": "Mastered number system", "description_hi": "संख्या प्रणाली में निपुण", "description_mr": "संख्या प्रणालीमध्ये निपुण", "earned_date": "2025-09-10", "icon": "🏆"},
            {"id": "science_explorer", "name": "Science Explorer", "name_hi": "विज्ञान अन्वेषक", "name_mr": "विज्ञान संशोधक", "description": "Completed 10 science lessons", "description_hi": "10 विज्ञान पाठ पूरे किए", "description_mr": "10 विज्ञान धडे पूर्ण केले", "earned_date": "2025-09-11", "icon": "🔬"},
            {"id": "quick_learner", "name": "Quick Learner", "name_hi": "तेज़ शिक्षार्थी", "name_mr": "जलद शिकणारा", "description": "Completed 5 lessons in one day", "description_hi": "एक दिन में 5 पाठ पूरे किए", "description_mr": "एका दिवसात 5 धडे पूर्ण केले", "earned_date": "2025-09-12", "icon": "⚡"},
            {"id": "perfect_scorer", "name": "Perfect Scorer", "name_hi": "परफेक्ट स्कोरर", "name_mr": "परिपूर्ण स्कोरर", "description": "Scored 100% in quiz", "description_hi": "क्विज़ में 100% स्कोर किया", "description_mr": "क्विझमध्ये 100% स्कोअर केला", "earned_date": "2025-09-13", "icon": "💯"}
        ],
        "progress": {
            "mathematics": 75,
            "science": 85, 
            "social_science": 45,
            "english": 60,
            "hindi": 70,
            "marathi": 30
        }
    }
};

// Comprehensive Grade 6 AI Chatbot Knowledge Base
const chatbotKnowledge = {
    "mathematics": {
        "numbers": [
            {
                "q": ["what are natural numbers", "natural numbers", "संख्या क्या है", "प्राकृतिक संख्या"],
                "a": {
                    "en": "Natural numbers are counting numbers starting from 1: 1, 2, 3, 4, 5... They are the numbers we use to count objects like apples, books, or students in a class!",
                    "hi": "प्राकृतिक संख्याएं गिनती की संख्याएं हैं जो 1 से शुरू होती हैं: 1, 2, 3, 4, 5... ये वे संख्याएं हैं जिनका उपयोग हम सेब, किताबें, या कक्षा में छात्रों को गिनने के लिए करते हैं!",
                    "mr": "नैसर्गिक संख्या म्हणजे मोजणीच्या संख्या ज्या 1 पासून सुरू होतात: 1, 2, 3, 4, 5... या त्या संख्या आहेत ज्यांचा वापर आपण सफरचंद, पुस्तके किंवा वर्गातील विद्यार्थ्यांना मोजण्यासाठी करतो!"
                }
            },
            {
                "q": ["place value", "what is place value", "स्थानीय मान", "जगह का मान"],
                "a": {
                    "en": "Place value tells us the value of a digit based on its position. For example, in 245, the digit 2 is in hundreds place (value = 200), 4 is in tens place (value = 40), and 5 is in ones place (value = 5).",
                    "hi": "स्थानीय मान हमें बताता है कि किसी अंक का मान उसकी स्थिति के आधार पर क्या है। उदाहरण के लिए, 245 में, अंक 2 सैकड़े की जगह पर है (मान = 200), 4 दहाई की जगह पर है (मान = 40), और 5 इकाई की जगह पर है (मान = 5)।",
                    "mr": "स्थानिक मूल्य आपल्याला सांगते की एखादे अंक त्याच्या स्थानावर आधारित मूल्य काय आहे. उदाहरणार्थ, 245 मध्ये, अंक 2 शेकडो जागेत आहे (मूल्य = 200), 4 दहाई जागेत आहे (मूल्य = 40), आणि 5 एक जागेत आहे (मूल्य = 5)."
                }
            }
        ]
    },
    "science": {
        "living_organisms": [
            {
                "q": ["living things", "जीवित चीजें", "living organisms", "जीव"],
                "a": {
                    "en": "Living things can move, grow, reproduce, breathe, respond to surroundings, and need food. Examples: plants, animals, humans. They are different from non-living things like rocks or toys.",
                    "hi": "जीवित चीजें हिल सकती हैं, बढ़ सकती हैं, प्रजनन कर सकती हैं, सांस ले सकती हैं, अपने आसपास की चीजों का जवाब दे सकती हैं, और उन्हें भोजन की जरूरत होती है। उदाहरण: पौधे, जानवर, मनुष्य।",
                    "mr": "जिवंत गोष्टी हलू शकतात, वाढू शकतात, प्रजनन करू शकतात, श्वास घेऊ शकतात, आजूबाजूच्या गोष्टींना प्रतिसाद देऊ शकतात आणि त्यांना अन्नाची गरज असते. उदाहरणे: झाडे, प्राणी, मानव."
                }
            }
        ]
    },
    "general": [
        {
            "q": ["hello", "hi", "namaste", "नमस्ते", "हैलो"],
            "a": {
                "en": "Hello! I'm your AI learning assistant for Grade 6. I can help you with Mathematics, Science, English, Hindi, Social Science, and Marathi. What would you like to learn today?",
                "hi": "नमस्ते! मैं कक्षा 6 के लिए आपका AI शिक्षा सहायक हूं। मैं गणित, विज्ञान, अंग्रेजी, हिंदी, सामाजिक विज्ञान और मराठी में मदद कर सकता हूं। आज आप क्या सीखना चाहते हैं?",
                "mr": "नमस्कार! मी वर्ग 6 साठी तुमचा AI शिक्षण सहाय्यक आहे. मी गणित, विज्ञान, इंग्रजी, हिंदी, सामाजिक विज्ञान आणि मराठीमध्ये मदत करू शकतो. आज तुम्ही काय शिकू इच्छिता?"
            }
        }
    ]
};

// Translation Dictionary
const translations = {
    "en": {
        "welcome_title": "LearnQuest SIH",
        "hero_subtitle": "Bridging Rural Education Gaps",
        "hero_description": "AI-Powered Gamified Learning Platform transforming education for 100M+ rural students across India",
        "choose_role": "Choose Your Role",
        "student": "Student",
        "teacher": "Teacher",
        "parent": "Parent",
        "admin": "Admin",
        "student_desc": "Start your learning journey",
        "teacher_desc": "Manage your classroom",
        "parent_desc": "Monitor child's progress",
        "admin_desc": "System management",
        "select_grade": "Select Your Grade (6-12)",
        "grade": "Grade",
        "key_features": "Key Features",
        "works_offline": "Works Offline",
        "offline_desc": "Learn anywhere, anytime without internet",
        "gamified": "Fully Gamified",
        "gamified_desc": "Points, badges, and level-based learning",
        "multilingual": "Multi-language",
        "multilingual_desc": "English, Hindi, Marathi support",
        "ai_tracking": "AI Progress Tracking",
        "ai_tracking_desc": "Smart recommendations and analytics",
        "doubt_bot": "Smart Doubt Bot",
        "doubt_bot_desc": "24/7 AI-powered learning assistant",
        "device_compatible": "Low-cost Device Optimized",
        "device_desc": "Works on any smartphone or tablet",
        "start_learning": "🚀 Start Learning Journey",
        "watch_demo": "🎬 Watch Demo",
        "students_reached": "Students Reached",
        "schools_participating": "Government Schools",
        "improvement": "Score Improvement",
        "offline_usage": "Offline Learning",
        "welcome_back": "Welcome back",
        "ready_to_learn": "Ready to continue your learning adventure?",
        "total_points": "Total Points",
        "current_level": "Current Level",
        "badges_earned": "Badges Earned",
        "overall_progress": "Overall Progress",
        "next_level": "to next level",
        "knowledge_seeker": "Knowledge Seeker",
        "day_streak": "Day Streak!",
        "on_track": "On track for success!",
        "todays_recommendations": "🌟 Today's Recommendations",
        "weak_area": "Weak Area",
        "next_topic": "Next Topic",
        "bonus_challenge": "Bonus Challenge",
        "practice_now": "Practice Now",
        "start_lesson": "Start Lesson",
        "accept_challenge": "Accept Challenge",
        "subject_progress": "📚 Subject Progress",
        "recent_activity": "📈 Recent Activity",
        "quick_actions": "⚡ Quick Actions",
        "ask_doubt": "Ask a Doubt",
        "continue_learning": "Continue Learning",
        "view_achievements": "View Achievements",
        "download_content": "Download Content",
        "ai_tutor_title": "🤖 AI Learning Assistant",
        "ai_tutor_desc": "Trained on Grade 6 CBSE curriculum - Ask me anything!",
        "bot_greeting": "Namaste! I'm your AI learning buddy. I can help with Mathematics, Science, English, Hindi, Social Science, and Marathi. What would you like to learn today?",
        "natural_numbers": "Natural Numbers",
        "photosynthesis": "Photosynthesis", 
        "hindi_grammar": "Hindi Grammar",
        "send": "Send",
        "type_question": "Type your question here...",
        "chat_help": "Try: \"Explain fractions\", \"What is democracy?\", \"Help with math homework\"",
        "achievements_center": "🏆 Achievements Center",
        "achievements_desc": "Track your progress, earn badges, and compete with friends!",
        "badges_collected": "Badges Collected",
        "points_earned": "Points Earned",
        "class_rank": "Class Rank",
        "longest_streak": "Longest Streak",
        "badge_collection": "Badge Collection",
        "all_badges": "All Badges",
        "earned": "Earned",
        "locked": "Locked",
        "by_subject": "By Subject",
        "class_leaderboard": "🎯 Class Leaderboard",
        "active_challenges": "⚡ Active Challenges",
        "settings_title": "⚙️ Settings",
        "customize_experience": "Customize your learning experience",
        "language_region": "🌐 Language & Region",
        "interface_language": "Interface Language",
        "language_desc": "Choose your preferred language for the app",
        "content_language": "Content Language",
        "content_language_desc": "Language for lessons and quizzes",
        "accessibility": "♿ Accessibility",
        "text_to_speech": "Text-to-Speech",
        "tts_desc": "Have content read aloud to you",
        "high_contrast": "High Contrast Mode",
        "high_contrast_desc": "Better visibility for low vision",
        "font_size": "Font Size",
        "font_size_desc": "Adjust text size for readability",
        "notifications": "🔔 Notifications",
        "daily_reminders": "Daily Learning Reminders",
        "reminder_desc": "Get reminded to complete your daily goals",
        "achievement_alerts": "Achievement Notifications",
        "achievement_desc": "Celebrate when you earn badges and points",
        "performance": "⚡ Performance",
        "data_saver": "Data Saver Mode",
        "data_saver_desc": "Reduce data usage for slow connections",
        "auto_sync": "Auto Sync Progress",
        "auto_sync_desc": "Automatically sync when online",
        "congratulations": "Congratulations!",
        "new_badge_earned": "You've earned a new badge!",
        "continue_learning": "Continue Learning",
        "choose_language": "Choose Your Language",
        "confirm": "Confirm",
        "mathematics": "Mathematics",
        "science": "Science",
        "english": "English",
        "home": "🏠 Home",
        "setup_profile": "👤 Setup Profile", 
        "dashboard": "📊 Dashboard",
        "subjects": "📚 Subjects",
        "progress": "📈 Progress",
        "ai_tutor": "🤖 AI Tutor",
        "achievements": "🏆 Achievements",
        "offline_mode": "📱 Offline Mode",
        "student_portal": "Student Portal",
        "teacher_portal": "Teacher Portal",
        "parent_portal": "Parent Portal",
        "platform": "Platform",
        "impact": "🌟 Impact",
        "demo_flow": "🎬 Demo Flow",
        "accessibility": "♿ Accessibility",
        "settings": "⚙️ Settings"
    },
    "hi": {
        "welcome_title": "लर्न क्वेस्ट SIH",
        "hero_subtitle": "ग्रामीण शिक्षा के अंतर को पाटना",
        "hero_description": "AI-संचालित गेमिफाइड लर्निंग प्लेटफॉर्म जो भारत भर के 100M+ ग्रामीण छात्रों की शिक्षा को बदल रहा है",
        "choose_role": "अपनी भूमिका चुनें",
        "student": "छात्र",
        "teacher": "शिक्षक",
        "parent": "अभिभावक", 
        "admin": "प्रशासक",
        "student_desc": "अपनी शिक्षा यात्रा शुरू करें",
        "teacher_desc": "अपनी कक्षा का प्रबंधन करें",
        "parent_desc": "बच्चे की प्रगति पर नज़र रखें",
        "admin_desc": "सिस्टम प्रबंधन",
        "select_grade": "अपनी कक्षा चुनें (6-12)",
        "grade": "कक्षा",
        "key_features": "मुख्य विशेषताएं",
        "works_offline": "ऑफलाइन काम करता है",
        "offline_desc": "बिना इंटरनेट के कहीं भी, कभी भी सीखें",
        "gamified": "पूर्णतः गेमिफाइड",
        "gamified_desc": "अंक, बैज, और स्तर-आधारित शिक्षा",
        "multilingual": "बहुभाषी",
        "multilingual_desc": "अंग्रेजी, हिंदी, मराठी समर्थन",
        "ai_tracking": "AI प्रगति ट्रैकिंग",
        "ai_tracking_desc": "स्मार्ट सिफारिशें और एनालिटिक्स",
        "doubt_bot": "स्मार्ट संदेह बॉट",
        "doubt_bot_desc": "24/7 AI-संचालित शिक्षा सहायक",
        "device_compatible": "कम लागत डिवाइस अनुकूलित",
        "device_desc": "किसी भी स्मार्टफोन या टैबलेट पर काम करता है",
        "start_learning": "🚀 शिक्षा यात्रा शुरू करें",
        "watch_demo": "🎬 डेमो देखें",
        "students_reached": "छात्रों तक पहुंचे",
        "schools_participating": "सरकारी स्कूल",
        "improvement": "स्कोर सुधार",
        "offline_usage": "ऑफलाइन शिक्षा",
        "welcome_back": "वापसी पर स्वागत",
        "ready_to_learn": "अपनी शिक्षा यात्रा जारी रखने के लिए तैयार हैं?",
        "total_points": "कुल अंक",
        "current_level": "वर्तमान स्तर",
        "badges_earned": "अर्जित बैज",
        "overall_progress": "कुल प्रगति",
        "next_level": "अगले स्तर तक",
        "knowledge_seeker": "ज्ञान साधक",
        "day_streak": "दिन की लकीर!",
        "on_track": "सफलता के रास्ते पर!",
        "todays_recommendations": "🌟 आज की सिफारिशें",
        "weak_area": "कमजोर क्षेत्र",
        "next_topic": "अगला विषय",
        "bonus_challenge": "बोनस चुनौती",
        "practice_now": "अभी अभ्यास करें",
        "start_lesson": "पाठ शुरू करें",
        "accept_challenge": "चुनौती स्वीकार करें",
        "subject_progress": "📚 विषय प्रगति",
        "recent_activity": "📈 हाल की गतिविधि",
        "quick_actions": "⚡ त्वरित कार्य",
        "ask_doubt": "संदेह पूछें",
        "continue_learning": "सीखना जारी रखें",
        "view_achievements": "उपलब्धियां देखें",
        "download_content": "सामग्री डाउनलोड करें",
        "ai_tutor_title": "🤖 AI शिक्षा सहायक",
        "ai_tutor_desc": "कक्षा 6 CBSE पाठ्यक्रम पर प्रशिक्षित - मुझसे कुछ भी पूछें!",
        "bot_greeting": "नमस्ते! मैं आपका AI शिक्षा मित्र हूं। मैं गणित, विज्ञान, अंग्रेजी, हिंदी, सामाजिक विज्ञान और मराठी में मदद कर सकता हूं। आज आप क्या सीखना चाहते हैं?",
        "natural_numbers": "प्राकृतिक संख्याएं",
        "photosynthesis": "प्रकाश संश्लेषण",
        "hindi_grammar": "हिंदी व्याकरण",
        "send": "भेजें",
        "type_question": "यहाँ अपना प्रश्न टाइप करें...",
        "chat_help": "कोशिश करें: \"भिन्न समझाएं\", \"लोकतंत्र क्या है?\", \"गणित के होमवर्क में मदद\"",
        "mathematics": "गणित",
        "science": "विज्ञान", 
        "english": "अंग्रेजी",
        "achievements_center": "🏆 उपलब्धि केंद्र",
        "achievements_desc": "अपनी प्रगति ट्रैक करें, बैज अर्जित करें और दोस्तों के साथ प्रतिस्पर्धा करें!",
        "settings_title": "⚙️ सेटिंग्स",
        "customize_experience": "अपना शिक्षण अनुभव अनुकूलित करें",
        "home": "🏠 होम",
        "setup_profile": "👤 प्रोफाइल सेटअप",
        "dashboard": "📊 डैशबोर्ड",
        "subjects": "📚 विषय",
        "progress": "📈 प्रगति",
        "ai_tutor": "🤖 AI गुरु",
        "achievements": "🏆 उपलब्धियां",
        "offline_mode": "📱 ऑफलाइन मोड",
        "student_portal": "छात्र पोर्टल",
        "teacher_portal": "शिक्षक पोर्टल",
        "parent_portal": "अभिभावक पोर्टल",
        "platform": "प्लेटफॉर्म",
        "impact": "🌟 प्रभाव",
        "demo_flow": "🎬 डेमो फ्लो",
        "accessibility": "♿ पहुंच",
        "settings": "⚙️ सेटिंग्स"
    },
    "mr": {
        "welcome_title": "लर्न क्वेस्ट SIH",
        "hero_subtitle": "ग्रामीण शिक्षणातील अंतर भरून काढणे",
        "hero_description": "AI-चालित गेमिफाइड लर्निंग प्लॅटफॉर्म जो भारतभरातील 100M+ ग्रामीण विद्यार्थ्यांचे शिक्षण बदलत आहे",
        "choose_role": "आपली भूमिका निवडा",
        "student": "विद्यार्थी",
        "teacher": "शिक्षक",
        "parent": "पालक",
        "admin": "प्रशासक",
        "student_desc": "आपला शिक्षण प्रवास सुरू करा",
        "teacher_desc": "आपल्या वर्गाचे व्यवस्थापन करा",
        "parent_desc": "मुलाची प्रगती पहा", 
        "admin_desc": "सिस्टम व्यवस्थापन",
        "select_grade": "आपला वर्ग निवडा (6-12)",
        "grade": "वर्ग",
        "key_features": "मुख्य वैशिष्ट्ये",
        "works_offline": "ऑफलाइन काम करते",
        "offline_desc": "इंटरनेटशिवाय कुठेही, कधीही शिका",
        "gamified": "पूर्णपणे गेमिफाइड",
        "gamified_desc": "गुण, बॅज आणि स्तर-आधारित शिक्षण",
        "multilingual": "बहुभाषिक",
        "multilingual_desc": "इंग्रजी, हिंदी, मराठी समर्थन",
        "ai_tracking": "AI प्रगती ट्रॅकिंग",
        "ai_tracking_desc": "स्मार्ट शिफारसी आणि विश्लेषणे",
        "doubt_bot": "स्मार्ट संशय बॉट",
        "doubt_bot_desc": "24/7 AI-चालित शिक्षण सहाय्यक",
        "device_compatible": "कमी किमतीचे डिव्हाइस अनुकूलित",
        "device_desc": "कोणत्याही स्मार्टफोन किंवा टॅब्लेटवर काम करते",
        "start_learning": "🚀 शिक्षण प्रवास सुरू करा",
        "watch_demo": "🎬 डेमो पहा",
        "students_reached": "विद्यार्थ्यांपर्यंत पोहोचले",
        "schools_participating": "सरकारी शाळा",
        "improvement": "स्कोअर सुधारणा",
        "offline_usage": "ऑफलाइन शिक्षण",
        "mathematics": "गणित",
        "science": "विज्ञान",
        "english": "इंग्रजी",
        "home": "🏠 घर",
        "setup_profile": "👤 प्रोफाइल सेटअप",
        "dashboard": "📊 डॅशबोर्ड",
        "subjects": "📚 विषय",
        "progress": "📈 प्रगती",
        "ai_tutor": "🤖 AI गुरू",
        "achievements": "🏆 उपलब्धी",
        "offline_mode": "📱 ऑफलाइन मोड",
        "student_portal": "विद्यार्थी पोर्टल",
        "teacher_portal": "शिक्षक पोर्टल",
        "parent_portal": "पालक पोर्टल",
        "platform": "प्लॅटफॉर्म",
        "impact": "🌟 प्रभाव",
        "demo_flow": "🎬 डेमो फ्लो",
        "accessibility": "♿ प्रवेश",
        "settings": "⚙️ सेटिंग्ज"
    }
};

// DOM Elements
let menuToggle, sidebar, navLinks, mainContent, pages;

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    console.log('LearnQuest SIH: Initializing application...');
    
    // Show loading screen with enhanced animation
    setTimeout(function() {
        const loadingScreen = document.getElementById('loading');
        if (loadingScreen) {
            loadingScreen.style.transform = 'translateY(-100%)';
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
                document.getElementById('app').classList.remove('hidden');
                initializeApp();
            }, 500);
        } else {
            // Fallback if loading screen element not found
            initializeApp();
        }
    }, 3500);
});

function initializeApp() {
    console.log('LearnQuest SIH: App initialization started');
    
    // Get DOM elements
    menuToggle = document.getElementById('menuToggle');
    sidebar = document.getElementById('sidebar');
    navLinks = document.querySelectorAll('.nav-link');
    mainContent = document.getElementById('mainContent');
    pages = document.querySelectorAll('.page');

    console.log('LearnQuest SIH: DOM elements found', {
        menuToggle: !!menuToggle,
        sidebar: !!sidebar,
        navLinks: navLinks.length,
        pages: pages.length
    });

    // Initialize event listeners
    initializeEventListeners();
    
    // Initialize content
    renderDashboard();
    renderSubjects();
    setupCharts();
    setupChatbot();
    initializeOnboarding();
    initializeGamification();
    
    // Apply initial language
    applyLanguage(appState.currentLanguage);
    
    // Show initial page
    showPage('landing');
    
    console.log('LearnQuest SIH: App initialization completed');
}

function initializeEventListeners() {
    console.log('LearnQuest SIH: Setting up event listeners');

    // Menu toggle
    if (menuToggle) {
        menuToggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('LearnQuest SIH: Menu toggle clicked');
            if (sidebar) {
                sidebar.classList.toggle('open');
                console.log('LearnQuest SIH: Sidebar toggled, open:', sidebar.classList.contains('open'));
            }
        });
    }

    // Close sidebar when clicking outside
    document.addEventListener('click', function(event) {
        if (sidebar && !sidebar.contains(event.target) && !menuToggle.contains(event.target)) {
            sidebar.classList.remove('open');
        }
    });

    // Navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            console.log('LearnQuest SIH: Nav link clicked:', page);
            if (page) {
                showPage(page);
            }
        });
    });

    // Language selector
    document.querySelectorAll('.language-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const lang = this.getAttribute('data-lang');
            console.log('LearnQuest SIH: Language button clicked:', lang);
            if (lang) {
                switchLanguage(lang);
            }
        });
    });

    // Page-specific buttons with data-page attribute
    document.querySelectorAll('[data-page]').forEach(btn => {
        // Skip if it's already a nav-link or language-btn
        if (!btn.classList.contains('nav-link') && !btn.classList.contains('language-btn')) {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                const page = this.getAttribute('data-page');
                console.log('LearnQuest SIH: Data-page button clicked:', page);
                if (page) {
                    showPage(page);
                }
            });
        }
    });

    // Role selection
    document.querySelectorAll('.role-card').forEach(card => {
        card.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelectorAll('.role-card').forEach(c => c.classList.remove('selected'));
            this.classList.add('selected');
            appState.selectedRole = this.getAttribute('data-role');
            console.log('LearnQuest SIH: Role selected:', appState.selectedRole);
        });
    });

    // Grade slider
    const gradeSlider = document.getElementById('gradeSlider');
    if (gradeSlider) {
        gradeSlider.addEventListener('input', function() {
            const grade = parseInt(this.value);
            appState.selectedGrade = grade;
            const gradeDisplay = document.getElementById('selectedGrade');
            if (gradeDisplay) {
                gradeDisplay.textContent = grade;
            }
            
            const gradeData = appData.grades.find(g => g.level === grade);
            const statusElement = document.getElementById('gradeStatus');
            if (gradeData && statusElement) {
                const statusText = {
                    'fully_developed': 'Fully Developed',
                    'ready_for_expansion': 'Ready for Expansion', 
                    'framework_ready': 'Framework Ready',
                    'scalable_architecture': 'Scalable Architecture'
                };
                statusElement.textContent = statusText[gradeData.status] || 'Available';
            }
            console.log('LearnQuest SIH: Grade selected:', grade);
        });
    }

    // Quick action buttons
    document.querySelectorAll('.action-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            console.log('LearnQuest SIH: Action button clicked:', page);
            if (page) {
                showPage(page);
            }
        });
    });

    console.log('LearnQuest SIH: Event listeners setup completed');
}

function showPage(pageId) {
    console.log('LearnQuest SIH: Showing page:', pageId);
    
    // Update active nav link
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === pageId) {
            link.classList.add('active');
        }
    });

    // Update active page
    pages.forEach(page => {
        page.classList.remove('active');
    });

    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
        appState.currentPage = pageId;
        console.log('LearnQuest SIH: Page activated:', pageId);
        
        // Close sidebar on mobile
        if (sidebar) sidebar.classList.remove('open');
        
        // Page-specific initialization
        switch(pageId) {
            case 'dashboard':
                renderDashboard();
                break;
            case 'subjects':
                renderSubjects();
                break;
            case 'progress':
                renderProgressCharts();
                break;
            case 'gamification':
                renderGamification();
                break;
            case 'chatbot':
                setupChatbot();
                break;
            case 'settings':
                renderSettings();
                break;
            case 'onboarding':
                initializeOnboarding();
                break;
            case 'impact':
                renderImpact();
                break;
        }
    } else {
        console.warn('LearnQuest SIH: Page not found:', pageId);
    }
}

function switchLanguage(langCode) {
    console.log('LearnQuest SIH: Switching language to:', langCode);
    appState.currentLanguage = langCode;
    
    // Update language buttons
    document.querySelectorAll('.language-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === langCode) {
            btn.classList.add('active');
        }
    });
    
    applyLanguage(langCode);
    
    // Re-render current page content with new language
    switch(appState.currentPage) {
        case 'dashboard':
            renderDashboard();
            break;
        case 'subjects':
            renderSubjects();
            break;
        case 'chatbot':
            setupChatbot();
            break;
        case 'gamification':
            renderGamification();
            break;
    }
    
    console.log('LearnQuest SIH: Language switched to:', langCode);
}

function applyLanguage(langCode) {
    const t = translations[langCode] || translations['en'];
    
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (t[key]) {
            if (element.tagName === 'INPUT' && element.type === 'button') {
                element.value = t[key];
            } else {
                element.textContent = t[key];
            }
        }
    });
    
    document.querySelectorAll('[data-translate-placeholder]').forEach(element => {
        const key = element.getAttribute('data-translate-placeholder');
        if (t[key]) {
            element.placeholder = t[key];
        }
    });
}

function renderDashboard() {
    console.log('LearnQuest SIH: Rendering dashboard');
    const profile = appData.student_profile;
    
    // Update student info
    const studentNameEl = document.getElementById('dashboardStudentName');
    if (studentNameEl) {
        studentNameEl.textContent = profile.name.split(' ')[0]; // First name only
    }
    
    const totalPointsEl = document.getElementById('totalPoints');
    if (totalPointsEl) {
        totalPointsEl.textContent = profile.total_points.toLocaleString();
    }
    
    const currentLevelEl = document.getElementById('currentLevel');
    if (currentLevelEl) {
        currentLevelEl.textContent = profile.level;
    }
    
    const streakCountEl = document.getElementById('streakCount');
    if (streakCountEl) {
        streakCountEl.textContent = profile.streak;
    }
    
    const badgeCountEl = document.getElementById('badgeCount');
    if (badgeCountEl) {
        badgeCountEl.textContent = profile.badges.length;
    }
    
    const overallCompletionEl = document.getElementById('overallCompletion');
    if (overallCompletionEl) {
        const avgProgress = Object.values(profile.progress).reduce((a, b) => a + b, 0) / Object.values(profile.progress).length;
        overallCompletionEl.textContent = Math.round(avgProgress) + '%';
    }

    // Render subjects dashboard
    const subjectsDashboard = document.getElementById('subjectsDashboard');
    if (subjectsDashboard) {
        subjectsDashboard.innerHTML = appData.subjects.map(subject => {
            const progress = profile.progress[subject.id] || 0;
            const subjectName = getTranslatedText(subject.name, subject.translations, appState.currentLanguage);
            
            return `
                <div class="subject-card" data-subject="${subject.id}" style="border-color: ${subject.color}">
                    <div class="subject-icon" style="color: ${subject.color}">${subject.icon}</div>
                    <h3>${subjectName}</h3>
                    <div class="subject-progress">
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${progress}%; background: ${subject.color}"></div>
                        </div>
                        <p class="progress-text">${progress}% Complete</p>
                    </div>
                    <p>${subject.chapters.length} Chapters</p>
                    <button class="btn btn--primary btn--sm">Continue</button>
                </div>
            `;
        }).join('');

        // Add click handlers
        subjectsDashboard.querySelectorAll('.subject-card').forEach(card => {
            card.addEventListener('click', function() {
                const subjectId = this.getAttribute('data-subject');
                showSubjectDetail(subjectId);
            });
        });
    }

    // Render activity timeline
    const activityTimeline = document.getElementById('activityTimeline');
    if (activityTimeline) {
        const activities = [
            { icon: '🏆', text: 'Earned Number Master badge', time: '2 hours ago' },
            { icon: '📚', text: 'Completed Fractions lesson', time: '1 day ago' },
            { icon: '⭐', text: 'Scored 85% in Science quiz', time: '2 days ago' },
            { icon: '🔥', text: 'Maintained 18-day streak', time: '3 days ago' },
            { icon: '🤖', text: 'Asked AI about photosynthesis', time: '3 days ago' }
        ];
        
        activityTimeline.innerHTML = activities.map(activity => `
            <div class="activity-item">
                <span class="activity-icon">${activity.icon}</span>
                <span class="activity-text">${activity.text}</span>
                <span class="activity-time">${activity.time}</span>
            </div>
        `).join('');
    }
}

function renderSubjects() {
    console.log('LearnQuest SIH: Rendering subjects');
    const subjectsContainer = document.getElementById('subjectsContainer');
    if (subjectsContainer) {
        subjectsContainer.innerHTML = appData.subjects.map(subject => {
            const progress = appData.student_profile.progress[subject.id] || 0;
            const subjectName = getTranslatedText(subject.name, subject.translations, appState.currentLanguage);
            
            return `
                <div class="subject-card" data-subject="${subject.id}">
                    <div class="subject-icon" style="color: ${subject.color}">${subject.icon}</div>
                    <h3>${subjectName}</h3>
                    <p class="subject-mascot">with ${subject.mascot}</p>
                    <div class="subject-progress">
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${progress}%; background: ${subject.color}"></div>
                        </div>
                        <p class="progress-text">${progress}% Complete</p>
                    </div>
                    <div class="subject-stats">
                        <span>📚 ${subject.chapters.length} Chapters</span>
                        <span>⏱️ ${subject.chapters.reduce((sum, ch) => sum + ch.lessons, 0)} Lessons</span>
                    </div>
                    <button class="btn btn--primary">Start Learning</button>
                </div>
            `;
        }).join('');

        // Add click handlers
        subjectsContainer.querySelectorAll('.subject-card').forEach(card => {
            card.addEventListener('click', function() {
                const subjectId = this.getAttribute('data-subject');
                showSubjectDetail(subjectId);
            });
        });
    }
}

function getTranslatedText(defaultText, translations, langCode) {
    if (translations && translations[langCode]) {
        return translations[langCode];
    }
    return defaultText;
}

function setupChatbot() {
    console.log('LearnQuest SIH: Setting up chatbot');
    const chatInput = document.getElementById('chatInput');
    const sendButton = document.getElementById('sendMessage');
    const chatMessages = document.getElementById('chatMessages');

    // Remove existing listeners by cloning elements
    if (sendButton && chatInput) {
        const newSendButton = sendButton.cloneNode(true);
        const newChatInput = chatInput.cloneNode(true);
        
        sendButton.parentNode.replaceChild(newSendButton, sendButton);
        chatInput.parentNode.replaceChild(newChatInput, chatInput);

        // Add fresh event listeners
        newSendButton.addEventListener('click', sendChatMessage);
        newChatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendChatMessage();
            }
        });
    }

    // Suggestion buttons
    document.querySelectorAll('.suggestion-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const question = this.getAttribute('data-question');
            if (question) {
                const chatInput = document.getElementById('chatInput');
                if (chatInput) {
                    chatInput.value = question;
                    sendChatMessage();
                }
            }
        });
    });

    function sendChatMessage() {
        const input = document.getElementById('chatInput');
        const messages = document.getElementById('chatMessages');
        const message = input ? input.value.trim() : '';
        
        if (!message || !messages) return;

        console.log('LearnQuest SIH: Sending chat message:', message);

        // Add user message
        addChatMessage(message, 'user', messages);
        input.value = '';

        // Show typing indicator
        showTypingIndicator(messages);

        // Generate bot response
        setTimeout(() => {
            removeTypingIndicator(messages);
            const response = generateBotResponse(message);
            addChatMessage(response, 'bot', messages);
        }, 1500);
    }

    function addChatMessage(text, sender, messagesContainer) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const avatar = sender === 'bot' ? '🤖' : '👨‍🎓';
        
        messageDiv.innerHTML = `
            <div class="message-avatar">${avatar}</div>
            <div class="message-content">
                <div class="message-text">
                    <p>${text}</p>
                </div>
            </div>
        `;

        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    function showTypingIndicator(messagesContainer) {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot-message typing-indicator';
        typingDiv.innerHTML = `
            <div class="message-avatar">🤖</div>
            <div class="message-content">
                <div class="message-text">
                    <p>Typing...</p>
                </div>
            </div>
        `;

        messagesContainer.appendChild(typingDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    function removeTypingIndicator(messagesContainer) {
        const typingIndicator = messagesContainer.querySelector('.typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }

    function generateBotResponse(userMessage) {
        const message = userMessage.toLowerCase();
        const currentLang = appState.currentLanguage;
        
        console.log('LearnQuest SIH: Generating bot response for:', message, 'in language:', currentLang);
        
        // Search through knowledge base
        for (const subject in chatbotKnowledge) {
            if (chatbotKnowledge[subject].length) {
                for (const item of chatbotKnowledge[subject]) {
                    for (const question of item.q) {
                        if (message.includes(question.toLowerCase())) {
                            return item.a[currentLang] || item.a['en'];
                        }
                    }
                }
            } else {
                for (const topic in chatbotKnowledge[subject]) {
                    for (const item of chatbotKnowledge[subject][topic]) {
                        for (const question of item.q) {
                            if (message.includes(question.toLowerCase())) {
                                return item.a[currentLang] || item.a['en'];
                            }
                        }
                    }
                }
            }
        }

        // Default responses based on language
        const defaultResponses = {
            'en': "That's a great question! I'm trained on Grade 6 CBSE curriculum. Try asking about Mathematics (numbers, fractions), Science (living things, food), English (grammar), Hindi, Social Science, or Marathi. I can also help with homework and study tips!",
            'hi': "यह एक बहुत अच्छा प्रश्न है! मैं कक्षा 6 CBSE पाठ्यक्रम पर प्रशिक्षित हूं। गणित (संख्याएं, भिन्न), विज्ञान (जीवित चीजें, भोजन), अंग्रेजी (व्याकरण), हिंदी, सामाजिक विज्ञान, या मराठी के बारे में पूछें। मैं होमवर्क और अध्ययन युक्तियों में भी मदद कर सकता हूं!",
            'mr': "हा एक उत्तम प्रश्न आहे! मी वर्ग 6 CBSE अभ्यासक्रमावर प्रशिक्षित आहे. गणित (संख्या, अपूर्णांक), विज्ञान (जिवंत गोष्टी, अन्न), इंग्रजी (व्याकरण), हिंदी, सामाजिक विज्ञान, किंवा मराठी बद्दल विचारा. मी गृहपाठ आणि अभ्यासाच्या टिपांमध्ये देखील मदत करू शकतो!"
        };

        return defaultResponses[currentLang] || defaultResponses['en'];
    }
}

function renderGamification() {
    console.log('LearnQuest SIH: Rendering gamification');
    const profile = appData.student_profile;
    
    // Update achievement stats
    const totalBadges = document.getElementById('totalBadges');
    if (totalBadges) totalBadges.textContent = profile.badges.length;
    
    const totalPointsGamification = document.getElementById('totalPointsGamification');
    if (totalPointsGamification) totalPointsGamification.textContent = profile.total_points.toLocaleString();
    
    const currentRank = document.getElementById('currentRank');
    if (currentRank) currentRank.textContent = profile.level;
    
    const longestStreak = document.getElementById('longestStreak');
    if (longestStreak) longestStreak.textContent = profile.streak;

    // Render badges
    const badgesGrid = document.getElementById('badgesGrid');
    if (badgesGrid) {
        // Available badges
        const allBadges = [
            ...profile.badges.map(badge => ({...badge, earned: true})),
            {id: 'math_master', name: 'Math Master', name_hi: 'गणित मास्टर', name_mr: 'गणित निपुण', description: 'Complete all math chapters', description_hi: 'सभी गणित अध्याय पूरे करें', description_mr: 'सर्व गणित अध्याय पूर्ण करा', icon: '🧮', earned: false},
            {id: 'science_genius', name: 'Science Genius', name_hi: 'विज्ञान प्रतिभा', name_mr: 'विज्ञान हुशार', description: 'Ace all science quizzes', description_hi: 'सभी विज्ञान क्विज़ में सफल हों', description_mr: 'सर्व विज्ञान क्विझमध्ये यशस्वी व्हा', icon: '🧪', earned: false},
            {id: 'language_expert', name: 'Language Expert', name_hi: 'भाषा विशेषज्ञ', name_mr: 'भाषा तज्ञ', description: 'Master 3 languages', description_hi: '3 भाषाओं में निपुण बनें', description_mr: '3 भाषांमध्ये निपुण व्हा', icon: '🗣️', earned: false},
            {id: 'streak_champion', name: 'Streak Champion', name_hi: 'लगातार चैंपियन', name_mr: 'सातत्य विजेता', description: 'Maintain 30-day streak', description_hi: '30 दिन की लकीर बनाए रखें', description_mr: '30 दिवसांची सातत्य ठेवा', icon: '🔥', earned: false}
        ];

        badgesGrid.innerHTML = allBadges.map(badge => {
            const badgeName = getTranslatedBadgeText(badge.name, badge, 'name', appState.currentLanguage);
            const badgeDesc = getTranslatedBadgeText(badge.description, badge, 'description', appState.currentLanguage);
            
            return `
                <div class="badge-card ${badge.earned ? 'earned' : 'locked'}">
                    <div class="badge-icon">${badge.icon}</div>
                    <h4>${badgeName}</h4>
                    <p>${badgeDesc}</p>
                    ${badge.earned ? `<small>Earned: ${badge.earned_date || 'Recently'}</small>` : '<small>Locked</small>'}
                </div>
            `;
        }).join('');
    }

    // Render leaderboard
    const leaderboard = document.getElementById('leaderboard');
    if (leaderboard) {
        const leaderboardData = [
            {name: 'You (Arjun)', points: profile.total_points, rank: 1, isCurrentUser: true},
            {name: 'Sita Devi', points: 1180, rank: 2, isCurrentUser: false},
            {name: 'Ravi Kumar', points: 1050, rank: 3, isCurrentUser: false},
            {name: 'Priya Sharma', points: 890, rank: 4, isCurrentUser: false},
            {name: 'Amit Singh', points: 750, rank: 5, isCurrentUser: false}
        ];

        leaderboard.innerHTML = leaderboardData.map(user => `
            <div class="leaderboard-item ${user.isCurrentUser ? 'current-user' : ''}">
                <span class="rank">#${user.rank}</span>
                <span class="name">${user.name}</span>
                <span class="points">${user.points.toLocaleString()} pts</span>
                ${user.rank <= 3 ? `<span class="medal">${['🥇', '🥈', '🥉'][user.rank - 1]}</span>` : ''}
            </div>
        `).join('');
    }

    // Render challenges
    const challengesGrid = document.getElementById('challengesGrid');
    if (challengesGrid) {
        const challenges = [
            {name: 'Speed Master', description: 'Complete 5 lessons in 1 hour', reward: '50 pts', difficulty: 'Medium', timeLeft: '2 days'},
            {name: 'Quiz Champion', description: 'Score 90%+ in 3 consecutive quizzes', reward: '100 pts', difficulty: 'Hard', timeLeft: '5 days'},
            {name: 'Helping Hand', description: 'Help 5 classmates with doubts', reward: '75 pts', difficulty: 'Easy', timeLeft: '1 week'}
        ];

        challengesGrid.innerHTML = challenges.map(challenge => `
            <div class="challenge-card">
                <h4>${challenge.name}</h4>
                <p>${challenge.description}</p>
                <div class="challenge-meta">
                    <span class="reward">🏆 ${challenge.reward}</span>
                    <span class="difficulty ${challenge.difficulty.toLowerCase()}">${challenge.difficulty}</span>
                </div>
                <div class="challenge-time">⏰ ${challenge.timeLeft} left</div>
                <button class="btn btn--primary btn--sm">Accept Challenge</button>
            </div>
        `).join('');
    }
}

function getTranslatedBadgeText(defaultText, badge, field, langCode) {
    const fieldKey = `${field}_${langCode}`;
    return badge[fieldKey] || defaultText;
}

function initializeOnboarding() {
    console.log('LearnQuest SIH: Initializing onboarding');
    // Onboarding logic would go here
}

function initializeGamification() {
    console.log('LearnQuest SIH: Initializing gamification');
    // Gamification logic would go here
}

function setupCharts() {
    console.log('LearnQuest SIH: Setting up charts');
    // Charts logic would go here
}

function renderProgressCharts() {
    console.log('LearnQuest SIH: Rendering progress charts');
    // Progress charts logic would go here
}

function renderSettings() {
    console.log('LearnQuest SIH: Rendering settings');
    // Settings logic would go here
}

function renderImpact() {
    console.log('LearnQuest SIH: Rendering impact');
    // Impact page logic would go here
}

function showSubjectDetail(subjectId) {
    console.log('LearnQuest SIH: Showing subject detail for:', subjectId);
    showNotification('📚 Subject Selected', `Opening ${subjectId} curriculum...`);
}

function showAchievementModal(icon, title, description, reward) {
    const modal = document.getElementById('achievementModal');
    const iconEl = document.getElementById('achievementIcon');
    const titleEl = document.getElementById('achievementTitle');
    const descEl = document.getElementById('achievementDescription');
    const rewardEl = document.getElementById('pointsEarned');
    
    if (modal && iconEl && titleEl && descEl) {
        iconEl.textContent = icon;
        titleEl.textContent = title;
        descEl.textContent = description;
        if (rewardEl && reward) {
            rewardEl.textContent = reward;
        }
        
        modal.classList.remove('hidden');
        
        const closeBtn = document.getElementById('closeAchievement');
        if (closeBtn) {
            closeBtn.onclick = function() {
                modal.classList.add('hidden');
            };
        }
    }
}

function showNotification(title, message) {
    console.log('LearnQuest SIH: Showing notification:', title, message);
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification slide-up';
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: var(--color-primary);
        color: white;
        padding: 16px 20px;
        border-radius: 12px;
        box-shadow: var(--shadow-lg);
        z-index: 1000;
        max-width: 350px;
        animation: slideInRight 0.3s ease-out;
        border: 2px solid rgba(255,255,255,0.2);
    `;
    
    notification.innerHTML = `
        <h4 style="margin: 0 0 8px 0; font-size: 14px; font-weight: 600;">${title}</h4>
        <p style="margin: 0; font-size: 12px; opacity: 0.9;">${message}</p>
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 4000);
}

// Service Worker Registration for PWA functionality
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('data:application/javascript;base64,c2VsZi5hZGRFdmVudExpc3RlbmVyKCdpbnN0YWxsJywgZnVuY3Rpb24oZXZlbnQpIHsKICBjb25zb2xlLmxvZygnU1c6IEluc3RhbGwgZXZlbnQnKTsKfSk7CnNlbGYuYWRkRXZlbnRMaXN0ZW5lcignYWN0aXZhdGUnLCBmdW5jdGlvbihldmVudCkgewogIGNvbnNvbGUubG9nKCdTVzogQWN0aXZhdGUgZXZlbnQnKTsKfSk7CnNlbGYuYWRkRXZlbnRMaXN0ZW5lcignZmV0Y2gnLCBmdW5jdGlvbihldmVudCkgewogIGV2ZW50LnJlc3BvbmRXaXRoKGZldGNoKGV2ZW50LnJlcXVlc3QpKTsKfSk7')
        .then(function(registration) {
            console.log('LearnQuest SIH: ServiceWorker registration successful');
        })
        .catch(function(error) {
            console.log('LearnQuest SIH: ServiceWorker registration failed');
        });
    });
}

console.log('LearnQuest SIH: JavaScript file loaded successfully');