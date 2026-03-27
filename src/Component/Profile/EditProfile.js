import React from 'react';
import { View, ScrollView, ActivityIndicator, TouchableOpacity, Text } from 'react-native';
import Header from '../../ReusableComponent/Header';
import CustomTextInput from '../../ReusableComponent/CustomTextInput';
import BottomSheetModal from '../../ReusableComponent/BottomSheetModal';
import ConfirmationAlert from '../../ReusableComponent/ConfirmationAlert';
import useEditProfile from './Hooks/useEditProfile';
import CountryStateDropdown from './Components/CountryStateDropdown';
import ProfileImagePicker from './Components/ProfileImagePicker';
import EditProfileStyle from '../../utils/Stylesheet/LeftSideBarComponentStyle/EditProfileStyle';
import Colors from '../../Assets/Style/Color';

const successAnimation = require('../../Assets/Images/LottieAnimation/loginsuccessful.json');

const EditProfile = ({ navigation }) => {
  const {
    formData,
    imageState,
    uiState,
    errors,
    countryList,
    stateList,
    loading,
    handleImageChange,
    handleTakePhoto,
    handleSelectFromGallery,
    handleInputChange,
    handleSave,
    toggleDropdown,
    handleCountrySelect,
    handleStateSelect,
    onPressOk,
    setUiState,
  } = useEditProfile(navigation);
  

  return (
    <View style={EditProfileStyle.container}>
      <Header notificationIcon={true} backButton={true} route="Profile" />

      <ScrollView 
        keyboardShouldPersistTaps="always" 
        style={EditProfileStyle.contentContainer}
      >
        <ProfileImagePicker
          imageUri={imageState.imageUri}
          selectedImg={imageState.selectedImg}
          onPress={handleImageChange}
        />

        <CustomTextInput
          label="First Name"
          placeholder="Enter First Name"
          icon="account"
          value={formData.firstName}
          required={true}
          onChangeText={(value) => handleInputChange('firstName', value)}
          error={!!errors.firstName}
          errorMessage={errors.firstName}
        />

        <CustomTextInput
          label="Last Name"
          placeholder="Enter Last Name"
          icon="account"
          required={true}
          value={formData.lastName}
          onChangeText={(value) => handleInputChange('lastName', value)}
          error={!!errors.lastName}
          errorMessage={errors.lastName}
        />

        <CustomTextInput
          label="Phone"
          placeholder="Enter phone number"
          keyboardType="numeric"
          icon="phone"
          editable={false}
          value={formData.phone}
          onChangeText={(value) => handleInputChange('phone', value)}
        />

        <CustomTextInput
          label="Email"
          placeholder="Enter email"
          icon="email"
          editable={false}
          value={formData.email}
          onChangeText={(value) => handleInputChange('email', value)}
        />

        <CustomTextInput
          label="Address"
          placeholder="Enter address"
          value={formData.address}
          icon="map-marker"
          required={true}
          onChangeText={(value) => handleInputChange('address', value)}
          error={!!errors.address}
          errorMessage={errors.address}
        />

        <CustomTextInput
          label="Rate"
          placeholder="Enter Rate"
          value={formData.rate}
          icon="currency-usd"
          required={true}
          onChangeText={(value) => handleInputChange('rate', value)}
          error={!!errors.rate}
          errorMessage={errors.rate}
        />

        <CustomTextInput
          label="Business Name"
          placeholder="Enter Business Name"
          value={formData.businessName}
          icon="briefcase"
          required={true}
          onChangeText={(value) => handleInputChange('businessName', value)}
          error={!!errors.businessName}
          errorMessage={errors.businessName}
        />

        <CountryStateDropdown
          type="country"
          value={formData.country}
          label="Country"
          options={countryList}
          isVisible={uiState.selectDropdownVisible}
          error={!!errors.country}
          errorMessage={errors.country}
          onToggle={toggleDropdown}
          onSelect={handleCountrySelect}
          onChangeText={(value) => handleInputChange('country', value)}
        />

        <CountryStateDropdown
          type="state"
          value={formData.state}
          label="State"
          options={stateList}
          isVisible={uiState.stateDropdownVisible}
          error={!!errors.state}
          errorMessage={errors.state}
          onToggle={toggleDropdown}
          onSelect={handleStateSelect}
          onChangeText={(value) => handleInputChange('state', value)}
        />

        <CustomTextInput
          label="Zip Code"
          placeholder="Enter zipCode"
          value={formData.zipCode}
          icon="pin"
          required={true}
          onChangeText={(value) => handleInputChange('zipCode', value)}
          error={!!errors.zipCode}
          errorMessage={errors.zipCode}
        />

        <CustomTextInput
          label="Expertise"
          placeholder="Enter Expertise"
          value={formData.expertise}
          icon="star"
          required={true}
          onChangeText={(value) => handleInputChange('expertise', value)}
          error={!!errors.expertise}
          errorMessage={errors.expertise}
        />

        <CustomTextInput
          label="Business Site"
          placeholder="Enter Business Site"
          value={formData.occupation}
          icon="briefcase"
          required={true}
          onChangeText={(value) => handleInputChange('occupation', value)}
          error={!!errors.occupation}
          errorMessage={errors.occupation}
        />

        <CustomTextInput
          label="Work Experience"
          placeholder="Enter Work Experience"
          value={formData.workExperience}
          icon="file"
          required={true}
          onChangeText={(value) => handleInputChange('workExperience', value)}
          error={!!errors.workExperience}
          errorMessage={errors.workExperience}
        />

        <TouchableOpacity 
          style={EditProfileStyle.saveButton} 
          onPress={handleSave}
        >
          <Text style={EditProfileStyle.saveText}>Edit Profile</Text>
        </TouchableOpacity>
      </ScrollView>

      <BottomSheetModal
        visible={uiState.isModalVisible}
        onClose={() => setUiState(prev => ({ ...prev, isModalVisible: false }))}
        onTakePhoto={handleTakePhoto}
        onSelectFromGallery={handleSelectFromGallery}
      />

      <ConfirmationAlert
        isVisible={uiState.isModalToastVisible}
        onOK={onPressOk}
        successAnimation={successAnimation}
        message="User Details Updated Successfully!"
        okText="Ok"
        showCancelButton={false}
      />

      {loading && (
        <View style={EditProfileStyle.loaderContainer}>
          <ActivityIndicator
            color={Colors.Neon_Blue_Theme_Color}
            size={100}
          />
        </View>
      )}
    </View>
  );
};

export default EditProfile;