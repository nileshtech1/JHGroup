import React from 'react';
import { View, ScrollView } from 'react-native';
import Header from '../../ReusableComponent/Header';
import ProfileStyle from '../../utils/Stylesheet/LeftSideBarComponentStyle/ProfileStyle';
import useProfile from './Hooks/useProfile';
import ProfileHeader from './Components/ProfileHeader';
import ProfileInfoSection from './Components/ProfileInfoSection';
import ProfileActions from './Components/ProfileActions';
import SlideToLogout from '../../ReusableComponent/SlideToLogout';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

const Profile = () => {
  const insets = useSafeAreaInsets();
  const {
    UserData,
    target,
    handleLogout,
    handleEditProfile,
    handleShareProfile,
    handleLinkPress,
  } = useProfile();

  return (
    <View style={ProfileStyle.container}>
      <Header notificationIcon={true} />
      <ScrollView
        keyboardShouldPersistTaps="always"
        style={ProfileStyle.contentContainer}
        contentContainerStyle={{paddingBottom: insets.bottom + 24}}
      >
        <ProfileHeader 
          userData={UserData} 
          onShareProfile={handleShareProfile} 
          target={target} 
        />
        
        <ProfileInfoSection 
          userData={UserData} 
          onEditProfile={handleEditProfile} 
          onLinkPress={handleLinkPress} 
        />
        
        <ProfileActions onLogout={handleLogout} />
        {/* <SlideToLogout onSlideComplete={handleLogout} /> */}
      </ScrollView>
    </View>
  );
};

export default Profile;
