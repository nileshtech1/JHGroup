import React, {useState} from 'react';
import {View, Text, TouchableOpacity, Image, Alert, ScrollView} from 'react-native';
import {Button} from 'react-native-paper';
import { useDispatch } from 'react-redux';
import Colors from '../Assets/Style/Color';
import { logout } from '../Redux/Slice/LoginSlice';
import Profile from '../Component/Profile/Profile';
import VectorIcon from '../ReusableComponent/VectorIcon';
import EditProfile from '../Component/Profile/EditProfile';
import {createDrawerNavigator} from '@react-navigation/drawer';
import Dashboard from '../Component/Dashboard/Dashboard';
import Schedule from '../Component/LeftSideBarComponent/Schedule/Schedule';
import NewContact from '../Component/RightSideBarComponent/New Contact/NewContact';
import NewStoreFront from '../Component/RightSideBarComponent/New Store Front/NewStoreFront';
import Quotes from '../Component/LeftSideBarComponent/Quotes/Quotes';
import PL from '../Component/LeftSideBarComponent/ProfitLoss/PL';
import Contacts from '../Component/LeftSideBarComponent/Contacts/Contacts';
import Tutorials from '../Component/LeftSideBarComponent/Tutorials/Tutorials';
import Documents from '../Component/LeftSideBarComponent/Documents/Documents';
import StockOrder from '../Component/LeftSideBarComponent/StockOrder/StockOrder';
import Canvassing from '../Component/LeftSideBarComponent/Canvassing/Canvassing';
import NewCommercial from '../Component/RightSideBarComponent/New Commercial/NewCommercial';
import NewResidential from '../Component/RightSideBarComponent/New Residential/NewResidential';
import NewExpenses from '../Component/RightSideBarComponent/New Expenses/NewExpenses';
import StartStore from '../Component/Dashboard/StartStore/StartStore';
import Review from '../Component/Dashboard/Review/Review';
import TodayScheduled from '../Component/Dashboard/TodayScheduled/TodaySheduled';
import TommorowScheduled from '../Component/Dashboard/TommorowScheduled/TommorowScheduled';
import ChangePassowrd from '../Component/ChangePassword/ChangePassowrd';
import Revenue from '../Component/Dashboard/Revenue/Revenue';
import QuotesDetails from '../Component/Dashboard/Revenue/QuotesDetails';
import Expenses from '../Component/Dashboard/Expenses/Expenses';
import CreateQuote from '../Component/RightSideBarComponent/Create Quote/CreateQuote';
import OtherSchedule from '../Component/Dashboard/OtherSchedule/OtherSchedule';
import ContactCard from '../Component/LeftSideBarComponent/Contacts/ContactCard';
import Notification from '../Component/Notification/Notification';
import EditQuote from '../Component/RightSideBarComponent/Create Quote/EditQuote';
import YoutubeVideo from '../Component/LeftSideBarComponent/Tutorials/YoutubeVideo';
import DocumentList from '../Component/LeftSideBarComponent/Documents/DocumentList';
import ProductStock from '../Component/LeftSideBarComponent/StockOrder/ProductStock';
import PdfView from '../Component/LeftSideBarComponent/Documents/PdfView';
import AsyncStorage from '@react-native-async-storage/async-storage';
import QuoteView from '../Component/LeftSideBarComponent/Quotes/QuoteView';
import EditNewContact from '../Component/RightSideBarComponent/New Contact/EditNewContact';
import ViewInvoice from '../Component/Dashboard/Revenue/ViewInvoice';
import FranchiseDocumentList from '../Component/LeftSideBarComponent/Documents/FranchiseDocumentList';
import RiskAssessmentList from '../Component/LeftSideBarComponent/Documents/RiskAssessmentList';
import PdfViewRisk from '../Component/LeftSideBarComponent/Documents/PdfViewRisk';
import MainDrawerRouteStyle from '../utils/Stylesheet/MainDrawerRouteStyle';
import PdfViewDoc from '../Component/LeftSideBarComponent/Documents/PdfViewDoc';
import PdfViewRiskDoc from '../Component/LeftSideBarComponent/Documents/PdfViewRiskDoc';
import BookingDetail from '../Component/Dashboard/OtherSchedule/BookingDetail';
import XeroQuoteDetails from '../Component/Dashboard/Revenue/XeroQuoteDetails';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
const listIcon = require('../Assets/Images/list.png');
const addIcon = require('../Assets/Images/more.png');
const logoutIcon = require('../Assets/Images/switch.png');

const Drawer = createDrawerNavigator();

const CustomDrawerContent = ({navigation, activeScreen, setActiveScreen}) => {
  const insets = useSafeAreaInsets();
  const activeRouteName =
    navigation.getState().routes[navigation.getState().index].name;
    const dispatch = useDispatch()

    const handleLogout = async () => {
      Alert.alert(
        "Logout..",
        "Do you really want to log out?",
        [
          {
            text: "Cancel",
            style: "cancel",
          },
          {
            text: "OK",
            onPress: async () => {
              await AsyncStorage.removeItem('userLoginData');
              await AsyncStorage.removeItem('Token');
              await AsyncStorage.removeItem('User');
              dispatch(logout());
            },
          },
        ],
        { cancelable: true }
      );
    };
    
    
  const renderDrawerItem = ({route, label, icon, iconFamily}) => {
    const isActive = activeRouteName === route;

    return (
      <TouchableOpacity
        key={route}
        style={[
          MainDrawerRouteStyle.drawerButton,
          isActive && MainDrawerRouteStyle.activeDrawerButton,
        ]}
        activeOpacity={0.85}
        onPress={() => navigation.navigate(route)}>
        <View
          style={[
            MainDrawerRouteStyle.drawerIconWrap,
            isActive && MainDrawerRouteStyle.activeDrawerIconWrap,
          ]}>
          <VectorIcon
            icon={iconFamily}
            name={icon}
            color={Colors.white_text_color}
            size={18}
          />
        </View>
        <Text
          style={[
            MainDrawerRouteStyle.drawerButtonText,
            isActive && MainDrawerRouteStyle.activeDrawerButtonText,
          ]}>
          {label}
        </Text>
        <VectorIcon
          icon="MaterialIcons"
          name="chevron-right"
          color={isActive ? Colors.Neon_Blue_Theme_Color : '#8b8b8b'}
          size={20}
        />
      </TouchableOpacity>
    );
  };

  const listItems = [
    {
      route: 'Dashboard',
      label: 'Dashboard',
      iconFamily: 'MaterialCommunityIcons',
      icon: 'view-dashboard-outline',
    },
    {
      route: 'Schedule',
      label: 'Schedule',
      iconFamily: 'MaterialCommunityIcons',
      icon: 'calendar-month-outline',
    },
    {
      route: 'Quotes',
      label: 'Quotes',
      iconFamily: 'MaterialCommunityIcons',
      icon: 'file-document-outline',
    },
    {
      route: 'P/L',
      label: 'P/L',
      iconFamily: 'MaterialCommunityIcons',
      icon: 'chart-line',
    },
    {
      route: 'Contacts',
      label: 'Contacts',
      iconFamily: 'MaterialCommunityIcons',
      icon: 'account-group-outline',
    },
    {
      route: 'Tutorials',
      label: 'Tutorials',
      iconFamily: 'MaterialCommunityIcons',
      icon: 'youtube',
    },
    {
      route: 'Documents',
      label: 'Documents',
      iconFamily: 'MaterialCommunityIcons',
      icon: 'file-document-multiple-outline',
    },
    {
      route: 'Stock Order',
      label: 'Stock Order',
      iconFamily: 'MaterialCommunityIcons',
      icon: 'cart-outline',
    },
    {
      route: 'Profile',
      label: 'Profile',
      iconFamily: 'MaterialCommunityIcons',
      icon: 'account-circle-outline',
    },
    {
      route: 'Change Password',
      label: 'Change Password',
      iconFamily: 'MaterialCommunityIcons',
      icon: 'key-outline',
    },
  ];

  const addItems = [
    {
      route: 'New Contact',
      label: 'New Contact',
      iconFamily: 'MaterialCommunityIcons',
      icon: 'account-plus-outline',
    },
    {
      route: 'Create Quote',
      label: 'New Quote',
      iconFamily: 'MaterialCommunityIcons',
      icon: 'file-plus-outline',
    },
    {
      route: 'New Expenses',
      label: 'New Expenses',
      iconFamily: 'MaterialCommunityIcons',
      icon: 'cash-plus',
    },
  ];

  return (
    <View style={MainDrawerRouteStyle.drawerContent}>
      {/* Row for List and Add buttons */}
      <View style={MainDrawerRouteStyle.logoContainer}>
        <Image
          source={require('../Assets/Images/Logo-jhNew1.png')}
          resizeMode="contain"
          style={MainDrawerRouteStyle.logo}
        />
      </View>
      <View style={MainDrawerRouteStyle.switchButtons}>
        <Button
          mode="contained"
          style={[
            MainDrawerRouteStyle.switchButton,
            activeScreen === 'List' && MainDrawerRouteStyle.activeSwitchButton,
          ]}
          onPress={() => setActiveScreen('List')}
          icon={listIcon}>
          List
        </Button>
        <Button
          mode="contained"
          style={[
            MainDrawerRouteStyle.switchButton,
            activeScreen === 'Add' && MainDrawerRouteStyle.activeSwitchButton,
          ]}
          onPress={() => setActiveScreen('Add')}
          icon={addIcon}>
          Add
        </Button>
      </View>

      {/* Navigation Buttons */}
      {activeScreen === 'List' ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            MainDrawerRouteStyle.scrollContent,
            {paddingBottom: insets.bottom + 40},
          ]}>
          {listItems.map(item => renderDrawerItem(item))}
          <Button
            mode="contained"
            style={MainDrawerRouteStyle.logoutButtonContainer}
            buttonColor={Colors.pink_theme_color}
            onPress={handleLogout}
            icon={logoutIcon}>
            Logout
          </Button>
        </ScrollView>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={MainDrawerRouteStyle.scrollContent}>
          {addItems.map(item => renderDrawerItem(item))}
        </ScrollView>
      )}
    </View>
  );
};

const MainDrawerScreen = () => {
  const [activeScreen, setActiveScreen] = useState('List');

  return (
    <Drawer.Navigator
      drawerContent={props => (
        <CustomDrawerContent
          {...props}
          activeScreen={activeScreen}
          setActiveScreen={setActiveScreen}
        />
      )}
      screenOptions={{
        drawerStyle: {
          width: 270,
        },
        headerShown: false,
      }}>
      <Drawer.Screen name="Dashboard" component={Dashboard} />
      <Drawer.Screen name="Schedule" component={Schedule} />
      <Drawer.Screen name="Quotes" component={Quotes} />
      <Drawer.Screen name="P/L" component={PL} />
      <Drawer.Screen name="Contacts" component={Contacts} />
      <Drawer.Screen name="Tutorials" component={Tutorials} />
      <Drawer.Screen name="Documents" component={Documents} />
      <Drawer.Screen name="Stock Order" component={StockOrder} />
      <Drawer.Screen name="Canvassing" component={Canvassing} />
      <Drawer.Screen name="Profile" component={Profile}/>
      <Drawer.Screen name="EditProfile" component={EditProfile}/>
      <Drawer.Screen name="New Contact" component={NewContact} />
      <Drawer.Screen name="Create Quote" component={CreateQuote} />
      <Drawer.Screen name="New Store Front" component={NewStoreFront} />
      <Drawer.Screen name="New Commercial" component={NewCommercial} />
      <Drawer.Screen name="New Residential" component={NewResidential} />
      <Drawer.Screen name="New Expenses" component={NewExpenses} />
      <Drawer.Screen name="Start Store" component={StartStore} />
      <Drawer.Screen name="Review" component={Review} />
      <Drawer.Screen name="Todays Schedule" component={TodayScheduled} />
      <Drawer.Screen name="Tommorow Schedule" component={TommorowScheduled} />
      <Drawer.Screen name="Job Schedule" component={OtherSchedule} />
      <Drawer.Screen name="Change Password" component={ChangePassowrd} />
      <Drawer.Screen name="Revenue" component={Revenue} />
      <Drawer.Screen name="Details" component={QuotesDetails} />
      <Drawer.Screen name="XeroQuoteDetails" component={XeroQuoteDetails} />
      <Drawer.Screen name="Expenses" component={Expenses} />
      <Drawer.Screen name="Notification" component={Notification} />
      <Drawer.Screen name="EditQuote" component={EditQuote} />
      <Drawer.Screen name="YoutubeVideo" component={YoutubeVideo} />
      <Drawer.Screen name="DocumentList" component={DocumentList} />
      <Drawer.Screen name="FranchiseDocumentList" component={FranchiseDocumentList} />
      <Drawer.Screen name="RiskAssessmentList" component={RiskAssessmentList} />
      <Drawer.Screen name="PdfView" component={PdfView} />
      <Drawer.Screen name="PdfViewRisk" component={PdfViewRisk} />
      <Drawer.Screen name="PdfViewDoc" component={PdfViewDoc} />
      <Drawer.Screen name="PdfViewRiskDoc" component={PdfViewRiskDoc} />
      <Drawer.Screen name="ProductStock" component={ProductStock} />
      <Drawer.Screen name="QuoteView" component={QuoteView} />
      <Drawer.Screen name="EditContact" component={EditNewContact} />
      <Drawer.Screen name="BookingDetail" component={BookingDetail} />
      <Drawer.Screen name="Contact Card" component={ContactCard} />
      <Drawer.Screen name="ViewInvoice" component={ViewInvoice} />
    </Drawer.Navigator>
  );
};


export default MainDrawerScreen;
