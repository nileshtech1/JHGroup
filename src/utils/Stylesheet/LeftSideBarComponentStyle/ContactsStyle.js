import {StyleSheet} from 'react-native';
import Colors from '../../../Assets/Style/Color';

const ContactStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black_bg_Theme,
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 12,
    paddingBottom: 8,
  },
  chartCard: {
    marginTop: 8,
    marginBottom: 10,
    backgroundColor: '#151515',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#2c2c2c',
    paddingVertical: 10,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  donutContainer: {
    width: 164,
    height: 164,
    alignItems: 'center',
    justifyContent: 'center',
  },
  donutCanvas: {
    width: 164,
    height: 164,
  },
  donutCenterOverlay: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  donutCenterTitle: {
    color: '#95a2ba',
    fontSize: 12,
    fontWeight: '600',
  },
  donutCenterValue: {
    color: Colors.white_text_color,
    fontSize: 21,
    fontWeight: '700',
    marginTop: 2,
  },
  colorCodesContainer: {
    flex: 1,
    marginLeft: 10,
    paddingRight: 2,
    gap: 8,
  },
  colorItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 5,
    paddingHorizontal: 8,
    borderWidth: 1,
    borderColor: '#2d2d2d',
    backgroundColor: '#101010',
    borderRadius: 8,
  },
  colorBox: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },
  colorLabel: {
    fontSize: 13,
    color: Colors.white_text_color,
    fontWeight: '600',
    flex: 1,
  },
  colorPercent: {
    color: '#8ea2c7',
    fontSize: 12,
    fontWeight: '700',
  },
  listContent: {
    paddingTop: 6,
    paddingBottom: 28,
  },
  contactCard: {
    backgroundColor: '#151515',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#2d2d2d',
    marginBottom: 10,
    padding: 10,
  },
  contactTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  avatarBubble: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1d2f54',
    borderWidth: 1,
    borderColor: '#35518f',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 2,
  },
  avatarText: {
    color: Colors.white_text_color,
    fontWeight: '700',
    fontSize: 14,
  },
  contactName: {
    fontSize: 16,
    color: Colors.white_text_color,
    fontWeight: '700',
  },
  contactMainInfo: {
    flex: 1,
    minWidth: 0,
  },
  contactEmail: {
    marginTop: 2,
    color: '#9ca7bb',
    fontSize: 12,
    fontWeight: '500',
  },
  categoryBarRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 10,
  },
  categoryBarSegment: {
    flex: 1,
    height: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  categoryBarSegmentInactive: {
    opacity: 0.24,
  },
  noDataContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noCategoryText: {
    textAlign: 'center',
    fontSize: 17,
    color: '#fff',
    marginTop: 20,
    fontWeight: '600',
  },
});

export default ContactStyle;
