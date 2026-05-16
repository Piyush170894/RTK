import React, { useState, useEffect, useCallback } from 'react'
import { useNavigation } from '@react-navigation/native';
import { Text, View, TouchableOpacity, StyleSheet, FlatList, ActivityIndicator } from 'react-native'
import { RootStackParamList } from '..';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useDispatch, useSelector } from 'react-redux';
import { useFocusEffect } from '@react-navigation/native';

import { fetchUsers, addUser } from '../Slice/userSlice';

const Home = () => {
  // const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const navigation: any = useNavigation();
  const dispatch: any = useDispatch();
  const { users, loading }: any = useSelector((state: any) => state.users);
  console.log("USerData", users);
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      // 🚀 Runs when coming back to this screen
      getUserData();
    });

    return unsubscribe;
  }, [navigation]);

  const getUserData = () => {
    dispatch(fetchUsers())
  }

  const onPressData = (item: any, index: any) => {
    dispatch(addUser(item?.id));
    navigation.navigate('Details');
  }

  const renderUserData = ({ item, index }: any) => {
    return (
      <View style={{ backgroundColor: "white", width: '95%', alignSelf: "center", justifyContent: 'center', alignItems: 'center' }}>
        <TouchableOpacity style={styles.flatStyle} onPress={() => onPressData(item, index)}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={styles.txtStyle}>Name: {item?.name}</Text>
            <Text style={styles.txtStyle}>website: {item?.website}</Text>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 5 }}>
            <Text style={[styles.txtStyle, { flexShrink: 1, width: '45%' }]} numberOfLines={1}>Email: {item?.email}</Text>
            <Text style={[styles.txtStyle, { flexWrap: "wrap" }]} numberOfLines={1}>Phone: {item?.phone}</Text>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={[styles.txtStyle, { flexShrink: 1, width: '45%' }]} numberOfLines={1}>Company: {item?.company?.name}</Text>
            <Text style={[styles.txtStyle, { flexWrap: "wrap" }]} numberOfLines={1}>Zipcode: {item?.address?.zipcode}</Text>
          </View>
        </TouchableOpacity>
      </View>
    )
  }

  return (
    <View style={{ flex: 1, backgroundColor: 'white' }}>
      {!loading ?
        <FlatList
          style={{}}
          data={users}
          keyExtractor={(item) => item.id}
          renderItem={renderUserData} /> :
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: "transparent" }}>
          <ActivityIndicator animating={loading} size='large' color='tomato' />
        </View>}
      <TouchableOpacity style={styles.btnStyle} onPress={() => navigation.navigate('Details')}>
        <Text>Home</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  btnStyle: {
    backgroundColor: "tomato",
    height: 40,
    width: '60%',
    alignSelf: "center",
    justifyContent: "center",
    alignItems: 'center',
    borderRadius: 6
    // marginTop: 20
  },
  flatStyle: {
    backgroundColor: "#dcdcde",
    width: '98%',
    padding: 8,
    margin: 5,
    borderRadius: 6,
    // flexDirection: 'row',
    // justifyContent: 'space-between'
  },
  txtStyle: {
    fontSize: 12,
    fontWeight: '700'
  }
})
export default Home