import React from 'react';
import {View, Text, TouchableOpacity, Image} from 'react-native';
import VectorIcon from '../../../../ReusableComponent/VectorIcon';
import Colors from '../../../../Assets/Style/Color';
import ContactCardStyle from '../../../../utils/Stylesheet/ContactCardStyle';
import {contactList_image_path} from '../../../../Redux/NWConfig';
import {noImg2} from '../../../../Assets/Images';
import {capitalizeFirstLetter} from '../Utils/helpers';

const categoryColors = {
     residential: Colors.green_color,
      storefront: Colors.blue_theme_Color,
      commercial: Colors.Neon_Pink_Theme_Color,
      supplier: Colors.theme_background,
};

const ProfileSection = ({images, firstName, lastName, onEdit, id, categories}) => (
  <View style={ContactCardStyle.profileContainer}>
    <View style={ContactCardStyle.profileHeaderCard}>
      {images?.length > 0 ? (
        <View style={ContactCardStyle.profileImageContainer}>
          <Image
            source={{uri: contactList_image_path + images[0].path}}
            style={ContactCardStyle.profileImage}
          />
        </View>
      ) : (
        <View style={ContactCardStyle.profileImageContainer}>
          <Image source={noImg2} style={ContactCardStyle.profileImage} />
        </View>
      )}

      <View style={ContactCardStyle.profileInfo}>
        <View style={ContactCardStyle.idPill}>
          <Text style={ContactCardStyle.customerNumber}>Cust ID: {id}</Text>
        </View>
        <Text style={ContactCardStyle.customerName}>
          {capitalizeFirstLetter(firstName) + ' ' + capitalizeFirstLetter(lastName)}
        </Text>
        <View style={ContactCardStyle.categoryList}>
          {(categories || []).map((category, index) => (
            <View
              key={`${category}-${index}`}
              style={[
                ContactCardStyle.categoryBadge,
                {borderColor: categoryColors[category] || '#3a3a3a'},
              ]}>
              <View
                style={[
                  ContactCardStyle.categoryBadgeDot,
                  {backgroundColor: categoryColors[category] || '#64748b'},
                ]}
              />
              <Text style={ContactCardStyle.categoryBadgeText}>
                {capitalizeFirstLetter(category)}
              </Text>
            </View>
          ))}
        </View>
      </View>

      <TouchableOpacity style={ContactCardStyle.editButton} onPress={onEdit}>
        <VectorIcon
          icon="FontAwesome"
          name="edit"
          size={24}
          color={Colors.Neon_Blue_Theme_Color}
        />
      </TouchableOpacity>
    </View>
  </View>
);

export default ProfileSection;
