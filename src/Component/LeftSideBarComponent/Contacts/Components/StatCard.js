import React from 'react';
import {View, Text} from 'react-native';
import ContactCardStyle from '../../../../utils/Stylesheet/ContactCardStyle';
import VectorIcon from '../../../../ReusableComponent/VectorIcon';

const StatCard = ({label, value, icon, iconFamily}) => (
  <View style={ContactCardStyle.statCard}>
    <View style={ContactCardStyle.statCardTop}>
      <Text style={ContactCardStyle.statCardLabel}>{label}</Text>
      <View style={ContactCardStyle.statIconBubble}>
        <VectorIcon
          icon={iconFamily || 'MaterialCommunityIcons'}
          name={icon || 'chart-box-outline'}
          size={14}
          color="#a6b3cb"
        />
      </View>
    </View>
    <Text style={ContactCardStyle.statCardValue}>{value}</Text>
  </View>
);

export default StatCard;
