import {StyleSheet} from 'react-native';
import Colors from '../../../Assets/Style/Color';

const IncomePLComponentStyle = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  tableHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#0f1c32',
    borderWidth: 1,
    borderColor: '#2e4d82',
    borderRadius: 8,
    paddingVertical: 9,
    paddingHorizontal: 8,
    marginBottom: 4,
  },
  headerText: {
    fontWeight: '700',
    fontSize: 13,
    color: Colors.Neon_Blue_Theme_Color,
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#2f2f2f',
    paddingHorizontal: 4,
  },
  rowText: {
    fontSize: 13,
    color: Colors.white_text_color,
    fontWeight: '500',
  },
  totalBoldText: {
    fontSize: 13,
    color: Colors.Neon_Blue_Theme_Color,
    fontWeight: '700',
  },
  cell1: {
    flex: 1,
  },
  cell2: {
    flex: 0.6,
  },
  cell3: {
    flex: 0.4,
  },
  headerCell1: {
    flex: 0.7,
    marginRight: 10,
  },
  headerCell2: {
    flex: 0.5,
    marginRight: 10,
  },
  headerCell3: {
    flex: 0.4,
  },
});

export default IncomePLComponentStyle;
