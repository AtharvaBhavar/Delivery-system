import React from 'react';
import { SafeAreaView, Text, View } from 'react-native';

const roleCards = {
  COURIER: 'Pickup/Delivery task list + live GPS push every 5 seconds + OTP verification',
  SENDER: 'Schedule pickup date/time slot/location + AI top-3 window suggestions + live pickup tracking',
  RECEIVER: 'Choose preferred delivery window/location + live courier ETA + delivery OTP confirmation'
};

export default function Index() {
  const userRole = 'SENDER';

  return (
    <SafeAreaView>
      <View style={{ padding: 24, gap: 8 }}>
        <Text style={{ fontSize: 22, fontWeight: '700' }}>Smart Parcel Mobile</Text>
        <Text>Role-based single app after JWT login.</Text>
        <Text style={{ fontWeight: '700' }}>Current Role: {userRole}</Text>
        <Text>{roleCards[userRole]}</Text>
      </View>
    </SafeAreaView>
  );
}
