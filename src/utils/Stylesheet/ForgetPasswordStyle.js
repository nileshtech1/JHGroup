import {StyleSheet} from 'react-native';
import Colors from '../../Assets/Style/Color';

const ForgetPasswordStyle = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 20,
    backgroundColor: Colors.black_bg_Theme,
    paddingTop: 16,
  },
  headerWrapper: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.grey_bg_Color,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.white_text_color,
    marginLeft: 12,
  },
  contentContainer: {
    width: '100%',
    flex: 1,
    justifyContent: 'center',
  },
  instructions: {
    fontSize: 14,
    marginBottom: 24,
    textAlign: 'center',
    color: Colors.gray_text_color,
    lineHeight: 20,
  },
  input: {
    width: '100%',
    backgroundColor: Colors.black_bg_Theme,
    borderRadius: 10,
    marginBottom: 20,
  },
  button: {
    width: '100%',
    borderRadius: 10,
  },
  buttonContent: {
    height: 48,
  },
  buttonLabel: {
    color: Colors.white_text_color,
    fontSize: 15,
    fontWeight: '600',
  },
  title: {
    fontSize: 24,
    marginBottom: 10,
    fontWeight: 'bold',
    textAlign: 'center',
    color: Colors.blue_theme_Color,
  },
});

export default ForgetPasswordStyle;
