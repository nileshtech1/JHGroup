import {StyleSheet} from 'react-native';
import Colors from '../../Assets/Style/Color';

const LoginStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black_bg_Theme,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  skiaBackground: {
    ...StyleSheet.absoluteFillObject,
  },
  contentCard: {
    width: '100%',
    backgroundColor: 'rgba(4, 10, 22, 0.84)',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(92, 174, 255, 0.22)',
    paddingHorizontal: 16,
    paddingVertical: 18, 
  },

  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },

  image: {
    width: 200,
    height: 100,
    resizeMode: 'contain',
  },

  titleContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.white_Icon_Color,
    marginBottom: 5,
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 14,
    color: Colors.gray_text_color,
    textAlign: 'center',
    paddingHorizontal: 10,
  },

  inputContainer: {
    width: '100%',
  },

  input: {
    backgroundColor: 'rgba(7, 13, 24, 0.88)',
    marginBottom: 5,
  },

  forgotPasswordContainer: {
    width: '100%',
    alignItems: 'flex-end',
    marginBottom: 30,
    marginTop: 10,
  },

  forgotPasswordText: {
    fontSize: 14,
    color: Colors.blue_theme_Color,
    fontWeight: 'bold',
  },

  button: {
    width: '100%',
    backgroundColor: Colors.blue_theme_Color,
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: Colors.blue_theme_Color,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  buttonDisabled: {
    opacity: 0.75,
  },

  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  buttonLoader: {
    marginRight: 8,
  },

  buttonText: {
    color: Colors.white_text_color,
    fontSize: 18,
    fontWeight: 'bold',
  },

  errorText: {
    color: Colors.red_crayola_color,
    fontSize: 12,
    marginLeft: 5,
    marginBottom: 10,
  },

  mainErrorText: {
    color: Colors.red_crayola_color,
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 15,
  },

  loaderContainer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  loaderCard: {
    width: '84%',
    backgroundColor: '#121212',
    borderRadius: 14,
    paddingVertical: 20,
    paddingHorizontal: 18,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.blue_theme_Color,
  },
  loaderTitle: {
    marginTop: 12,
    fontSize: 17,
    fontWeight: '700',
    color: Colors.white_text_color,
  },
  loaderSubtitle: {
    marginTop: 6,
    fontSize: 13,
    color: Colors.gray_text_color,
    textAlign: 'center',
    lineHeight: 18,
  },
});

export default LoginStyle;
