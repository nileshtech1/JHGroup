import {StyleSheet} from 'react-native';
import Colors from '../../../Assets/Style/Color';

const TutorialStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black_bg_Theme,
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 10,
    paddingTop: 6,
  },
  headerBlock: {
    marginTop: 10,
    marginHorizontal: 8,
  },
  title: {
    fontSize: 22,
    marginBottom: 8,
    textAlign: 'center',
    color: Colors.Neon_Blue_Theme_Color,
    fontWeight: '700',
  },
  rowContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  folderIcon: {
    marginRight: 8,
  },
  categoryItem: {
    flex: 1,
    padding: 14,
    backgroundColor: '#151515',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: {width: 0, height: 4},
    elevation: 6,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#2d2d2d',
  },
  categoryText: {
    flex: 1,
    fontSize: 16,
    color: Colors.white_text_color,
    fontWeight: '700',
    textAlign: 'left',
  },
  subCategoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    marginTop: 8,
    backgroundColor: '#0f0f0f',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2b2b2b',
  },
  subCategoryTextWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
  },
  subCategoryText: {
    fontSize: 13,
    color: Colors.white_text_color,
    marginLeft: 6,
    flex: 1,
    fontWeight: '600',
  },
  thumbnailWrap: {
    width: 94,
    height: 54,
    borderRadius: 7,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoThumbnail: {
    width: '100%',
    height: '100%',
    borderRadius: 7,
  },
  playOverlay: {
    position: 'absolute',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.35)',
    width: 26,
    height: 26,
    borderRadius: 13,
  },
  columnWrapper: {
    justifyContent: 'space-between',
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
  footerSpacer: {
    height: 20,
  },
});

export default TutorialStyle;
