import {StyleSheet} from 'react-native';
import Colors from '../../Assets/Style/Color';

const MainDrawerRouteStyle = StyleSheet.create({
  drawerContent: {
    flex: 1,
    backgroundColor: Colors.black_bg_Theme,
    paddingTop: 16,
    borderRightWidth: 1,
    borderRightColor: '#2b2b2b',
  },
  logoContainer: {
    marginHorizontal: 16,
    marginBottom: 10,
    borderRadius: 12,
    // borderWidth: 1,
    // borderColor: '#2f2f2f',
    // backgroundColor: Colors.active_grey_bg_Color,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  logo: {
    width: '88%',
    height: 52,
  },
  switchButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 8,
    gap: 8,
  },
  switchButton: {
    flex: 1,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#3a3a3a',
    backgroundColor: Colors.active_grey_bg_Color,
  },
  activeSwitchButton: {
    backgroundColor: Colors.blue_theme_Color,
    borderColor: Colors.blue_theme_Color,
  },
  switchButtonText: {
    color: '#fff',
    fontWeight: '700',
  },
  scrollContent: {
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 14,
  },
  drawerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 10,
    marginVertical: 4,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#0F0F0F',
    backgroundColor: '#0F0F0F',
  },
  activeDrawerButton: {
    backgroundColor: Colors.active_grey_bg_Color,
    borderColor: Colors.blue_theme_Color,
  },
  drawerIconWrap: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#232323',
    borderWidth: 1,
    borderColor: '#3a3a3a',
    marginRight: 10,
  },
  activeDrawerIconWrap: {
    borderColor: Colors.blue_theme_Color,
    backgroundColor: '#1a244b',
  },
  drawerButtonText: {
    flex: 1,
    fontSize: 15,
    color: Colors.white_text_color,
    fontWeight: '600',
  },
  activeDrawerButtonText: {
    color: Colors.Neon_Blue_Theme_Color,
    fontWeight: '700',
  },
  LogoutButton: {
    textAlign: 'center',
    fontWeight: '700',
    color: 'white',
  },
  logoutButtonContainer: {
    marginTop: 10,
    marginHorizontal: 4,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#7e2937',
  },
});

export default MainDrawerRouteStyle;
