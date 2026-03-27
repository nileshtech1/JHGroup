import React, {useEffect, useState} from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  Modal,
  Text,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useNavigation} from '@react-navigation/native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import VectorIcon from './VectorIcon';
import Colors from '../Assets/Style/Color';
import {profileImagePlaceholder2} from '../Assets/Images';
import {useTimer} from './TimerContext';
import {useSelector} from 'react-redux';
import HeaderStyle from '../utils/Stylesheet/HeaderStyle';
import AsyncStorage from '@react-native-async-storage/async-storage';
const img = require('../Assets/Images/Logo-jhNew1.png');

const Header = ({
  notificationIcon = false,
  backButton = false,
  route = null,
}) => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const [modalVisible, setModalVisible] = useState(false);
  const [modalVisible1, setModalVisible1] = useState(false);
  const {elapsedTime, isRunning} = useTimer();
  const {NotificationQuoteStatusUpdateData} = useSelector(
    state => state.Notification,
  );

  const [notificationCount, setNotificationCount] = useState(0);

  useEffect(() => {
    const updateNotificationCount = async () => {
      try {
        const {already_accepted_quotes} = NotificationQuoteStatusUpdateData || {};

        if (!already_accepted_quotes?.length) {
          setNotificationCount(0);
          return;
        }

        const today = new Date();
        const fiveDaysAgo = new Date(today);
        fiveDaysAgo.setDate(today.getDate() - 5);

        const recentQuotes = already_accepted_quotes.filter(quote => {
          const updatedAt = new Date(quote.updated_at);
          const isValid = !isNaN(updatedAt);
          const isRecent = isValid && updatedAt >= fiveDaysAgo;
          return isRecent;
        });

        const currentLength = recentQuotes.length;

        const storedLength = await AsyncStorage.getItem('prevNotificationLength');
        const previousLength = storedLength ? parseInt(storedLength, 10) : 0;

        const newNotifications = currentLength;

        setNotificationCount(newNotifications);

        if (newNotifications !== previousLength) {
          await AsyncStorage.setItem(
            'prevNotificationLength',
            currentLength.toString(),
          );
        }
      } catch (error) {
        setNotificationCount(0);
      }
    };

    updateNotificationCount();
  }, [NotificationQuoteStatusUpdateData]);

  const formatTime = timeInSeconds => {
    const hours = Math.floor(timeInSeconds / 3600);
    const minutes = Math.floor((timeInSeconds % 3600) / 60);
    const seconds = timeInSeconds % 60;
    return `${hours.toString().padStart(2, '0')}h ${minutes
      .toString()
      .padStart(2, '0')}m ${seconds.toString().padStart(2, '0')}s`;
  };

  const openLeftDrawer = () => {
    navigation.openDrawer();
  };

  const hanleProfileCick = () => {
    setModalVisible(false);
    navigation.navigate('Profile');
  };

  const handleChangePassword = () => {
    setModalVisible(false);
    navigation.navigate('Change Password');
  };

  const handleLogoutClick = () => {
    navigation.navigate('Login');
    setModalVisible(false);
    setModalVisible1(false);
  };

  const handleBackButton = () => {
    if (route) {
      navigation.navigate(route);
    } else {
      navigation.goBack();
    }
  };

  return (
    <View
      style={[
        HeaderStyle.headerContainer,
        {paddingTop: Math.max(insets.top, 16) + 10},
      ]}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={Colors.black_bg_Theme}
      />

      <View style={HeaderStyle.headerLeft}>
        {backButton ? (
          <TouchableOpacity onPress={handleBackButton} style={HeaderStyle.iconButton}>
            <Icon name="arrow-back" size={26} color={Colors.white_Icon_Color} />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={openLeftDrawer} style={HeaderStyle.iconButton}>
            <Icon name="menu" size={26} color={Colors.white_Icon_Color} />
          </TouchableOpacity>
        )}
      </View>

      <TouchableOpacity onPress={() => navigation.navigate('Dashboard')} style={HeaderStyle.headerCenter}>
        <Image source={img} style={HeaderStyle.logo} />
      </TouchableOpacity>

      {elapsedTime > 0 && isRunning && (
        <TouchableOpacity
          style={HeaderStyle.timeContainer}
          onPress={() => navigation.navigate('Start Store')}>
          <VectorIcon
            icon="MaterialIcons"
            name="timer"
            size={14}
            color={Colors.Neon_Blue_Theme_Color}
          />
          <Text style={HeaderStyle.timeText}>{formatTime(elapsedTime)}</Text>
        </TouchableOpacity>
      )}

      <View style={HeaderStyle.headerRight}>
        {notificationIcon && (
          <View style={HeaderStyle.notificationWrap}>
            <TouchableOpacity
              onPress={() => {
                setNotificationCount(0);
                navigation.navigate('Notification');
              }}
              style={HeaderStyle.iconButton}>
              <Icon name="notifications" size={26} color={Colors.white_Icon_Color} />
            </TouchableOpacity>
            {notificationCount > 0 && (
              <View style={HeaderStyle.notificationBadge}>
                <Text style={HeaderStyle.notificationText}>{notificationCount}</Text>
              </View>
            )}
          </View>
        )}
        <TouchableOpacity
          onPress={() => navigation.navigate('New Contact')}
          style={HeaderStyle.iconButton}>
          <VectorIcon
            icon="MaterialIcons"
            name="add"
            size={26}
            color={Colors.white_Icon_Color}
          />
        </TouchableOpacity>
      </View>

      {/* Profile Modal */}
      <Modal
        visible={modalVisible}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}>
        <View style={HeaderStyle.modalContainer}>
          <View style={HeaderStyle.modalContent}>
            <Image
              source={profileImagePlaceholder2}
              style={HeaderStyle.logo1}
              resizeMode="contain"
            />
            <Text style={HeaderStyle.modalText1}>John Doe</Text>
            <TouchableOpacity
              onPress={() => setModalVisible(false)}
              style={HeaderStyle.closeButton}>
              <VectorIcon
                icon="FontAwesome"
                name="times"
                size={22}
                color={Colors.white_Icon_Color}
              />
            </TouchableOpacity>
            <TouchableOpacity style={HeaderStyle.modalItem} onPress={hanleProfileCick}>
              <VectorIcon
                icon="FontAwesome"
                name="user"
                size={22}
                color={Colors.white_Icon_Color}
              />
              <Text style={HeaderStyle.modalText}>Profile</Text>
            </TouchableOpacity>
            <TouchableOpacity style={HeaderStyle.modalItem} onPress={handleChangePassword}>
              <VectorIcon
                icon="FontAwesome"
                name="lock"
                size={22}
                color={Colors.white_Icon_Color}
              />
              <Text style={HeaderStyle.modalText}>Change Password</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setModalVisible1(true);
                setModalVisible(false);
              }}
              style={HeaderStyle.modalItem}>
              <VectorIcon
                icon="FontAwesome"
                name="sign-out"
                size={22}
                color={Colors.white_Icon_Color}
              />
              <Text style={HeaderStyle.modalText}>Logout</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Logout Confirmation Modal */}
      <Modal
        transparent={true}
        visible={modalVisible1}
        animationType="slide"
        onRequestClose={() => setModalVisible1(false)}>
        <View style={HeaderStyle.modalOverlayLog}>
          <View style={HeaderStyle.modalContentLog}>
            <Text style={HeaderStyle.modalTextLog}>Are you sure you want to logout?</Text>
            <View style={HeaderStyle.modalActionsLog}>
              <TouchableOpacity
                style={[HeaderStyle.modalButtonLog, HeaderStyle.cancelButtonLog]}
                onPress={() => setModalVisible1(false)}>
                <Text style={HeaderStyle.buttonTextLog}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[HeaderStyle.modalButtonLog, HeaderStyle.confirmButtonLog]}
                onPress={handleLogoutClick}>
                <Text style={HeaderStyle.buttonTextLog}>Yes</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default Header;
