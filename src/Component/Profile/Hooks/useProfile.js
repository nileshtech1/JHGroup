import {useState, useEffect} from 'react';
import {Alert, Linking, Platform} from 'react-native';
import Share from 'react-native-share';
import RNFS from 'react-native-fs';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useDispatch, useSelector} from 'react-redux';
import {logout} from '../../../Redux/Slice/LoginSlice';
import {UserDetailsApi} from '../../../Redux/API/GetUserDetailsApi';
import {useNavigation} from '@react-navigation/native';

const useProfile = () => {
  const { UserData } = useSelector(state => state.UserDetails);
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { sentQuotes } = useSelector(state => state.XeroQuoteSlice);
  const [target, setTarget] = useState(0);

  useEffect(() => {
    calculateTargetRevenue();
  }, [sentQuotes]);

  useEffect(() => {
    getProfileDetails();
  }, []);

  const calculateTargetRevenue = () => {
    if (sentQuotes?.status === true && sentQuotes?.xero_sent_quotes?.length > 0) {
      const currentDate = new Date();
      const currentMonth = currentDate.getMonth();
      const currentYear = currentDate.getFullYear();
      
      const filterInvoicesByMonth = (invoices, month, year) => {
        return invoices?.filter(invoice => {
          const invoiceDate = new Date(invoice.DateString);
          return (
            invoiceDate.getMonth() === month &&
            invoiceDate.getFullYear() === year
          );
        });
      };

      const currentMonthTargetAmount = filterInvoicesByMonth(
        sentQuotes?.xero_sent_quotes,
        currentMonth,
        currentYear,
      );

      const targetAmount = currentMonthTargetAmount?.reduce(
        (sum, item) => sum + item.Total,
        0,
      );
      setTarget(targetAmount);
    }
  };

  const getProfileDetails = async () => {
    const token = await AsyncStorage.getItem('Token');
    const parsedToken = await JSON.parse(token);
    dispatch(UserDetailsApi(parsedToken));
  };

  const handleLogout = async () => {
    Alert.alert(
      'Logout..',
      'Do you really want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'OK',
          onPress: async () => {
            await AsyncStorage.removeItem('userLoginData');
            await AsyncStorage.removeItem('Token');
            await AsyncStorage.removeItem('User');
            dispatch(logout());
          },
        },
      ],
      { cancelable: true },
    );
  };

  const handleEditProfile = () => {
    navigation.navigate('EditProfile');
  };

  const buildProfileText = () => {
    const fullName = `${UserData?.first_name || ''} ${UserData?.last_name || ''}`.trim();
    const lines = [
      fullName || 'Profile Contact',
      UserData?.business_name ? `Business: ${UserData.business_name}` : null,
      UserData?.email_primary ? `Email: ${UserData.email_primary}` : null,
      UserData?.phone_primary ? `Phone: ${UserData.phone_primary}` : null,
      UserData?.address ? `Address: ${UserData.address}` : null,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleShareProfile = async () => {
    try {
      const fullName = `${UserData?.first_name || ''} ${UserData?.last_name || ''}`.trim();
      const firstName = UserData?.first_name || '';
      const lastName = UserData?.last_name || '';
      const profileText = buildProfileText();
      const safeFileName = (fullName || 'profile-contact').replace(/[^a-zA-Z0-9-_]/g, '_');
      const vCardData = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `FN:${fullName || 'Profile Contact'}`,
        `N:${lastName};${firstName};;;`,
        UserData?.business_name ? `ORG:${UserData.business_name}` : null,
        UserData?.email_primary ? `EMAIL;TYPE=INTERNET:${UserData.email_primary}` : null,
        UserData?.phone_primary ? `TEL;TYPE=CELL:${UserData.phone_primary}` : null,
        UserData?.address ? `ADR;TYPE=HOME:;;${UserData.address};;;;` : null,
        'END:VCARD',
      ]
        .filter(Boolean)
        .join('\n');

      const path = `${RNFS.CachesDirectoryPath}/${safeFileName}.vcf`;

      await RNFS.writeFile(path, vCardData, 'utf8');

      const options = {
        title: `Contact Card: ${fullName || 'Profile Contact'}`,
        message: profileText,
        url: Platform.OS === 'android' ? `file://${path}` : path,
        type: 'text/x-vcard',
        failOnCancel: false,
      };

      await Share.open(options);
    } catch (error) {
      try {
        await Share.open({
          title: 'Share Profile',
          message: buildProfileText(),
          failOnCancel: false,
        });
      } catch (fallbackError) {
        console.error('Error sharing profile:', fallbackError);
        Alert.alert('Share failed', 'Unable to open share options right now.');
      }
    }
  };

  const handleLinkPress = async url => {
    if (url) {
      try {
        await Linking.openURL(url);
      } catch (error) {
        console.error('Could not open URL:', error);
        Alert.alert('Error', 'Could not open the link.');
      }
    }
  };

  return {
    UserData,
    target,
    handleLogout,
    handleEditProfile,
    handleShareProfile,
    handleLinkPress,
  };
};

export default useProfile;
