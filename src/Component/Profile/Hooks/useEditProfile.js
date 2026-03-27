import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { useDispatch, useSelector } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserDetailsApi } from '../../../Redux/API/GetUserDetailsApi';
import { GetStateApi } from '../../../Redux/API/GetStateApi';
import { UserUpdateApi } from '../../../Redux/API/UserUpdateApi';

const useEditProfile = (navigation) => {
  const { UserData } = useSelector(state => state.UserDetails);
  const { UpdateUserLoading } = useSelector(state => state.UserUpdate);
  const { UserDetailsLoading } = useSelector(state => state.UserDetails);
 const {CountryListData} = useSelector(state => state.CountryList);
  const {StateListData} = useSelector(state => state.StateList);
  
  const dispatch = useDispatch();
  
  // Form state
  const [formData, setFormData] = useState({
    franchiseId: UserData?.id,
    firstName: UserData?.first_name || '',
    lastName: UserData?.last_name || '',
    phone: UserData?.phone_primary || '',
    email: UserData?.email_primary || '',
    address: UserData?.address || '',
    state: UserData?.state || '',
    zipCode: UserData?.zip_code || '',
    businessName: UserData?.business_name || '',
    location: UserData?.location || '',
    country: UserData?.country || '',
    expertise: UserData?.expertise || '',
    occupation: UserData?.occupation || '',
    workExperience: UserData?.work_experience || '',
    rate: UserData?.base_price || '',
  });
  
  const [imageState, setImageState] = useState({
    selectedImg: null,
    imageUri: UserData?.profile_picture,
  });
  
  const [uiState, setUiState] = useState({
    isModalVisible: false,
    isModalToastVisible: false,
    selectDropdownVisible: false,
    stateDropdownVisible: false,
  });
  
  const [errors, setErrors] = useState({});
  const [countryList, setCountryList] = useState([]);
  const [stateList, setStateList] = useState([]);
  

  // Initialize form data
  useEffect(() => {
    if (CountryListData?.CountryMaster?.length > 0) {
      setCountryList(CountryListData.CountryMaster);
    }
  }, [CountryListData]);

  useEffect(() => {
    if (StateListData?.CountryMaster?.length > 0) {
      setStateList(StateListData.CountryMaster);
    }
  }, [StateListData]);

  // Image handling functions
  const handleImageChange = () => setUiState(prev => ({ ...prev, isModalVisible: true }));

  const processImage = (image) => {
    const imageSize = image.fileSize;
    const imageUri = image.uri;
    const imageExtension = imageUri.split('.').pop().toLowerCase();

    if (imageSize > 2 * 1024 * 1024) {
      Alert.alert('Image size exceeds 2 MB. Please choose a smaller image.');
      return false;
    }

    if (!['jpg', 'jpeg', 'png'].includes(imageExtension)) {
      Alert.alert('Invalid image format. Only JPG, JPEG, and PNG are allowed.');
      return false;
    }

    return true;
  };

  const handleTakePhoto = () => {
    setUiState(prev => ({ ...prev, isModalVisible: false }));
    launchCamera({ mediaType: 'photo' }, (response) => {
      if (response.assets?.length > 0) {
        const image = response.assets[0];
        if (processImage(image)) {
          setImageState({ selectedImg: image, imageUri: image.uri });
        }
      }
    });
  };

  const handleSelectFromGallery = () => {
    setUiState(prev => ({ ...prev, isModalVisible: false }));
    launchImageLibrary({ selectionLimit: 1, mediaType: 'photo' }, (response) => {
      if (response.assets?.length > 0) {
        const image = response.assets[0];
        if (processImage(image)) {
          setImageState({ selectedImg: image, imageUri: image.uri });
        }
      }
    });
  };

  // Form handling functions
  const handleInputChange = (field, value) => {
    if (field === 'firstName' || field === 'lastName') {
      value = capitalizeFirstLetter(value);
    }

    setErrors(prev => ({ ...prev, [field]: undefined }));
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const capitalizeFirstLetter = (str) => str ? str.charAt(0).toUpperCase() + str.slice(1) : '';

  const validateForm = () => {
    const requiredFields = {
      firstName: 'First Name is required',
      lastName: 'Last Name is required',
      country: 'Country is required',
      expertise: 'Expertise is required',
      address: 'Address is required',
      rate: 'Rate is required',
      state: 'State is required',
      zipCode: 'Zip Code is required',
      businessName: 'Business Name is required',
      occupation: 'Occupation is required',
      workExperience: 'Work Experience is required',
    };

    const newErrors = Object.entries(requiredFields).reduce((acc, [field, message]) => {
      if (!formData[field]) acc[field] = message;
      return acc;
    }, {});

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return false;
    }

    return true;
  };

  const handleSave = async () => {
    if (!validateForm()) return;
  
    const token = await AsyncStorage.getItem('Token');
    const parsedToken = JSON.parse(token);
    const form = new FormData();
  
    form.append('franchise_id', formData.franchiseId);
    form.append('first_name', formData.firstName);
    form.append('last_name', formData.lastName);
    form.append('email_primary', formData.email);
    form.append('phone_primary', formData.phone);
    form.append('address', formData.address);
    form.append('base_price', formData.rate);
    form.append('country', formData.country);
    form.append('state', formData.state);
    form.append('zip_code', formData.zipCode);
    form.append('occupation', formData.occupation);
    form.append('business_name', formData.businessName);
    form.append('work_experience', formData.workExperience);
    form.append('expertise', formData.expertise);
  
    if (imageState.selectedImg) {
      form.append('profile_picture', {
        uri: imageState.selectedImg.uri,
        type: imageState.selectedImg.type,
        name: imageState.selectedImg.fileName,
      });
    } else if (imageState.imageUri) {
      form.append('profile_picture', imageState.imageUri);
    }
    try {
      const response = await dispatch(UserUpdateApi(form)).unwrap();
      if (response?.status === true) {
        dispatch(UserDetailsApi(parsedToken));
        setUiState(prev => ({ ...prev, isModalToastVisible: true }));
      }
    } catch (error) {
      console.error('Update error:', error);
      Alert.alert('Error', 'Failed to update profile. Please try again.');
    }
  };

  // Dropdown handlers
  const toggleDropdown = (type) => {
    setUiState(prev => ({
      ...prev,
      selectDropdownVisible: type === 'country' ? !prev.selectDropdownVisible : false,
      stateDropdownVisible: type === 'state' ? !prev.stateDropdownVisible : false,
    }));
  };

  const handleCountrySelect = async (option) => {
    handleInputChange('country', option.country_name);
    dispatch(GetStateApi(option.country_code));
    toggleDropdown('country');
  };

  const handleStateSelect = (selectedState) => {
    handleInputChange('state', selectedState);
    toggleDropdown('state');
  };

  const onPressOk = () => {
    navigation.navigate('Profile');
    setUiState(prev => ({ ...prev, isModalToastVisible: false }));
  };

  return {
    formData,
    imageState,
    uiState,
    errors,
    countryList,
    stateList,
    loading: UpdateUserLoading || UserDetailsLoading,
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
  };
};

export default useEditProfile;