import {StyleSheet} from 'react-native';
import Colors from '../../../Assets/Style/Color';

const YoutubeVideoStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black_bg_Theme,
  },
  headerBlock: {
    marginVertical: 10,
    marginHorizontal: 10,
  },
  contentContainer: {
    flex: 1,
    marginHorizontal: 10,
  },
  categoryName: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
    color: Colors.Neon_Blue_Theme_Color,
  },
  videoItem: {
    marginBottom: 12,
    backgroundColor: '#151515',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: {width: 0, height: 4},
    elevation: 6,
    borderWidth: 1,
    borderColor: '#2d2d2d',
    padding: 10,
  },
  videoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  videoTitle: {
    flex: 1,
    fontSize: 15,
    color: Colors.white_text_color,
    marginLeft: 8,
    fontWeight: '700',
  },
  videoTouchArea: {
    width: '100%',
    borderRadius: 10,
    overflow: 'hidden',
  },
  videoImage: {
    width: '100%',
    height: 160,
    borderRadius: 10,
  },
  playOverlay: {
    position: 'absolute',
    top: '42%',
    alignSelf: 'center',
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  flatListContainer: {
    paddingBottom: 20,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noCategoryText: {
    textAlign: 'center',
    fontSize: 17,
    color: Colors.white_text_color,
    marginTop: 20,
    fontWeight: '600',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.78)',
  },
  modalContent: {
    width: '92%',
    backgroundColor: '#111',
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#313131',
    overflow: 'hidden',
  },
  closeButtonContainer: {
    backgroundColor: Colors.pink_theme_color,
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginTop: 18,
  },
  closeText: {
    color: Colors.white_text_color,
    fontWeight: '700',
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

export default YoutubeVideoStyle;
