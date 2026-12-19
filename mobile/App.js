import React from 'react';
import { SafeAreaView, View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as Sharing from 'expo-sharing';

export default function App() {
  const { resolvedSharedPayloads, isResolving, error, clearSharedPayloads } = Sharing.useIncomingShare();
  const incoming = (resolvedSharedPayloads || []).map((p, i) => ({
    key: String(i), type: p.contentType || 'محتوى', value: p.url || p.text || p.contentUri || p.content || ''
  })).filter(p => p.value);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.page}>
        <Text style={styles.logo}>VIDEO <Text style={styles.red}>PLUS</Text></Text>
        <Text style={styles.sub}>مكتبتك للفيديوهات والروابط</Text>
        <View style={styles.panel}>
          <Text style={styles.heading}>استقبال رابط من تطبيق آخر</Text>
          {isResolving ? <Text style={styles.muted}>جاري استقبال المشاركة…</Text> :
            error ? <Text style={styles.muted}>تعذر قراءة المشاركة. جرّب مشاركة الرابط مرة ثانية.</Text> :
            incoming.length ? incoming.map(item => (
              <View key={item.key} style={styles.link}>
                <Text style={styles.type}>{item.type}</Text>
                <Text selectable style={styles.url}>{item.value}</Text>
              </View>
            )) : <Text style={styles.muted}>افتح تطبيقاً يدعم مشاركة الروابط، اضغط مشاركة ثم اختر Video Plus. ستظهر المشاركة هنا إذا كان نوعها مدعوماً.</Text>}
          {!!incoming.length && <Pressable style={styles.button} onPress={clearSharedPayloads}><Text style={styles.buttonText}>تم استلام الرابط — مسح</Text></Pressable>}
        </View>
        <Text style={styles.note}>هذه نسخة تأسيسية لاستقبال الروابط. تنزيل الفيديو يعتمد على سماح المصدر بالتنزيل؛ لا يتم تجاوز حماية المنصات أو DRM.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safe:{flex:1,backgroundColor:'#09090c'},page:{padding:22,paddingTop:48,flexGrow:1},
  logo:{color:'#fff',fontSize:30,fontWeight:'900',textAlign:'center',marginTop:24},
  red:{color:'#ef315d'},sub:{color:'#aaa',textAlign:'center',marginTop:8,marginBottom:34},
  panel:{borderWidth:1,borderColor:'#39323b',borderRadius:22,padding:20,backgroundColor:'#141217'},
  heading:{color:'#fff',fontSize:20,fontWeight:'700',textAlign:'right',marginBottom:18},
  muted:{color:'#aaa',fontSize:16,lineHeight:28,textAlign:'right'},
  link:{borderTopWidth:1,borderColor:'#39323b',paddingVertical:14},
  type:{color:'#ef315d',textAlign:'right',marginBottom:8},
  url:{color:'#fff',fontSize:14,textAlign:'left'},
  button:{backgroundColor:'#a91f43',padding:14,borderRadius:14,marginTop:16},
  buttonText:{color:'#fff',fontWeight:'700',textAlign:'center'},
  note:{color:'#777',fontSize:13,lineHeight:22,textAlign:'center',marginTop:24}
});
