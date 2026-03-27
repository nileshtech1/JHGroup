import {StyleSheet} from 'react-native';
import Colors from '../../Assets/Style/Color';

const ChangePasswordStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black_bg_Theme,
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  formCard: {
    backgroundColor: '#121212',
    borderWidth: 1,
    borderColor: '#2d2d2d',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 18,
  },
  headingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    gap: 8,
  },
  heading: {
    fontSize: 22,
    textAlign: 'center',
    color: Colors.Neon_Blue_Theme_Color,
    fontWeight: '700',
  },
  subtitle: {
    color: '#9ca7bb',
    textAlign: 'center',
    fontSize: 12,
    marginBottom: 14,
    fontWeight: '500',
  },
  input: {
    width: '100%',
    backgroundColor: '#151515',
    borderRadius: 10,
    marginBottom: 14,
  },
  button: {
    width: '100%',
    marginTop: 4,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#2f4f8e',
    backgroundColor: '#163a79',
  },
  buttonLabel: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  loaderContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 9999,
  },
});

export default ChangePasswordStyle;
