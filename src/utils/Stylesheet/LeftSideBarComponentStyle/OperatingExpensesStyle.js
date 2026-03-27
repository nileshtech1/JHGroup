import {StyleSheet} from 'react-native';
import Colors from '../../../Assets/Style/Color';

const OperatingExpensesStyle = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  tableHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#2b120f',
    borderWidth: 1,
    borderColor: '#6b332d',
    borderRadius: 8,
    paddingVertical: 9,
    paddingHorizontal: 8,
    marginBottom: 4,
  },
  headerText: {
    fontWeight: '700',
    fontSize: 13,
    color: '#ffad98',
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
    color: '#ffad98',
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
});

export default OperatingExpensesStyle;
