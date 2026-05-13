import React from 'react'
import { Alert, Button, StyleSheet, Text, View } from 'react-native'
import { supabase } from '../../lib/supabase'

const Index = () => {
  const addData = async () => {
    try {
      const { error } = await supabase.from('Mahasigma').insert([
        {
          first: 'Axell',
          last: 'Muhamad',
          birth: 1945,
        },
      ])

      if (error) throw error

      Alert.alert('Sukses', 'Data berhasil ditrambahkan.')
    } catch (error: any) {
      Alert.alert('Error', error?.message ?? 'Data ggal ditambahkan.')
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Supabase connection test</Text>
      <Button title="Add Data" onPress={addData} />
    </View>
  )
}

export default Index

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#f5f7fb',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
    color: '#1f2937',
  },
})