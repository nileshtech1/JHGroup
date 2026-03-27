import {StyleSheet} from 'react-native';
import Colors from '../../../Assets/Style/Color';

const StockOrderStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black_bg_Theme,
  },
  searchContainer: {
    marginTop: 8,
    paddingHorizontal: 14,
  },
  categoriesContainer: {
    paddingHorizontal: 14,
    marginTop: 8,
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  title: {
    fontSize: 23,
    color: Colors.Neon_Blue_Theme_Color,
    fontWeight: '700',
  },
  subtitle: {
    color: '#9da9bf',
    fontSize: 12,
    marginBottom: 8,
  },
  countPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#2f4f8e',
    backgroundColor: '#0f1d35',
  },
  countPillText: {
    color: Colors.white_text_color,
    fontSize: 11,
    fontWeight: '700',
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginVertical: 6,
    backgroundColor: '#141414',
    borderRadius: 14,
    shadowColor: '#000',
    shadowOpacity: 0.24,
    shadowOffset: {width: 0, height: 5},
    elevation: 8,
    borderWidth: 1,
    borderColor: '#2b2f3b',
  },
  categoryText: {
    fontSize: 15,
    color: Colors.white_text_color,
    fontWeight: '700',
  },
  categorySubText: {
    fontSize: 12,
    color: '#96a4bc',
    marginTop: 2,
    fontWeight: '500',
  },
  quantityText: {
    fontSize: 14,
    color: Colors.white_text_color,
  },
  priceText: {
    fontSize: 14,
    color: Colors.white_text_color,
  },
  noCategoryText: {
    textAlign: 'center',
    fontSize: 16,
    color: Colors.white_text_color,
    fontWeight: '600',
  },
  image: {
    width: 50,
    height: 50,
    borderRadius: 5,
    marginRight: 10,
  },
  itemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  imageContainer: {
    marginRight: 10,
  },
  textContainer: {
    flex: 1,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0f1d35',
    borderWidth: 1,
    borderColor: '#355ea4',
    marginRight: 12,
  },
  rightMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryCountBadge: {
    minWidth: 28,
    paddingHorizontal: 8,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#1a2638',
    borderWidth: 1,
    borderColor: '#2d4c82',
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryCountText: {
    color: Colors.white_text_color,
    fontSize: 12,
    fontWeight: '700',
  },
  chevronIcon: {
    marginLeft: 8,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  searchBarContainer: {
    marginHorizontal: 2,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 20,
  },
});

export default StockOrderStyle;
