import React from 'react';
import {View, Text} from 'react-native';
import DetailCard from './DetailCard';
import ContactCardStyle from '../../../../utils/Stylesheet/ContactCardStyle';
import {capitalizeFirstLetter} from '../Utils/helpers';

const ContactDetails = ({
  phone,
  email,
  contactCategory,
  businessName,
  address,
  onPhonePress,
  onEmailPress,
}) => (
  <View style={ContactCardStyle.detailSection}>
    <Text style={ContactCardStyle.sectionTitle}>Contact Details</Text>

    <DetailCard
      label="Phone"
      value={phone}
      onPress={onPhonePress}
      interactive
      icon="phone-outline"
      iconFamily="MaterialCommunityIcons"
    />
    <DetailCard
      label="Email"
      value={email}
      onPress={onEmailPress}
      interactive
      icon="email-outline"
      iconFamily="MaterialCommunityIcons"
    />

    {(contactCategory.includes('commercial') ||
      contactCategory.includes('storefront')) && (
      <DetailCard
        label="Business Name"
        value={capitalizeFirstLetter(businessName)}
        icon="office-building-outline"
        iconFamily="MaterialCommunityIcons"
      />
    )}

    <DetailCard
      label="Address"
      value={capitalizeFirstLetter(address)}
      icon="map-marker-outline"
      iconFamily="MaterialCommunityIcons"
    />
    <DetailCard
      label="Category"
      value={capitalizeFirstLetter(contactCategory?.join(', '))}
      icon="shape-outline"
      iconFamily="MaterialCommunityIcons"
    />
  </View>
);

export default ContactDetails;
