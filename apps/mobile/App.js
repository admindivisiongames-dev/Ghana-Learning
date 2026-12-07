import React from "react";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView, ScrollView, View, Text, StyleSheet, TouchableOpacity } from "react-native";

const subjects = [
  ["Core Mathematics", "24 lessons", "#F0EDFF", "#765CE9"],
  ["English Language", "18 lessons", "#EDF4FF", "#4C89DF"],
  ["Integrated Science", "21 lessons", "#EAF8F1", "#329D70"],
  ["Social Studies", "16 lessons", "#FFF3E9", "#D8883D"],
  ["Elective Mathematics", "20 lessons", "#FFF0F5", "#D56E9B"],
  ["Physics", "14 lessons", "#EAF8FB", "#379BB2"]
];

export default function App() {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <View style={styles.brandMark}><Text style={styles.brandLetter}>a</Text></View>
          <Text style={styles.brand}>akora<Text style={{color:"#765CE9"}}>.</Text></Text>
          <View style={{flex:1}} />
          <View style={styles.avatar}><Text style={styles.avatarText}>G</Text></View>
        </View>
        <Text style={styles.eyebrow}>YOUR LEARNING SPACE</Text>
        <Text style={styles.title}>Good to have{"\n"}you here<Text style={{color:"#765CE9"}}>.</Text></Text>
        <Text style={styles.subtitle}>Small steps today. Big results tomorrow.</Text>
        <View style={styles.hero}>
          <Text style={styles.heroLabel}>YOUR STUDY JOURNEY</Text>
          <Text style={styles.heroTitle}>Make every{"\n"}study session count.</Text>
          <Text style={styles.heroText}>Pick up where you left off, or explore something new.</Text>
          <TouchableOpacity style={styles.button}><Text style={styles.buttonText}>Explore subjects  ↗</Text></TouchableOpacity>
          <Text style={styles.heroDecoration}>✦</Text>
        </View>
        <View style={styles.stats}>
          <View style={styles.stat}><Text style={styles.statLabel}>STUDY TIME</Text><Text style={styles.statValue}>4h 20m</Text><Text style={styles.statNote}>This week</Text></View>
          <View style={styles.stat}><Text style={styles.statLabel}>LESSONS</Text><Text style={styles.statValue}>12 / 30</Text><Text style={styles.statNote}>Completed</Text></View>
        </View>
        <View style={styles.sectionHeader}><Text style={styles.sectionTitle}>Your subjects</Text><Text style={styles.viewAll}>VIEW ALL</Text></View>
        {subjects.map(([name, count, bg, color]) => (
          <TouchableOpacity key={name} style={styles.subject}>
            <View style={[styles.subjectIcon,{backgroundColor:bg}]}><Text style={[styles.subjectInitial,{color}]}>{name.slice(0,1)}</Text></View>
            <View style={{flex:1}}><Text style={styles.subjectName}>{name}</Text><Text style={styles.subjectCount}>{count} · SHS</Text></View>
            <Text style={styles.arrow}>↗</Text>
          </TouchableOpacity>
        ))}
        <Text style={styles.footer}>Built for curious minds in Ghana.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:{flex:1,backgroundColor:"#F7F8FC"},
  container:{padding:20,paddingBottom:40},
  header:{flexDirection:"row",alignItems:"center",marginBottom:38},
  brandMark:{width:30,height:30,borderRadius:10,backgroundColor:"#765CE9",alignItems:"center",justifyContent:"center"},
  brandLetter:{color:"#fff",fontSize:22,fontWeight:"800"},
  brand:{fontSize:23,fontWeight:"800",letterSpacing:-1.4,marginLeft:8,color:"#19192A"},
  avatar:{width:32,height:32,borderRadius:16,backgroundColor:"#E9E3FF",alignItems:"center",justifyContent:"center"},
  avatarText:{color:"#7257E8",fontWeight:"700"},
  eyebrow:{fontSize:10,fontWeight:"800",letterSpacing:1.4,color:"#999BAD"},
  title:{fontSize:31,lineHeight:36,fontWeight:"800",letterSpacing:-1.2,color:"#171827",marginTop:10},
  subtitle:{fontSize:12,color:"#85879A",marginTop:8,marginBottom:22},
  hero:{backgroundColor:"#1E1B36",borderRadius:17,padding:22,overflow:"hidden",marginBottom:16},
  heroLabel:{fontSize:9,letterSpacing:1.5,fontWeight:"800",color:"#B9AAFF"},
  heroTitle:{fontSize:26,lineHeight:30,fontWeight:"800",color:"#fff",marginTop:13},
  heroText:{fontSize:11,lineHeight:17,color:"#C4C0D6",marginTop:8,maxWidth:235},
  button:{alignSelf:"flex-start",backgroundColor:"#795FEB",paddingVertical:12,paddingHorizontal:15,borderRadius:8,marginTop:17},
  buttonText:{color:"#fff",fontSize:11,fontWeight:"700"},
  heroDecoration:{position:"absolute",right:22,top:40,fontSize:54,color:"#9C8BFF",opacity:.5},
  stats:{flexDirection:"row",gap:10,marginBottom:29},
  stat:{flex:1,backgroundColor:"#fff",borderRadius:12,borderWidth:1,borderColor:"#ECECF3",padding:14},
  statLabel:{fontSize:9,color:"#85879A",fontWeight:"700"},
  statValue:{fontSize:22,fontWeight:"800",color:"#171827",marginTop:8},
  statNote:{fontSize:9,color:"#999BAD",marginTop:4},
  sectionHeader:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginBottom:12},
  sectionTitle:{fontSize:18,fontWeight:"800",color:"#171827"},
  viewAll:{fontSize:9,color:"#735BE2",fontWeight:"800"},
  subject:{backgroundColor:"#fff",borderRadius:12,borderWidth:1,borderColor:"#ECECF3",padding:13,flexDirection:"row",alignItems:"center",marginBottom:9},
  subjectIcon:{width:38,height:38,borderRadius:10,alignItems:"center",justifyContent:"center"},
  subjectInitial:{fontSize:17,fontWeight:"800"},
  subjectName:{fontSize:12,fontWeight:"700",color:"#171827"},
  subjectCount:{fontSize:10,color:"#999BAD",marginTop:4},
  arrow:{fontSize:16,color:"#999BAD"},
  footer:{textAlign:"center",fontSize:10,color:"#A2A3B0",marginTop:20}
});