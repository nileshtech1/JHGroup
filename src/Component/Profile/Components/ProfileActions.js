import React from 'react';
import {TouchableOpacity, Text} from 'react-native';
import VectorIcon from '../../../ReusableComponent/VectorIcon';
import ProfileStyle from '../../../utils/Stylesheet/LeftSideBarComponentStyle/ProfileStyle';

const ProfileActions = ({onLogout}) => {
  return (
    <TouchableOpacity style={ProfileStyle.logoutButton} onPress={onLogout}>
      <VectorIcon
        icon="MaterialCommunityIcons"
        name="logout"
        size={19}
        color="#fff"
      />
      <Text style={ProfileStyle.logoutText}>Logout</Text>
    </TouchableOpacity>
  );
};

export default ProfileActions;
