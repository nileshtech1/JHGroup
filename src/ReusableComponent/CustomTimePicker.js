import React, {useState, useEffect, useCallback} from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from 'react-native';

const ITEM_HEIGHT = 40;

const hours = [
  '01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'
];

const minutes = [
  '00', '01', '02', '03', '04', '05', '06', '07', '08', '09',
  '10', '11', '12', '13', '14', '15', '16', '17', '18', '19',
  '20', '21', '22', '23', '24', '25', '26', '27', '28', '29',
  '30', '31', '32', '33', '34', '35', '36', '37', '38', '39',
  '40', '41', '42', '43', '44', '45', '46', '47', '48', '49',
  '50', '51', '52', '53', '54', '55', '56', '57', '58', '59'
];

const meridiem = ['AM', 'PM'];

const parseSelectedTime = (timeStr) => {
  if (!timeStr || typeof timeStr !== 'string') {
    return { hour: '12', minute: '00', meridiem: 'AM' };
  }

  const cleanTimeStr = timeStr.replace(/\s+/g, ' ').trim();

  const parts = cleanTimeStr.split(' ');
  if (parts.length !== 2) return { hour: '12', minute: '00', meridiem: 'AM' };

  const [time, mer] = parts;
  const [h, m] = time.split(':');

  if (!h || !m || !mer) return { hour: '12', minute: '00', meridiem: 'AM' };

  let parsedHour = h.padStart(2, '0');
  if (!hours.includes(parsedHour)) {
       const hourInt = parseInt(h, 10);
       if (mer.toUpperCase() === 'AM' && hourInt === 0) {
           parsedHour = '12';
       } else if (mer.toUpperCase() === 'PM' && hourInt === 0) {
            parsedHour = '12';
       } else if (hourInt >= 1 && hourInt <= 12) {
           parsedHour = h.padStart(2, '0');
       } else {
           parsedHour = '12';
       }
   }

  return {
    hour: parsedHour,
    minute: m.padStart(2, '0'),
    meridiem: mer.toUpperCase() === 'PM' ? 'PM' : 'AM',
  };
};

const CustomTimePicker = ({
  visible,
  onClose,
  onConfirm,
  selectedTime,
}) => {
  const { hour: defaultHour, minute: defaultMinute, meridiem: defaultMeridiem } = parseSelectedTime(selectedTime);

  const [hour, setHour] = useState(defaultHour);
  const [minute, setMinute] = useState(defaultMinute);
  const [ampm, setAmPm] = useState(defaultMeridiem);

  const initializeTime = useCallback(() => {
    const {
      hour: nextHour,
      minute: nextMinute,
      meridiem: nextMeridiem,
    } = parseSelectedTime(selectedTime);
    setHour(nextHour);
    setMinute(nextMinute);
    setAmPm(nextMeridiem);
  }, [selectedTime]);

  useEffect(() => {
    if (visible) {
      initializeTime();
    }
  }, [visible, initializeTime]);

  const confirmTime = () => {
    const finalTime = `${hour}:${minute} ${ampm}`;
    onConfirm(finalTime);
    onClose();
  };

  const hourListRef = React.useRef(null);
  const minuteListRef = React.useRef(null);
  const ampmListRef = React.useRef(null);

  useEffect(() => {
      if (visible) {
          const timer = setTimeout(() => {
              const hourIndex = hours.findIndex(i => i === hour);
              if (hourIndex !== -1 && hourListRef.current) {
                  hourListRef.current.scrollToIndex({ index: hourIndex, animated: false });
              }

              const minuteIndex = minutes.findIndex(i => i === minute);
               if (minuteIndex !== -1 && minuteListRef.current) {
                  minuteListRef.current.scrollToIndex({ index: minuteIndex, animated: false });
              }

               const ampmIndex = meridiem.findIndex(i => i === ampm);
               if (ampmIndex !== -1 && ampmListRef.current) {
                  ampmListRef.current.scrollToIndex({ index: ampmIndex, animated: false });
              }
          }, 100);

          return () => clearTimeout(timer);
      }
  }, [visible, hour, minute, ampm]);


  const renderColumn = (data, selectedValue, onChange, listRef) => (
    <View style={styles.columnWrap}>
      <View style={styles.selectionHighlight} />
      <FlatList
        ref={listRef}
        data={data}
        keyExtractor={item => item}
        showsVerticalScrollIndicator={false}
        style={styles.list}
        contentContainerStyle={styles.listContent}
        getItemLayout={(_, index) => ({
          length: ITEM_HEIGHT,
          offset: ITEM_HEIGHT * index,
          index,
        })}
        onScrollToIndexFailed={info => {
          setTimeout(() => {
            if (listRef?.current) {
              listRef.current.scrollToIndex({
                index: info?.index || 0,
                animated: true,
              });
            }
          }, 100);
        }}
        snapToInterval={ITEM_HEIGHT}
        decelerationRate="fast"
        onMomentumScrollEnd={event => {
          const index = Math.round(event.nativeEvent.contentOffset.y / ITEM_HEIGHT);
          if (index >= 0 && index < data.length) {
            onChange(data[index]);
          }
        }}
        renderItem={({item}) => (
          <View style={styles.item}>
            <Text
              style={[
                styles.itemText,
                item === selectedValue && styles.selectedItemText,
              ]}>
              {item}
            </Text>
          </View>
        )}
      />
    </View>
  );

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.handle} />
          <Text style={styles.title}>Select Time</Text>
          <View style={styles.columns}>
            {renderColumn(hours, hour, setHour, hourListRef)}
            {renderColumn(minutes, minute, setMinute, minuteListRef)}
            {renderColumn(meridiem, ampm, setAmPm, ampmListRef)}
          </View>
          <View style={styles.buttons}>
            <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.cancel}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.confirmButton} onPress={confirmTime}>
              <Text style={styles.confirm}>Confirm</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  container: {
    backgroundColor: '#060D1A',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 12,
    margin: 20,
    borderColor: '#1D2E4B',
    borderWidth: 1,
  },
  handle: {
    width: 52,
    height: 5,
    borderRadius: 8,
    backgroundColor: '#2C3F63',
    alignSelf: 'center',
    marginBottom: 8,
  },
  title: {
    textAlign: 'center',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 10,
    color: '#E6EEFF',
  },
  columns: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  columnWrap: {
    width: '31%',
    height: ITEM_HEIGHT * 5,
    borderWidth: 1.2,
    borderColor: '#2F76F2',
    borderRadius: 10,
    backgroundColor: '#0B1426',
    overflow: 'hidden',
    position: 'relative',
  },
  selectionHighlight: {
    position: 'absolute',
    top: ITEM_HEIGHT * 2,
    left: 2,
    right: 2,
    height: ITEM_HEIGHT,
    borderRadius: 8,
    backgroundColor: '#173B72',
    borderWidth: 1,
    borderColor: '#2A5DAD',
    opacity: 0.9,
    pointerEvents: 'none',
  },
  list: {
    height: ITEM_HEIGHT * 5,
    width: '100%',
    zIndex: 2,
  },
  listContent: {
    paddingVertical: ITEM_HEIGHT * 2,
    alignItems: 'center',
  },
  item: {
    height: ITEM_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  itemText: {
    fontSize: 22,
    color: '#AAB8D3',
    fontWeight: '700',
  },
  selectedItemText: {
    color: '#FFFFFF',
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    gap: 10,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#111A2C',
    borderColor: '#2A3957',
    borderWidth: 1,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 11,
  },
  confirmButton: {
    flex: 1,
    backgroundColor: '#1B4D90',
    borderColor: '#3A79D4',
    borderWidth: 1,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 11,
  },
  cancel: {
    color: '#C0CBDF',
    fontSize: 16,
    fontWeight: '700',
  },
  confirm: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default CustomTimePicker;
