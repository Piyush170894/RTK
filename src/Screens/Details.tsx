import React from 'react'
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import { useSelector } from 'react-redux'

const Details = () => {
  const userDetail = useSelector((state: any) => state.users.users);
  console.log("userDetail+++", userDetail);
  return (
    <View style={styles.container}>
      <Text style={styles.userDetailTxt}>User Details</Text>
      <View style={{ backgroundColor: "white", width: '95%', alignSelf: "center", justifyContent: 'center', alignItems: 'center' }}>
        <TouchableOpacity style={styles.flatStyle}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={[styles.txtStyle,{flexShrink: 1,}]} numberOfLines={1}>Name: {userDetail[0]?.name}</Text>
            <Text style={styles.txtStyle}>website: {userDetail[0]?.website}</Text>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 10 }}>
            <Text style={[styles.txtStyle, { flexShrink: 1, width: '45%' }]} numberOfLines={1}>Email: {userDetail[0]?.email}</Text>
            <Text style={[styles.txtStyle, { flexWrap: "wrap" }]} numberOfLines={1}>Phone: {userDetail[0]?.phone}</Text>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={[styles.txtStyle, { flexShrink: 1, width: '45%' }]} numberOfLines={1}>Company: {userDetail[0]?.company?.name}</Text>
            <Text style={[styles.txtStyle, { flexWrap: "wrap" }]} numberOfLines={1}>Zipcode: {userDetail[0]?.address?.zipcode}</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff"
  },
  userDetailTxt: {
    color: '#000',
    fontSize: 20,
    fontWeight: 'bold',
    alignSelf: 'center',
    marginVertical: 10
  },
  flatStyle: {
    backgroundColor: "#dcdcde",
    width: '98%',
    padding: 8,
    margin: 8,
    borderRadius: 6,
    // flexDirection: 'row',
    // justifyContent: 'space-between'
  },
  txtStyle: {
    fontSize: 14,
    fontWeight: '700'
  }
});

export default Details