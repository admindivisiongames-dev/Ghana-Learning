import React, { useState } from "react";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView, ScrollView, View, Text, StyleSheet, TouchableOpacity, TextInput } from "react-native";

const subjects = [
  { name: "Core Mathematics", units: ["Number and numeration", "Algebra", "Trigonometry", "Statistics"] },
  { name: "English Language", units: ["Comprehension", "Summary writing", "Essay writing", "Grammar"] },
  { name: "Integrated Science", units: ["Cells and organisation", "Energy", "Electricity", "Ecology"] },
  { name: "Social Studies", units: ["Environment", "Governance", "Culture and identity", "Development"] },
  { name: "Elective Mathematics", units: ["Functions", "Vectors", "Calculus", "Probability"] },
  { name: "Physics", units: ["Measurement", "Motion", "Forces", "Waves"] }
];

const questions = [
  { q: "Which ratio represents sine in a right-angled triangle?", options: ["Opposite ÷ Hypotenuse", "Adjacent ÷ Hypotenuse", "Opposite ÷ Adjacent"], answer: 0, explanation: "Sine is opposite divided by hypotenuse." },
  { q: "Which cell organelle releases most of the cell's usable energy?", options: ["Ribosome", "Mitochondrion", "Nucleus"], answer: 1, explanation: "Mitochondria are the main site of aerobic respiration." },
  { q: "Choose the correctly spelt word.", options: ["Enviroment", "Environment", "Environmant"], answer: 1, explanation: "Environment is the correct spelling." }
];

export default function App() {
  const [tab, setTab] = useState("Home");
  const [subject, setSubject] = useState(null);
  const [unit, setUnit] = useState("");
  const [student, setStudent] = useState("Student");
  const [name, setName] = useState("Student");
  const [quiz, setQuiz] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState(null);
  const [score, setScore] = useState(0);

  const startQuiz = () => {
    setQuestionIndex(0);
    setAnswer(null);
    setScore(0);
    setQuiz(true);
  };

  const chooseAnswer = (index) => {
    if (answer !== null) return;
    setAnswer(index);
    if (index === questions[questionIndex].answer) setScore((value) => value + 1);
  };

  const nextQuestion = () => {
    if (questionIndex === questions.length - 1) {
      setQuiz(false);
      setUnit("Quiz finished! You scored " + (score + (answer === questions[questionIndex].answer ? 0 : 0)) + " out of " + questions.length + ".");
      return;
    }
    setQuestionIndex((value) => value + 1);
    setAnswer(null);
  };

  const card = { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 16, marginBottom: 12 };
  const heading = (title, subtitle) => (
    <View style={{ marginBottom: 18 }}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );

  const renderSubject = (item) => (
    <TouchableOpacity key={item.name} style={styles.item} onPress={() => setSubject(item)}>
      <View style={styles.subjectIcon}><Text style={styles.subjectInitial}>{item.name.charAt(0)}</Text></View>
      <View style={{ flex: 1 }}>
        <Text style={styles.itemTitle}>{item.name}</Text>
        <Text style={styles.muted}>{item.units.length} learning units</Text>
      </View>
      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <View style={styles.logo}><Text style={styles.logoText}>G</Text></View>
        <Text style={styles.brand}>Ghana Learning</Text>
        <View style={{ flex: 1 }} />
        <Text style={styles.avatar}>{student.charAt(0).toUpperCase()}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {tab === "Home" && (
          <>
            {heading("Welcome, " + student + "!", "Your learning journey starts here.")}
            <View style={styles.hero}>
              <Text style={styles.heroEyebrow}>GHANA LEARNING</Text>
              <Text style={styles.heroTitle}>Learn. Practise. Improve.</Text>
              <Text style={styles.heroText}>Build your confidence, one lesson at a time.</Text>
              <TouchableOpacity style={styles.button} onPress={() => setTab("Subjects")}>
                <Text style={styles.buttonText}>Explore subjects</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.sectionTitle}>Your subjects</Text>
            {subjects.slice(0, 4).map(renderSubject)}
            <View style={card}>
              <Text style={styles.sectionTitle}>Quick practice</Text>
              <Text style={styles.muted}>Try a short knowledge check.</Text>
              <TouchableOpacity style={styles.button} onPress={startQuiz}><Text style={styles.buttonText}>Start practice quiz</Text></TouchableOpacity>
            </View>
          </>
        )}

        {tab === "Subjects" && (
          <>
            {heading(subject ? subject.name : "Explore subjects", "SHS learning in one place.")}
            {subject ? (
              <>
                <TouchableOpacity onPress={() => setSubject(null)}><Text style={styles.link}>‹ ALL SUBJECTS</Text></TouchableOpacity>
                {subject.units.map((item, index) => (
                  <TouchableOpacity key={item} style={styles.item} onPress={() => setUnit(item + " — lesson content is coming soon.")}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.muted}>LEARNING UNIT {index + 1}</Text>
                      <Text style={styles.itemTitle}>{item}</Text>
                    </View>
                    <Text style={styles.arrow}>›</Text>
                  </TouchableOpacity>
                ))}
              </>
            ) : subjects.map(renderSubject)}
          </>
        )}

        {tab === "Study" && (
          <>
            {heading("Study tools", "Learn with guidance, not just answers.")}
            <View style={card}>
              <Text style={styles.sectionTitle}>AI Study Tutor</Text>
              <Text style={styles.muted}>An AI tutor with hints and step-by-step explanations is planned for a future update.</Text>
            </View>
            <View style={card}>
              <Text style={styles.sectionTitle}>Practice quizzes</Text>
              <Text style={styles.muted}>Check your understanding with sample questions.</Text>
              <TouchableOpacity style={styles.button} onPress={startQuiz}><Text style={styles.buttonText}>Start a quiz</Text></TouchableOpacity>
            </View>
          </>
        )}

        {tab === "Profile" && (
          <>
            {heading("Your profile", "Your learning space.")}
            <View style={[card, { alignItems: "center" }]}>
              <Text style={styles.avatarLarge}>{student.charAt(0).toUpperCase()}</Text>
              <Text style={styles.sectionTitle}>{student}</Text>
              <Text style={styles.muted}>Ghana Learning student</Text>
            </View>
            <View style={card}>
              <Text style={styles.itemTitle}>Display name</Text>
              <TextInput value={name} onChangeText={setName} placeholder="Enter your name" style={styles.input} />
              <TouchableOpacity style={styles.button} onPress={() => setStudent(name.trim() || "Student")}>
                <Text style={styles.buttonText}>Save name</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.muted}>This prototype uses sample content and stores no account data.</Text>
          </>
        )}
        <Text style={styles.footer}>Built for students in Ghana.</Text>
      </ScrollView>

      <View style={styles.nav}>
        {["Home", "Subjects", "Study", "Profile"].map((item) => (
          <TouchableOpacity key={item} onPress={() => { setTab(item); setSubject(null); }} style={styles.navItem}>
            <Text style={[styles.navText, tab === item && styles.navActive]}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {unit !== "" && (
        <View style={styles.notice}>
          <Text style={styles.noticeText}>{unit}</Text>
          <TouchableOpacity onPress={() => setUnit("")}><Text style={styles.link}>CLOSE</Text></TouchableOpacity>
        </View>
      )}

      {quiz && (
        <View style={styles.quizOverlay}>
          <View style={styles.quizCard}>
            <TouchableOpacity onPress={() => setQuiz(false)}><Text style={styles.link}>EXIT QUIZ</Text></TouchableOpacity>
            <Text style={styles.muted}>QUESTION {questionIndex + 1} OF {questions.length}</Text>
            <Text style={styles.quizQuestion}>{questions[questionIndex].q}</Text>
            {questions[questionIndex].options.map((option, index) => (
              <TouchableOpacity key={option} style={[styles.option, answer === index && styles.optionSelected]} onPress={() => chooseAnswer(index)}>
                <Text style={styles.itemTitle}>{option}</Text>
              </TouchableOpacity>
            ))}
            {answer !== null && (
              <>
                <Text style={styles.explanation}>{answer === questions[questionIndex].answer ? "Correct! " : "Not quite. "}{questions[questionIndex].explanation}</Text>
                <TouchableOpacity style={styles.button} onPress={nextQuestion}>
                  <Text style={styles.buttonText}>{questionIndex === questions.length - 1 ? "Finish quiz" : "Next question"}</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F6F7FB" },
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 20, paddingVertical: 12 },
  logo: { width: 32, height: 32, borderRadius: 10, backgroundColor: "#7057E8", alignItems: "center", justifyContent: "center" },
  logoText: { color: "#FFFFFF", fontSize: 20, fontWeight: "800" },
  brand: { fontSize: 19, fontWeight: "800", color: "#19192A", marginLeft: 9 },
  avatar: { color: "#7057E8", backgroundColor: "#EAE5FF", overflow: "hidden", textAlign: "center", textAlignVertical: "center", width: 34, height: 34, borderRadius: 17, fontWeight: "800", paddingTop: 8 },
  content: { padding: 20, paddingBottom: 110 },
  title: { fontSize: 27, lineHeight: 33, fontWeight: "800", color: "#19192A" },
  subtitle: { fontSize: 13, color: "#85879A", marginTop: 6 },
  hero: { backgroundColor: "#211D3B", borderRadius: 18, padding: 22, marginBottom: 22 },
  heroEyebrow: { color: "#BFB3FF", fontSize: 10, fontWeight: "800", letterSpacing: 1.5 },
  heroTitle: { color: "#FFFFFF", fontSize: 26, fontWeight: "800", marginTop: 14 },
  heroText: { color: "#D0CDE0", fontSize: 13, marginTop: 8 },
  button: { alignSelf: "flex-start", backgroundColor: "#7057E8", paddingVertical: 12, paddingHorizontal: 16, borderRadius: 10, marginTop: 14 },
  buttonText: { color: "#FFFFFF", fontSize: 12, fontWeight: "800" },
  sectionTitle: { color: "#19192A", fontSize: 17, fontWeight: "800", marginBottom: 8 },
  item: { backgroundColor: "#FFFFFF", borderRadius: 13, padding: 13, flexDirection: "row", alignItems: "center", marginBottom: 10, gap: 12 },
  subjectIcon: { width: 40, height: 40, borderRadius: 11, backgroundColor: "#EEEAFE", alignItems: "center", justifyContent: "center" },
  subjectInitial: { color: "#7057E8", fontWeight: "800", fontSize: 17 },
  itemTitle: { color: "#19192A", fontSize: 13, fontWeight: "700" },
  muted: { color: "#8C8DA0", fontSize: 11, lineHeight: 17, marginTop: 4 },
  arrow: { color: "#9A9BAD", fontSize: 22 },
  nav: { position: "absolute", bottom: 0, left: 0, right: 0, backgroundColor: "#FFFFFF", borderTopWidth: 1, borderColor: "#E9E9F0", flexDirection: "row", justifyContent: "space-around", paddingVertical: 15 },
  navItem: { paddingHorizontal: 10 },
  navText: { color: "#9697A8", fontSize: 11, fontWeight: "700" },
  navActive: { color: "#7057E8" },
  footer: { textAlign: "center", color: "#A1A2B0", fontSize: 10, marginTop: 18 },
  input: { borderWidth: 1, borderColor: "#E5E5ED", borderRadius: 10, padding: 12, marginTop: 10, color: "#19192A" },
  avatarLarge: { width: 68, height: 68, borderRadius: 34, backgroundColor: "#EAE5FF", color: "#7057E8", textAlign: "center", textAlignVertical: "center", overflow: "hidden", fontSize: 28, fontWeight: "800", paddingTop: 16, marginBottom: 12 },
  link: { color: "#7057E8", fontWeight: "800", fontSize: 11, marginVertical: 10 },
  notice: { position: "absolute", bottom: 65, left: 18, right: 18, backgroundColor: "#FFFFFF", padding: 16, borderRadius: 14, elevation: 8 },
  noticeText: { color: "#29283A", fontSize: 13, lineHeight: 20 },
  quizOverlay: { position: "absolute", top: 0, bottom: 0, left: 0, right: 0, backgroundColor: "#0008", justifyContent: "center", padding: 18 },
  quizCard: { backgroundColor: "#F6F7FB", borderRadius: 20, padding: 20 },
  quizQuestion: { color: "#19192A", fontSize: 22, lineHeight: 29, fontWeight: "800", marginVertical: 18 },
  option: { backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#E5E5ED", borderRadius: 11, padding: 14, marginBottom: 9 },
  optionSelected: { borderColor: "#7057E8", backgroundColor: "#EEEAFE" },
  explanation: { color: "#55566A", fontSize: 12, lineHeight: 19, marginTop: 10 }
});
