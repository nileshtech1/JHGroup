import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import VectorIcon from '../../../ReusableComponent/VectorIcon';
import Colors from '../../../Assets/Style/Color';
import ProfileStyle from '../../../utils/Stylesheet/LeftSideBarComponentStyle/ProfileStyle';
import Card from './Card';

const ProfileInfoSection = ({userData, onEditProfile, onLinkPress}) => {
  return (
    <>
      <View style={ProfileStyle.profileHeadingRow}>
        <Text style={ProfileStyle.profileTitle}>Profile Info</Text>
        <TouchableOpacity style={ProfileStyle.editProfileButton} onPress={onEditProfile}>
          <VectorIcon
            icon="MaterialCommunityIcons"
            name="pencil-outline"
            color={Colors.Neon_Blue_Theme_Color}
            size={18}
          />
        </TouchableOpacity>
      </View>
      <View style={ProfileStyle.infoContainer}>
        <View style={ProfileStyle.cardRow}>
          <Card
            title="Email"
            icon="email-outline"
            iconLibrary="MaterialCommunityIcons"
            content={userData?.email_primary}
          />
          <Card
            title="Phone"
            icon="phone-outline"
            iconLibrary="MaterialCommunityIcons"
            content={userData?.phone_primary}
          />
        </View>
        <View style={ProfileStyle.cardRow}>
          <Card
            title="Address"
            icon="map-marker-outline"
            iconLibrary="MaterialCommunityIcons"
            content={userData?.address}
          />
          <Card
            title="Business Name"
            icon="office-building-outline"
            iconLibrary="MaterialCommunityIcons"
            content={userData?.business_name}
          />
        </View>
        <View style={ProfileStyle.cardRow}>
          <Card
            title="Country"
            icon="earth"
            iconLibrary="MaterialCommunityIcons"
            content={userData?.country}
          />
          <Card
            title="State"
            icon="map-outline"
            iconLibrary="MaterialCommunityIcons"
            content={userData?.state}
          />
        </View>
        <View style={ProfileStyle.cardRow}>
          <Card
            title="Zip Code"
            icon="mailbox-outline"
            iconLibrary="MaterialCommunityIcons"
            content={userData?.zip_code}
          />
          <Card
            title="Expertise"
            icon="star-outline"
            iconLibrary="MaterialCommunityIcons"
            content={userData?.expertise}
          />
        </View>
        <View style={ProfileStyle.cardRow}>
          <Card
            title="Rate"
            icon="cash"
            iconLibrary="MaterialCommunityIcons"
            content={`$${userData?.base_price}`}
          />
          <Card
            title="Work Experience"
            icon="briefcase-outline"
            iconLibrary="MaterialCommunityIcons"
            content={`${userData?.work_experience} years`}
          />
        </View>
        <View style={ProfileStyle.cardRow}>
          <Card
            title="Google My Business Site"
            icon="link-variant"
            iconLibrary="MaterialCommunityIcons"
            content={userData?.occupation}
            isLink={true}
            onLinkPress={onLinkPress}
          />
        </View>
      </View>
    </>
  );
};

export default ProfileInfoSection;
