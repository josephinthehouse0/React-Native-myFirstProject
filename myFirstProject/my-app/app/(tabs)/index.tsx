import React from 'react';
import {View, Text, SafeAreaView, TouchableOpacity, StyleSheet, Button, Alert} from 'react-native';
import Card from '@/components/Card';

function App() {
  return(
    
    <SafeAreaView style={styles.container} >

      <Card title= "Eddard Stark" text="Winter is coming"/>
      <Card title= "Arif Işık" text="Uzaylılar tarafından kaçırıldım.Evet tarafından."/>
      <Card title= "Serbest" text="İlhami abi sen söyle, ben başka bir ilde miyim ?"/>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: "gray",
  },
});


export default App;