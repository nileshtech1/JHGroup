import React from 'react';
import {TouchableOpacity, Text, View} from 'react-native';
import ContactCardStyle from '../../../../utils/Stylesheet/ContactCardStyle';
import VectorIcon from '../../../../ReusableComponent/VectorIcon';

const DetailCard = ({
  label,
  value,
  onPress,
  interactive = false,
  icon = 'information-outline',
  iconFamily = 'MaterialCommunityIcons',
}) => (
  <View style={ContactCardStyle.detailCard}>
    <View style={ContactCardStyle.detailInfoWrap}>
      <View style={ContactCardStyle.detailIconWrap}>
        <VectorIcon icon={iconFamily} name={icon} size={16} color="#97a8c5" />
      </View>
      <View style={ContactCardStyle.fixedContainer}>
        <Text style={ContactCardStyle.detailLabel}>{label}</Text>
        {interactive ? (
          <TouchableOpacity onPress={onPress}>
            <Text style={ContactCardStyle.detailValue}>{value}</Text>
          </TouchableOpacity>
        ) : (
          <Text style={ContactCardStyle.detailValue}>{value}</Text>
        )}
      </View>
    </View>
    {interactive && (
      <VectorIcon
        icon="MaterialIcons"
        name="chevron-right"
        size={20}
        color="#7d8aa0"
      />
    )}
  </View>
);

export default DetailCard;
