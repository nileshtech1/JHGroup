import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import VectorIcon from '../../../ReusableComponent/VectorIcon';
import ProfileStyle from '../../../utils/Stylesheet/LeftSideBarComponentStyle/ProfileStyle';

const Card = ({
  title,
  icon,
  iconLibrary = 'MaterialCommunityIcons',
  content,
  isLink = false,
  onLinkPress,
}) => {
  const handlePress = () => {
    if (isLink && content && onLinkPress) {
      onLinkPress(content);
    }
  };

  const capitalizeFirstLetter = str => {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  return (
    <View style={ProfileStyle.infoCard}>
      <View style={ProfileStyle.infoRow}>
        <View style={ProfileStyle.iconCircle}>
          <VectorIcon
            icon={iconLibrary}
            name={icon}
            size={14}
            color="#9fc0ff"
          />
        </View>
        <Text style={ProfileStyle.infoTitle}>{title}</Text>
      </View>
      {isLink && content ? (
        <TouchableOpacity onPress={handlePress}>
          <Text style={[ProfileStyle.infoText, ProfileStyle.linkText]} numberOfLines={2}>
            {content}
          </Text>
        </TouchableOpacity>
      ) : (
        <Text style={ProfileStyle.infoText} numberOfLines={2}>
          {content ? capitalizeFirstLetter(content) : ''}
        </Text>
      )}
    </View>
  );
};

export default Card;
