import {StyleSheet} from 'react-native';
import Colors from '../../../Assets/Style/Color';

const DocumentListStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black_bg_Theme,
  },
  headerBlock: {
    marginVertical: 10,
    marginHorizontal: 15,
  },
  contentContainer: {
    flex: 1,
    marginHorizontal: 14,
  },
  categoryName: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
    color: Colors.Neon_Blue_Theme_Color,
  },
  documentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#151515',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: {width: 0, height: 4},
    elevation: 6,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#2d2d2d',
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  docIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0f1d35',
    borderWidth: 1,
    borderColor: '#2d4c82',
    marginRight: 10,
  },
  documentTitle: {
    flex: 1,
    fontSize: 14,
    color: Colors.white_text_color,
    marginRight: 8,
    fontWeight: '600',
  },
  viewButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#15386f',
    borderWidth: 1,
    borderColor: '#2f4f8e',
  },
  documentImage: {
    width: 50,
    height: 50,
    borderRadius: 8,
  },
  flatListContainer: {
    paddingBottom: 24,
  },
  noCategoryText: {
    textAlign: 'center',
    fontSize: 17,
    color: '#fff',
    marginTop: 20,
    fontWeight: '600',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingModalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
  },
  loadingModalContent: {
    backgroundColor: '#111',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2d2d2d',
  },
  loadingText: {
    marginTop: 10,
    color: Colors.white_text_color,
    fontWeight: '600',
  },
});

export default DocumentListStyle;
