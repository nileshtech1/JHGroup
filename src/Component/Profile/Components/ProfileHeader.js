import React from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import VectorIcon from '../../../ReusableComponent/VectorIcon';
import ProfileStyle from '../../../utils/Stylesheet/LeftSideBarComponentStyle/ProfileStyle';
import {profileImagePlaceholder} from '../../../Assets/Images';
import {image_path} from '../../../Redux/NWConfig';

const ProfileHeader = ({userData, onShareProfile, target}) => {
  const capitalize = str => (str ? str.charAt(0).toUpperCase() + str.slice(1) : '');

  return (
    <View style={ProfileStyle.card}>
      <View style={ProfileStyle.imageWrapper}>
        <Image
          source={
            userData?.profile_picture
              ? {uri: image_path + userData.profile_picture}
              : profileImagePlaceholder
          }
          style={ProfileStyle.profileImage}
        />
      </View>

      <Text style={ProfileStyle.profileName}>
        {capitalize(userData?.first_name)} {capitalize(userData?.last_name)}
      </Text>

      <View style={ProfileStyle.targetRow}>
        <VectorIcon
          icon="MaterialCommunityIcons"
          name="target"
          size={14}
          color="#9db4de"
        />
        <Text style={ProfileStyle.targetRevenue}>Target Revenue</Text>
        <Text style={ProfileStyle.targetValue}>${target?.toFixed(2)}</Text>
      </View>

      <TouchableOpacity style={ProfileStyle.shareButton} onPress={onShareProfile}>
        <VectorIcon
          icon="MaterialCommunityIcons"
          name="share-variant"
          size={16}
          color="#fff"
        />
        <Text style={ProfileStyle.shareText}>Share Profile</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ProfileHeader;
